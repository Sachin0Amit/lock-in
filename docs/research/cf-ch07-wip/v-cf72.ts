import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

/**
 * v-cf72.ts — verify-first ENGINE + PIN harness for CF lesson 7.2
 * 'File Formats: the Extension Contracts' (CS RUN 14 swarm, seat cf72).
 *
 * DISCIPLINE: the engine wins over every other source. Every number the
 * prose will print is recomputed here by brute force FIRST; where engine
 * and prose disagree, the engine's value ships and the prose is fixed.
 *
 * Structure:
 *   ENGINE SECTION (A..H) — pure arithmetic/logic, NO part-file import.
 *     Recomputes: THE FORMAT-FAMILY CENSUS (8 families, 37 extensions:
 *     documents 5, spreadsheets 3, presentations 2, images 7 (largest),
 *     audio 5, video 5, archives 5, data+code 5; pairwise disjoint;
 *     .jpg/.jpeg same format so 36 distinct formats); THE MAGIC-NUMBER
 *     BANK (PNG 89 50 4E 47 0D 0A 1A 0A (8 bytes, middle spells PNG,
 *     carries CR LF and Ctrl+Z detectors, first byte 137 outside ASCII),
 *     JPEG FF D8 FF, PDF 25 50 44 46 = %PDF, ZIP 50 4B 03 04 = PK,
 *     GIF 47 49 46 38 = GIF8, EXE 4D 5A = MZ, ID3 49 44 33 = ID3);
 *     THE RLE WITNESS (AAAAAAAAAAAA 12 bytes -> 12A 3 bytes, 4:1,
 *     saving 9 bytes = 75%; the honest failure ABABABAB 8 -> 16 bytes =
 *     2x expansion; decode 6A4B -> AAAAAABBBB 10 bytes; 16 B's -> 16B,
 *     saving 13 bytes = 81.25%); THE RAW-BITMAP WITNESS (1920 x 1080 x 3
 *     = 6,220,800 bytes = 5.93 MiB = 6.22 MB; bits 49,766,400; exercise
 *     witnesses 800 x 600 x 3 = 1,440,000 = 1.44 MB = 1.37 MiB and
 *     640 x 480 x 3 = 921,600 = 0.88 MiB); THE HISTORY LADDER (CP/M 1974,
 *     8+3 = 12 characters, Q3BUDGET.XLS, VFAT 1995, 1995-1974 = 21 years,
 *     255-char ceiling, floor(255/12) = 21); THE DOUBLE-EXTENSION TRICK
 *     (invoice.pdf.exe: 2 dots, final extension exe, displays as
 *     invoice.pdf (11 chars), launches the exe); THE OFFICE-IS-ZIP
 *     STORY (OOXML trio + ODF trio = 6 extensions, all sniff PK);
 *     'Hello' strip bytes 48 65 6C 6C 6F; 'A' = 65 = 0x41; and the quiz
 *     key [0, 4, 2, 1, 3].
 *   PIN SECTION (J) — dynamically imports ./part-cf72 and re-audits the
 *     shipped lesson object (word floor 7,000, quiz key [0,4,2,1,3],
 *     15 exercises across L1..L3, >= 3 body figures, >= 4 solution
 *     figures, 8-12 Illustrations, SVG law, raw-TeX law,
 *     id/number/title/prereqs, source shape, pinned-token presence in
 *     the shipped prose). The import is dynamic so the ENGINE alone
 *     runs GREEN before the prose exists (verify-first order); re-run
 *     after the part ships.
 *
 * Run: cd /home/z/my-project && bun run docs/research/cf-ch07-wip/v-cf72.ts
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
  quizKey: [0, 4, 2, 1, 3],
  families: 8,
  totalExtensions: 37,
  distinctFormats: 36, /* .jpg and .jpeg are one format, two spellings */
  counts: [5, 3, 2, 7, 5, 5, 5, 5],
  cpmYear: 1974,
  vfatYear: 1995,
  nameBudget: 8,
  extBudget: 3,
  longNameCeiling: 255,
  width: 1920,
  height: 1080,
  bytesPerPixel: 3,
}

/* ================================================================== */
/* A. THE FORMAT-FAMILY CENSUS — 8 families, 37 extensions              */
/* ================================================================== */
const cf72CENSUS: Array<[string, string[]]> = [
  ['documents', ['.txt', '.odt', '.docx', '.pdf', '.md']],
  ['spreadsheets', ['.ods', '.xlsx', '.csv']],
  ['presentations', ['.odp', '.pptx']],
  ['images', ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.bmp', '.webp']],
  ['audio', ['.mp3', '.wav', '.flac', '.aac', '.ogg']],
  ['video', ['.mp4', '.mkv', '.avi', '.mov', '.webm']],
  ['archives', ['.zip', '.rar', '.7z', '.tar', '.gz']],
  ['data and code', ['.json', '.xml', '.html', '.py', '.js']],
]
{
  const byName = (n: string): string[] => (cf72CENSUS.find((f) => f[0] === n) ?? ['', []])[1]
  ok('A1 the documents family is exactly the 5 pinned members [.txt, .odt, .docx, .pdf, .md]',
    JSON.stringify(byName('documents')) === JSON.stringify(['.txt', '.odt', '.docx', '.pdf', '.md']), JSON.stringify(byName('documents')))
  ok('A2 the spreadsheets family is exactly the 3 pinned members [.ods, .xlsx, .csv]',
    JSON.stringify(byName('spreadsheets')) === JSON.stringify(['.ods', '.xlsx', '.csv']), JSON.stringify(byName('spreadsheets')))
  ok('A3 the presentations family is exactly the 2 pinned members [.odp, .pptx]',
    JSON.stringify(byName('presentations')) === JSON.stringify(['.odp', '.pptx']), JSON.stringify(byName('presentations')))
  ok('A4 the images family is exactly the 7 pinned members [.png, .jpg, .jpeg, .gif, .svg, .bmp, .webp]',
    JSON.stringify(byName('images')) === JSON.stringify(['.png', '.jpg', '.jpeg', '.gif', '.svg', '.bmp', '.webp']), JSON.stringify(byName('images')))
  ok('A5 the audio family is exactly the 5 pinned members [.mp3, .wav, .flac, .aac, .ogg]',
    JSON.stringify(byName('audio')) === JSON.stringify(['.mp3', '.wav', '.flac', '.aac', '.ogg']), JSON.stringify(byName('audio')))
  ok('A6 the video family is exactly the 5 pinned members [.mp4, .mkv, .avi, .mov, .webm]',
    JSON.stringify(byName('video')) === JSON.stringify(['.mp4', '.mkv', '.avi', '.mov', '.webm']), JSON.stringify(byName('video')))
  ok('A7 the archives family is exactly the 5 pinned members [.zip, .rar, .7z, .tar, .gz]',
    JSON.stringify(byName('archives')) === JSON.stringify(['.zip', '.rar', '.7z', '.tar', '.gz']), JSON.stringify(byName('archives')))
  ok('A8 the data-and-code family is exactly the 5 pinned members [.json, .xml, .html, .py, .js]',
    JSON.stringify(byName('data and code')) === JSON.stringify(['.json', '.xml', '.html', '.py', '.js']), JSON.stringify(byName('data and code')))
  ok('A9 the census holds exactly 8 families', cf72CENSUS.length === PIN.families, String(cf72CENSUS.length))
  const flat = cf72CENSUS.flatMap((f) => f[1])
  ok('A10 the census total is exactly 37 extensions (brute sum)', flat.length === PIN.totalExtensions, String(flat.length))
  ok('A11 the 37 extensions are pairwise distinct (no extension sits in two families)',
    new Set(flat).size === flat.length, `unique=${new Set(flat).size}`)
  ok('A12 the per-family counts are exactly 5/3/2/7/5/5/5/5 in census order',
    JSON.stringify(cf72CENSUS.map((f) => f[1].length)) === JSON.stringify(PIN.counts), cf72CENSUS.map((f) => f[1].length).join(','))
  const largest = cf72CENSUS.reduce((a, b) => (b[1].length > a[1].length ? b : a))
  ok('A13 images (7 members) is strictly the largest family', largest[0] === 'images' && largest[1].length === 7, `${largest[0]}=${largest[1].length}`)
  ok('A14 .jpg and .jpeg both sit in images — the same format, two spellings — so 37 extensions name 36 distinct formats',
    byName('images').includes('.jpg') && byName('images').includes('.jpeg') && flat.length - 1 === PIN.distinctFormats, String(flat.length - 1))
}

/* ================================================================== */
/* B. THE MAGIC-NUMBER BANK — signature bytes, hex strings, ASCII       */
/* ================================================================== */
const cf72SIG: Record<string, number[]> = {
  PNG: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
  JPEG: [0xff, 0xd8, 0xff],
  PDF: [0x25, 0x50, 0x44, 0x46],
  ZIP: [0x50, 0x4b, 0x03, 0x04],
  GIF: [0x47, 0x49, 0x46, 0x38],
  EXE: [0x4d, 0x5a],
  ID3: [0x49, 0x44, 0x33],
}
const cf72hex = (bytes: number[]): string => bytes.map((b) => b.toString(16).toUpperCase().padStart(2, '0')).join(' ')
const cf72ascii = (bytes: number[]): string => bytes.map((b) => String.fromCharCode(b)).join('')
{
  ok('B1 the PNG signature is exactly 8 bytes [89, 50, 4E, 47, 0D, 0A, 1A, 0A]',
    JSON.stringify(cf72SIG.PNG) === JSON.stringify([137, 80, 78, 71, 13, 10, 26, 10]) && cf72SIG.PNG.length === 8, JSON.stringify(cf72SIG.PNG))
  ok('B2 the PNG hex form prints exactly "89 50 4E 47 0D 0A 1A 0A"',
    cf72hex(cf72SIG.PNG) === '89 50 4E 47 0D 0A 1A 0A', cf72hex(cf72SIG.PNG))
  ok('B3 the readable middle of the PNG signature spells "PNG" (bytes 50 4E 47 at indices 1..3)',
    cf72ascii(cf72SIG.PNG.slice(1, 4)) === 'PNG', cf72ascii(cf72SIG.PNG.slice(1, 4)))
  ok('B4 the PNG signature carries the CR LF pair 0D 0A at indices 4-5 and Ctrl+Z 1A at index 6 — the transfer detectors',
    cf72SIG.PNG[4] === 0x0d && cf72SIG.PNG[5] === 0x0a && cf72SIG.PNG[6] === 0x1a, cf72hex(cf72SIG.PNG.slice(4, 7)))
  ok('B5 the PNG first byte 89 hex = 137 sits outside 7-bit ASCII (0..127) — deliberately',
    cf72SIG.PNG[0] === 0x89 && cf72SIG.PNG[0] > 127, String(cf72SIG.PNG[0]))
  ok('B6 the JPEG signature is 3 bytes printing "FF D8 FF"',
    cf72SIG.JPEG.length === 3 && cf72hex(cf72SIG.JPEG) === 'FF D8 FF', cf72hex(cf72SIG.JPEG))
  ok('B7 the PDF signature is 4 bytes printing "25 50 44 46" and decodes to "%PDF"',
    cf72SIG.PDF.length === 4 && cf72hex(cf72SIG.PDF) === '25 50 44 46' && cf72ascii(cf72SIG.PDF) === '%PDF', cf72ascii(cf72SIG.PDF))
  ok('B8 the ZIP signature is 4 bytes printing "50 4B 03 04" and its first two bytes spell "PK"',
    cf72SIG.ZIP.length === 4 && cf72hex(cf72SIG.ZIP) === '50 4B 03 04' && cf72ascii(cf72SIG.ZIP.slice(0, 2)) === 'PK', cf72ascii(cf72SIG.ZIP.slice(0, 2)))
  ok('B9 the GIF signature is 4 bytes printing "47 49 46 38" and decodes to "GIF8"',
    cf72SIG.GIF.length === 4 && cf72hex(cf72SIG.GIF) === '47 49 46 38' && cf72ascii(cf72SIG.GIF) === 'GIF8', cf72ascii(cf72SIG.GIF))
  ok('B10 the Windows EXE signature is 2 bytes printing "4D 5A" and spells "MZ"',
    cf72SIG.EXE.length === 2 && cf72hex(cf72SIG.EXE) === '4D 5A' && cf72ascii(cf72SIG.EXE) === 'MZ', cf72ascii(cf72SIG.EXE))
  ok('B11 an MP3 carrying an ID3 tag starts with 3 bytes printing "49 44 33" spelling "ID3"',
    cf72SIG.ID3.length === 3 && cf72hex(cf72SIG.ID3) === '49 44 33' && cf72ascii(cf72SIG.ID3) === 'ID3', cf72ascii(cf72SIG.ID3))
  const firsts = Object.values(cf72SIG).map((b) => b[0])
  ok('B12 the seven pinned first bytes (89, FF, 25, 50, 47, 4D, 49) are pairwise distinct — one byte mostly decides the sniff',
    new Set(firsts).size === firsts.length && firsts.length === 7, firsts.map((b) => b.toString(16).toUpperCase()).join(' '))
}

/* ================================================================== */
/* C. THE RLE WITNESS — run-length encoding, honest both ways           */
/* ================================================================== */
function cf72rle(s: string): string {
  const out: string[] = []
  let i = 0
  while (i < s.length) {
    let j = i
    while (j < s.length && s[j] === s[i]) j++
    out.push(String(j - i) + s[i])
    i = j
  }
  return out.join('')
}
function cf72unrle(s: string): string {
  let out = ''
  for (const m of s.matchAll(/(\d+)(\D)/g)) out += m[2].repeat(parseInt(m[1], 10))
  return out
}
{
  const twelve = 'A'.repeat(12)
  const ab = 'ABABABAB'
  const enc12 = cf72rle(twelve)
  const encAB = cf72rle(ab)
  ok('C1 the encoder is honest on 12 A\'s: AAAAAAAAAAAA -> "12A"', enc12 === '12A', enc12)
  ok('C2 the pair "12A" is 3 bytes (two digits + one symbol)', enc12.length === 3, String(enc12.length))
  ok('C3 the compression ratio is 12:3 = 4:1', twelve.length / enc12.length === 4, String(twelve.length / enc12.length))
  ok('C4 the bytes saved are 12 - 3 = 9', twelve.length - enc12.length === 9, String(twelve.length - enc12.length))
  ok('C5 the saving fraction is 9/12 = 75% exactly', ((12 - 3) / 12) * 100 === 75, String(((12 - 3) / 12) * 100))
  ok('C6 the honest failure: ABABABAB encodes to "1A1B1A1B1A1B1A1B"', encAB === '1A1B1A1B1A1B1A1B', encAB)
  ok('C7 that failure is 16 bytes against 8 original', encAB.length === 16 && ab.length === 8, `${ab.length} -> ${encAB.length}`)
  ok('C8 the expansion factor is 16/8 = 2 — a 2x blow-up', encAB.length / ab.length === 2, String(encAB.length / ab.length))
  const witnesses = [twelve, ab, 'B'.repeat(16), 'AAAAAABBBB']
  ok('C9 the round trip decode(encode(x)) = x holds for every witness',
    witnesses.every((w) => cf72unrle(cf72rle(w)) === w), witnesses.map((w) => cf72unrle(cf72rle(w)) === w).join(','))
  ok('C10 decoding "6A4B" yields AAAAAABBBB — 10 bytes from 4', cf72unrle('6A4B') === 'AAAAAABBBB' && cf72unrle('6A4B').length === 10, cf72unrle('6A4B'))
}

/* ================================================================== */
/* D. THE RAW-BITMAP WITNESS — 1920 x 1080 x 3 and its two unit readings */
/* ================================================================== */
{
  const px = PIN.width * PIN.height
  const bytes = px * PIN.bytesPerPixel
  const mib = bytes / 1048576
  const mb = bytes / 1000000
  ok('D1 1920 x 1080 = 2,073,600 pixels', px === 2073600, String(px))
  ok('D2 at 3 bytes (RGB) a pixel, the raw file is 6,220,800 bytes', bytes === 6220800, String(bytes))
  ok('D3 the binary reading: 6,220,800 / 1,048,576 = 5.93 MiB to two decimals', mib.toFixed(2) === '5.93', mib.toFixed(2))
  ok('D4 the decimal reading: 6,220,800 / 1,000,000 = 6.22 MB to two decimals', mb.toFixed(2) === '6.22', mb.toFixed(2))
  ok('D5 the two readings genuinely differ (5.93 MiB is not 6.22 MB) — name the unit', mib.toFixed(2) !== mb.toFixed(2), `${mib.toFixed(2)} vs ${mb.toFixed(2)}`)
  ok('D6 in bits the same file is 6,220,800 x 8 = 49,766,400 bits (the quiz distractor)', bytes * 8 === 49766400, String(bytes * 8))
  const px2 = 800 * 600
  const b2 = px2 * 3
  ok('D7 exercise witness: 800 x 600 x 3 = 1,440,000 bytes = 1.44 MB decimal = 1.37 MiB binary',
    px2 === 480000 && b2 === 1440000 && (b2 / 1000000).toFixed(2) === '1.44' && (b2 / 1048576).toFixed(2) === '1.37',
    `${b2} = ${(b2 / 1000000).toFixed(2)} MB = ${(b2 / 1048576).toFixed(2)} MiB`)
  const px3 = 640 * 480
  const b3 = px3 * 3
  ok('D8 exercise witness: 640 x 480 x 3 = 921,600 bytes = 0.88 MiB to two decimals',
    px3 === 307200 && b3 === 921600 && (b3 / 1048576).toFixed(2) === '0.88', `${b3} = ${(b3 / 1048576).toFixed(2)} MiB`)
}

/* ================================================================== */
/* E. THE HISTORY LADDER — CP/M 1974, 8+3, VFAT 1995, 255               */
/* ================================================================== */
{
  const specimen = 'Q3BUDGET.XLS'
  const parts = specimen.split('.')
  ok('E1 CP/M is pinned to 1974', PIN.cpmYear === 1974, String(PIN.cpmYear))
  ok('E2 the 8+3 budget: 8 name characters + 3 extension characters + 1 dot = 12 characters maximum',
    PIN.nameBudget + PIN.extBudget + 1 === 12, String(PIN.nameBudget + PIN.extBudget + 1))
  ok('E3 the specimen "Q3BUDGET.XLS" is a legal 8+3 name (8 before the dot, 3 after)',
    parts[0].length === 8 && parts[1].length === 3, `${parts[0].length}+${parts[1].length}`)
  ok('E4 VFAT long names arrive with Windows 95 — pinned 1995', PIN.vfatYear === 1995, String(PIN.vfatYear))
  ok('E5 1995 - 1974 = 21 years between the two pins', PIN.vfatYear - PIN.cpmYear === 21, String(PIN.vfatYear - PIN.cpmYear))
  ok('E6 the modern long-name ceiling is 255 characters', PIN.longNameCeiling === 255, String(PIN.longNameCeiling))
  ok('E7 floor(255/12) = 21 — the same 21 again, by coincidence noted honestly',
    Math.floor(PIN.longNameCeiling / 12) === 21, String(Math.floor(PIN.longNameCeiling / 12)))
}

/* ================================================================== */
/* F. THE DOUBLE-EXTENSION TRICK — invoice.pdf.exe                      */
/* ================================================================== */
{
  const trick = 'invoice.pdf.exe'
  const dots = (trick.match(/\./g) ?? []).length
  const ext = trick.slice(trick.lastIndexOf('.') + 1)
  const display = trick.slice(0, trick.lastIndexOf('.'))
  ok('F1 "invoice.pdf.exe" contains exactly 2 dots', dots === 2, String(dots))
  ok('F2 the extension is the part after the FINAL dot: "exe"', ext === 'exe', ext)
  ok('F3 with known extensions hidden the name displays as "invoice.pdf" — 11 characters',
    display === 'invoice.pdf' && display.length === 11, `${display} (${display.length})`)
  ok('F4 the launch follows "exe" — an executable — while the cosmetic "pdf" is only bait inside the base name',
    ext === 'exe' && trick.includes('.pdf') && !trick.endsWith('.pdf'), ext)
  const hello = 'Hello'
  const helloHex = cf72hex([...hello].map((ch) => ch.charCodeAt(0)))
  ok('F5 the FIG-B text strip "Hello" reads as bytes 48 65 6C 6C 6F — every byte a readable character code',
    helloHex === '48 65 6C 6C 6F' && hello.charCodeAt(0) === 0x48 && hello.charCodeAt(4) === 0x6f, helloHex)
}

/* ================================================================== */
/* G. THE OFFICE-IS-ZIP STORY — six extensions, one signature           */
/* ================================================================== */
{
  const ooxml = ['.docx', '.xlsx', '.pptx']
  const odf = ['.odt', '.ods', '.odp']
  const all = [...ooxml, ...odf]
  const byName = (n: string): string[] => (cf72CENSUS.find((f) => f[0] === n) ?? ['', []])[1]
  ok('G1 the OOXML trio is exactly [.docx, .xlsx, .pptx] — 3 extensions',
    JSON.stringify(ooxml) === JSON.stringify(['.docx', '.xlsx', '.pptx']) && ooxml.length === 3, JSON.stringify(ooxml))
  ok('G2 the ODF trio is exactly [.odt, .ods, .odp] — 3 extensions',
    JSON.stringify(odf) === JSON.stringify(['.odt', '.ods', '.odp']) && odf.length === 3, JSON.stringify(odf))
  ok('G3 3 + 3 = 6 extensions that ALL sniff as PK', all.length === 6, String(all.length))
  ok('G4 all 6 are census members: docx/odt in documents, xlsx/ods in spreadsheets, pptx/odp in presentations',
    byName('documents').includes('.docx') && byName('documents').includes('.odt')
    && byName('spreadsheets').includes('.xlsx') && byName('spreadsheets').includes('.ods')
    && byName('presentations').includes('.pptx') && byName('presentations').includes('.odp'))
  ok('G5 ZIP\'s first two bytes 50 4B spell "PK" — the initials the office family shares',
    cf72ascii(cf72SIG.ZIP.slice(0, 2)) === 'PK', cf72ascii(cf72SIG.ZIP.slice(0, 2)))
}

/* ================================================================== */
/* H. QUIZ + EXERCISE PINS                                              */
/* ================================================================== */
{
  const key = PIN.quizKey
  ok('H1 the quiz key [0, 4, 2, 1, 3] is a permutation of 0..4',
    JSON.stringify(key) === JSON.stringify([0, 4, 2, 1, 3]) && new Set(key).size === 5 && key.every((k) => k >= 0 && k <= 4), key.join(','))
  ok('H2 "A" is character 65 = 0x41, and one byte is 8 bits',
    'A'.charCodeAt(0) === 65 && 'A'.charCodeAt(0) === 0x41, String('A'.charCodeAt(0)))
  const enc16 = cf72rle('B'.repeat(16))
  const save16 = (16 - enc16.length) / 16
  ok('H3 exercise RLE run: 16 B\'s encode to "16B" (3 bytes), saving 13 bytes = 81.25%',
    enc16 === '16B' && enc16.length === 3 && 16 - enc16.length === 13 && save16 * 100 === 81.25,
    `${enc16} saving ${save16 * 100}%`)
  ok('H4 quiz distractor arithmetic: 2,073,600 is the pixel count (pre- x3); 6,220,800 the byte count; 49,766,400 the bit count',
    1920 * 1080 === 2073600 && 2073600 * 3 === 6220800 && 6220800 * 8 === 49766400)
  ok('H5 the compression-saving formula (o - c)/o x 100 pins at 75% and 81.25% on both witnesses',
    ((12 - 3) / 12) * 100 === 75 && ((16 - 3) / 16) * 100 === 81.25, `${(((12 - 3) / 12) * 100).toFixed(2)} / ${(((16 - 3) / 16) * 100).toFixed(2)}`)
}

/* ================================================================== */
/* PIN SECTION — re-reads the shipped part (skipped until it exists)    */
/* ================================================================== */
let lesson: Lesson | null = null
try {
  const mod = await import('./part-cf72')
  lesson = (mod.lesson72 as Lesson) ?? null
} catch {
  console.log('  (part-cf72.ts not yet shipped — pin block skipped; engine-only tally)')
}

if (lesson) {
  console.log('== J. PIN SECTION: audit the shipped part ==')
  ok('J1 the part loads and exports lesson72', true)

  /* header fields */
  ok('J2 id/number/title are verbatim per spec',
    lesson.id === 'cf-file-formats-the-extension-contracts' && lesson.number === '7.2' && lesson.title === 'File Formats: the Extension Contracts',
    `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  ok('J3 prerequisites and sources are exact',
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['cf-file-management-files-folders-and-the-desktop-metaphor'])
    && JSON.stringify(lesson.sources) === JSON.stringify(['cs-cf-web-ground-ch07']),
    `${JSON.stringify(lesson.prerequisites)} / ${JSON.stringify(lesson.sources)}`)
  ok('J4 concepts 5-8, objectives 5-6 each opening "By the end"',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8
    && (lesson.objectives?.length ?? 0) >= 5 && (lesson.objectives?.length ?? 0) <= 6
    && lesson.objectives!.every((o) => o.startsWith('By the end')),
    `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  ok('J5 the honest word floor: countLessonWords >= 7,000', countLessonWords(lesson) >= 7000, String(countLessonWords(lesson)))
  ok('J5b the hard gate floor: countLessonWords >= 6,000', countLessonWords(lesson) >= 6000, String(countLessonWords(lesson)))
  ok('J5c no words field is set (the registry computes the honest count)', !('words' in lesson))

  /* quiz */
  const quizBlocks = lesson.blocks.filter((b) => b.kind === 'quiz') as Array<{ kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }>
  ok('J6 exactly one quiz block with exactly 5 items',
    quizBlocks.length === 1 && quizBlocks[0].items.length === 5, `blocks=${quizBlocks.length}, items=${quizBlocks[0]?.items.length}`)
  if (quizBlocks.length === 1) {
    const q = quizBlocks[0]
    ok('J6b the quiz key is exactly [0, 4, 2, 1, 3]',
      JSON.stringify(q.items.map((i) => i.answer)) === JSON.stringify(PIN.quizKey), q.items.map((i) => i.answer).join(','))
    const optCounts = [4, 5, 4, 4, 4]
    ok('J6c the option census is [4,5,4,4,4]: item 2 has 5 options, the rest 4, every answer index is in range',
      q.items.every((it, i) => it.options.length === optCounts[i] && it.answer < it.options.length && it.options.every((o) => o.trim().length > 0)),
      q.items.map((i) => i.options.length).join(','))
    const tokens = ['.exe', '6,220,800 bytes', '12A', 'ZIP', 'JPEG']
    q.items.forEach((it, idx) => {
      ok(`J6d quiz item ${idx + 1}: the correct option carries "${tokens[idx]}"`, (it.options[it.answer] ?? '').includes(tokens[idx]), it.options[it.answer])
    })
    ok('J6e every explain is a full why-they-fail audit (>= 100 chars)',
      q.items.every((i) => i.explain.length >= 100), q.items.map((i) => i.explain.length).join(','))
    ok('J6f quiz questions, options and explains stay plain (no $, no backslash)',
      q.items.every((i) => !i.q.includes('$') && !i.q.includes('\\') && !i.explain.includes('\\') && i.options.every((o) => !o.includes('$') && !o.includes('\\'))))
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
    && ['file format', 'extension', 'plain text', 'binary', 'lossless', 'lossy', 'compression', 'run-length encoding', 'magic number', 'signature', 'archive', 'container'].every((t) => termsB.some((b) => b.items.some((i) => i.term === t)))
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
  const src = await Bun.file(import.meta.dir + '/part-cf72.ts').text()
  ok('J19 the part source exports lesson72, keeps the palette const named c72 with font f72, and every helper is cf72-prefixed',
    src.includes('export const lesson72') && src.includes('const c72 = {') && src.includes("const f72 =")
    && !/(?:^|\n)\s*function (?!cf72)/.test(src))
  ok('J20 the part source carries no blue/indigo/sky hex anywhere',
    !['#3b82f6', '#6366f1', '#818cf8', '#2563eb', '#1e40af', '#1e3a8a', '#0ea5e9', '#60a5fa', '#4f46e5', '#93c5fd'].some((h) => src.toLowerCase().includes(h)))

  /* the pinned tokens must appear in the shipped PROSE (svg excluded) */
  const allProse = prose.join(' ')
  const tokensCensus = ['8 families', '37 extensions', 'documents', 'spreadsheets', 'presentations', 'images', 'audio', 'video', 'archives', 'data and code', '.odt', '.ods', '.odp', '.docx', '.xlsx', '.pptx', '.jpg', '.jpeg', '.webp', '.7z', '.tar', '.gz']
  ok('J21 the census tokens all appear in the prose', tokensCensus.every((t) => allProse.includes(t)),
    tokensCensus.filter((t) => !allProse.includes(t)).join(' | '))
  const tokensNum = ['1974', '1995', '255', '8+3', '37', '12A', '4:1', '75%', 'ABABABAB', '1A1B1A1B1A1B1A1B', '6,220,800', '5.93', '6.22', '1920', '1080', '50 4B', '89 50 4E 47', 'FF D8 FF', '25 50 44 46', '47 49 46 38', '4D 5A', '49 44 33', 'invoice.pdf.exe', 'T1036.007', '81.25%', '1,440,000', '49,766,400', 'Q3BUDGET.XLS']
  ok('J22 the pinned-number tokens all appear in the prose', tokensNum.every((t) => allProse.includes(t)),
    tokensNum.filter((t) => !allProse.includes(t)).join(' | '))
  const tokensStory = ['MITRE ATT&CK', 'OpenDocument', 'generation loss', 'run-length', 'CP/M', 'VFAT', 'Notepad', 'PK', 'MZ', 'ID3', 'GIF8', '%PDF']
  ok('J23 the story tokens all appear in the prose', tokensStory.every((t) => allProse.includes(t)),
    tokensStory.filter((t) => !allProse.includes(t)).join(' | '))
  const tokensDoors = ['Operating Systems', 'Cybersecurity', 'Computer Networks']
  ok('J24 the doorstep books are named in the prose',
    tokensDoors.every((t) => allProse.includes(t)),
    tokensDoors.filter((t) => !allProse.includes(t)).join(' | '))

  /* summary witnesses for the run report */
  const wcN = countLessonWords(lesson)
  const keyN = quizBlocks.length === 1 ? quizBlocks[0].items.map((i) => i.answer).join(',') : '-'
  const qN = exBlocks.length === 1 ? exBlocks[0].sets.flatMap((s) => s.questions).length : 0
  console.log(`[SUMMARY] words=${wcN} | bodyFigs=${bodyFigs} | solFigs=${solFigs} | quizKey=[${keyN}] | exercises=${qN} | illustrations=${examples}`)
}

/* ------------------------------------------------------------------ */
console.log(`V-CF72: ${P}/${P + F} GREEN`)
if (F > 0) {
  fails.forEach((f) => console.log('  RED: ' + f))
  process.exit(1)
}
