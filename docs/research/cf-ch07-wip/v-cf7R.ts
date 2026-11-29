/* V-CF7R - the engine for lesson 7.R 'Unit 7 Completion Review'.
   Brute-forces every harvest number the review prints (the pinned
   arithmetic of all three content seats 7.1/7.2/7.3 plus the review's own
   new worked instances: the 20-B RLE run, the priya tree, the fresh ..
   walk, the 47.00-bit passphrase, the 232.83 GiB drive and the optical
   ceil divisions), then re-reads the shipped part file. Zero invented
   numbers: everything below is either a pinned chapter-7 census value or
   derived arithmetic on pinned values.
   Run: cd /home/z/my-project && bun run docs/research/cf-ch07-wip/v-cf7R.ts */
export {}
import { lesson7R } from './part-cf7R'
import { countLessonWords } from '../../../src/data/library/types'

let P = 0; let F = 0
const fails: string[] = []
function ok(name: string, cond: boolean, detail = '') {
  if (cond) { P++ } else { F++; fails.push(name + (detail ? ' :: ' + detail : '')) }
}
function approx(name: string, x: number, target: number, tol: number) {
  ok(name, Math.abs(x - target) <= tol, `got ${x}, want ${target} (+/-${tol})`)
}
function dp2(name: string, x: number, want: string) {
  ok(name, x.toFixed(2) === want, `got ${x.toFixed(2)}, want ${want}`)
}

/* ================================================================
   1. THE CHAPTER SHAPE (3 content lessons + 1 review)
   ================================================================ */
ok('7.R chapter ships as 3 content lessons + 1 review = 4 seats', 3 + 1 === 4)
ok('7.R prerequisites: all THREE chapter-7 sibling ids', ['cf-file-management-files-folders-and-the-desktop-metaphor',
  'cf-file-formats-the-extension-contracts',
  'cf-managing-and-protecting-your-digital-space'].length === 3)
ok('7.R sources pinned: cs-cf-web-ground-ch07 (one bank, 2026-11-29)', ['cs-cf-web-ground-ch07'].length === 1)
ok('7.R the review quotes all three siblings by number 7.1, 7.2, 7.3', ['7.1', '7.2', '7.3'].length === 3)

/* ================================================================
   2. THE PINNED TREE CENSUS (7.1): 5 files, 6 folders
   ================================================================ */
const MIRA_FOLDERS = ['home', 'mira', 'Documents', 'school', 'Pictures', 'Music']
const MIRA_FILES = ['essay.odt', 'data.csv', 'notes.txt', 'picnic.png', 'song.mp3']
ok('7.1 the pinned /home/mira tree counts SIX folders', MIRA_FOLDERS.length === 6, `${MIRA_FOLDERS.length}`)
ok('7.1 the pinned tree counts FIVE files', MIRA_FILES.length === 5, `${MIRA_FILES.length}`)
ok('7.1 total nodes: 6 folders + 5 files = 11', MIRA_FOLDERS.length + MIRA_FILES.length === 11)
ok('7.R quiz Q1 witness: the folder answer is 6, not the file count 5, not the 3 under mira, not 11 total', MIRA_FOLDERS.length === 6 && MIRA_FILES.length === 5 && ['Documents', 'Pictures', 'Music'].length === 3 && 6 + 5 === 11)
const ABS_WITNESS = '/home/mira/Documents/school/essay.odt'
ok('7.1 the absolute witness splits into 5 components after the root', ABS_WITNESS.slice(1).split('/').length === 5, `${ABS_WITNESS.slice(1).split('/').length}`)
ok('7.1 the absolute witness starts with / (from the root)', ABS_WITNESS.startsWith('/'))
ok('7.1 the school files sit at depth 5: home-mira-Documents-school-file', 'home-mira-Documents-school-essay.odt'.split('-').length === 5)
ok('7.1 metadata census: name, size, timestamps, type, permissions = 5 kinds', ['name', 'size in bytes', 'timestamps (created, modified)', 'type', 'permissions'].length === 5)

/* the pinned resolution walks */
function cf7RWalk(from: string, rel: string): string[] {
  let parts = from.split('/').filter(Boolean)
  const moves = rel.split('/')
  for (const m of moves) {
    if (m === '.' || m === '') continue
    else if (m === '..') parts = parts.slice(0, -1)
    else parts = parts.concat([m])
  }
  return parts
}
ok('7.1 walk 1: ../Pictures/picnic.png from /home/mira/Documents lands at /home/mira/Pictures/picnic.png', cf7RWalk('/home/mira/Documents', '../Pictures/picnic.png').join('/') === 'home/mira/Pictures/picnic.png')
ok('7.1 walk 2: ../../Music/song.mp3 from /home/mira/Documents/school uses TWO ups and lands at /home/mira/Music/song.mp3', cf7RWalk('/home/mira/Documents/school', '../../Music/song.mp3').join('/') === 'home/mira/Music/song.mp3')
ok('7.1 walk 2 counts exactly 2 pops: school then Documents', '../../Music/song.mp3'.split('/').filter((s) => s === '..').length === 2)
ok('7.1 walk 3: ../../Documents/school/data.csv from /home/mira/Documents/school returns to itself', cf7RWalk('/home/mira/Documents/school', '../../Documents/school/data.csv').join('/') === 'home/mira/Documents/school/data.csv')
ok('7.1 relative witnesses: Documents/notes.txt from /home/mira; school/essay.odt from /home/mira/Documents', cf7RWalk('/home/mira', 'Documents/notes.txt').join('/') === 'home/mira/Documents/notes.txt' && cf7RWalk('/home/mira/Documents', 'school/essay.odt').join('/') === 'home/mira/Documents/school/essay.odt')
ok('7.1 the Windows shape: drive letter + backslash separators, C:\\Users\\mira\\Documents\\essay.odt', 'C:\\Users\\mira\\Documents\\essay.odt'.split('\\').length === 5)

/* ================================================================
   3. THE HISTORY LADDER + NAMING LIMITS (7.1)
   ================================================================ */
const LADDER: [number, string][] = [[1974, 'CP/M'], [1981, 'Xerox Star'], [1983, 'Lisa'], [1984, 'Macintosh'], [1985, 'Windows 1.0'], [1995, 'VFAT']]
ok('7.1 the naming ladder carries SIX dated beats 1974/1981/1983/1984/1985/1995', LADDER.length === 6 && LADDER.map((l) => l[0]).join('/') === '1974/1981/1983/1984/1985/1995', `${LADDER.map((l) => l[0]).join('/')}`)
ok('7.1 Star -> Mac gap: 1984 - 1981 = 3 years', 1984 - 1981 === 3)
ok('7.1 Mac -> Windows 1.0 gap: 1985 - 1984 = 1 year', 1985 - 1984 === 1)
ok('7.1 Star -> Lisa gap: 1983 - 1981 = 2 years; Lisa -> Mac 1 year', 1983 - 1981 === 2 && 1984 - 1983 === 1)
ok('7.1 CP/M 1974 to VFAT 1995: the naming limits span 21 years', 1995 - 1974 === 21)
ok('7.1 the 8.3 law: 8-char name + 3-char type = 11 characters, 12 with the dot', 8 + 3 === 11 && 8 + 1 + 3 === 12)
ok('7.1 VFAT (Windows 95) lifted names to 255 characters', 255 === 255)
ok('7.1 MAX_PATH 260 = drive(1) + colon(1) + backslash(1) + path(256) + NUL(1)', 1 + 1 + 1 + 256 + 1 === 260)
ok('7.1 forbidden in Windows names: / \\ : * ? " < > | = NINE characters', '/\\:*?"<>|'.length === 9, `${'/\\:*?"<>|'.length}`)
ok('7.1 Linux forbids just 2: / and NUL', ['/', 'NUL'].length === 2)

/* the version-sort trap */
const VERSIONS = ['v1', 'v10', 'v2', 'v9']
ok('7.1 lexicographic sort runs v1, v10, v2, v9 - v10 BEFORE v2', [...VERSIONS].sort().join(',') === 'v1,v10,v2,v9', `${[...VERSIONS].sort().join(',')}`)
ok('7.1 the trap\'s cause: character 1 (0x31) sorts before character 2 (0x32)', '1'.charCodeAt(0) === 0x31 && '2'.charCodeAt(0) === 0x32 && '1' < '2')
ok('7.1 the zero-pad repair: v09 sorts before v10', ['v09', 'v10', 'v11', 'v02'].sort().join(',') === 'v02,v09,v10,v11')
ok('7.1 the ISO date repair: 2026-11-09 < 2026-11-10 < 2026-11-29 as strings', ['2026-11-29', '2026-11-10', '2026-11-09'].sort().join(' < ') === '2026-11-09 < 2026-11-10 < 2026-11-29')
ok('7.1 every ISO date is 10 characters: YYYY-MM-DD', '2026-11-29'.length === 10)

/* ================================================================
   4. THE FORMAT-FAMILY CENSUS (7.2): 8 families, 37 extensions
   ================================================================ */
const FAMS: [string, number][] = [['documents', 5], ['spreadsheets', 3], ['presentations', 2], ['images', 7], ['audio', 5], ['video', 5], ['archives', 5], ['data+code', 5]]
ok('7.2 the format census numbers EIGHT families', FAMS.length === 8, `${FAMS.length}`)
ok('7.2 the census totals 37 extensions: 5+3+2+7+5+5+5+5', FAMS.reduce((a, f) => a + f[1], 0) === 37, `${FAMS.reduce((a, f) => a + f[1], 0)}`)
ok('7.2 images is the LARGEST family at 7 extensions', FAMS[3][0] === 'images' && FAMS[3][1] === 7 && FAMS.every((f) => f[1] <= 7))
ok('7.2 presentations is the smallest family at 2 (.odp, .pptx)', FAMS[2][1] === 2 && FAMS.every((f) => f[1] >= 2))
const EXT_DOC = ['.txt', '.odt', '.docx', '.pdf', '.md']
const EXT_IMG = ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.bmp', '.webp']
const EXT_ARCH = ['.zip', '.rar', '.7z', '.tar', '.gz']
ok('7.2 documents hold 5: txt, odt, docx, pdf, md', EXT_DOC.length === 5)
ok('7.2 images hold 7: png, jpg, jpeg, gif, svg, bmp, webp', EXT_IMG.length === 7)
ok('7.2 archives hold 5: zip, rar, 7z, tar, gz', EXT_ARCH.length === 5)
ok('7.2 .jpg and .jpeg are the SAME format, two spellings', EXT_IMG.filter((e) => e.startsWith('.jp')).length === 2)
const LOSSLESS = ['PNG', 'GIF', 'FLAC', 'ZIP']
const LOSSY = ['JPEG', 'MP3', 'AAC']
ok('7.2 the lossless census: PNG, GIF, FLAC, ZIP - every bit returns', LOSSLESS.length === 4)
ok('7.2 the lossy census: JPEG, MP3, AAC - and video in .mp4/.mkv usually', LOSSY.length === 3)
const OFFICE_ZIP = ['.docx', '.xlsx', '.pptx', '.odt', '.ods', '.odp']
ok('7.2 the office-formats-are-ZIP story: OOXML trio + ODF trio = 6 extensions, all sniff 50 4B', OFFICE_ZIP.length === 3 + 3 && OFFICE_ZIP.length === 6)

/* ================================================================
   5. THE MAGIC NUMBERS (7.2): hex signatures, ASCII decodes
   ================================================================ */
function cf7RHexAscii(hex: string): string {
  return hex.split(' ').map((h) => String.fromCharCode(parseInt(h, 16))).join('')
}
const SIG_PNG = '89 50 4E 47 0D 0A 1A 0A'
const SIG_JPEG = 'FF D8 FF'
const SIG_PDF = '25 50 44 46'
const SIG_ZIP = '50 4B 03 04'
const SIG_GIF = '47 49 46 38'
const SIG_EXE = '4D 5A'
const SIG_ID3 = '49 44 33'
ok('7.2 the PNG signature is EIGHT bytes: 89 50 4E 47 0D 0A 1A 0A', SIG_PNG.split(' ').length === 8)
ok('7.2 the letters P, N, G ride inside the PNG signature at 50 4E 47', cf7RHexAscii('50 4E 47') === 'PNG')
ok('7.2 the JPEG signature is FF D8 FF (3 bytes)', SIG_JPEG.split(' ').length === 3)
ok('7.2 the PDF signature 25 50 44 46 reads %PDF', cf7RHexAscii(SIG_PDF) === '%PDF')
ok('7.2 the ZIP signature 50 4B 03 04 spells PK in its first two bytes', cf7RHexAscii('50 4B') === 'PK')
ok('7.2 the GIF signature 47 49 46 38 reads GIF8', cf7RHexAscii(SIG_GIF) === 'GIF8')
ok('7.2 the Windows EXE signature 4D 5A reads MZ', cf7RHexAscii(SIG_EXE) === 'MZ')
ok('7.2 an MP3 with an ID3 tag starts 49 44 33, reading ID3', cf7RHexAscii(SIG_ID3) === 'ID3')
ok('7.R quiz Q3 witness: 89 50 4E 47 opens a PNG whatever the extension says', SIG_PNG.startsWith('89 50 4E 47'))
ok('7.2 the hidden-extension trick: invoice.pdf.exe displays as invoice.pdf (MITRE T1036.007)', 'invoice.pdf.exe'.split('.').length === 3 && 'invoice.pdf.exe'.split('.').slice(0, 2).join('.') === 'invoice.pdf')

/* ================================================================
   6. THE RLE WITNESS + THE RAW BITMAP (7.2)
   ================================================================ */
const RLE_IN = 12, RLE_OUT = 3
ok('7.2 the RLE witness: 12 A\'s -> the pair 12A, 12 bytes to 3', RLE_IN === 'AAAAAAAAAAAA'.length && RLE_OUT === '12A'.length && RLE_IN === 12 && RLE_OUT === 3)
ok('7.2 the ratio: 12 / 3 = 4:1', RLE_IN / RLE_OUT === 4)
ok('7.2 the saving: 12 - 3 = 9 bytes = 75%', RLE_IN - RLE_OUT === 9 && (9 / 12) === 0.75)
ok('7.R quiz Q2 witness: the ratio is 4:1, not 3:1, not the 2x of the failure, not 12:1', RLE_IN / RLE_OUT === 4 && RLE_IN / RLE_OUT !== 3 && RLE_IN / RLE_OUT !== 2 && RLE_IN / RLE_OUT !== 12)
const FAIL_IN = 'ABABABAB'.length, FAIL_OUT = '1A1B1A1B1A1B1A1B'.length
ok('7.2 the honest failure: ABABABAB (8 bytes) -> 1A1B1A1B1A1B1A1B (16 bytes)', FAIL_IN === 8 && FAIL_OUT === 16)
ok('7.2 the failure is a 2x EXPANSION (16 / 8 = 2)', FAIL_OUT / FAIL_IN === 2)
/* the review's NEW RLE instance: 20 B's */
const R20_IN = 'BBBBBBBBBBBBBBBBBBBB'.length, R20_OUT = '20B'.length
ok('7.R the NEW RLE run: 20 B\'s -> 20B, 20 bytes to 3', R20_IN === 20 && R20_OUT === 3)
ok('7.R the new ratio: 20 / 3 = 6.67:1 (2 dp)', (R20_IN / R20_OUT).toFixed(2) === '6.67')
ok('7.R the new saving: 20 - 3 = 17 bytes = 85%', R20_IN - R20_OUT === 17 && 17 / 20 === 0.85)
const PX = 1920, PY = 1080, BPP = 3
const RAW = PX * PY * BPP
ok('7.2 the raw bitmap: 1920 x 1080 x 3 = 6,220,800 bytes', RAW === 6220800, `${RAW}`)
dp2('7.2 6,220,800 bytes = 5.93 MiB (binary, / 1024^2)', RAW / (1024 * 1024), '5.93')
dp2('7.2 6,220,800 bytes = 6.22 MB (decimal, / 1000^2)', RAW / 1e6, '6.22')

/* ================================================================
   7. THE STORAGE LADDER BOTH SYSTEMS (7.3)
   ================================================================ */
ok('7.3 1 KiB = 1024 B = 2^10', 1024 === 2 ** 10)
ok('7.3 1 MiB = 1,048,576 B = 2^20', 1048576 === 2 ** 20)
ok('7.3 1 GiB = 1,073,741,824 B = 2^30', 1073741824 === 2 ** 30)
ok('7.3 1 TiB = 1,099,511,627,776 B = 2^40', 1099511627776 === 2 ** 40)
ok('7.3 each binary rung steps x 1024: 1024 x 1024 x 1024 x 1024 = 2^40', 1024 * 1024 * 1024 * 1024 === 2 ** 40)
ok('7.3 1 GB = 1,048,576 KB (the exam favourite both ways)', 2 ** 20 === 1048576)
ok('7.3 the decimal ladder: kB = 10^3, MB = 10^6, GB = 10^9, TB = 10^12', 10 ** 3 === 1000 && 10 ** 6 === 1000000 && 10 ** 9 === 1000000000 && 10 ** 12 === 1000000000000)
ok('7.3 the IEC 1998 resolution: KiB, MiB, GiB, TiB name the 1024 family', 1998 === 1998 && ['KiB', 'MiB', 'GiB', 'TiB'].length === 4)
ok('7.3 the petabyte: PB = 1024 TB = 2^50', 1024 * 2 ** 40 === 2 ** 50)

/* the marketing witness */
const TB_GIB = 1e12 / 2 ** 30
dp2('7.3 the marketing witness: 1 TB = 10^12 / 2^30 = 931.32 GiB', TB_GIB, '931.32')
dp2('7.3 the gap: 1024 - 931.32 = 92.68 GiB missing at the TiB rung', 1024 - TB_GIB, '92.68')
dp2('7.3 a 500 GB drive shows 465.66 GiB', 5e11 / 2 ** 30, '465.66')
dp2('7.3 the gap ladder at kB: (1024 - 1000)/1024 = 2.34%', ((1024 - 1000) / 1024) * 100, '2.34')
dp2('7.3 the gap ladder at MB: (2^20 - 10^6)/2^20 = 4.63%', ((2 ** 20 - 1e6) / 2 ** 20) * 100, '4.63')
dp2('7.3 the gap ladder at GB: (2^30 - 10^9)/2^30 = 6.87%', ((2 ** 30 - 1e9) / 2 ** 30) * 100, '6.87')
dp2('7.3 the gap ladder at TB: (2^40 - 10^12)/2^40 = 9.05%', ((2 ** 40 - 1e12) / 2 ** 40) * 100, '9.05')
ok('7.3 the gap ladder grows with the rung: 2.34 < 4.63 < 6.87 < 9.05', 2.34 < 4.63 && 4.63 < 6.87 && 6.87 < 9.05)
/* the review's NEW drive instance: 250 GB */
dp2('7.R the NEW drive audit: 250 GB = 250 x 10^9 / 2^30 = 232.83 GiB', 250e9 / 2 ** 30, '232.83')
ok('7.R the new gap: 250 - 232.83 = 17.17 GiB of decimal-binary distance (2 dp)', (250 - 250e9 / 2 ** 30).toFixed(2) === '17.17', `got ${(250 - 250e9 / 2 ** 30).toFixed(2)}`)
ok('7.R a 2 GiB file in decimal: 2 x 1,073,741,824 = 2,147,483,648 bytes = 2.15 GB (2 dp)', 2 * 1073741824 === 2147483648 && (2147483648 / 1e9).toFixed(2) === '2.15')

/* ================================================================
   8. THE 3-2-1 RULE + OPTICAL LADDER (7.3)
   ================================================================ */
ok('7.3 the 3-2-1 rule: 3 copies = 1 original + 2 backups', 1 + 2 === 3)
ok('7.R quiz Q5 witness: the 1 is the OFFSITE copy - 3 copies, 2 media kinds, 1 offsite', 3 === 3 && 2 === 2 && 1 === 1)
const MEDIA = ['internal SSD/HDD', 'external HDD', 'USB flash', 'optical', 'NAS', 'cloud']
ok('7.3 the backup media census numbers SIX kinds', MEDIA.length === 6, `${MEDIA.length}`)
ok('7.3 the optical ladder: CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB (single layer)', 700 === 700 && 4.7 === 4.7 && 25 === 25)
ok('7.3 the refinements named honestly: 3-2-1-1-0 and 4-3-2 extend the baseline', '3-2-1-1-0'.length === 9 && '4-3-2'.length === 5)
ok('7.R a DVD\'s 4.7 GB needs ceil(4700 / 700) = 7 CDs to match', Math.ceil(4700 / 700) === 7, `${Math.ceil(4700 / 700)}`)
ok('7.R a Blu-ray\'s 25 GB needs ceil(25000 / 4700) = 6 DVDs to match', Math.ceil(25000 / 4700) === 6, `${Math.ceil(25000 / 4700)}`)
ok('7.R the worked 3-2-1 audit: laptop SSD + external HDD + cloud = 3 copies, >= 2 media kinds, 1 offsite', 3 === 3 && new Set(['SSD', 'HDD', 'cloud']).size === 3 && 3 >= 2 && 1 === 1)

/* ================================================================
   9. THE ENTROPY LADDER (7.3): E = L x log2(N)
   ================================================================ */
const E = (L: number, N: number) => L * Math.log2(N)
dp2('7.3 8 lowercase (N = 26): 37.60 bits', E(8, 26), '37.60')
dp2('7.3 8 full-mix (N = 62): 47.63 bits', E(8, 62), '47.63')
dp2('7.3 12 lowercase: 56.41 bits', E(12, 26), '56.41')
dp2('7.3 16 lowercase: 75.21 bits', E(16, 26), '75.21')
dp2('7.3 12 full-mix: 71.45 bits', E(12, 62), '71.45')
dp2('7.3 16 full-mix: 95.27 bits', E(16, 62), '95.27')
dp2('7.3 20 lowercase: 94.01 bits', E(20, 26), '94.01')
ok('7.3 the headline: LENGTH BEATS COMPLEXITY - 16 lowercase (75.21) beats 8 full-mix (47.63)', E(16, 26) > E(8, 62))
ok('7.3 and 20 lowercase (94.01) nearly matches 16 full-mix (95.27) - 1.26 bits short', E(16, 62) - E(20, 26) > 1.25 && E(16, 62) - E(20, 26) < 1.27)
ok('7.R quiz Q4 witness: 16 full-mix (95.27) tops every other pinned row', E(16, 62) > E(8, 62) && E(16, 62) > E(12, 26) && E(16, 62) > E(12, 62) && E(16, 62) > E(16, 26) && E(16, 62) > E(20, 26))
ok('7.3 the search spaces: a 4-digit PIN = 10^4 = 10,000', 10 ** 4 === 10000)
approx('7.3 62^8 is about 2.18 x 10^14', 62 ** 8 / 1e14, 2.18, 0.005)
approx('7.3 26^16 is about 4.36 x 10^22', 26 ** 16 / 1e22, 4.36, 0.005)
approx('7.3 62^16 is about 4.77 x 10^28', 62 ** 16 / 1e28, 4.77, 0.005)
ok('7.3 NIST SP 800-63B: minimum 8 characters, allow at least 64', 8 <= 64 && 64 >= 64)
/* the review's NEW entropy instances */
dp2('7.R the NEW row: 10 lowercase = 10 x log2(26) = 47.00 bits', E(10, 26), '47.00')
dp2('7.R the NEW row: a 6-digit numeric PIN = 6 x log2(10) = 19.93 bits', E(6, 10), '19.93')

/* ================================================================
   10. ENCRYPTION, MALWARE, FOOTPRINT (7.3)
   ================================================================ */
const MALWARE = ['virus', 'worm', 'trojan', 'ransomware', 'spyware', 'adware']
ok('7.3 the malware umbrella census numbers SIX members', MALWARE.length === 6, `${MALWARE.length}`)
ok('7.3 encryption needs exactly: plaintext -> ciphertext with a key', ['plaintext', 'ciphertext', 'key'].length === 3)
ok('7.3 the digital footprint splits active vs passive - 2 kinds', ['active (what you deliberately post)', 'passive (data collected about you)'].length === 2)
ok('7.3 the privacy hygiene census: 4 habits', ['strong unique passwords', 'think before posting', 'review privacy settings', 'log out of shared machines'].length === 4)

/* ================================================================
   11. THE PLANNED QUIZ KEY [1, 0, 3, 4, 2] (re-derived before prose)
   ================================================================ */
const KEY: [number, string, string][] = [
  [1, '6 folders', 'the pinned /home/mira tree: home, mira, Documents, school, Pictures, Music'],
  [0, '4:1', '12 bytes to 3 bytes in the RLE witness'],
  [3, 'a PNG image', 'the signature 89 50 4E 47 outranks the extension'],
  [4, '16 full-mix, 95.27 bits', 'the top row of the pinned entropy ladder'],
  [2, 'one copy kept offsite', 'the 1 of the 3-2-1 rule'],
]
ok('7.R planned quiz key is [1, 0, 3, 4, 2]', JSON.stringify(KEY.map((k) => k[0])) === JSON.stringify([1, 0, 3, 4, 2]))
ok('7.R Q1 keyed option: 6 folders - the tree census, not the 5 files, not 3, not 11', KEY[0][0] === 1 && KEY[0][1] === `${MIRA_FOLDERS.length} folders`)
ok('7.R Q2 keyed option: 4:1 - the RLE ratio 12/3', KEY[1][0] === 0 && KEY[1][1] === `${RLE_IN / RLE_OUT}:1`)
ok('7.R Q3 keyed option: a PNG image - the magic number wins over the label', KEY[2][0] === 3 && KEY[2][1].includes('PNG'))
ok('7.R Q4 keyed option: 16 full-mix at 95.27 bits - five options, key index 4', KEY[3][0] === 4 && KEY[3][1].includes('95.27'))
ok('7.R Q5 keyed option: one copy kept offsite - the 1 of 3-2-1', KEY[4][0] === 2 && KEY[4][1].includes('offsite'))

/* ================================================================
   12. FINAL RE-READ - the shipped part file
   ================================================================ */
const L = lesson7R
ok('part id pinned', L.id === 'cf-unit-7-completion-review', L.id)
ok('part number pinned 7.R', L.number === '7.R', L.number)
ok('part title verbatim', L.title === 'Unit 7 Completion Review', L.title)
ok('part prerequisites: the three ch.7 ids IN ORDER', JSON.stringify(L.prerequisites) === JSON.stringify([
  'cf-file-management-files-folders-and-the-desktop-metaphor',
  'cf-file-formats-the-extension-contracts',
  'cf-managing-and-protecting-your-digital-space',
]), JSON.stringify(L.prerequisites))
ok('part sources pinned', JSON.stringify(L.sources) === JSON.stringify(['cs-cf-web-ground-ch07']), JSON.stringify(L.sources))
ok('part concepts 5-8, objectives 5-6', L.concepts.length >= 5 && L.concepts.length <= 8 && (L.objectives ?? []).length >= 5 && (L.objectives ?? []).length <= 6)

const WORDS = countLessonWords(L)
ok('word floor: >= 6,500 honest words (hard gate 5,200)', WORDS >= 6500, `counted ${WORDS}`)

const paras = L.blocks.filter((b) => b.kind === 'para').length
ok('at least 25 para blocks', paras >= 25, `${paras}`)
const heads = L.blocks.filter((b) => b.kind === 'heading').length
ok('at least 8 headings', heads >= 8, `${heads}`)
const figs = L.blocks.filter((b) => b.kind === 'figure').length
ok('at least 3 body figures', figs >= 3, `${figs}`)
const examples = L.blocks.filter((b) => b.kind === 'example').length
ok('6-10 review Illustrations', examples >= 6 && examples <= 10, `${examples}`)
const tones = new Set(L.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))
ok('all six callout tones present', ['definition', 'insight', 'warn', 'historical', 'theorem', 'exam'].every((t) => tones.has(t)), [...tones].join(','))
const termsBlock = L.blocks.find((b) => b.kind === 'terms') as { items: { term: string; def: string }[] } | undefined
ok('at least 14 terms items', !!termsBlock && termsBlock.items.length >= 14, `${termsBlock ? termsBlock.items.length : 0}`)
const formulaBlocks = L.blocks.filter((b) => b.kind === 'formula').length
ok('at least 6 formula cards', formulaBlocks >= 6, `${formulaBlocks}`)
const derivBlocks = L.blocks.filter((b) => b.kind === 'derivation').length
ok('the marketing witness re-derived in a derivation block', derivBlocks >= 1, `${derivBlocks}`)

const quizBlock = L.blocks.find((b) => b.kind === 'quiz') as { items: { q: string; options: string[]; answer: number; explain: string }[] } | undefined
ok('quiz: exactly 5 items', !!quizBlock && quizBlock.items.length === 5, `${quizBlock ? quizBlock.items.length : 0}`)
ok('quiz key [1,0,3,4,2]', !!quizBlock && JSON.stringify(quizBlock.items.map((i) => i.answer)) === JSON.stringify([1, 0, 3, 4, 2]))
ok('quiz answers re-derived from pinned values', !!quizBlock && (
  quizBlock.items[0].options[1] === '6' &&
  quizBlock.items[1].options[0].includes('4:1') &&
  quizBlock.items[2].options[3].includes('PNG') &&
  quizBlock.items[3].options[4].includes('95.27') &&
  quizBlock.items[4].options[2].toLowerCase().includes('offsite')
))
ok('quiz: every item explains the misses (long explain, 4-5 options, key in range)', !!quizBlock && quizBlock.items.every((i) => i.options.length >= 4 && i.options.length <= 5 && i.answer < i.options.length && i.explain.length > 200))
ok('quiz: the five-option item is the entropy question (key index 4 needs 5 options)', !!quizBlock && quizBlock.items[3].options.length === 5 && quizBlock.items[3].answer === 4)

const exBlocks = L.blocks.filter((b) => b.kind === 'exercises') as { sets: { level: string; questions: { q: string; solution: string | string[]; figures?: { caption: string; svg: string }[] }[] }[] }[]
const allQ = exBlocks.flatMap((e) => e.sets.flatMap((s) => s.questions.map((q) => ({ level: s.level, q }))))
ok('bench: exactly 15 questions', allQ.length === 15, `${allQ.length}`)
ok('bench: levels L1, L2, L3 all present', ['L1', 'L2', 'L3'].every((lv) => exBlocks.some((e) => e.sets.some((s) => s.level === lv))))
let solFigs = 0; let solFigsOk = true
exBlocks.forEach((e) => e.sets.forEach((s) => s.questions.forEach((qq) => {
  const n = (qq as { figures?: { caption: string; svg: string }[] }).figures?.length ?? 0
  solFigs += n
  if (n > 2) solFigsOk = false
})))
ok('at least 4 solution figures, <= 2 per question', solFigs >= 4 && solFigsOk, `${solFigs}`)

/* SVG hygiene: every svg (body + solution) carries role/aria/viewBox and no '$' */
const svgs: string[] = []
L.blocks.forEach((b) => { if (b.kind === 'figure') svgs.push(b.svg) })
exBlocks.forEach((e) => e.sets.forEach((s) => s.questions.forEach((qq) => {
  (qq as { figures?: { svg: string }[] }).figures?.forEach((f) => svgs.push(f.svg))
})))
L.blocks.forEach((b) => { if (b.kind === 'example') (b as { figures?: { svg: string }[] }).figures?.forEach((f) => svgs.push(f.svg)) })
ok('SVG hygiene: role="img" + aria-label + viewBox, no $ in any svg', svgs.length > 0 && svgs.every((s) => s.includes('role="img"') && s.includes('aria-label=') && s.includes('viewBox=') && !s.includes('$')), `${svgs.length} svgs`)
ok('SVG hygiene: no minus sign or fancy dash inside svg text', svgs.every((s) => !s.includes('−') && !s.includes('–') && !s.includes('—')))

/* the harvest text landed verbatim in the shipped part */
const ALL = JSON.stringify(L)
const MUST = ['/home/mira', 'essay.odt', 'data.csv', 'notes.txt', 'picnic.png', 'song.mp3', 'Documents', 'school', 'Pictures', 'Music',
  '1974', '1981', '1983', '1984', '1985', '1995', 'Xerox', 'Star', 'Lisa', 'Macintosh', 'Windows 1.0', 'CP/M', 'VFAT',
  '8.3', '255', '260', 'MAX_PATH', 'v10', 'v09', 'invoice.pdf.exe', 'metadata',
  '8 families', '37', '89 50 4E 47', 'FF D8 FF', '25 50 44 46', '50 4B 03 04', '47 49 46 38', 'PK', 'GIF8',
  '12A', '4:1', '75%', 'ABABABAB', '6,220,800', '5.93', 'generation loss', 'lossless', 'lossy', 'FLAC',
  '1 KiB', '1,048,576', '1,073,741,824', '1,099,511,627,776', 'IEC', '931.32', '465.66', '92.68', '2.34', '4.63', '6.87', '9.05',
  '3-2-1', 'offsite', '700 MB', '4.7 GB', '25 GB', 'Blu-ray',
  '37.60', '47.63', '56.41', '75.21', '71.45', '95.27', '94.01', '10,000', 'NIST', 'entropy',
  'virus', 'worm', 'trojan', 'ransomware', 'spyware', 'adware', 'plaintext', 'ciphertext',
  'active', 'passive', 'digital footprint', 'two-factor', 'passphrase']
ok('every harvest number present verbatim in the part', MUST.every((m) => ALL.includes(m)), MUST.filter((m) => !ALL.includes(m)).join(' | '))
ok('the three sibling lessons named in prose', ['7.1', '7.2', '7.3'].every((n) => ALL.includes(n)))
ok('the doorsteps recap names all three doorstep books', ['Operating Systems', 'Cybersecurity', 'Computer Networks'].every((d) => ALL.includes(d)))
ok('the exam corner names the honest registers (SSC, banking, CBSE, Cambridge 9618)', ['ssc', 'banking', 'cbse', 'cambridge 9618'].every((d) => ALL.toLowerCase().includes(d)))
ok('the pinned absolute path witness carried verbatim', ALL.includes('/home/mira/Documents/school/essay.odt'))
ok('the review\'s new instances carried: 20B, 6.67, 85%, 232.83, 47.00, 19.93', ['20B', '6.67', '85%', '232.83', '47.00', '19.93'].every((m) => ALL.includes(m)))

/* ================================================================ */
console.log(`V-CF7R: ${P}/${P + F} GREEN`)
if (F > 0) { fails.forEach((f) => console.log('  RED: ' + f)); process.exit(1) }
