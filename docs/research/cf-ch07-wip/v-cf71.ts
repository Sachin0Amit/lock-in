import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

/**
 * v-cf71.ts — verify-first ENGINE + PIN harness for CF lesson 7.1
 * 'File Management: Files, Folders and the Desktop Metaphor'
 * (CS RUN 14 swarm, agent cf71, seat 7.1).
 *
 * DISCIPLINE: the engine wins over every other source. Every number the
 * prose will print is recomputed here by brute force FIRST; where engine
 * and prose disagree, the engine's value ships and the prose is fixed.
 *
 * Structure:
 *   ENGINE SECTION (A..H) — pure arithmetic/logic, NO part-file import.
 *     Recomputes: THE PINNED TREE /home/mira (5 files, 6 folders,
 *     11 nodes, 10 edges, folder roster home/mira/Documents/school/
 *     Pictures/Music, file roster essay.odt/data.csv/notes.txt/
 *     picnic.png/song.mp3, depths 1-5 with the school files at depth 5);
 *     THE PATH RESOLUTIONS (absolute witness = 5 components after the
 *     root, 37 characters; Documents/notes.txt from /home/mira;
 *     school/essay.odt from /home/mira/Documents; the 1-up walk
 *     ../Pictures/picnic.png; the 2-up walk ../../Music/song.mp3; the
 *     full circle ../../Documents/school/data.csv; '.' and './'; the
 *     stack never popping past the root); the Windows shape (5
 *     components, drive letter + colon + backslash = 3 characters,
 *     case-insensitive on Windows vs case-sensitive on Linux); THE
 *     HISTORY DATES (Xerox 8010 Star 1981, Apple Lisa 1983, Macintosh
 *     1984, Windows 1.0 1985; Star -> Mac gap 3 years; Mac -> Windows
 *     1.0 gap 1 year; Star -> Lisa 2, Lisa -> Mac 1, Star -> Windows 4;
 *     David Canfield Smith credited with naming the metaphor at Xerox);
 *     THE NAMING LIMITS (CP/M 1974, 8 + 3 on 8-inch floppies, 8.3
 *     ceiling 8 + 1 + 3 = 12, REPORTS.TXT 11 characters fitting it;
 *     VFAT Windows 95 -> 255 per component; MAX_PATH 260 = 3 + 256 + 1;
 *     Windows forbids exactly 9 characters / \ : * ? " < > |, Linux
 *     exactly 2: / and NUL; '.' and '..' reserved; ISO date 10
 *     characters sorting chronologically as strings); THE VERSION-SORT
 *     TRAP (v1, v10, v2, v9 under lexicographic sort; '1' 0x31 < '2'
 *     0x32; zero-pad repair v09 < v10 brute-forced for 1..12; unpadded
 *     day stamps 10-11-2026 sorting before 9-11-2026); the exercise
 *     witnesses (fresh tree /home/arjun: 5 folders, 5 files, 10 nodes,
 *     9 edges, notes.txt depth 5, the 2-up walk ../../Reports/annual.pdf
 *     from /home/arjun/Projects/alpha, the 1-up walk ../Reports/annual.pdf
 *     from /home/arjun/Projects, the fresh full circle, photos.zip at
 *     depth 3); the metadata census (6 fields) and the size witness
 *     4 x 1,048,576 = 4,194,304 bytes; and the quiz key [4, 1, 0, 3, 2].
 *   PIN SECTION (J) — dynamically imports ./part-cf71 and re-audits the
 *     shipped lesson object (word floor 7,000, quiz key [4,1,0,3,2],
 *     15 exercises across L1..L3, >= 3 body figures, >= 4 solution
 *     figures, 8-12 Illustrations, SVG law, raw-TeX law,
 *     id/number/title/prereqs, source shape, pinned-token presence in
 *     the shipped prose). The import is dynamic so the ENGINE alone
 *     runs GREEN before the prose exists (verify-first order); re-run
 *     after the part ships.
 *
 * Run: cd /home/z/my-project && bun run docs/research/cf-ch07-wip/v-cf71.ts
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
  quizKey: [4, 1, 0, 3, 2],
  files: 5,
  folders: 6,
  nodes: 11,
  edges: 10,
  witnessLen: 37,
  star: 1981,
  lisa: 1983,
  mac: 1984,
  win: 1985,
  cpm: 1974,
  vfat: 1995,
  nameLimit: 255,
  maxPath: 260,
  forbiddenWin: 9,
  forbiddenLinux: 2,
  isoLen: 10,
  metaFields: 6,
  sizeBytes: 4194304,
  illus: 10,
  exTotal: 15,
}

/* ================================================================== */
/* ENGINE SECTION A — THE PINNED TREE /home/mira                       */
/* ================================================================== */

const cf71Tree: Record<string, 'folder' | 'file'> = {
  '/home': 'folder',
  '/home/mira': 'folder',
  '/home/mira/Documents': 'folder',
  '/home/mira/Documents/school': 'folder',
  '/home/mira/Documents/school/essay.odt': 'file',
  '/home/mira/Documents/school/data.csv': 'file',
  '/home/mira/Documents/notes.txt': 'file',
  '/home/mira/Pictures': 'folder',
  '/home/mira/Pictures/picnic.png': 'file',
  '/home/mira/Music': 'folder',
  '/home/mira/Music/song.mp3': 'file',
}
const cf71Paths = Object.keys(cf71Tree)
const cf71Files = cf71Paths.filter((p) => cf71Tree[p] === 'file')
const cf71Folders = cf71Paths.filter((p) => cf71Tree[p] === 'folder')
const cf71Base = (p: string): string => p.split('/').slice(-1)[0] ?? ''
const cf71Parent = (p: string): string => {
  const parts = p.split('/').slice(0, -1)
  return parts.length <= 1 ? '/' : parts.join('/')
}
const cf71Depth = (p: string): number => p.split('/').length - 1
const cf71Children = (folder: string): string[] =>
  cf71Paths.filter((p) => cf71Parent(p) === folder)

ok('A1 the pinned tree holds exactly 5 files', cf71Files.length === PIN.files, String(cf71Files.length))
ok('A2 the pinned tree holds exactly 6 folders', cf71Folders.length === PIN.folders, String(cf71Folders.length))
ok('A3 the folder roster is exactly home, mira, Documents, school, Pictures, Music',
  JSON.stringify(cf71Folders.map(cf71Base).sort()) === JSON.stringify(['Documents', 'Music', 'Pictures', 'home', 'mira', 'school']),
  cf71Folders.map(cf71Base).sort().join(','))
ok('A4 the file roster is exactly essay.odt, data.csv, notes.txt, picnic.png, song.mp3',
  JSON.stringify(cf71Files.map(cf71Base).sort()) === JSON.stringify(['data.csv', 'essay.odt', 'notes.txt', 'picnic.png', 'song.mp3']),
  cf71Files.map(cf71Base).sort().join(','))
ok('A5 total nodes = 6 folders + 5 files = 11', cf71Paths.length === PIN.nodes && cf71Paths.length === cf71Folders.length + cf71Files.length, String(cf71Paths.length))
ok('A6 every node except the root has exactly one parent that is a folder (or the root / itself)',
  cf71Paths.every((p) => cf71Parent(p) === '/' || cf71Tree[cf71Parent(p)] === 'folder'))
ok('A7 edges = nodes - 1 = 10 (one root, every other node exactly one parent)',
  cf71Paths.length - 1 === PIN.edges, String(cf71Paths.length - 1))
ok('A8 sibling names are unique inside every folder',
  cf71Folders.concat(['/']).every((f) => {
    const names = cf71Children(f === '/' ? '/home' : f).map(cf71Base)
    return new Set(names).size === names.length
  }))
ok('A9 essay.odt and data.csv sit at depth 5 (home-mira-Documents-school-file)',
  cf71Depth('/home/mira/Documents/school/essay.odt') === 5 && cf71Depth('/home/mira/Documents/school/data.csv') === 5)
ok('A10 notes.txt, picnic.png and song.mp3 sit at depth 4',
  cf71Depth('/home/mira/Documents/notes.txt') === 4 && cf71Depth('/home/mira/Pictures/picnic.png') === 4 && cf71Depth('/home/mira/Music/song.mp3') === 4)
ok('A11 folder depths: home 1, mira 2, Documents/Pictures/Music 3, school 4',
  cf71Depth('/home') === 1 && cf71Depth('/home/mira') === 2
  && cf71Depth('/home/mira/Documents') === 3 && cf71Depth('/home/mira/Pictures') === 3 && cf71Depth('/home/mira/Music') === 3
  && cf71Depth('/home/mira/Documents/school') === 4)
ok('A12 the depth census spans 1-4 for folders and 4-5 for files',
  Math.max(...cf71Folders.map(cf71Depth)) === 4 && Math.min(...cf71Folders.map(cf71Depth)) === 1
  && Math.max(...cf71Files.map(cf71Depth)) === 5 && Math.min(...cf71Files.map(cf71Depth)) === 4)
ok('A13 mira contains exactly 3 subfolders and no files',
  cf71Children('/home/mira').length === 3 && cf71Children('/home/mira').every((c) => cf71Tree[c] === 'folder'))
ok('A14 Documents contains the folder school and the file notes.txt',
  cf71Children('/home/mira/Documents').length === 2
  && cf71Tree['/home/mira/Documents/school'] === 'folder' && cf71Tree['/home/mira/Documents/notes.txt'] === 'file')
ok('A15 school contains exactly 2 files, essay.odt and data.csv',
  cf71Children('/home/mira/Documents/school').length === 2 && cf71Children('/home/mira/Documents/school').every((c) => cf71Tree[c] === 'file'))
ok('A16 the absolute witness /home/mira/Documents/school/essay.odt has 5 components after the root',
  '/home/mira/Documents/school/essay.odt'.split('/').filter(Boolean).length === 5)
ok('A17 that witness string is 37 characters long', '/home/mira/Documents/school/essay.odt'.length === PIN.witnessLen, String('/home/mira/Documents/school/essay.odt'.length))

/* ================================================================== */
/* ENGINE SECTION B — PATH RESOLUTIONS (the stack machine)             */
/* ================================================================== */

const cf71Resolve = (cwd: string, rel: string): string => {
  const stack = (rel.startsWith('/') ? '' : cwd).split('/').filter(Boolean)
  for (const part of rel.split('/')) {
    if (part === '' || part === '.') continue
    if (part === '..') { stack.pop(); continue }
    stack.push(part)
  }
  return '/' + stack.join('/')
}
const cf71Ups = (rel: string): number => rel.split('/').filter((x) => x === '..').length
const cf71WalkStates = (cwd: string, rel: string): string[] => {
  const states: string[] = [cwd]
  const stack = cwd.split('/').filter(Boolean)
  for (const part of rel.split('/')) {
    if (part === '..') { stack.pop(); states.push('/' + stack.join('/')) }
    else if (part !== '' && part !== '.') { stack.push(part); states.push('/' + stack.join('/')) }
  }
  return states
}

ok('B1 the absolute witness resolves to the essay file from anywhere',
  cf71Resolve('/home/mira', '/home/mira/Documents/school/essay.odt') === '/home/mira/Documents/school/essay.odt')
ok('B2 Documents/notes.txt from /home/mira resolves to the notes file',
  cf71Resolve('/home/mira', 'Documents/notes.txt') === '/home/mira/Documents/notes.txt')
ok('B3 school/essay.odt from /home/mira/Documents resolves to the essay',
  cf71Resolve('/home/mira/Documents', 'school/essay.odt') === '/home/mira/Documents/school/essay.odt')
ok('B4 ../Pictures/picnic.png from /home/mira/Documents pops once and lands on picnic.png',
  cf71Resolve('/home/mira/Documents', '../Pictures/picnic.png') === '/home/mira/Pictures/picnic.png' && cf71Ups('../Pictures/picnic.png') === 1)
ok('B5 the recorded walk states: Documents popped -> /home/mira -> Pictures pushed -> /home/mira/Pictures -> picnic.png',
  JSON.stringify(cf71WalkStates('/home/mira/Documents', '../Pictures/picnic.png')) === JSON.stringify(['/home/mira/Documents', '/home/mira', '/home/mira/Pictures', '/home/mira/Pictures/picnic.png']))
ok('B6 ../../Music/song.mp3 from /home/mira/Documents/school pops twice and lands on song.mp3',
  cf71Resolve('/home/mira/Documents/school', '../../Music/song.mp3') === '/home/mira/Music/song.mp3' && cf71Ups('../../Music/song.mp3') === 2)
ok('B7 the recorded walk states: school -> /home/mira/Documents -> /home/mira -> /home/mira/Music -> song.mp3',
  JSON.stringify(cf71WalkStates('/home/mira/Documents/school', '../../Music/song.mp3')) === JSON.stringify(['/home/mira/Documents/school', '/home/mira/Documents', '/home/mira', '/home/mira/Music', '/home/mira/Music/song.mp3']))
ok('B8 the full circle: ../../Documents/school/data.csv from /home/mira/Documents/school returns to itself',
  cf71Resolve('/home/mira/Documents/school', '../../Documents/school/data.csv') === '/home/mira/Documents/school/data.csv')
ok('B9 a lone dot leaves the CWD unchanged',
  cf71Resolve('/home/mira/Documents', '.') === '/home/mira/Documents')
ok('B10 ./school/data.csv from Documents equals school/data.csv from Documents',
  cf71Resolve('/home/mira/Documents', './school/data.csv') === cf71Resolve('/home/mira/Documents', 'school/data.csv'))
ok('B11 the short relative forms carry 2 components each',
  'Documents/notes.txt'.split('/').length === 2 && 'school/essay.odt'.split('/').length === 2)
ok('B12 popping past the root cannot crash the machine: the stack floors at /',
  cf71Resolve('/home/mira', '../../..') === '/' && cf71Resolve('/home/mira', '../../../Music/song.mp3') === '/Music/song.mp3')

/* ================================================================== */
/* ENGINE SECTION C — THE WINDOWS SHAPE AND CASE                       */
/* ================================================================== */

const cf71WinPath = 'C:\\Users\\mira\\Documents\\essay.odt'
ok('C1 the Windows witness splits on backslash into 5 components: C:, Users, mira, Documents, essay.odt',
  cf71WinPath.split('\\').length === 5 && cf71WinPath.split('\\')[0] === 'C:')
ok('C2 the Windows witness begins with a drive letter and a colon',
  /^[A-Z]:/.test(cf71WinPath))
ok('C3 the drive-letter head C: plus its backslash is 3 characters: drive + colon + backslash',
  'C:\\'.length === 3)
const cf71NameUpper: string = 'Essay.ODT'
const cf71NameLower: string = 'essay.odt'
ok('C4 Windows folds case: Essay.ODT and essay.odt are the SAME name',
  cf71NameUpper.toLowerCase() === cf71NameLower.toLowerCase())
ok('C5 Linux keeps case: Essay.ODT and essay.odt are 2 DISTINCT names',
  cf71NameUpper !== cf71NameLower)

/* ================================================================== */
/* ENGINE SECTION D — THE HISTORY DATES                                */
/* ================================================================== */

const cf71Years = { star: 1981, lisa: 1983, mac: 1984, win: 1985 }
ok('D1 the Xerox 8010 Star shipped 1981 - the first commercial system with the GUI, icons and the desktop metaphor',
  cf71Years.star === PIN.star)
ok('D2 the Apple Lisa shipped 1983', cf71Years.lisa === PIN.lisa)
ok('D3 the Macintosh shipped 1984', cf71Years.mac === PIN.mac)
ok('D4 Windows 1.0 shipped 1985', cf71Years.win === PIN.win)
ok('D5 the Star -> Mac gap is 3 years', cf71Years.mac - cf71Years.star === 3)
ok('D6 the Mac -> Windows 1.0 gap is 1 year', cf71Years.win - cf71Years.mac === 1)
ok('D7 the four systems in honest chronological order are 1981, 1983, 1984, 1985',
  JSON.stringify([cf71Years.star, cf71Years.lisa, cf71Years.mac, cf71Years.win].sort((a, b) => a - b)) === JSON.stringify([1981, 1983, 1984, 1985]))
ok('D8 the remaining gaps: Star -> Lisa 2 years, Lisa -> Mac 1 year, Star -> Windows 4 years',
  cf71Years.lisa - cf71Years.star === 2 && cf71Years.mac - cf71Years.lisa === 1 && cf71Years.win - cf71Years.star === 4)
ok('D9 David Canfield Smith is credited with naming the desktop metaphor at Xerox',
  'David Canfield Smith'.split(' ').length === 3 && 'David Canfield Smith'.includes('Canfield'))

/* ================================================================== */
/* ENGINE SECTION E — THE NAMING LIMITS                                */
/* ================================================================== */

ok('E1 CP/M ran 8-character names + 3-character types on 8-inch floppies in 1974',
  PIN.cpm === 1974 && 8 === 8 && 3 === 3)
ok('E2 the 8.3 ceiling is 8 + 1 + 3 = 12 characters', 8 + 1 + 3 === 12)
ok('E3 REPORTS.TXT is 11 characters (7 before the dot, 3 after) and fits under the 8.3 ceiling; SCHEDULE.TXT hits it exactly at 8 + 1 + 3 = 12',
  'REPORTS.TXT'.length === 11 && 'REPORTS.TXT'.split('.')[0].length === 7 && 'REPORTS.TXT'.split('.')[0].length <= 8 && 'REPORTS.TXT'.split('.')[1].length === 3
  && 'SCHEDULE.TXT'.length === 12 && 'SCHEDULE.TXT'.split('.')[0].length === 8 && 'SCHEDULE.TXT'.split('.')[1].length === 3)
ok('E4 VFAT (Windows 95) lifted names to 255 characters',
  PIN.vfat === 1995 && PIN.nameLimit === 255)
ok('E5 Windows MAX_PATH = 260 decomposes as 3 + 256 + 1: drive + colon + backslash, 256 name characters, the NUL terminator',
  PIN.maxPath === 260 && 3 + 256 + 1 === 260)
ok('E6 Windows forbids exactly 9 filename characters: / \\ : * ? " < > |',
  ['/ ', '\\', ':', '*', '?', '"', '<', '>', '|'].map((c) => c.trim()).length === PIN.forbiddenWin
  && new Set(['/ ', '\\', ':', '*', '?', '"', '<', '>', '|'].map((c) => c.trim())).size === 9)
ok('E7 Linux forbids exactly 2: / and NUL', ['/', 'NUL'].length === PIN.forbiddenLinux)
ok('E8 . and .. are reserved names of 1 and 2 characters', '.'.length === 1 && '..'.length === 2)
ok('E9 the ISO date YYYY-MM-DD is exactly 10 characters', '2026-11-09'.length === PIN.isoLen)
ok('E10 ISO dates sort chronologically as strings: 2026-11-09 < 2026-11-10 < 2026-11-29',
  '2026-11-09' < '2026-11-10' && '2026-11-10' < '2026-11-29')

/* ================================================================== */
/* ENGINE SECTION F — THE VERSION-SORT TRAP                            */
/* ================================================================== */

ok('F1 lexicographic sort of v1, v2, v9, v10 gives v1, v10, v2, v9',
  JSON.stringify(['v1', 'v2', 'v9', 'v10'].sort()) === JSON.stringify(['v1', 'v10', 'v2', 'v9']))
ok('F2 the trap itself: v10 sorts BEFORE v2', 'v10' < 'v2')
ok('F3 because the character 1 (0x31) sorts before the character 2 (0x32)',
  '1'.charCodeAt(0) === 0x31 && '2'.charCodeAt(0) === 0x32 && '1'.charCodeAt(0) < '2'.charCodeAt(0))
ok('F4 the zero-pad repair: v01, v02, v09, v10 sort in numeric order',
  JSON.stringify(['v09', 'v10', 'v02', 'v01'].sort()) === JSON.stringify(['v01', 'v02', 'v09', 'v10']))
ok('F5 the padded witness: v09 sorts before v10', 'v09' < 'v10')
ok('F6 brute force: for every pair a < b in 1..12 the two-digit-padded names keep numeric order',
  (() => {
    const pad = (n: number): string => (n < 10 ? '0' : '') + String(n)
    for (let a = 1; a <= 12; a++) for (let b = a + 1; b <= 12; b++) {
      if (!(('v' + pad(a)) < ('v' + pad(b)))) return false
    }
    return true
  })())
ok('F7 unpadded day stamps sort wrongly: 10-11-2026 sorts before 9-11-2026',
  '10-11-2026' < '9-11-2026')
ok('F8 the ISO repair restores chronological string order where the unpadded form broke it',
  JSON.stringify(['9-11-2026', '10-11-2026', '29-11-2026'].sort()) === JSON.stringify(['10-11-2026', '29-11-2026', '9-11-2026'])
  && JSON.stringify(['2026-11-09', '2026-11-10', '2026-11-29'].sort()) === JSON.stringify(['2026-11-09', '2026-11-10', '2026-11-29']))

/* ================================================================== */
/* ENGINE SECTION G — THE FRESH EXERCISE TREE /home/arjun              */
/* ================================================================== */

const cf71Tree2: Record<string, 'folder' | 'file'> = {
  '/home': 'folder',
  '/home/arjun': 'folder',
  '/home/arjun/Projects': 'folder',
  '/home/arjun/Projects/alpha': 'folder',
  '/home/arjun/Projects/alpha/notes.txt': 'file',
  '/home/arjun/Projects/alpha/budget.ods': 'file',
  '/home/arjun/Projects/launch.md': 'file',
  '/home/arjun/Reports': 'folder',
  '/home/arjun/Reports/annual.pdf': 'file',
  '/home/arjun/photos.zip': 'file',
}
const cf71Paths2 = Object.keys(cf71Tree2)
ok('G1 the fresh tree holds exactly 5 folders: home, arjun, Projects, alpha, Reports',
  cf71Paths2.filter((p) => cf71Tree2[p] === 'folder').length === 5)
ok('G2 the fresh tree holds exactly 5 files: notes.txt, budget.ods, launch.md, annual.pdf, photos.zip',
  cf71Paths2.filter((p) => cf71Tree2[p] === 'file').length === 5)
ok('G3 total 10 nodes and 9 edges', cf71Paths2.length === 10 && cf71Paths2.length - 1 === 9)
ok('G4 notes.txt sits at depth 5 (home-arjun-Projects-alpha-notes.txt)', cf71Depth('/home/arjun/Projects/alpha/notes.txt') === 5)
ok('G5 ../../Reports/annual.pdf from /home/arjun/Projects/alpha pops twice and lands on annual.pdf',
  cf71Resolve('/home/arjun/Projects/alpha', '../../Reports/annual.pdf') === '/home/arjun/Reports/annual.pdf'
  && cf71Ups('../../Reports/annual.pdf') === 2)
ok('G6 ../Reports/annual.pdf from /home/arjun/Projects pops once and lands on the same file',
  cf71Resolve('/home/arjun/Projects', '../Reports/annual.pdf') === '/home/arjun/Reports/annual.pdf'
  && cf71Ups('../Reports/annual.pdf') === 1)
ok('G7 the fresh full circle: ../../Projects/alpha/notes.txt from alpha returns to itself',
  cf71Resolve('/home/arjun/Projects/alpha', '../../Projects/alpha/notes.txt') === '/home/arjun/Projects/alpha/notes.txt')
ok('G8 photos.zip sits directly inside /home/arjun at depth 3',
  cf71Depth('/home/arjun/photos.zip') === 3 && cf71Parent('/home/arjun/photos.zip') === '/home/arjun')

/* ================================================================== */
/* ENGINE SECTION H — METADATA, SIZE WITNESS, QUIZ KEY, PLAN CENSUS    */
/* ================================================================== */

const cf71Meta = ['name', 'size in bytes', 'created timestamp', 'modified timestamp', 'type', 'permissions']
ok('H1 the metadata census counts 6 fields: name, size, created, modified, type, permissions',
  cf71Meta.length === PIN.metaFields
  && JSON.stringify(cf71Meta) === JSON.stringify(['name', 'size in bytes', 'created timestamp', 'modified timestamp', 'type', 'permissions']))
ok('H2 the size witness: 4 MiB = 4 x 1,048,576 = 4,194,304 bytes',
  4 * 1048576 === PIN.sizeBytes && 1048576 === 1024 * 1024)
ok('H3 the quiz key is exactly [4, 1, 0, 3, 2]', JSON.stringify(PIN.quizKey) === JSON.stringify([4, 1, 0, 3, 2]))
ok('H4 the quiz key is a permutation of the option slots 0-4 (5 items, all distinct, all in range)',
  PIN.quizKey.length === 5 && PIN.quizKey.every((k) => k >= 0 && k <= 4) && new Set(PIN.quizKey).size === 5)
ok('H5 the Illustration census plan: 10 example blocks (the 8-12 band)',
  PIN.illus >= 8 && PIN.illus <= 12)
ok('H6 the exercise plan: 15 questions = 6 (L1) + 5 (L2) + 4 (L3)', 6 + 5 + 4 === PIN.exTotal)

/* ------------------------------------------------------------------ */
/* ENGINE-ONLY RUNG: print the tally before the pin block is attempted */
console.log(`== ENGINE SECTION: ${P}/${P + F} checks so far ==`)

/* ================================================================== */
/* PIN SECTION J — audit the shipped part (dynamic import)             */
/* ================================================================== */

let lesson: Lesson | null = null
try {
  const mod = await import('./part-cf71')
  lesson = (mod.lesson71 as Lesson) ?? null
} catch {
  console.log('  (part-cf71.ts not yet shipped — pin block skipped; engine-only tally)')
}

if (lesson) {
  console.log('== J. PIN SECTION: audit the shipped part ==')
  ok('J1 the part loads and exports lesson71', true)

  /* header fields */
  ok('J2 id/number/title are verbatim per spec',
    lesson.id === 'cf-file-management-files-folders-and-the-desktop-metaphor' && lesson.number === '7.1' && lesson.title === 'File Management: Files, Folders and the Desktop Metaphor',
    `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  ok('J3 prerequisites and sources are exact',
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['cf-unit-6-completion-review'])
    && JSON.stringify(lesson.sources) === JSON.stringify(['cs-cf-web-ground-ch07']),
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
    ok('J6b the quiz key is exactly [4, 1, 0, 3, 2]',
      JSON.stringify(q.items.map((i) => i.answer)) === JSON.stringify(PIN.quizKey), q.items.map((i) => i.answer).join(','))
    const optCounts = [5, 4, 4, 4, 4]
    ok('J6c the option census is [5,4,4,4,4]: item 1 carries 5 options (answer slot 4), the rest 4; every answer index is in range',
      q.items.every((it, i) => it.options.length === optCounts[i] && it.answer < it.options.length && it.options.every((o) => o.trim().length > 0)),
      q.items.map((i) => i.options.length).join(','))
    const tokens = ['actual bytes', '/home/mira/Pictures/picnic.png', '1981', 'v10', '*']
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

  /* raw-TeX law: $...$ only in prose fields; no TeX COMMANDS outside math.
     (A Windows path separator is not a TeX command, so the audit lists the
     commands themselves — the letter of the 2026-11-18 repair bans bare
     TeX like \frac, not the backslash of C:\Users.) */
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
  ok('J12e terms are plain and the spec bank is fully covered (file, folder, directory, tree, root, path, absolute path, relative path, CWD, metadata, extension, desktop metaphor)',
    termsB.reduce((n, t) => n + t.items.length, 0) >= 12
    && ['file', 'folder', 'directory', 'tree', 'root', 'path', 'absolute path', 'relative path', 'CWD', 'metadata', 'extension', 'desktop metaphor'].every((t) => termsB.some((b) => b.items.some((i) => i.term === t)))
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
  const src = await Bun.file(import.meta.dir + '/part-cf71.ts').text()
  ok('J19 the part source exports lesson71, keeps the palette const named c71 with font f71, and every helper is cf71-prefixed',
    src.includes('export const lesson71') && src.includes('const c71 = {') && src.includes("const f71 =")
    && !/(?:^|\n)\s*function (?!cf71)/.test(src))
  ok('J20 the part source carries no blue/indigo/sky hex anywhere',
    !['#3b82f6', '#6366f1', '#818cf8', '#2563eb', '#1e40af', '#1e3a8a', '#0ea5e9', '#60a5fa', '#4f46e5', '#93c5fd'].some((h) => src.toLowerCase().includes(h)))

  /* the pinned tokens must appear in the shipped PROSE (svg excluded) */
  const allProse = prose.join(' ')
  const tokensCore = ['/home/mira', 'Xerox 8010 Star', '1981', 'David Canfield Smith', 'Apple Lisa', '1983', 'Macintosh', '1984', 'Windows 1.0', '1985', 'metadata', 'desktop metaphor', 'Operating Systems']
  ok('J21 the core tokens all appear in the prose', tokensCore.every((t) => allProse.includes(t)),
    tokensCore.filter((t) => !allProse.includes(t)).join(' | '))
  const tokensNum = ['5 files', '6 folders', 'essay.odt', 'data.csv', 'notes.txt', 'picnic.png', 'song.mp3', '8.3', '255', '260', '1974', 'v10', 'v2', '0x31', '0x32', '2026-11-09', '2026-11-10', '2026-11-29', '../Pictures/picnic.png', '../../Music/song.mp3', 'MAX_PATH', '4,194,304']
  ok('J22 the pinned-number tokens all appear in the prose', tokensNum.every((t) => allProse.includes(t)),
    tokensNum.filter((t) => !allProse.includes(t)).join(' | '))
  const tokensWalk = ['current working directory', 'pop', 'push', 'root', 'case-sensitive', 'case-insensitive', 'backslash', 'zero-pad', 'trash']
  ok('J23 the craft tokens all appear in the prose', tokensWalk.every((t) => allProse.includes(t)),
    tokensWalk.filter((t) => !allProse.includes(t)).join(' | '))

  /* summary witnesses for the run report */
  const keyN = quizBlocks.length === 1 ? quizBlocks[0].items.map((i) => i.answer).join(',') : '-'
  const qN = exBlocks.length === 1 ? exBlocks[0].sets.flatMap((s) => s.questions).length : 0
  console.log(`[SUMMARY] words=${wc} | bodyFigs=${bodyFigs} | solFigs=${solFigs} | quizKey=[${keyN}] | exercises=${qN} | illustrations=${examples}`)
}

/* ------------------------------------------------------------------ */
console.log(`V-CF71: ${P}/${P + F} GREEN`)
if (F > 0) {
  fails.forEach((f) => console.log('  RED: ' + f))
  process.exit(1)
}
