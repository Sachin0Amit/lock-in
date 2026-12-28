import type { Chapter, Lesson } from '../../../types'

/**
 * Computer Fundamentals — chapter 7 "Files and Your Digital Space"
 * (CLOSED COMPLETE by the CS RUN 14 swarm, 2026-11-29, under the
 * whole-chapter cadence: all four seats shipped whole in one first-wave
 * launch — 7.1 'File Management: Files, Folders and the Desktop
 * Metaphor' (V-CF71 130/130, 10,144 words), 7.2 'File Formats: the
 * Extension Contracts' (V-CF72 122/122, 11,862 words), 7.3 'Managing
 * and Protecting Your Digital Space' (V-CF73 120/120, 10,818 words),
 * 7.R 'Unit 7 Completion Review' (V-CF7R 152/152, 12,050 words).
 * 44,874 chapter words; 15 body + 21 solution figures; quiz keys
 * [4,1,0,3,2] / [0,4,2,1,3] / [2,3,0,4,1] / [1,0,3,4,2] pairwise
 * distinct.
 *
 * PROVENANCE: ground = the RUN 13 staged + RUN 14 deepened reference
 * scans banked under citation key `cs-cf-web-ground-ch07`,
 * docs/project/SOURCE_LOG.md — CBSE IT-402 IX 'Domestic Data Entry
 * Operator' + CBSE Computer Applications 165 IX (real books,
 * cbseacademic.nic.in), the banked cs-cf-web-ground-ch06 sibling
 * canon, filesignature.org/forensicspot (magic bytes), MITRE ATT&CK
 * T1036.007 (double extension), CISA/Backblaze/QNAP (3-2-1),
 * Microsoft Learn (MAX_PATH), IEC 80000-13 (kibibyte family),
 * Wikipedia (8.3 filename, Xerox Star), NIST SP 800-63B (passwords),
 * CS Field Guide (lossy vs lossless), OASIS OpenDocument (ZIP
 * packages). STUDY-NEVER-REPRODUCE absolute: every roster, figure,
 * Illustration, quiz item and exercise below is OUR OWN, engine-pinned
 * in the four seat harnesses (docs/research/cf-ch07-wip/v-cf7*.ts)
 * and closed by the Z census (scripts/verify-cs-book2-ch07.ts).
 */

/**
 * part-cf71.ts — CS RUN 14 seat cf71 (the LIBRARY lesson).
 *
 * Lesson 7.1 'File Management: Files, Folders and the Desktop Metaphor'
 * of Computer Fundamentals chapter 7 'Files and Your Digital Space'.
 * The chapter opens with the honest anatomy of the user's digital space:
 * the file as a named sequence of bytes plus its six-field metadata; the
 * folder as a container that nests into a tree (one root, every node one
 * parent, unique sibling names); THE PINNED TREE /home/mira (5 files,
 * 6 folders, 11 nodes, 10 edges, depths 1-5, the school files at depth
 * 5); the desktop metaphor honestly historicized (Xerox 8010 Star 1981,
 * David Canfield Smith naming it, Apple Lisa 1983, Macintosh 1984,
 * Windows 1.0 1985 - Star to Mac gap 3 years, Mac to Windows 1.0 gap
 * 1 year); paths absolute and relative with the stack-machine resolution
 * (the 1-up walk ../Pictures/picnic.png, the 2-up walk
 * ../../Music/song.mp3, the full circle back to school, '.' and '..');
 * the Windows drive-letter shape and the case verdicts (folded on
 * Windows, distinct on Linux); the naming ladder (CP/M 1974 with 8 + 3
 * on 8-inch floppies, the 8.3 ceiling 12, VFAT in Windows 95 lifting
 * names to 255, MAX_PATH 260 = 3 + 256 + 1, 9 forbidden characters on
 * Windows against 2 on Linux); and the version-sort trap (v10 before v2
 * because '1' 0x31 sorts before '2' 0x32) with the zero-pad and ISO
 * date repairs. The deep machinery - inodes, allocation, journaling,
 * permissions enforcement - rides the 'Operating Systems' book on this
 * shelf; this lesson is the user-level meeting.
 *
 * Every number printed here is pinned green by v-cf71.ts (75 engine
 * checks ran GREEN before this prose was written; the pin block closes
 * the ring). All figures are self-contained computed SVGs in the house
 * palette; every geometry constant is derived, never eyeballed.
 * Study-never-reproduce: every roster, witness, figure, Illustration,
 * quiz item and exercise is OUR OWN.
 */

/* palette (vivid set; never blue/indigo) — SPEC_CORE */
const c71 = {
  struct: '#2563eb', ink: '#1e293b', mid: '#64748b', teal: '#059669',
  tealInk: '#334155', conn: '#d97706', accent: '#7c3aed', warn: '#dc2626',
  panelA: '#e2e8f0', panelB: '#e2e8f0', faint: '#94a3b8', white: '#ffffff',
  paper: '#ffffff',
}
const f71 = 'ui-sans-serif, system-ui, sans-serif'

/* text helper — one canonical attribute order (x, y, weight, size,
   fill, anchor) so the engine's clip audit can parse every label */
function cf71T(x: number, y: number, size: number, fill: string, anchor: 'start' | 'middle' | 'end', txt: string, bold = false): string {
  return `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}"${bold ? ' font-weight="bold"' : ''} font-size="${size}" fill="${fill}" text-anchor="${anchor}">${txt}</text>`
}

/* small numbered badge — the step counter used on the walk figures */
const cf71Badge = (bx: number, by: number, n: number): string =>
  `<circle cx="${bx}" cy="${by}" r="11" fill="${c71.teal}" stroke="${c71.tealInk}" stroke-width="1.5"/>` +
  cf71T(bx, by + 3.5, 10, c71.white, 'middle', String(n), true)

/* ================================================================== */
/* BODY FIGURE A — THE PINNED TREE: /home/mira drawn node-and-edge,    */
/* 6 folder boxes + 5 file boxes, depth ticks 0-5, the witness path    */
/* (root-home-mira-Documents-school-essay.odt) highlighted             */
/* ================================================================== */
const cf71TreeSvg = (): string => {
  const W = 760
  const H = 414
  const s: string[] = []
  /* node table: [cx, cy, width, label, isFolder] — depths are rows */
  const rowY = [74, 122, 170, 218, 266, 314]
  const nodes: Array<[number, number, number, string, boolean]> = [
    [380, rowY[0], 64, '/', true],
    [380, rowY[1], 96, 'home', true],
    [380, rowY[2], 96, 'mira', true],
    [176, rowY[3], 128, 'Documents', true],
    [470, rowY[3], 118, 'Pictures', true],
    [648, rowY[3], 96, 'Music', true],
    [110, rowY[4], 104, 'school', true],
    [252, rowY[4], 112, 'notes.txt', false],
    [470, rowY[4], 118, 'picnic.png', false],
    [648, rowY[4], 104, 'song.mp3', false],
    [68, rowY[5], 108, 'essay.odt', false],
    [186, rowY[5], 104, 'data.csv', false],
  ]
  /* edges: parent bottom-centre -> child top-centre, with a witness flag */
  const edges: Array<[number, number, number, number, boolean]> = [
    [380, 86, 380, 102, true],
    [380, 134, 380, 150, true],
    [380, 182, 176, 198, true],
    [380, 182, 470, 198, false],
    [380, 182, 648, 198, false],
    [176, 230, 110, 246, true],
    [176, 230, 252, 246, false],
    [110, 278, 68, 294, true],
    [110, 278, 186, 294, false],
    [470, 230, 470, 246, false],
    [648, 230, 648, 246, false],
  ]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f71}" role="img" aria-label="The pinned folder tree for slash home slash mira: a root slash above home, then mira, branching into the Documents, Pictures and Music folders; Documents holds the school folder and notes dot txt; school holds essay dot odt and data dot csv; Pictures holds picnic dot png; Music holds song dot mp3. Six amber folder boxes and five white file boxes, depth ticks from depth zero to depth five on the right, and a census strip reading six folders plus five files equals eleven nodes and ten edges.">`)
  s.push(cf71T(W / 2, 24, 12, c71.teal, 'middle', 'THE PINNED TREE - /home/mira, EVERY NODE AND EDGE', true))
  s.push(cf71T(W / 2, 42, 9.5, c71.tealInk, 'middle', '6 folders + 5 files = 11 nodes, 10 edges'))
  s.push(cf71T(744, 42, 9.5, c71.tealInk, 'end', 'amber = folder, white = file'))
  for (const e of edges) {
    s.push(`<line x1="${e[0]}" y1="${e[1]}" x2="${e[2]}" y2="${e[3]}" stroke="${e[4] ? c71.accent : c71.conn}" stroke-width="${e[4] ? 1.8 : 1.8}"/>`)
  }
  for (const n of nodes) {
    const [cx, cy, w, label, isFolder] = n
    const x0 = cx - w / 2
    const y0 = cy - 20
    if (isFolder) {
      s.push(`<rect x="${x0}" y="${y0}" width="${w}" height="32" rx="6" fill="${c71.panelB}" stroke="${c71.struct}" stroke-width="2"/>`)
      s.push(cf71T(cx, cy + 4, 10, c71.ink, 'middle', label, true))
    } else {
      s.push(`<rect x="${x0}" y="${y0}" width="${w}" height="32" rx="6" fill="${c71.white}" stroke="${c71.teal}" stroke-width="2"/>`)
      s.push(cf71T(cx, cy + 4, 10, c71.tealInk, 'middle', label))
    }
  }
  for (let d = 0; d <= 5; d++) {
    s.push(cf71T(748, rowY[d] + 3.5, 9.5, c71.tealInk, 'end', `depth ${d}`))
  }
  s.push(`<rect x="16" y="346" width="${W - 32}" height="52" rx="8" fill="${c71.panelB}" stroke="${c71.conn}" stroke-width="2"/>`)
  s.push(cf71T(370, 366, 10, c71.ink, 'middle', 'the census: 6 folders (home, mira, Documents, school, Pictures, Music) + 5 files = 11 nodes, 10 edges', true))
  s.push(cf71T(380, 386, 9.5, c71.tealInk, 'middle', 'the witness: home - mira - Documents - school - essay.odt - five components after the root'))
  s.push(cf71Badge(700, 366, 6))
  s.push(cf71Badge(726, 366, 5))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE B — THE DESKTOP METAPHOR MAP: a monitor holding icons,  */
/* each mapped by a dashed arrow to its tree reality                   */
/* ================================================================== */
const cf71DeskSvg = (): string => {
  const W = 760
  const H = 320
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f71}" role="img" aria-label="The desktop metaphor map: a monitor screen on the left shows two document icons, a folder icon and a trash can; dashed arrows map them to three boxes on the right - document icons are files, the folder icon is a directory, the trash can is the delete command. A bottom strip names the Xerox 8010 Star of 1981 as the first commercial system to ship the graphical interface with icons and the desktop metaphor.">`)
  s.push(cf71T(W / 2, 24, 12, c71.teal, 'middle', 'THE DESKTOP METAPHOR MAP - WHAT THE PICTURE PROMISES', true))
  s.push(cf71T(W / 2, 42, 9.5, c71.tealInk, 'middle', 'the screen offers a desk; the machine keeps a tree - a convenience, not the truth'))
  /* the monitor */
  s.push(`<rect x="36" y="64" width="310" height="186" rx="10" fill="${c71.white}" stroke="${c71.struct}" stroke-width="2"/>`)
  s.push(`<rect x="52" y="80" width="278" height="138" fill="${c71.paper}" stroke="${c71.teal}" stroke-width="1.5"/>`)
  s.push(`<rect x="170" y="250" width="44" height="10" fill="${c71.panelA}" stroke="${c71.conn}" stroke-width="1.5"/>`)
  s.push(`<rect x="150" y="260" width="84" height="8" rx="3" fill="${c71.panelA}" stroke="${c71.conn}" stroke-width="1.5"/>`)
  /* two document icons */
  for (const dy of [98, 158]) {
    s.push(`<rect x="84" y="${dy}" width="38" height="48" rx="3" fill="${c71.panelA}" stroke="${c71.conn}" stroke-width="1.8"/>`)
    s.push(`<line x1="90" y1="${dy + 12}" x2="116" y2="${dy + 12}" stroke="${c71.tealInk}" stroke-width="1"/>`)
    s.push(`<line x1="90" y1="${dy + 20}" x2="116" y2="${dy + 20}" stroke="${c71.tealInk}" stroke-width="1"/>`)
    s.push(`<line x1="90" y1="${dy + 28}" x2="116" y2="${dy + 28}" stroke="${c71.tealInk}" stroke-width="1"/>`)
  }
  /* the folder icon */
  s.push(`<rect x="180" y="97" width="26" height="10" rx="2" fill="${c71.panelB}" stroke="${c71.conn}" stroke-width="1.8"/>`)
  s.push(`<rect x="176" y="104" width="68" height="46" rx="4" fill="${c71.panelB}" stroke="${c71.conn}" stroke-width="1.8"/>`)
  /* the trash can */
  s.push(`<rect x="264" y="146" width="14" height="5" fill="${c71.white}" stroke="${c71.tealInk}" stroke-width="1.5"/>`)
  s.push(`<rect x="247" y="151" width="48" height="7" rx="2" fill="${c71.white}" stroke="${c71.tealInk}" stroke-width="1.8"/>`)
  s.push(`<rect x="252" y="158" width="38" height="46" fill="${c71.white}" stroke="${c71.tealInk}" stroke-width="1.8"/>`)
  s.push(`<line x1="262" y1="164" x2="262" y2="198" stroke="${c71.teal}" stroke-width="1"/>`)
  s.push(`<line x1="270" y1="164" x2="270" y2="198" stroke="${c71.teal}" stroke-width="1"/>`)
  s.push(`<line x1="278" y1="164" x2="278" y2="198" stroke="${c71.teal}" stroke-width="1"/>`)
  /* the three reality boxes */
  const boxes = [
    { y: 64, t: 'DOCUMENT ICONS ARE FILES', d: 'each icon stands for a named byte sequence' },
    { y: 136, t: 'THE FOLDER ICON IS A DIRECTORY', d: 'a container node with children in the tree' },
    { y: 208, t: 'THE TRASH CAN IS A COMMAND', d: 'drag-to-trash issues the delete, not a bin' },
  ]
  for (const b of boxes) {
    s.push(`<rect x="430" y="${b.y}" width="300" height="52" rx="8" fill="${c71.white}" stroke="${c71.struct}" stroke-width="2"/>`)
    s.push(cf71T(580, b.y + 22, 10, c71.ink, 'middle', b.t, true))
    s.push(cf71T(580, b.y + 40, 9.5, c71.tealInk, 'middle', b.d))
  }
  /* the mapping arrows */
  const arrows: Array<[number, number, number, number]> = [
    [126, 122, 424, 88],
    [248, 127, 424, 160],
    [299, 181, 424, 232],
  ]
  for (const a of arrows) {
    s.push(`<line x1="${a[0]}" y1="${a[1]}" x2="${a[2] - 8}" y2="${a[3]}" stroke="${c71.teal}" stroke-width="2" stroke-dasharray="5 4"/>`)
    s.push(`<polygon points="${a[2] - 8},${a[3] - 5} ${a[2] - 8},${a[3] + 5} ${a[2]},${a[3]}" fill="${c71.teal}"/>`)
  }
  s.push(`<rect x="16" y="280" width="${W - 32}" height="28" rx="6" fill="${c71.panelB}" stroke="${c71.conn}" stroke-width="2"/>`)
  s.push(cf71T(W / 2, 298, 9.5, c71.ink, 'middle', 'Xerox 8010 Star, 1981 - the first commercial system to ship the GUI, icons and the desktop metaphor', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE C — THE DOT-DOT WALK: ../../Music/song.mp3 from         */
/* /home/mira/Documents/school, climbed as a numbered 5-step staircase */
/* ================================================================== */
const cf71WalkSvg = (): string => {
  const W = 760
  const H = 310
  const s: string[] = []
  const bw = 170
  const bh = 34
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f71}" role="img" aria-label="The dot-dot walk: resolving dot dot slash Music slash song dot mp3 starting from the folder slash home slash mira slash Documents slash school. Numbered steps climb from the school box up past Documents to mira - each dot-dot pops one folder name off the stack - then push Music and descend to the song dot mp3 file. Two pops and one push complete the absolute path slash home slash mira slash Music slash song dot mp3.">`)
  s.push(cf71T(W / 2, 24, 12, c71.teal, 'middle', 'THE DOT-DOT WALK: ../../Music/song.mp3 FROM /home/mira/Documents/school', true))
  s.push(cf71T(W / 2, 42, 9.5, c71.tealInk, 'middle', 'two pops (school, then Documents), one push (Music), then the file - 2 ups pinned'))
  /* boxes: [cx, cy, name, path, isFolder] */
  const boxes: Array<[number, number, string, string, boolean]> = [
    [150, 232, 'school', '/home/mira/Documents/school', true],
    [150, 162, 'Documents', '/home/mira/Documents', true],
    [150, 92, 'mira', '/home/mira', true],
    [470, 92, 'Music', '/home/mira/Music', true],
    [470, 232, 'song.mp3', '/home/mira/Music/song.mp3', false],
  ]
  for (const b of boxes) {
    const [cx, cy, name, path, isFolder] = b
    s.push(`<rect x="${cx - bw / 2}" y="${cy - 17}" width="${bw}" height="${bh}" rx="6" fill="${isFolder ? c71.panelB : c71.white}" stroke="${isFolder ? c71.struct : c71.teal}" stroke-width="2"/>`)
    s.push(cf71T(cx, cy - 2, 10, isFolder ? c71.ink : c71.tealInk, 'middle', name, isFolder))
    s.push(cf71T(cx, cy + 12, 9, c71.tealInk, 'middle', path))
  }
  /* the walk arrows with their labels */
  s.push(`<line x1="150" y1="215" x2="150" y2="184" stroke="${c71.accent}" stroke-width="2"/>`)
  s.push(`<polygon points="144,186 156,186 150,178" fill="${c71.accent}"/>`)
  s.push(cf71T(162, 202, 9.5, c71.accent, 'start', '.. pops school'))
  s.push(`<line x1="150" y1="145" x2="150" y2="114" stroke="${c71.accent}" stroke-width="2"/>`)
  s.push(`<polygon points="144,116 156,116 150,108" fill="${c71.accent}"/>`)
  s.push(cf71T(162, 132, 9.5, c71.accent, 'start', '.. pops Documents'))
  s.push(`<line x1="235" y1="92" x2="377" y2="92" stroke="${c71.accent}" stroke-width="2"/>`)
  s.push(`<polygon points="378,86 378,98 386,92" fill="${c71.accent}"/>`)
  s.push(cf71T(307, 82, 9.5, c71.accent, 'middle', 'push Music'))
  s.push(`<line x1="470" y1="109" x2="470" y2="206" stroke="${c71.accent}" stroke-width="2"/>`)
  s.push(`<polygon points="464,208 476,208 470,216" fill="${c71.accent}"/>`)
  s.push(cf71T(482, 162, 9.5, c71.accent, 'start', 'song.mp3 - the leaf'))
  /* the five step badges */
  s.push(cf71Badge(73, 219, 1))
  s.push(cf71Badge(73, 149, 2))
  s.push(cf71Badge(73, 79, 3))
  s.push(cf71Badge(393, 79, 4))
  s.push(cf71Badge(393, 219, 5))
  s.push(`<rect x="16" y="262" width="${W - 32}" height="34" rx="8" fill="${c71.panelB}" stroke="${c71.conn}" stroke-width="2"/>`)
  s.push(cf71T(W / 2, 283, 9.5, c71.ink, 'middle', 'the stack after two pops is /home/mira; Music pushes to /home/mira/Music; the file completes the path', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE D — THE NAME-LENGTH LADDER: 8.3 -> 255 -> 260, bars     */
/* drawn to one honest scale (0.68 px per character)                  */
/* ================================================================== */
const cf71LadderSvg = (): string => {
  const W = 760
  const H = 278
  const s: string[] = []
  const k = 0.68
  const barX = 320
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f71}" role="img" aria-label="The name-length ladder: three panels with bars drawn to one scale. CP/M in 1974 allowed eight characters before the dot and three after, twelve characters maximum on eight-inch floppies. VFAT in Windows 95 lifted names to two hundred and fifty-five characters. The Windows whole-path ceiling MAX_PATH is two hundred and sixty, decomposed as three plus two hundred and fifty-six plus one.">`)
  s.push(cf71T(W / 2, 24, 12, c71.teal, 'middle', 'THE NAME-LENGTH LADDER - FROM 8.3 TO 255 TO 260', true))
  s.push(cf71T(W / 2, 42, 9.5, c71.tealInk, 'middle', 'CP/M 1974 ran 8 + 3 on 8-inch floppies; VFAT in Windows 95 lifted names to 255; MAX_PATH holds 260'))
  const panels = [
    { y: 60, t: 'CP/M, 1974 - the 8.3 rule', d: '8 before the dot + 3 after = 12', n: 12, lab: '12 characters max' },
    { y: 122, t: 'VFAT, Windows 95 - long names', d: 'spaces, multiple dots, up to 255', n: 255, lab: '255 per name' },
    { y: 184, t: 'Windows - the whole-path ceiling', d: 'MAX_PATH = 3 + 256 + 1 = 260', n: 260, lab: '260 in total' },
  ]
  for (const p of panels) {
    s.push(`<rect x="40" y="${p.y}" width="680" height="54" rx="7" fill="${c71.white}" stroke="${c71.struct}" stroke-width="2"/>`)
    s.push(cf71T(56, p.y + 20, 10, c71.ink, 'start', p.t, true))
    s.push(cf71T(56, p.y + 36, 9.5, c71.tealInk, 'start', p.d))
    s.push(`<rect x="${barX}" y="${p.y + 40}" width="${p.n * k}" height="8" rx="2" fill="${c71.teal}" stroke="${c71.tealInk}" stroke-width="1"/>`)
    s.push(cf71T(barX + p.n * k + 10, p.y + 48, 9.5, c71.tealInk, 'start', p.lab))
  }
  s.push(`<rect x="16" y="246" width="${W - 32}" height="22" rx="6" fill="${c71.panelB}" stroke="${c71.conn}" stroke-width="2"/>`)
  s.push(cf71T(W / 2, 261, 9.5, c71.ink, 'middle', 'REPORTS.TXT (11 characters) fits 8.3; school-reports.txt needs the 255 rung', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE S1 — the fresh walk board: ../../Reports/annual.pdf */
/* from /home/arjun/Projects/alpha, a five-box chain with stack states */
/* ================================================================== */
const cf71FreshWalkSvg = (): string => {
  const W = 760
  const H = 214
  const s: string[] = []
  const bw = 126
  const bh = 40
  const by = 48
  const xs = [30, 178, 326, 474, 622]
  const names = ['alpha', 'Projects', 'arjun', 'Reports', 'annual.pdf']
  const notes = ['start - the CWD', 'after .. (pop 1)', 'after .. (pop 2)', 'push Reports', 'the file']
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f71}" role="img" aria-label="The fresh walk board: resolving dot dot slash Reports slash annual dot pdf from slash home slash arjun slash Projects slash alpha. Five boxes in a chain - alpha, Projects, arjun, Reports, annual dot pdf - with two pops climbing the stack to slash home slash arjun, then Reports pushing down and the file completing the absolute path slash home slash arjun slash Reports slash annual dot pdf.">`)
  s.push(cf71T(W / 2, 22, 11, c71.teal, 'middle', 'THE FRESH WALK BOARD: ../../Reports/annual.pdf FROM /home/arjun/Projects/alpha', true))
  for (let i = 0; i < 5; i++) {
    const cx = xs[i] + bw / 2
    const isFolder = i < 4
    s.push(`<rect x="${xs[i]}" y="${by}" width="${bw}" height="${bh}" rx="6" fill="${isFolder ? c71.panelB : c71.white}" stroke="${isFolder ? c71.struct : c71.teal}" stroke-width="2"/>`)
    s.push(cf71T(cx, by + 24, 10, isFolder ? c71.ink : c71.tealInk, 'middle', names[i], isFolder))
    s.push(cf71T(cx, by + 56, 9, c71.tealInk, 'middle', notes[i]))
    if (i < 4) {
      const x1 = xs[i] + bw
      s.push(`<line x1="${x1 + 2}" y1="${by + 20}" x2="${x1 + 14}" y2="${by + 20}" stroke="${c71.accent}" stroke-width="2"/>`)
      s.push(`<polygon points="${x1 + 13},${by + 14.5} ${x1 + 13},${by + 25.5} ${x1 + 20},${by + 20}" fill="${c71.accent}"/>`)
    }
  }
  s.push(`<rect x="16" y="118" width="${W - 32}" height="30" rx="6" fill="${c71.paper}" stroke="${c71.teal}" stroke-width="1.5"/>`)
  s.push(cf71T(W / 2, 137, 9.5, c71.tealInk, 'middle', 'the stack: [home, arjun, Projects, alpha] - pop, pop - [home, arjun] - push - [home, arjun, Reports]'))
  s.push(`<rect x="16" y="160" width="${W - 32}" height="40" rx="8" fill="${c71.panelB}" stroke="${c71.conn}" stroke-width="2"/>`)
  s.push(cf71T(W / 2, 178, 10, c71.ink, 'middle', 'two pops climb from alpha to /home/arjun; Reports pushes down; annual.pdf completes the walk', true))
  s.push(cf71T(W / 2, 194, 9.5, c71.tealInk, 'middle', 'the absolute result: /home/arjun/Reports/annual.pdf - reached with exactly 2 ups'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE S2 — the absolute-vs-relative classification panel  */
/* ================================================================== */
const cf71AbsRelSvg = (): string => {
  const W = 760
  const H = 300
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f71}" role="img" aria-label="The absolute versus relative classification panel. The left panel, absolute paths anchored at the root, lists slash home slash mira slash Music slash song dot mp3, slash home slash mira slash Documents slash school slash essay dot odt, a Windows path beginning with the drive letter C, and slash home alone. The right panel, relative paths anchored at the current working directory, lists Documents slash notes dot txt, school slash essay dot odt, dot dot slash Pictures slash picnic dot png with one up, and dot dot dot dot slash Music slash song dot mp3 with two ups.">`)
  s.push(cf71T(W / 2, 24, 12, c71.teal, 'middle', 'ABSOLUTE OR RELATIVE? THE DIVIDING QUESTION', true))
  s.push(cf71T(W / 2, 42, 9.5, c71.tealInk, 'middle', 'does the path begin at the root (a leading slash or a drive letter) or at the CWD?'))
  /* left: absolute */
  s.push(`<rect x="24" y="60" width="352" height="190" rx="8" fill="${c71.white}" stroke="${c71.struct}" stroke-width="2"/>`)
  s.push(cf71T(200, 80, 10.5, c71.ink, 'middle', 'ABSOLUTE - anchored at the root', true))
  const absRows = ['/home/mira/Music/song.mp3', '/home/mira/Documents/school/essay.odt', 'a Windows path begins C: - a drive root', '/home - absolute, even alone']
  absRows.forEach((r, i) => {
    const y = 94 + i * 28
    s.push(`<rect x="40" y="${y}" width="320" height="24" rx="4" fill="${c71.panelA}" stroke="${c71.conn}" stroke-width="1.5"/>`)
    s.push(cf71T(48, y + 16, 9.5, c71.ink, 'start', r))
  })
  /* right: relative */
  s.push(`<rect x="384" y="60" width="352" height="190" rx="8" fill="${c71.white}" stroke="${c71.struct}" stroke-width="2"/>`)
  s.push(cf71T(560, 80, 10.5, c71.ink, 'middle', 'RELATIVE - anchored at the CWD', true))
  const relRows = ['Documents/notes.txt (from /home/mira)', 'school/essay.odt (from /home/mira/Documents)', '../Pictures/picnic.png - 1 up', '../../Music/song.mp3 - 2 ups']
  relRows.forEach((r, i) => {
    const y = 94 + i * 28
    s.push(`<rect x="400" y="${y}" width="320" height="24" rx="4" fill="${c71.panelB}" stroke="${c71.conn}" stroke-width="1.5"/>`)
    s.push(cf71T(408, y + 16, 9.5, c71.ink, 'start', r))
  })
  s.push(`<rect x="16" y="262" width="${W - 32}" height="26" rx="6" fill="${c71.panelB}" stroke="${c71.conn}" stroke-width="2"/>`)
  s.push(cf71T(W / 2, 279, 9.5, c71.ink, 'middle', 'the test: read the FIRST character - a leading slash (or drive letter) means absolute; anything else is relative', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE S3 — the version-sort trap board: honest string     */
/* order v1, v10, v2, v9 beside the zero-padded repair                 */
/* ================================================================== */
const cf71SortSvg = (): string => {
  const W = 760
  const H = 300
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f71}" role="img" aria-label="The version-sort trap board. The left panel shows the honest string order of four files: v1 first, then v10 before v2, then v9 - because the character 1, hex 31, sorts before the character 2, hex 32. The right panel shows the zero-pad repair: v01, v02, v09, v10 now in numeric order. A bottom strip adds the date-stamp repair: 2026-11-09 sorts before 2026-11-10 sorts before 2026-11-29.">`)
  s.push(cf71T(W / 2, 24, 12, c71.teal, 'middle', 'THE VERSION-SORT TRAP, CAUGHT AND REPAIRED', true))
  s.push(cf71T(W / 2, 42, 9.5, c71.tealInk, 'middle', 'honest string order first, then the zero-pad repair beside it'))
  /* left: the trap */
  s.push(`<rect x="24" y="60" width="352" height="180" rx="8" fill="${c71.white}" stroke="${c71.warn}" stroke-width="2"/>`)
  s.push(cf71T(200, 80, 10.5, c71.warn, 'middle', 'THE HONEST STRING ORDER', true))
  const trapRows = ['1.  v1', '2.  v10   - before v2!', '3.  v2', '4.  v9']
  trapRows.forEach((r, i) => {
    const y = 94 + i * 26
    s.push(`<rect x="40" y="${y}" width="320" height="21" rx="4" fill="${c71.panelA}" stroke="${c71.conn}" stroke-width="1.5"/>`)
    s.push(cf71T(48, y + 14.5, 9.5, i === 1 ? c71.warn : c71.ink, 'start', r, i === 1))
  })
  s.push(cf71T(200, 214, 9, c71.tealInk, 'middle', 'the character 1 (0x31) sorts before the character 2 (0x32)'))
  /* right: the repair */
  s.push(`<rect x="384" y="60" width="352" height="180" rx="8" fill="${c71.white}" stroke="${c71.teal}" stroke-width="2"/>`)
  s.push(cf71T(560, 80, 10.5, c71.teal, 'middle', 'THE ZERO-PAD REPAIR', true))
  const fixRows = ['1.  v01', '2.  v02', '3.  v09   - now before v10', '4.  v10']
  fixRows.forEach((r, i) => {
    const y = 94 + i * 26
    s.push(`<rect x="400" y="${y}" width="320" height="21" rx="4" fill="${c71.panelB}" stroke="${c71.conn}" stroke-width="1.5"/>`)
    s.push(cf71T(408, y + 14.5, 9.5, c71.ink, 'start', r, i === 2))
  })
  s.push(cf71T(560, 214, 9, c71.tealInk, 'middle', 'pad to the widest number and the strings obey the arithmetic'))
  s.push(`<rect x="16" y="254" width="${W - 32}" height="30" rx="8" fill="${c71.panelB}" stroke="${c71.conn}" stroke-width="2"/>`)
  s.push(cf71T(W / 2, 273, 9.5, c71.ink, 'middle', 'or date-stamp instead: 2026-11-09 sorts before 2026-11-10, which sorts before 2026-11-29', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE S4 — the case-sensitivity compare: Essay.ODT vs     */
/* essay.odt on Windows (one file) against Linux (two distinct files)  */
/* ================================================================== */
const cf71CaseSvg = (): string => {
  const W = 760
  const H = 260
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f71}" role="img" aria-label="The case-sensitivity compare. The left panel, Windows, case-insensitive: the names Essay dot O D T and essay dot odt fold to the same name, so the folder holds one file. The right panel, Linux, case-sensitive: the same two names differ byte by byte, so the folder holds two distinct files. The same keystrokes, two different libraries.">`)
  s.push(cf71T(W / 2, 24, 12, c71.teal, 'middle', 'ONE PAIR OF NAMES, TWO VERDICTS', true))
  s.push(cf71T(W / 2, 42, 9.5, c71.tealInk, 'middle', 'the case question decides whether Essay.ODT and essay.odt are one file or two'))
  /* left: Windows */
  s.push(`<rect x="24" y="60" width="352" height="160" rx="8" fill="${c71.white}" stroke="${c71.struct}" stroke-width="2"/>`)
  s.push(cf71T(200, 80, 10.5, c71.ink, 'middle', 'WINDOWS - CASE-INSENSITIVE', true))
  s.push(`<rect x="48" y="96" width="140" height="26" rx="5" fill="${c71.panelA}" stroke="${c71.conn}" stroke-width="1.5"/>`)
  s.push(cf71T(118, 113, 10, c71.ink, 'middle', 'Essay.ODT'))
  s.push(cf71T(200, 114, 14, c71.teal, 'middle', '=', true))
  s.push(`<rect x="212" y="96" width="140" height="26" rx="5" fill="${c71.panelA}" stroke="${c71.conn}" stroke-width="1.5"/>`)
  s.push(cf71T(282, 113, 10, c71.ink, 'middle', 'essay.odt'))
  s.push(cf71T(200, 148, 9.5, c71.tealInk, 'middle', 'fold the case and the names agree'))
  s.push(cf71T(200, 182, 13, c71.accent, 'middle', 'ONE file', true))
  /* right: Linux */
  s.push(`<rect x="384" y="60" width="352" height="160" rx="8" fill="${c71.white}" stroke="${c71.struct}" stroke-width="2"/>`)
  s.push(cf71T(560, 80, 10.5, c71.ink, 'middle', 'LINUX - CASE-SENSITIVE', true))
  s.push(`<rect x="408" y="96" width="140" height="26" rx="5" fill="${c71.panelB}" stroke="${c71.conn}" stroke-width="1.5"/>`)
  s.push(cf71T(478, 113, 10, c71.ink, 'middle', 'Essay.ODT'))
  s.push(cf71T(560, 114, 14, c71.warn, 'middle', '!=', true))
  s.push(`<rect x="572" y="96" width="140" height="26" rx="5" fill="${c71.panelB}" stroke="${c71.conn}" stroke-width="1.5"/>`)
  s.push(cf71T(642, 113, 10, c71.ink, 'middle', 'essay.odt'))
  s.push(cf71T(560, 148, 9.5, c71.tealInk, 'middle', 'the bytes of the two names differ'))
  s.push(cf71T(560, 182, 13, c71.warn, 'middle', 'TWO distinct files', true))
  s.push(`<rect x="16" y="232" width="${W - 32}" height="22" rx="6" fill="${c71.panelB}" stroke="${c71.conn}" stroke-width="2"/>`)
  s.push(cf71T(W / 2, 247, 9.5, c71.ink, 'middle', 'know your system before you name: the same keystrokes, two different libraries', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE S5 — the metadata census card for song.mp3: six     */
/* fields, none of them the song's bytes                              */
/* ================================================================== */
const cf71MetaSvg = (): string => {
  const W = 760
  const H = 304
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f71}" role="img" aria-label="The metadata census card for song dot mp3: six fields the system keeps about the file. Name, song dot mp3. Size, 4,194,304 bytes, that is 4 mebibytes. Created, 2026-11-09. Modified, 2026-11-29. Type, MP3 audio. Permissions, read plus write. A bottom strip notes that the metadata is the label on the box while the bytes of the song are the cargo.">`)
  s.push(cf71T(W / 2, 24, 12, c71.teal, 'middle', 'THE METADATA CARD OF song.mp3', true))
  s.push(cf71T(W / 2, 42, 9.5, c71.tealInk, 'middle', 'six fields the system keeps about the file - none of them the song itself'))
  s.push(`<rect x="120" y="60" width="520" height="196" rx="10" fill="${c71.white}" stroke="${c71.struct}" stroke-width="2"/>`)
  const rows = [
    ['name', 'song.mp3'],
    ['size', '4,194,304 bytes (4 MiB)'],
    ['created', '2026-11-09'],
    ['modified', '2026-11-29'],
    ['type', 'MP3 audio'],
    ['permissions', 'read + write'],
  ]
  rows.forEach((r, i) => {
    const y = 88 + i * 26
    if (i > 0) s.push(`<line x1="140" y1="${y - 13}" x2="620" y2="${y - 13}" stroke="${c71.faint}" stroke-width="1"/>`)
    s.push(cf71T(196, y, 9.5, c71.ink, 'end', r[0], true))
    s.push(cf71T(216, y, 9.5, c71.tealInk, 'start', r[1]))
  })
  s.push(`<rect x="16" y="266" width="${W - 32}" height="26" rx="6" fill="${c71.panelB}" stroke="${c71.conn}" stroke-width="2"/>`)
  s.push(cf71T(W / 2, 283, 9.5, c71.ink, 'middle', 'the metadata is the label on the box; the bytes of the song are the cargo', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lesson71: Lesson = {
  id: 'cf-file-management-files-folders-and-the-desktop-metaphor',
  number: '7.1',
  title: 'File Management: Files, Folders and the Desktop Metaphor',
  concepts: [
    'the file as a named sequence of bytes plus its metadata',
    'folders, nesting and the tree: one root, one parent, unique sibling names',
    'the pinned tree /home/mira: 5 files, 6 folders, depths to 5',
    'the desktop metaphor, honestly historicized: Xerox Star 1981 to Windows 1.0 1985',
    'absolute and relative paths, the CWD and the dot-dot walk',
    'naming instincts: 8.3, 255, MAX_PATH 260, forbidden characters',
    'the version-sort trap and the zero-pad and ISO date repairs',
  ],
  objectives: [
    'By the end of this lesson you can say what a file is: a named sequence of bytes, stored as one unit. You can list its six metadata fields: name, size in bytes, created and modified timestamps, type, permissions. You can also say which part of a file the metadata is not.',
    'By the end of this lesson you can draw any folder structure as a tree. You can run the census on the pinned /home/mira tree: 6 folders (home, mira, Documents, school, Pictures, Music), 5 files, 11 nodes, 10 edges - with the school files sitting at depth 5.',
    'By the end of this lesson you can retell the history of the desktop metaphor honestly. The dates: Xerox 8010 Star 1981, Apple Lisa 1983, Macintosh 1984, Windows 1.0 1985 - with David Canfield Smith credited with naming it. You can also say why the metaphor is a convenience layered over the tree, not the truth of the system.',
    'By the end of this lesson you can resolve any path against a current working directory with the stack machine: each .. pops one name, each ordinary name pushes, and . changes nothing. So ../Pictures/picnic.png from /home/mira/Documents lands on /home/mira/Pictures/picnic.png. And ../../Music/song.mp3 from the school folder lands on /home/mira/Music/song.mp3 after exactly 2 ups.',
    'By the end of this lesson you can judge filenames like a craft. You can quote the ceilings: the 8.3 ceiling of 12 characters, the 255-character name rung, and MAX_PATH 260 = 3 + 256 + 1. You can name the 9 forbidden Windows characters against Linux\'s 2 - and the case verdicts: Essay.ODT equals essay.odt on Windows, but not on Linux.',
    'By the end of this lesson you can catch and repair the version-sort trap. You can say why lexicographic (string) order puts v10 before v2: the character 1 (0x31) sorts before 2 (0x32). You can fix it with zero-padding (v09 before v10) or ISO dates (2026-11-09 sorting before 2026-11-10). You can also name the good habits: no spaces, hyphens or underscores, padded numbers, date-stamped names.',
  ],
  prerequisites: ['cf-unit-6-completion-review'],
  sources: ['cs-cf-web-ground-ch07'],
  blocks: [
    // ================================================================
    // 1. WHY FILES AT ALL
    // ================================================================
    { kind: 'heading', text: 'Why Do We Need Files?' },
    { kind: 'para', text: 'Chapters 1 to 6 built you a machine and taught it to talk. You met the box and its brain. You met the software families and the operating system running the show. And you met the wires and the air that join machine to machine. Through all of that, one quiet idea did the carrying. Can you guess what it was? Every photograph you sent, every document you opened, every song you streamed came to you as a **file**. A file is a named thing. It has an address. A system keeps it for you and hands it back when you ask. Now, at last, this chapter opens the box of boxes. What is a file, really? How do folders organise files into a tree? How does a path name one place in that tree? And how does the picture on your screen - the desktop, with its icons and its trash can - relate to the machinery underneath? Lesson 7.1 is your first real meeting with your digital space. The chapter then walks on to what you do inside it.' },
    { kind: 'para', text: 'Start with what you already do, because the whole subject is just the tidy version of it. You save an essay. You find it again next week. You keep school work and photographs in separate places, so neither one buries the other. You rename a file so its name tells you what is inside. You copy a file to a pen drive. You move a file between folders. You drop one into the trash when you no longer want it. Move, copy, rename, delete, organise - five verbs. Behind them stand two nouns: **files** and **folders**. The nouns are what this lesson teaches. The verbs come back in the next lesson. There you will meet them as the commands of the **file manager**. That is the program that shows your files and folders on screen, and lets you work on them.' },
    { kind: 'para', text: 'One piece of honesty before we begin. It sets the method for the whole chapter. This lesson teaches the **user-level** words for files. That means the view from outside: what a file is, how the tree is shaped, how paths resolve, how names should behave. The deep machinery stays behind its door. How does the system make room on the disk for a file\'s bytes? What is an inode? How does journaling let a file system survive a crash? How do permissions get enforced? Those questions belong to another door on this shelf: the **Operating Systems** book owns that ground. We will name its doorstep when we reach it. What you learn here is the meeting layer. Every user, every programmer and every examination meets this layer first. Learn it the way a driver learns a car. Thoroughly, honestly - and without pretending to be the engine.' },

    // ================================================================
    // 2. THE FILE
    // ================================================================
    { kind: 'heading', text: 'The File: A Box of Bytes with a Name' },
    { kind: 'para', text: 'Strip away the icons. Strip away the apps. Then ask: what is the system really keeping for you? The answer is wonderfully small. An essay? A photograph? A song? A spreadsheet? Each one shrinks to a **sequence of bytes** - bytes in a row, stored by the system as one unit, reached by a name. That is the whole idea. It is small enough to deserve a formal statement.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — file', text: 'A **file** is said to be a named sequence of bytes that the system stores as a single unit. In five-year-old words: a file is a named box of bytes, and the system always treats it as one thing. Every file also carries a small card of **metadata** next to its bytes: the name, the size in bytes, the timestamps (created and modified), the type, and the permissions. Think of a lunchbox. The sandwich inside is the bytes. The label stuck on the lid is the metadata. Symbolically: file = bytes (the cargo) + metadata (the label on the box). And it is the file - never a fragment of it - that the system moves, copies, renames and deletes as one thing.' },
    { kind: 'para', text: 'The definition has two halves. They pull in different directions. Both matter. The **bytes** are the cargo. They are the actual letters of the essay, the actual sound samples of the song, the actual pixel colours of the photograph. Nothing in the definition cares what those bytes mean. The file system stores them faithfully and blindly. The **metadata** is the label on the box. It says what you call the file (the name). It says how long the byte row is (the size, measured in bytes). It says when it was born and when it last changed (the created and modified timestamps). It says what kind of thing the name\'s tail declares (the type). And it says who may read or change it (the permissions). Six fields. Not one of them is the cargo.' },
    { kind: 'table', caption: 'The six-field metadata census every file carries. Read it as the label on the box. No field ever touches the bytes inside.', head: ['Field', 'What it writes down', 'A value you might see'], rows: [
      ['name', 'what you call the file, tail included', 'essay.odt'],
      ['size', 'how long the byte row is', '4,194,304 bytes'],
      ['created', 'the day it first existed', '2026-11-09'],
      ['modified', 'the day it last changed', '2026-11-29'],
      ['type', 'the kind of thing the tail says it is', 'ODT document'],
      ['permissions', 'who may read, write or run it', 'read + write'],
    ] },
    { kind: 'para', text: 'The metadata is not decoration. It is what the system reads when you ask everyday questions. Ask *how big is this song?* The system looks at the size field. It touches zero bytes of the music. Ask *what did I change last?* It sorts by the modified timestamp. Ask *may I open this?* It checks the permissions. A file browser can list a thousand files in a blink. Why? Because the answers live on the labels, not in the cargo. And when a file is copied, both halves travel. The bytes go, and a fresh label goes with them - usually a new created timestamp and a new home written on the card.' },
    { kind: 'example', title: 'Illustration 1. The metadata card: a music file shows size 4,194,304 bytes, created 2026-11-09, modified 2026-11-29. Name all six metadata fields, and say which answers needed zero bytes of the song.', steps: [
      'Take the census in order, one field at a time: name, size, created, modified, type, permissions.',
      'So, the name is song.mp3 - what you and the system both call it.',
      'Now, the size reads $4{,}194{,}304$ bytes. That is $4 \\times 1{,}048{,}576 = 4$ MiB - the length of the byte row.',
      'And, the timestamps: created 2026-11-09, modified 2026-11-29 - twenty days of life.',
      'Next, the type is MP3 audio - the extension on the tail says so. The permissions read: read + write.',
      'Hence all six answers come from the label alone. Not one needed a single byte of the song itself.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'Note — the file travels as one piece', text: 'Notice what the definition makes easy to carry. The system stores the bytes as one unit. So the file is the thing it can hand around. It is the attachment on a mail. It is the item in a download list. It is the thing a pen drive carries in its pocket. Programs may open a file and work on little pieces of it. But custody - moving, copying, renaming, deleting - always happens to the whole file. Keep that in mind. The file manager of the next lesson will then feel like tidy bookkeeping, not magic.' },
    { kind: 'para', text: 'A note on **types**, because the metadata field called type deserves one careful word. Usually the type rides at the tail of the name, after a dot: .odt for a document, .png for an image, .mp3 for audio, .csv for table data. But that tail - the **extension** - is a promise made by naming habit, not a guarantee made by physics. Rename song.mp3 to song.txt. Does one byte of the song change? Not one whit. Modern systems peek at the bytes themselves when they truly need to know, and lesson 7.2 takes up the full census of file types. For this lesson, the extension is simply the fifth field of the metadata - a useful naming habit, not a law of nature.' },
    // ================================================================
    // 3. FOLDERS AND THE TREE
    // ================================================================
    { kind: 'heading', text: 'Folders Build a Tree' },
    { kind: 'para', text: 'A thousand files with no order would be a stamp collection without an album. Where would anything be? The **folder** is the album. And its power comes from one generous permission: a folder may hold not only files but other folders too. Nest a folder inside a folder, inside a folder. The shape that grows is a **tree**. That one shape is how every system you will ever use organises storage. Windows? A tree. macOS? A tree. Linux, Android, the cloud drives? Trees, every one of them.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — folder (directory)', text: 'A **folder** (also called a **directory**) is said to be a container that holds files and other folders. In five-year-old words: a folder is a box that holds papers - and other boxes too. Because folders nest inside folders, the whole storage structure forms a **tree**. It has exactly one **root** at the top. Every node except the root has exactly one **parent** folder. And inside any one folder, no two children share a name. Symbolically: storage = a tree with one root, many depths, unique sibling names. And a **path** is simply the list of folders from the root down to any node.' },
    { kind: 'para', text: 'The three clauses of that definition each earn their place. *One root*: somewhere at the very bottom of everything sits one single top-level folder. It is written / (a lone slash) on Linux and macOS, and a drive letter like C: on Windows. Everything else lives inside it, or inside one of its children. *One parent each*: a folder may live inside exactly one parent folder. Never two. That is what makes the shape a tree rather than a tangled web. It is also why there is always exactly one way down from the root to any file. *Unique sibling names*: inside one folder, names must not collide. You cannot keep two different files both called essay.odt inside the same school folder. But the same name may happily live in different folders - which is why every machine on earth can have its own Documents.' },
    { kind: 'callout', tone: 'theorem', title: 'Theorem — the tree laws', text: 'For any storage tree: (i) there is exactly one root, and every other node has exactly one parent; (ii) therefore the number of edges is exactly the number of nodes minus one; (iii) the **depth** of a node - the count of folders from the root down to it - is well defined, and a path spelling those folders in order names the node unambiguously. Hence: nodes = folders + files, edges = nodes - 1, and no two siblings share a name. In five-year-old words: count every box and every paper - those are the nodes. Take one away, and you have the joining lines - the edges. And the depth of a thing is just how many steps down it sits from the top.' },
    { kind: 'para', text: 'Now meet the tree this lesson will carry through every figure, Illustration and exercise. We pin it once and use it everywhere. Mira is a student. She has a home area on the machine - naturally called her home folder. Inside it she keeps three folders: Documents, Pictures and Music. Documents holds her school folder. The school folder holds two files. Documents also holds a loose note. Pictures holds one photograph. Music holds one song. Drawn honestly:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) /home/mira/Documents/school/essay.odt - the essay, deepest of all;',
      '(ii) /home/mira/Documents/school/data.csv - its data file, beside it;',
      '(iii) /home/mira/Documents/notes.txt - a loose note one level up;',
      '(iv) /home/mira/Pictures/picnic.png - the photograph;',
      '(v) /home/mira/Music/song.mp3 - the song.',
    ] },
    { kind: 'figure', caption: 'The pinned tree, drawn whole: six folders (home, mira, Documents, school, Pictures, Music) and five files (essay.odt, data.csv, notes.txt, picnic.png, song.mp3) - 11 nodes joined by 10 edges, exactly one root, every node one parent. The orange edges trace the witness path the lesson keeps returning to: /home/mira/Documents/school/essay.odt, five components after the root. Count as you read: every box or paper is a node, every joining line is an edge.', svg: cf71TreeSvg() },
    { kind: 'para', text: 'Run the census on the figure. Counting is how you make a structure yours. Folders first: home, mira, Documents, school, Pictures, Music. That is **6 folders**. Then the files: essay.odt, data.csv, notes.txt, picnic.png, song.mp3. That is **5 files**. Total nodes: $6 + 5 = 11$. And by the tree laws, exactly $11 - 1 = 10$ edges. Now the depths. home sits at depth 1. mira sits at 2. The three content folders sit at 3. school sits at 4. Of the files, notes.txt, picnic.png and song.mp3 sit at depth 4. The two school files - essay.odt and data.csv - sit at **depth 5**. Those are the deepest points of the tree. Say the witness path out loud and the depth counts itself: home, mira, Documents, school, essay.odt. Five names, five levels.' },
    { kind: 'example', title: 'Illustration 2. The census: count the folders, the files, the nodes and the edges of the pinned /home/mira tree. Then check the edge count against the one-parent law.', steps: [
      'Take the folders first: home, mira, Documents, school, Pictures, Music. So that is $6$ folders.',
      'Now, the files: essay.odt, data.csv, notes.txt, picnic.png, song.mp3. So that is $5$ files.',
      'And, the nodes: $6 + 5 = 11$ in all.',
      'Check the edges with the tree law: every node except the root has exactly one parent, so edges $= 11 - 1 = 10$.',
      'Hence the census reads: 6 folders, 5 files, 11 nodes, 10 edges. Count the edges in the figure, one by one - the law checks out.',
    ] },
    { kind: 'derivation', title: 'The tree census, derived', statement: 'Count the pinned /home/mira tree from its two rosters and the one-parent law, and check the depths against the witness path.', steps: [
      { label: 'Count the folders', formula: '6', explanation: 'home, mira, Documents, school, Pictures, Music - each one a box, each drawn amber in the figure.' },
      { label: 'Count the files', formula: '5', explanation: 'essay.odt, data.csv, notes.txt, picnic.png, song.mp3 - the byte rows themselves.' },
      { label: 'Add the nodes', formula: '6 + 5 = 11', explanation: 'folders and files together make the nodes of the tree.' },
      { label: 'Apply the one-parent law', formula: '11 - 1 = 10', explanation: 'every node except the root gives exactly one edge to its parent, so the edge count is nodes minus one.' },
      { label: 'Verify the deepest depth', formula: '\\text{depth}(\\text{essay.odt}) = 5', explanation: 'home, mira, Documents, school, then the file itself - five steps down from the root.' },
    ], result: 'The pinned tree carries $11$ nodes and $10$ edges, with depths running from 1 to 5 - and the school files sit deepest of all.' },
    { kind: 'example', title: 'Illustration 3. The depth count: how deep do essay.odt and notes.txt sit - and how deep is the school folder itself?', steps: [
      'Take essay.odt and walk down from the root: home (1), mira (2), Documents (3), school (4), essay.odt (5).',
      'So, the essay sits at depth 5 - count the names below the root, file included.',
      'Now, notes.txt: home (1), mira (2), Documents (3), notes.txt (4) - depth 4, one level higher.',
      'And, the school folder itself: home (1), mira (2), Documents (3), school (4) - depth 4, same level as notes.txt.',
      'Hence file depths run from 4 to 5, and the deepest folders sit at 4. The tree is five levels tall in all.',
    ] },
    { kind: 'equation', latex: '\\text{depth}(p) = \\#\\{\\text{components of } p \\text{ after the root}\\} = 5 \\text{ for } \\texttt{/home/mira/Documents/school/essay.odt} \\tag{1}', note: 'The depth of a node is how many path components sit below the root. The witness path has five - home, mira, Documents, school, essay.odt. And written out in full, that same path is 37 characters long, slashes included.' },
    { kind: 'callout', tone: 'insight', title: 'Note — unique names, repeated freely', text: 'The sibling-name rule is local, not global. That locality is a feature. Mira\'s tree may hold notes.txt inside Documents. At the very same time, a thousand other folders on the same disk hold their own notes.txt. No collision occurs - they never share a parent. Only inside one folder must a name be unique. That is why renaming a file inside its own folder needs care. And it is why the same name at different depths is not a contradiction. It is the norm.' },
    { kind: 'para', text: 'One vocabulary note before the metaphor arrives, because two words for one idea trip examinations. **Folder** and **directory** are synonyms - two names, one idea. The first is the desktop-metaphor word: a picture of a paper folder. The second is the older system word: a listing of names - a directory - that the system keeps for each container. Screens and windows say folder. Commands and textbooks often say directory. The examination world uses both words freely, and so shall we. A **subfolder** (or **subdirectory**) is simply a folder inside another folder. The folder holding it is its **parent**. Two folders sharing a parent are **siblings** - Mira\'s Documents, Pictures and Music are the three siblings of her tree.' },

    // ================================================================
    // 4. THE DESKTOP METAPHOR
    // ================================================================
    { kind: 'heading', text: 'The Desktop Picture: An Honest History' },
    { kind: 'para', text: 'Where did the picture on your screen come from - the one with its little document icons, its folder icons, its trash can in the corner? It did not fall from the sky. And it is older than most of its users. The picture is a **metaphor** - a stand-in picture. The screen pretends to be a desk top. Files pretend to be papers on the desk. Folders pretend to be paper folders. Deleting pretends to be dropping a paper into the waste-paper basket. Every good metaphor makes the same promise. The strange thing (a storage tree of numbered bytes) will behave just like a familiar thing (an office desk). And every metaphor wears the same warning label: it is a convenience layered over a different truth. You have already met that truth. The machine keeps a tree.' },
    { kind: 'callout', tone: 'historical', title: 'History — the metaphor gets a commercial ship date', text: 'Our own retelling of the record. The desktop metaphor was born at Xerox\'s research outpost. David Canfield Smith is credited with naming it. His 1970s doctoral work argued that a computer screen could model a physical desk, papers and folders included. The **Xerox 8010 Star** shipped in **1981** as the first commercial system built around the **GUI** - the graphical user interface: windows, icons, menus, the desktop metaphor. It priced like furniture, and it sold to offices rather than homes. **Apple Lisa** followed in **1983** - a 2-year gap. The **Macintosh** arrived in **1984**, 1 year later again, and carried the metaphor to the mass market. **Windows 1.0** landed in **1985**, 1 more year, and brought it to the IBM-compatible world. Two gaps are worth quoting: Star to Mac is 3 years, and Mac to Windows 1.0 is 1 year. The idea spread fast once it shipped. Who saw what at Xerox, and what was borrowed from whom? Those stories are labours of legend. The dates and the ship order are the verifiable spine - and they are the ones this lesson pins.' },
    { kind: 'figure', caption: 'The desktop metaphor map: a screen offering two document icons, a folder icon and a trash can - each one mapped by an arrow to its tree reality. Icons are files. The folder icon is a directory. The trash can is the delete command. The Xerox 8010 Star (1981) was the first commercial system to ship this picture. And underneath it, the machine never stopped keeping a tree.', svg: cf71DeskSvg() },
    { kind: 'para', text: 'Read the figure as a translation table and you hold the whole metaphor. The document icon on the desktop *is* a file - the same named row of bytes, wearing a picture. The folder icon *is* a directory. Double-click it and the system walks one level down the tree, then shows you that node\'s children. The trash can *is* a command. Drag an icon onto it and you have issued a delete - or at least the first stage of one. Nothing new is created by the picture. It only makes the tree wearable. Say the honest reading plainly: **the metaphor is a convenience layered over the tree, not the truth of the system**. The desk is theatre. The tree is what is actually there.' },
    { kind: 'para', text: 'Where does the metaphor honestly mislead? Three spots are worth naming now. First, the desktop itself is a folder - a special one the system shows you first. It is not a separate world. Files on the desktop live in the tree like everything else. Second, the trash can suggests a place. For a while, it is one: deleted files do linger in a holding folder. But emptying it does not shred the bytes. It releases them. **Cybersecurity** - the book on this shelf that owns threat and recovery theory - keeps the full story of what deletion really leaves behind. Third, icons whisper that a file lives *on* the screen. The screen is only ever a viewing window. The storage lives elsewhere - these days as often a cloud drive as the machine in front of you. That transport story belongs to **Computer Networks**.' },
    { kind: 'example', title: 'Illustration 4. Reading the desktop on the tree: Mira drags picnic.png from her Pictures folder onto her desktop, then drops an old draft into the trash. Say both moves in tree language.', steps: [
      'Take the photograph first: dragging an icon only changes where the tree shows the file.',
      'So, picnic.png moves from the Pictures folder into the special desktop folder. One node, one new parent - and still the same bytes of cargo.',
      'Now, the draft: dropping its icon on the trash issues the delete. Strictly, it is a move into a holding folder, from which the system may later release the bytes.',
      'And, the screen never held either file. It only drew icons - little pictures standing for files whose bytes live in storage.',
      'Hence both gestures are tree operations wearing desk clothing: a re-parenting, and a staged deletion.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'Note — metaphors are for hands, trees are for minds', text: 'Use the metaphor for your hand. Use the tree for your head. The desk picture tells your hand where to drag. The tree tells your head where things are, what a path means, and why the same name can exist twice. Every skill later in this chapter - searching, sorting, resolving paths - is a tree skill. And the students who struggle with file management? Almost always, they are trying to reason with the metaphor where only the tree will answer.' },
    // ================================================================
    // 5. PATHS: ABSOLUTE AND RELATIVE
    // ================================================================
    { kind: 'heading', text: 'Paths: Two Ways to Say Where' },
    { kind: 'para', text: 'A tree with unnamed places is a map without street names. The **path** is the naming system. It could hardly be simpler: to name a node, list the folders you pass through, from a starting point down to it, with slashes between. The only real question is the starting point. There are exactly two answers on offer - the root, or wherever you happen to be standing. Those two answers give you the two kinds of path. And the difference between them is the single most useful idea in this lesson.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — absolute and relative paths', text: 'An **absolute path** is said to be a path that begins at the root of the tree: it starts with the slash character / and spells every folder from the root down to the node, so it names the node the same way no matter where you stand. A **relative path** is said to be a path that begins at the **current working directory** (CWD) - the folder you are working in right now - and spells only the remaining steps. In five-year-old words: an absolute path is a full home address. It works from anywhere. A relative path is directions from wherever you are standing - shorter, but only good from that one spot. Symbolically: absolute = / + components from the root; relative = components from the CWD, with . meaning right here and .. meaning the parent, one level up.' },
    { kind: 'para', text: 'Run both kinds on the witness file before any formal talk. The absolute path of Mira\'s essay is /home/mira/Documents/school/essay.odt. Start at the root slash. Then home, then mira, then Documents, then school, then the file. That is **5 components after the root**, and 37 characters written out. A relative path for the same file depends on where you stand. Stand in /home/mira, and you would write Documents/notes.txt to reach the loose note - 2 components. Stand in /home/mira/Documents, and you would write school/essay.odt - 2 components again. Same tree. Same file. Shorter directions - because the start is understood.' },
    { kind: 'para', text: 'Why do systems offer both? Because each one is honest about a different need. The absolute path is a **full address**. Think of a postal address. It is valid from anywhere. When you must name a file with zero doubt - in a configuration file, in a program, in an examination answer - use an absolute path. The relative path is **directions from where you stand**. It is shorter, and quietly smarter. If Mira renamed her whole Documents folder to Schoolwork, every relative path inside it would keep working, unchanged. Absolute paths written down elsewhere would all break. That is why programmers lean relative, and archivists lean absolute. You will lean on both.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — the current working directory and the two dots', text: 'The **current working directory** (CWD) is said to be the folder a program or session treats as *here* - the anchor for every relative path it uses. In five-year-old words: the CWD is the rug you are standing on. Every relative path starts from that rug. Two special names live inside every folder. **.** (a single dot) names the folder itself - right here. **..** (dot-dot) names its parent - one level up. Symbolically: from any folder F, the path . stays at F, and each .. pops exactly one folder name off the stack of the path down to F.' },
    { kind: 'para', text: 'The two dots are where path arithmetic becomes a real skill. So take them slowly. Stand in /home/mira/Documents. The name of where you are ends in Documents. So .. means: drop that last name. Now you are at /home/mira. Stand one level deeper, in /home/mira/Documents/school. One .. takes you to /home/mira/Documents. A second .. takes you to /home/mira. Each .. pops exactly one name. And the order never changes: walk up one rung per dot-dot, then walk down by any names that follow. This is a **stack** - a pile of folder names, where only the top one is free to move. Resolving a relative path is pushing and popping that pile. Say it as a procedure:' },
    { kind: 'algorithm', title: 'RESOLVING A RELATIVE PATH AGAINST THE CWD', lines: [
      { code: 'read the CWD (the current working directory)', note: 'every relative path is shorthand for a walk that starts here.' },
      { code: 'split the relative path at its slashes', note: 'each piece is a component: a name, a dot, or a dot-dot.' },
      { code: 'for each component, left to right:', note: 'one component at a time, never out of order.' },
      { code: '  .   keeps the stack unchanged', note: 'a lone dot means right here - it changes nothing.' },
      { code: '  ..  pops one name off the stack', note: 'dot-dot means parent: the last folder name leaves the pile.' },
      { code: '  name pushes onto the stack', note: 'an ordinary name enters that folder - or names the file, if it is last.' },
      { code: 'join the stack with / and prefix the root /', note: 'the result is the absolute path the relative one stood for.' },
      { code: 'sanity: never pop more names than you have', note: 'popping past the root is an error the system reports - not a wrap-around.' },
    ], note: 'The procedure is a stack machine: the CWD is the initial stack, .. pops, ordinary names push, and the final stack spells the absolute path. Every pinned walk in this lesson is this machine, run by hand.' },
    { kind: 'para', text: 'Now run the machine on the three pinned walks - the ones this lesson, its figures and its examinations keep returning to. Walk one, the single pop: from /home/mira/Documents, resolve ../Pictures/picnic.png. Walk two, the double pop: from /home/mira/Documents/school, resolve ../../Music/song.mp3. Walk three, the full circle: from /home/mira/Documents/school, resolve ../../Documents/school/data.csv. The figure draws the second walk, the deepest one. Read it as the machine\'s trace, made visible.' },
    { kind: 'figure', caption: 'The dot-dot walk, drawn as a numbered staircase: resolving ../../Music/song.mp3 from /home/mira/Documents/school. Pop school. Pop Documents - 2 ups in all - and land at /home/mira. Then push Music, and go down to the file. Every relative path resolves by exactly this push-and-pop arithmetic.', svg: cf71WalkSvg() },
    { kind: 'example', title: 'Illustration 5. One file, three addresses: say where essay.odt lives (a) as an absolute path, (b) as a relative path from /home/mira, (c) as a relative path from /home/mira/Documents.', steps: [
      'Take the absolute form first: start at the root and spell out every folder - /home/mira/Documents/school/essay.odt, 5 components after the root.',
      'So, (b) from /home/mira the walk is Documents, school, essay.odt: the relative path Documents/school/essay.odt.',
      'Now, (c) from /home/mira/Documents the first component is already behind you: school/essay.odt.',
      'Check the saving: 5 components shrink to 3, then to 2. Each step up the tree cuts one name off the directions.',
      'Hence the same file answers to three honest addresses. Which one you pick is a choice of where you stand.',
    ] },
    { kind: 'example', title: 'Illustration 6. The single pop: from /home/mira/Documents, resolve ../Pictures/picnic.png step by step.', steps: [
      'Take the CWD stack: home, mira, Documents - three names below the root.',
      'So, the .. pops the last name: Documents leaves the pile. The stack now reads home, mira - you stand at /home/mira.',
      'Now, Pictures pushes onto the stack: home, mira, Pictures - the folder /home/mira/Pictures.',
      'And, the final component is a file name: picnic.png completes the walk.',
      'Hence ../Pictures/picnic.png from /home/mira/Documents is /home/mira/Pictures/picnic.png - one pop, one push, one leaf.',
    ] },
    { kind: 'example', title: 'Illustration 7. The double pop: from /home/mira/Documents/school, resolve ../../Music/song.mp3 step by step.', steps: [
      'Take the CWD stack: home, mira, Documents, school.',
      'So, the first .. pops school - the stack now reads home, mira, Documents.',
      'Now, the second .. pops Documents - the stack reads home, mira. You stand at /home/mira.',
      'And, Music pushes down. Then the file name lands: song.mp3.',
      'Hence ../../Music/song.mp3 from /home/mira/Documents/school is /home/mira/Music/song.mp3 - exactly 2 ups, then one push, then the leaf.',
    ] },
    { kind: 'example', title: 'Illustration 8. The full circle: from /home/mira/Documents/school, resolve ../../Documents/school/data.csv and say what the walk proves.', steps: [
      'Take the CWD stack again: home, mira, Documents, school.',
      'So, two pops take away school and then Documents, landing you at /home/mira.',
      'Now, push Documents, then school - the stack is home, mira, Documents, school again.',
      'And, the file data.csv completes a walk that ends where it started.',
      'Hence the resolution is /home/mira/Documents/school/data.csv - the CWD itself. The walk proves that ..-walks are ordinary arithmetic: climb two, descend two, arrive home.',
    ] },
    { kind: 'derivation', title: 'Resolving the double pop, derived', statement: 'Start from the CWD stack [home, mira, Documents, school] and resolve ../../Music/song.mp3 component by component.', steps: [
      { label: 'Start from the CWD', formula: '[\\text{home}, \\text{mira}, \\text{Documents}, \\text{school}]', explanation: 'the stack holds one name per folder, from the root down to where you stand.' },
      { label: 'First dot-dot pops school', formula: '[\\text{home}, \\text{mira}, \\text{Documents}]', explanation: 'dot-dot means parent: the deepest name leaves the stack first.' },
      { label: 'Second dot-dot pops Documents', formula: '[\\text{home}, \\text{mira}]', explanation: 'the second pop lands at /home/mira - two ups in all.' },
      { label: 'Music pushes down', formula: '[\\text{home}, \\text{mira}, \\text{Music}]', explanation: 'an ordinary name enters the folder it names.' },
      { label: 'The leaf names the file', formula: '[\\ldots, \\text{song.mp3}]', explanation: 'the last component is a file, so the walk stops at it.' },
    ], result: 'The resolved path is /home/mira/Music/song.mp3 - two pops, one push, one leaf.' },
    { kind: 'para', text: 'A caution worth its own box: the dots are counted, not felt. Two dot-dots mean exactly two pops, wherever they appear. The system does not guess that you *meant* the folder next door. And a dot-dot never wraps around. Popping past the root is an error, reported plainly - there is nothing above the root to pop into. Students who treat .. as *roughly up a bit*, instead of *exactly one name*, pay a price. Their files end up one folder away from where they meant them to go.' },
    { kind: 'table', caption: 'The two path families, side by side. The first character of a path settles its family every time.', head: ['Question', 'Absolute path', 'Relative path'], rows: [
      ['where does the walk start?', 'the root of the tree', 'the current working directory'],
      ['how does it begin?', 'a leading slash / (or a drive letter on Windows)', 'a name, a dot, or a dot-dot'],
      ['does it work from anywhere?', 'yes - a full address', 'only from its own CWD'],
      ['pinned witness', '/home/mira/Documents/school/essay.odt (5 components)', 'school/essay.odt from /home/mira/Documents (2 components)'],
      ['who leans on it?', 'configurations, programs, examinations', 'everyday work, portable projects'],
    ] },
    { kind: 'para', text: 'And what about Windows, whose paths look like another dialect? Underneath, it is the same tree in a different coat. A **drive letter** (C:) names the root of each disk. The separator between components is the **backslash** instead of the slash. Mira\'s essay on a Windows machine would live at the address C:\\Users\\mira\\Documents\\essay.odt. Drive letter, colon, backslash - then the same component-by-component walk down, 5 components in all. Nothing conceptual changes. Absolute still means rooted (now at a drive). Relative still means from-here. And . and .. still mean the same two things. Only the punctuation differs. A dialect, not a different language.' },
    { kind: 'callout', tone: 'warn', title: 'Caution — the case verdict differs by system', text: 'On Windows, name-matching is **case-insensitive** - big letters and small letters count as the same. Essay.ODT and essay.odt are one name there. Save the second into a folder holding the first, and you rewrite the one file. On Linux, names are **case-sensitive** - every letter\'s case counts. Essay.ODT and essay.odt are two distinct files, and one folder can hold both at once. Same keystrokes, two different verdicts. So know your system before you let case do the organising. One habit travels safely between both worlds: let case decorate, never discriminate. school-reports.txt and SchoolReports.txt should not be two different files on purpose.' },
    { kind: 'para', text: 'That caution closes the paths section with its one big habit: **precision about where you stand**. Every path question - absolute or relative, Linux or Windows - comes down to two moves. Name your starting point. Then walk the components one at a time, popping on each dot-dot. The exercises hammer exactly this. The examination world loves it, because a path is either right or wrong, with nothing in between. That makes it the rare computer-science question that marks itself.' },
    // ================================================================
    // 6. NAMING INSTINCTS
    // ================================================================
    { kind: 'heading', text: 'Naming: The Good Habits' },
    { kind: 'para', text: 'You now have files, a tree and paths. What remains is the craft that ties them together: **naming**. A filename is the one part of the metadata you write yourself. Every day. Forever. And like every daily habit, it quietly decides whether your digital life runs smooth or snags. The rules of legal naming have a history worth knowing. The history explains the rules\' odd shapes - and the examinations ask for the numbers.' },
    { kind: 'para', text: 'The story begins in **1974**. CP/M was the system, running on 8-inch floppy disks. Its designers gave every file an **8-character name and a 3-character type** - the famous **8.3** convention. Why so tiny? To fit the disk\'s modest directory records. MS-DOS inherited the convention whole when it adopted the FAT file system. For two decades the ceiling held: 8 characters before the dot, 3 after - **12 characters in all** if you count the dot. SCHEDULE.TXT hits the ceiling exactly. REPORTS.TXT (11 characters) slips under, one character to spare. The price was a generation of cryptic names: REPORT1.TXT, REPORT2.TXT - names that said nothing and sorted worse.' },
    { kind: 'figure', caption: 'The name-length ladder, bars drawn to one honest scale: CP/M in 1974 allowed 8 characters before the dot and 3 after (12 in all) on 8-inch floppies. VFAT, arriving with Windows 95, lifted names to 255 characters - spaces and multiple dots included. And the Windows whole-path ceiling MAX_PATH stands at 260 = 3 + 256 + 1. Each rung of the ladder is a decade of naming history.', svg: cf71LadderSvg() },
    { kind: 'para', text: 'The ladder\'s next rung came with **Windows 95**. Its VFAT extension to FAT finally lifted filenames to **255 characters**. Along the way it made spaces and multiple dots legal. So school-reports.txt could at last become school reports, version two final.txt - if its author insisted. Modern systems keep the 255-character figure as the practical **per-component** ceiling: each name in a path may run to 255 characters. Windows then adds one more bound on the **whole path** - the famous **MAX_PATH = 260**, an array-sized limit inherited from the earliest Windows APIs. Its arithmetic is worth doing once.' },
    { kind: 'equation', latex: '\\text{MAX\\_PATH} = \\underbrace{3}_{\\text{drive} + \\text{colon} + \\text{backslash}} + \\underbrace{256}_{\\text{path characters}} + \\underbrace{1}_{\\text{NUL terminator}} = 260 \\tag{2}', note: 'The Windows classic path ceiling, taken apart: three characters buy the drive head, such as C:. Then 256 characters spell out the rest of the path. One final slot holds the NUL byte - the full stop that ends a C string. Longer paths exist on modern Windows, but only by explicit opt-in. The 260 figure remains the one examinations quote.' },
    { kind: 'para', text: 'Then there are the characters that no rung of the ladder ever allowed. Windows forbids exactly **9** characters in filenames: the slash /, the backslash \\, the colon :, the asterisk *, the question mark ?, the double quote ", the angle brackets < and >, and the vertical bar |. Each ban has a reason. Those characters already have jobs - in paths, in wildcards, in shell syntax. The set is small enough to learn by heart: two pairs of brackets, three punctuation marks, and four more. Linux is sparser. It forbids exactly **2**: the slash / (the separator, same as on Windows) and the NUL byte (which no filename may ever contain). Every system also reserves the two dot-names: . and .. are the here and the parent. They are never free as ordinary filenames.' },
    { kind: 'table', caption: 'The naming laws, system by system - the numbers the examinations ask. Watch what each column bans, and the year each ceiling arrived.', head: ['System / era', 'Name ceiling', 'Forbidden characters', 'Notes'], rows: [
      ['CP/M, 1974 (8-inch floppies)', '8 + 3 = 12 with the dot', 'the 8.3 shape itself', 'MS-DOS inherited it through FAT'],
      ['MS-DOS with FAT', '8.3, 12 characters', 'the 8.3 shape itself', 'two decades of REPORT1.TXT'],
      ['VFAT, Windows 95', '255 characters', 'spaces and dots now legal', 'multiple dots allowed; last one starts the extension'],
      ['Windows, modern', '255 per component', '9 forbidden: / \\ : * ? " < > |', 'whole path capped by MAX_PATH 260'],
      ['Linux, modern', '255 per component', '2 forbidden: / and NUL', 'case-sensitive; . and .. reserved everywhere'],
    ] },
    { kind: 'para', text: 'Legal, though, is only the floor. The interesting question is what makes a name **good**. The craft answers with four instincts. First: **no spaces**. If a space simply must appear, quote the name every single time you type it. Spaces split names wherever a command line or a script tries to read them unquoted. That is why my report.txt becomes two arguments and one error. Second: prefer **hyphens or underscores** over every other separator. school-reports.txt and school_reports.txt travel safely through every tool ever written. Third: **zero-pad version numbers** - v09, not v9. The next section shows you why, painfully. Fourth: **date-stamp with ISO dates** - YYYY-MM-DD, exactly 10 characters, the one date shape whose string order is its chronological order. Lesson 7.3 builds the whole search-and-sort toolkit on these instincts. Here, you bank them.' },
    { kind: 'callout', tone: 'warn', title: 'Caution — the space is the most expensive character in computing', text: 'A filename with an unquoted space is a fault line. Drag it to a command line - it splits in two. Feed it to a script - it becomes two arguments. Sort a list of such names, and the order surprises you. The professional habit is simple: hyphens or underscores in names. Keep spaces for sentences. If you truly want a space, quote the whole name every time you type it. Every time. No exceptions.' },

    // ================================================================
    // 7. THE VERSION-SORT TRAP
    // ================================================================
    { kind: 'heading', text: 'The Sorting Trap: v10 Before v2' },
    { kind: 'para', text: 'Here is the trap behind two of the four instincts. It catches professionals weekly. Mira keeps four drafts of a report in one folder: v1, v2, v9 and v10. She asks her file manager to sort the folder by name. The list reads: **v1, v10, v2, v9**. Look at that. v10 sits smugly *before* v2. Ten is listed as if it were two. Nothing is broken. The sort is perfectly honest. It is sorting **strings** - plain text - not numbers. And in string order, the comparison runs character by character.' },
    { kind: 'callout', tone: 'warn', title: 'Caution — v10 sorts before v2, honestly', text: 'Lexicographic (string) order compares character by character. For v10 against v2, the leading v matches (equal), and then come the digit characters: the **1** of 10 against the **2** of 2. The character 1 has code **0x31**. The character 2 has code **0x32**. And $0x31 < 0x32$ - so **v10 sorts before v2**. The sort is not wrong. It was never sorting numbers. The same arithmetic makes 10-11-2026 sort before 9-11-2026 when day-stamps go unpadded. So the trap is not about versions at all. It is about any unpadded number riding in a name.' },
    { kind: 'equation', latex: '\\texttt{v10} < \\texttt{v2} \\iff \\texttt{1} < \\texttt{2} \\iff 0\\text{x}31 < 0\\text{x}32 \\tag{3}', note: 'The trap squeezed into one comparison: after the shared v, the strings are compared digit-character by digit-character, and the character codes decide. 1 comes before 2, always - no matter what numbers the strings happen to spell.' },
    { kind: 'example', title: 'Illustration 9. The trap and the repair: a folder holds v1, v2, v9 and v10. Give the honest lexicographic order. Then repair it twice - once by zero-padding, once by date-stamping.', steps: [
      'Take the four names and sort them as strings, character by character.',
      'So, the honest string order is v1, v10, v2, v9 - v10 before v2 because the character 1 (0x31) sorts before the character 2 (0x32).',
      'Now, repair one: zero-pad to the widest number. That gives v01, v02, v09, v10 - and these sort correctly, v09 before v10.',
      'And, repair two: date-stamp instead - 2026-11-09 sorts before 2026-11-10, which sorts before 2026-11-29, because ISO dates order chronologically as strings.',
      'Hence the trap dies twice over: pad the numbers, or stamp the dates. Then the string sort becomes the order you meant.',
    ] },
    { kind: 'para', text: 'Notice what the repairs really do. They move the big end of the number to where string comparison looks first. Zero-padding fixes the width: every position that matters now lines up, so character order *is* numeric order. The ISO date does the same trick for time. Year first, then month, then day - most significant first, every field the same width. That is why **YYYY-MM-DD** (10 characters) is the only date format whose alphabetical order is its chronological order. Either repair costs three seconds at naming time. It saves the sort forever. That is the whole craft of the third and fourth instincts.' },
    { kind: 'example', title: 'Illustration 10. Repair the roster: rename my report?.txt, version<2>.doc, sales|q3.csv and photo:picnic.png into legal, portable Windows names. Say which law each one broke.', steps: [
      'Take the first: my report?.txt breaks two laws - a space, and the forbidden question mark ?.',
      'So, repair it as my-report.txt: hyphen for the space, ? deleted.',
      'Now, version<2>.doc breaks the angle-bracket law < >: repair as version-2.doc.',
      'And, sales|q3.csv breaks the vertical-bar law |: repair as sales-q3.csv. And photo:picnic.txt frees the colon : for the drive-letter head alone.',
      'Hence the repaired roster - my-report.txt, version-2.doc, sales-q3.csv, photo-picnic.txt - breaks none of the 9 forbidden characters. It carries no spaces. It travels across systems.',
    ] },
    { kind: 'formula', name: 'The depth law', latex: '\\text{depth} = \\#\\{\\text{components after the root}\\}', note: 'The witness /home/mira/Documents/school/essay.odt has 5 components after the root - home, mira, Documents, school, essay.odt. So the essay sits at depth 5.' },
    { kind: 'formula', name: 'The dot-dot law', latex: '\\text{each } \\texttt{..} \\text{ pops exactly one name off the stack}', note: 'Two dot-dots from /home/mira/Documents/school land at /home/mira. And the full circle ../../Documents/school/data.csv returns to its own start.' },
    { kind: 'formula', name: 'The ISO date shape', latex: '\\text{YYYY-MM-DD}', note: 'Exactly 10 characters, biggest field first: 2026-11-09 sorts before 2026-11-10 as plain strings. It is the one date whose alphabetical order is its chronological order.' },

    // ================================================================
    // 8. THE DOORSTEP
    // ================================================================
    { kind: 'heading', text: 'The Doorstep: The Machinery Lives Next Door' },
    { kind: 'para', text: 'Say it once, plainly - the chapter promised to keep its doors marked. Everything in this lesson - files, folders, paths, names - is the **user-level** vocabulary of a deep machine room. That room belongs to the **Operating Systems** book on this shelf. There you will meet the inode that carries a file\'s record on a Linux disk. You will meet the allocation structures that decide which blocks hold a file\'s bytes. You will meet the journal that lets a file system survive a power cut mid-write. And you will meet the permission machinery that turns the metadata\'s read + write line into enforced fact. This lesson has stood at the door on purpose. You asked *what is a file*, not *how is a file stored*. The second answer is a book, not a paragraph.' },
    { kind: 'para', text: 'Two more doors pass close to this ground. It is worth knowing which one owns what. **Cybersecurity** owns what deletion and permission really mean - what the trash leaves behind, what recovered bytes reveal, why metadata itself can leak. **Computer Networks** owns the cloud layer. When your Documents folder syncs to a drive on another continent, the tree you learned today is the one being carried. But the carrying is transport, and transport is that book\'s ground. The meeting layer you now hold is the file idea, the tree, the path arithmetic, the naming craft. That layer is what every deeper book assumes on page one. Own it, and every doorstep on this shelf opens onto familiar ground.' },

    // ================================================================
    // 9. CLOSING
    // ================================================================
    { kind: 'heading', text: 'What You Now Carry Forward' },
    { kind: 'para', text: 'Take stock, because the chapter builds on every plank laid here. You can say what a file is: a named sequence of bytes, stored as one unit. You can read its six-field metadata - name, size, created, modified, type, permissions - knowing none of it is the cargo. You can draw any storage as a tree. And you can run the census on the pinned /home/mira tree: 6 folders, 5 files, 11 nodes, 10 edges, the school files deepest at depth 5. You can retell the desktop metaphor honestly - Xerox 8010 Star 1981, Lisa 1983, Macintosh 1984, Windows 1.0 1985 - and say why the desk is a convenience layered over the tree. You can resolve paths with the stack machine - ../Pictures/picnic.png with its single pop, ../../Music/song.mp3 with its two, the full circle home. You can judge names: the 8.3 ceiling of 12, the 255-character rung, MAX_PATH 260 = 3 + 256 + 1, the 9 forbidden characters on Windows, the 2 on Linux, the case verdicts. And you can catch the version-sort trap - v10 before v2, because 0x31 sorts before 0x32 - and kill it with zero-padding or ISO dates. What comes next walks *inside* this space. Lesson 7.2 opens the census of file types. Lesson 7.3 hands you the search-and-sort toolkit that these naming instincts were built for.' },
    { kind: 'callout', tone: 'exam', title: 'Where this lesson is examined', text: 'Banking and SSC computer-awareness sections ask this material as identification and one-line law. Define a file and a folder. Name the file-management functions (create, open, save, rename, move, copy, delete). Tell absolute and relative paths apart. State which characters a Windows filename forbids. Match GUI landmarks to their meanings - icon, window, trash. CBSE classes IX-X list file and folder management among their practical skills: creating folders, renaming, moving and copying files, and using the file manager. The census and the walks here are the theory under those practicals. Cambridge 9618 expects candidates to reason about file types and organisation - naming conventions, folder structures, and why they matter for retrieval. That is exactly the v10-before-v2 trap and the ISO repair. Every item in this lesson\'s exercise sets marked exam-style is OUR OWN composition in the style of these papers - never a quotation from any real paper.' },
    { kind: 'terms', items: [
      { term: 'file', def: 'a named sequence of bytes that the system stores as a single unit and moves, copies, renames or deletes as one thing.' },
      { term: 'metadata', def: 'the label on the box: the six fields a system keeps about a file - name, size in bytes, created and modified timestamps, type, permissions - none of them the cargo.' },
      { term: 'folder', def: 'a container that holds files and other folders; the desktop-metaphor word for a directory.' },
      { term: 'directory', def: 'the system word for a folder - a listing of the names of the files and subfolders it contains.' },
      { term: 'tree', def: 'the shape storage takes when folders nest: one root, every node exactly one parent, unique sibling names.' },
      { term: 'root', def: 'the single top-level folder of a tree - written / on Linux and macOS, a drive letter like C: on Windows.' },
      { term: 'parent folder', def: 'the folder that directly contains a given file or folder; .. names it from inside.' },
      { term: 'path', def: 'the list of folders from a starting point down to a node, components separated by slashes.' },
      { term: 'absolute path', def: 'a path that begins at the root with a leading slash (or a drive letter), naming its node from anywhere.' },
      { term: 'relative path', def: 'a path that begins at the current working directory and spells only the remaining steps.' },
      { term: 'CWD', def: 'current working directory - the folder a session or program treats as here, the anchor for its relative paths.' },
      { term: 'extension', def: 'the tail of a filename after the last dot, declaring its type by convention - .txt, .png, .mp3, .csv.' },
      { term: 'desktop metaphor', def: 'the screen-as-desk picture: icons as papers, folders as folders, trash as discard - a convenience layered over the tree, shipped commercially by the Xerox 8010 Star in 1981.' },
      { term: 'file manager', def: 'the program that shows you the tree and carries out its verbs - move, copy, rename, delete - with windows and icons.' },
      { term: '8.3 naming', def: 'the CP/M and MS-DOS convention: 8 characters before the dot, 3 after, 12 in all with the dot.' },
      { term: 'case sensitivity', def: 'whether names match by exact characters (Linux - Essay.ODT and essay.odt are two files) or folded case (Windows - one file).' },
    ] },
    // ================================================================
    // QUIZ
    // ================================================================
    { kind: 'quiz', title: 'Check yourself before you move on', items: [
      { q: 'Which of these is NOT part of the metadata a system keeps about a file?',
        options: ['The file\'s name', 'The file\'s size in bytes', 'The date it was last modified', 'Its permissions', 'The actual bytes of the song it stores'],
        answer: 4,
        explain: 'Metadata is the label on the box - name, size, timestamps, type, permissions. The cargo - the file\'s actual byte sequence - is the file itself, not data about it. Option A fails because the name is the first metadata field. Option B fails because the size in bytes is the second field. Option C fails because the modified timestamp is one of the two timestamps the census counts. Option D fails because permissions are the sixth field - they say who may read or change the file. Option E is the answer: the bytes of the song are the cargo the label describes. Reading them is the one thing no metadata question requires.' },
      { q: 'You are standing in /home/mira/Documents - your current working directory. Where does ../Pictures/picnic.png lead?',
        options: ['/home/Pictures/picnic.png', '/home/mira/Pictures/picnic.png', '/home/mira/Documents/Pictures/picnic.png', '/home/mira/Documents/school/picnic.png'],
        answer: 1,
        explain: 'The single dot-dot pops exactly one name - Documents - off the stack, landing at /home/mira. Then Pictures pushes down, and picnic.png completes the walk: /home/mira/Pictures/picnic.png, Option B. Option A fails because it pops two names, as if the path were ../../Pictures/picnic.png. One dot-dot, one pop - always. Option C fails because it never pops at all. That is where Pictures/picnic.png (no leading dots) would lead. Option D fails because it pushes school down instead of popping Documents up - a walk deeper into the same folder, the opposite of what .. does.' },
      { q: 'Which system first shipped the GUI - icons and the desktop metaphor - as a commercial product, and in which year?',
        options: ['The Xerox 8010 Star, 1981', 'The Apple Lisa, 1983', 'The Macintosh, 1984', 'Windows 1.0, 1985'],
        answer: 0,
        explain: 'The Xerox 8010 Star, 1981 - Option A - was the first commercial system built around the GUI, icons and the desktop metaphor. David Canfield Smith is credited with naming the metaphor at Xerox. Option B fails because Lisa shipped in 1983, a 2-year gap after the Star - an early follower, not the first. Option C fails because the Macintosh shipped in 1984, 3 years after the Star, carrying the metaphor to the mass market. Option D fails because Windows 1.0 shipped in 1985, 4 years after the Star and 1 year after the Mac - the last of the four to arrive.' },
      { q: 'A folder holds the files v1, v2, v9 and v10. An honest lexicographic (string) sort lists them in which order?',
        options: ['v1, v2, v9, v10', 'v1, v2, v10, v9', 'v10, v1, v2, v9', 'v1, v10, v2, v9'],
        answer: 3,
        explain: 'String order compares character by character. After the shared v, the character 1 (code 0x31) sorts before the character 2 (0x32), so v10 comes before v2. The honest order is v1, v10, v2, v9, Option D. Option A fails because it is the numeric order - and a string sort never sees numbers, only characters. Option B fails because it merely tucks v10 after v9, still hoping for numeric sense somewhere. Nothing in string comparison puts 2 before 10. Option C fails because it lifts v10 to the very front. v1 and v10 both begin v1 - and when one string is a prefix of the other, the shorter one sorts first.' },
      { q: 'Which of these characters is FORBIDDEN in a Windows filename?',
        options: ['@', '-', '*', '#'],
        answer: 2,
        explain: 'Windows forbids exactly 9 characters - / \\ : * ? " < > |. The asterisk is one of them, Option C, because it is the wildcard character every search already owns. Option A fails because @ is a perfectly legal - if decorative - filename character. Option B fails because the hyphen is not merely legal but recommended: the professional separator of choice in place of the space. Option D fails because # is legal too. It has meanings in other contexts (shell comments, URLs), but not in Windows filenames.' },
    ] },

    // ================================================================
    // EXERCISES
    // ================================================================
    { kind: 'exercises', title: 'Exercise Set 7.1', sets: [
      {
        level: 'L1',
        questions: [
          { q: 'A fresh tree. /home/arjun holds the folder Projects. Projects holds the folder alpha (with notes.txt and budget.ods inside) and the file launch.md. /home/arjun also holds the folder Reports (holding annual.pdf). And the file photos.zip sits directly inside arjun. Count the folders. Count the files.',
            solution: [
              'Take the folders one by one: home, arjun, Projects, alpha, Reports.',
              'So, that is $5$ folders - each a container node of the tree.',
              'Now, the files: notes.txt, budget.ods, launch.md, annual.pdf, photos.zip.',
              'And, that is $5$ files - the byte sequences the folders keep.',
              'Hence the fresh tree holds 5 folders and 5 files - 10 nodes, 9 edges in all.',
            ],
            answer: '5 folders (home, arjun, Projects, alpha, Reports) and 5 files (notes.txt, budget.ods, launch.md, annual.pdf, photos.zip)' },
          { q: 'Say whether each path is absolute or relative: (a) /home/mira/Music/song.mp3; (b) Music/song.mp3, written while standing in /home/mira; (c) ../Pictures/picnic.png; (d) /home/arjun/Reports/annual.pdf.',
            solution: [
              'Take the dividing question to each: does it begin at the root or at the CWD?',
              'So, (a) begins with the slash - rooted, absolute; (d) likewise: absolute.',
              'Now, (b) begins with an ordinary name, anchored where you stand: relative.',
              'And, (c) begins with a dot-dot - a walk from the CWD: relative.',
              'Hence (a) and (d) are absolute; (b) and (c) are relative.',
            ],
            answer: '(a) absolute; (b) relative; (c) relative; (d) absolute',
            figures: [{ caption: 'The classification panel: on the left, paths anchored at the root (leading slash or drive letter); on the right, paths anchored at the current working directory.', svg: cf71AbsRelSvg() }] },
          { q: 'Name the six fields of metadata a system keeps about a file. Then say which one of them changes when the file is renamed.',
            solution: [
              'Take the census in order: name, size, created, modified, type, permissions.',
              'So, the six fields are the label on the box - none of them the cargo.',
              'Now, a rename touches exactly one field: the name.',
              'And, everything else stands untouched: the bytes, the size, the content timestamps, the type, the permissions.',
              'Hence the census is name, size in bytes, created, modified, type, permissions - and a rename rewrites only the name.',
            ],
            answer: 'name, size in bytes, created timestamp, modified timestamp, type, permissions; a rename changes the name alone' },
          { q: 'From /home/mira/Documents, resolve ./school/data.csv into its absolute form. Then say what the lone dot contributed.',
            solution: [
              'Take the CWD stack: home, mira, Documents.',
              'So, the lone dot means right here - it contributes nothing, changing no name on the stack.',
              'Now, school pushes down, then the file: data.csv.',
              'And, joining with the root slash gives the absolute form.',
              'Hence ./school/data.csv is /home/mira/Documents/school/data.csv - the dot was pure ceremony.',
            ],
            answer: '/home/mira/Documents/school/data.csv; the dot changes nothing' },
          { q: 'A folder holds report-v1, report-v2, report-v9 and report-v10. Give the order an honest lexicographic (string) sort produces - and the order you meant.',
            solution: [
              'Take the names as strings and compare character by character.',
              'So, after the shared report-v, the character 1 (0x31) sorts before the character 2 (0x32) - which lifts v10 above v2.',
              'Now, the honest string order: report-v1, report-v10, report-v2, report-v9.',
              'And, the order you meant is numeric: report-v1, report-v2, report-v9, report-v10.',
              'Hence the honest string order is report-v1, report-v10, report-v2, report-v9 - the trap, caught red-handed.',
            ],
            answer: 'string order: report-v1, report-v10, report-v2, report-v9; the intended numeric order is report-v1, report-v2, report-v9, report-v10',
            figures: [{ caption: 'The version-sort trap board: on the left, the honest string order with v10 before v2 (the character 1, 0x31, sorts before 2, 0x32); on the right, the zero-pad repair v01, v02, v09, v10, with the ISO date repair noted beneath.', svg: cf71SortSvg() }] },
          { q: 'Write the relative path school/essay.odt (used from /home/mira/Documents) as an absolute path. Then count the components after the root.',
            solution: [
              'Take the CWD stack: home, mira, Documents.',
              'So, push school, then the file essay.odt: the stack reads home, mira, Documents, school, essay.odt.',
              'Now, prefix the root slash and join: /home/mira/Documents/school/essay.odt.',
              'And, count the components after the root: home, mira, Documents, school, essay.odt.',
              'Hence the absolute path is /home/mira/Documents/school/essay.odt - 5 components after the root, the essay at depth 5.',
            ],
            answer: '/home/mira/Documents/school/essay.odt - 5 components after the root' },
        ],
      },
      {
        level: 'L2',
        questions: [
          { q: 'From /home/mira/Documents, resolve ../Pictures/picnic.png step by step. Count the pops. Count the pushes.',
            solution: [
              'Take the CWD stack: home, mira, Documents.',
              'So, the dot-dot pops Documents - one pop - and the stack reads home, mira. You stand at /home/mira.',
              'Now, Pictures pushes onto the stack: home, mira, Pictures.',
              'And, the file picnic.png completes the walk as the leaf.',
              'Hence ../Pictures/picnic.png resolves to /home/mira/Pictures/picnic.png - 1 pop, 1 push, 1 leaf.',
            ],
            answer: '/home/mira/Pictures/picnic.png (1 pop, 1 push)' },
          { q: 'From /home/mira/Documents/school, resolve ../../Documents/school/data.csv. Then say what the walk proves about dot-dot arithmetic.',
            solution: [
              'Take the CWD stack: home, mira, Documents, school.',
              'So, the first dot-dot pops school; the second pops Documents - two pops, landing at /home/mira.',
              'Now, push Documents, then school: the stack is home, mira, Documents, school again.',
              'And, the file data.csv completes a walk that ends exactly where it began.',
              'Hence the resolution is /home/mira/Documents/school/data.csv - the CWD itself: climb two, descend two, arrive home (2 ups balanced by 2 downs).',
            ],
            answer: '/home/mira/Documents/school/data.csv - the walk returns to its own start (2 ups, then 2 downs)' },
          { q: 'Repair these filenames into legal, portable Windows names - and name the law each one broke: my report?.txt, version<2>.doc, sales|q3.csv, photo:picnic.png.',
            solution: [
              'Take the forbidden census first: / \\ : * ? " < > | - nine characters Windows will not accept.',
              'So, my report?.txt breaks two laws - a space and the question mark: repair as my-report.txt.',
              'Now, version<2>.doc breaks the angle brackets: repair as version-2.doc.',
              'And, sales|q3.csv breaks the vertical bar, photo:picnic.png the colon: repair as sales-q3.csv and photo-picnic.png.',
              'Hence the clean roster - my-report.txt, version-2.doc, sales-q3.csv, photo-picnic.png - breaks none of the 9 forbidden characters and carries no spaces.',
            ],
            answer: 'my-report.txt, version-2.doc, sales-q3.csv, photo-picnic.png (breaking the space and ? laws, the < > law, the | law, the : law)' },
          { q: 'Three files are stamped 9-11-2026, 10-11-2026 and 29-11-2026, in D-M-YYYY style. (a) Show that a string sort puts them in the wrong order. (b) Repair them with ISO dates. (c) Also repair the pair v9, v10 with zero-padding.',
            solution: [
              'Take the stamps as strings: the character 1 sorts before 9, so 10-11-2026 sorts before 9-11-2026.',
              'So, (a) the string order is 10-11-2026, 29-11-2026, 9-11-2026 - not the chronological order at all.',
              'Now, (b) the ISO repair - YYYY-MM-DD, 10 characters: 2026-11-09, 2026-11-10, 2026-11-29.',
              'And, (c) zero-pad the versions: v09 and v10, and v09 now sorts before v10.',
              'Hence v09 sorts before v10, and the ISO stamps read 2026-11-09, 2026-11-10, 2026-11-29 in honest string order.',
            ],
            answer: 'v09 before v10; ISO stamps 2026-11-09, 2026-11-10, 2026-11-29 (string order becomes chronological order)' },
          { q: 'A Windows folder already holds Essay.ODT. Mira saves a new file into the same folder as essay.odt. (a) How many files does the folder hold on Windows? (b) And the same experiment on Linux?',
            solution: [
              'Take the Windows verdict first: name-matching there is case-insensitive.',
              'So, Essay.ODT and essay.odt fold to the same name - the save rewrites the one existing file.',
              'Now, the Linux verdict: names match by exact characters, case included.',
              'And, the two names differ in the case of every letter - so both files live side by side as distinct nodes.',
              'Hence Windows keeps 1 file where Linux keeps 2 - the same keystrokes, two different verdicts.',
            ],
            answer: 'Windows: 1 file (the name folds); Linux: 2 distinct files',
            figures: [{ caption: 'The case-sensitivity compare: on Windows the pair Essay.ODT and essay.odt folds to one name and one file; on Linux the same pair are two distinct files.', svg: cf71CaseSvg() }] },
        ],
      },
      {
        level: 'L3',
        questions: [
          { q: 'Exam-style: From /home/arjun/Projects/alpha, resolve ../../Reports/annual.pdf step by step. Count the ups. Name every stack state. Give the absolute result.',
            solution: [
              'Take the CWD stack: home, arjun, Projects, alpha.',
              'So, the first dot-dot pops alpha - the stack reads home, arjun, Projects.',
              'Now, the second dot-dot pops Projects - the stack reads home, arjun, and you stand at /home/arjun: 2 ups in all.',
              'And, Reports pushes down, then the leaf annual.pdf completes the walk.',
              'Hence the absolute result is /home/arjun/Reports/annual.pdf - reached with exactly 2 ups.',
            ],
            answer: '/home/arjun/Reports/annual.pdf (2 ups: pop alpha, pop Projects, push Reports)',
            figures: [{ caption: 'The fresh walk board: the stack [home, arjun, Projects, alpha] pops twice to reach /home/arjun, then Reports pushes down and annual.pdf completes the absolute path.', svg: cf71FreshWalkSvg() }] },
          { q: 'Exam-style: (a) Show the arithmetic behind the Windows MAX_PATH ceiling of 260. (b) State the 8.3 character ceiling, and the year it was born. (c) Name the extension that lifted names to 255 characters - and the Windows version that brought it.',
            solution: [
              'Take (a) the classic Windows path buffer: 3 characters for the drive head (drive + colon + backslash), 256 for the path itself, 1 for the NUL terminator.',
              'So, $3 + 256 + 1 = 260$ - the MAX_PATH ceiling examinations quote.',
              'Now, (b) the 8.3 convention of CP/M, born 1974 on 8-inch floppies: $8 + 1 + 3 = 12$ characters in all with the dot.',
              'And, (c) VFAT, arriving with Windows 95, lifted filenames to 255 characters - spaces and multiple dots included.',
              'Hence MAX_PATH 260 = 3 + 256 + 1, the 8.3 ceiling is 12 characters (CP/M, 1974), and VFAT in Windows 95 lifted names to 255.',
            ],
            answer: 'MAX_PATH 260 = 3 + 256 + 1; the 8.3 ceiling is 12 characters (CP/M, 1974); VFAT in Windows 95 lifted names to 255' },
          { q: 'Exam-style: audit the pinned /home/mira tree completely. Count the folders, files, nodes and edges. Give the depth of essay.odt and the component count of its absolute path. Then resolve ../../Music/song.mp3 from /home/mira/Documents/school.',
            solution: [
              'Take the census: folders home, mira, Documents, school, Pictures, Music - $6$; files essay.odt, data.csv, notes.txt, picnic.png, song.mp3 - $5$.',
              'So, nodes $6 + 5 = 11$, and by the one-parent law edges $= 11 - 1 = 10$.',
              'Now, the essay: home, mira, Documents, school, essay.odt - depth 5, and 5 components after the root.',
              'And, the walk: two pops (school, then Documents) land at /home/mira; Music pushes, song.mp3 completes.',
              'Hence the audit reads: 6 folders, 5 files, 11 nodes, 10 edges; the essay at depth 5 with 5 components; the song at /home/mira/Music/song.mp3.',
            ],
            answer: '6 folders, 5 files, 11 nodes, 10 edges; essay.odt at depth 5 via 5 components; ../../Music/song.mp3 resolves to /home/mira/Music/song.mp3' },
          { q: 'Exam-style: the metadata card of a music file reads: name song.mp3, size 4,194,304 bytes, created 2026-11-09, modified 2026-11-29, type MP3 audio, permissions read + write. (a) Express the size in MiB. (b) Name the remaining five fields. (c) Say which field a copy of the file would typically refresh.',
            solution: [
              'Take the size: $1$ MiB $= 1{,}048{,}576$ bytes, so $4{,}194{,}304 / 1{,}048{,}576 = 4$.',
              'So, (a) the size is $4$ MiB exactly.',
              'Now, (b) with size named, the remaining five fields: name, created, modified, type, permissions.',
              'And, (c) a copy is a new file in a new place - the created timestamp is the field it typically refreshes.',
              'Hence the size is 4 MiB, and the remaining five fields are name, created, modified, type and permissions.',
            ],
            answer: '4 MiB; the remaining fields are name, created, modified, type, permissions; a copy refreshes the created timestamp',
            figures: [{ caption: 'The metadata census card for song.mp3: six fields - name, size 4,194,304 bytes (4 MiB), created 2026-11-09, modified 2026-11-29, type MP3 audio, permissions read + write - none of them the song itself.', svg: cf71MetaSvg() }] },
        ],
      },
    ] },
  ],
}


/**
 * part-cf72.ts — CS RUN 14 seat cf72.
 *
 * Lesson 7.2 'File Formats: the Extension Contracts' of Computer
 * Fundamentals chapter 7 'Files and Your Digital Space'. The lesson
 * opens the format question honestly: the extension is a label the OS
 * and apps read (a promise, not a guarantee — renaming changes zero
 * content bytes), the history ladder runs CP/M 1974 (8+3) through VFAT
 * 1995 to the 255-character ceiling, the format-family census counts
 * 8 families and 37 extensions (documents 5, spreadsheets 3,
 * presentations 2, images 7 — the largest, audio 5, video 5, archives 5,
 * data and code 5), plain text is separated from binary, lossless is
 * separated from lossy (the RLE witness 12 bytes -> 3 bytes at 4:1
 * saving 75%, and its honest failure ABABABAB 8 -> 16 bytes, a 2x
 * blow-up; the raw-bitmap witness 1920 x 1080 x 3 = 6,220,800 bytes =
 * 5.93 MiB = 6.22 MB), magic numbers carry the real identity (PNG
 * 89 50 4E 47 0D 0A 1A 0A, JPEG FF D8 FF, PDF 25 50 44 46 = %PDF,
 * ZIP 50 4B 03 04 = PK, GIF 47 49 46 38 = GIF8, EXE 4D 5A = MZ,
 * ID3 49 44 33), the six office extensions .docx/.xlsx/.pptx plus
 * .odt/.ods/.odp ALL sniff as PK (office documents are ZIP packages of
 * XML parts), and the double-extension trick invoice.pdf.exe (MITRE
 * ATT&CK T1036.007) closes the security door that lesson 7.3 walks
 * through. The file-system machinery itself is 'Operating Systems'
 * ground; the threat theory is 'Cybersecurity' ground; cloud transport
 * is 'Computer Networks' ground.
 *
 * Every number printed here is pinned green by v-cf72.ts (66 engine
 * checks ran GREEN before this prose was written; the pin block closes
 * the ring). All figures are self-contained computed SVGs in the house
 * palette; every geometry constant is derived, never eyeballed.
 * Study-never-reproduce: every roster, witness, figure, Illustration,
 * quiz item and exercise is OUR OWN.
 */

/* palette (vivid set; never blue/indigo) — SPEC_CORE */
const c72 = {
  struct: '#2563eb', ink: '#1e293b', mid: '#64748b', teal: '#059669',
  tealInk: '#334155', conn: '#d97706', accent: '#7c3aed', warn: '#dc2626',
  panelA: '#e2e8f0', panelB: '#e2e8f0', faint: '#94a3b8', white: '#ffffff',
  paper: '#ffffff',
}
const f72 = 'ui-sans-serif, system-ui, sans-serif'

/* text helper — one canonical attribute order (x, y, weight, size,
   fill, anchor) so the engine's clip audit can parse every label */
function cf72T(x: number, y: number, size: number, fill: string, anchor: 'start' | 'middle' | 'end', txt: string, bold = false): string {
  return `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}"${bold ? ' font-weight="bold"' : ''} font-size="${size}" fill="${fill}" text-anchor="${anchor}">${txt}</text>`
}

/* small numbered badge — the census counter used on every figure */
const cf72Badge = (bx: number, by: number, n: number, r = 11): string =>
  `<circle cx="${bx}" cy="${by}" r="${r}" fill="${c72.teal}" stroke="${c72.tealInk}" stroke-width="1.5"/>` +
  cf72T(bx, by + 3.5, 10, c72.white, 'middle', String(n), true)

/* ================================================================== */
/* BODY FIGURE A — THE FORMAT-FAMILY MAP: 8 family panels, each with    */
/* its member extensions and its count, the census total 37 in a        */
/* corner badge                                                        */
/* ================================================================== */
const cf72Families: Array<[string, string[], string]> = [
  ['DOCUMENTS', ['.txt', '.odt', '.docx', '.pdf', '.md'], 'letters and pages'],
  ['SPREADSHEETS', ['.ods', '.xlsx', '.csv'], 'grids of cells'],
  ['PRESENTATIONS', ['.odp', '.pptx'], 'slides'],
  ['IMAGES', ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.bmp', '.webp'], 'pixels and drawings'],
  ['AUDIO', ['.mp3', '.wav', '.flac', '.aac', '.ogg'], 'recorded sound'],
  ['VIDEO', ['.mp4', '.mkv', '.avi', '.mov', '.webm'], 'moving pictures'],
  ['ARCHIVES', ['.zip', '.rar', '.7z', '.tar', '.gz'], 'packages of files'],
  ['DATA + CODE', ['.json', '.xml', '.html', '.py', '.js'], 'text for machines'],
]

const cf72MapSvg = (): string => {
  const W = 760
  const H = 390
  const s: string[] = []
  const pw = 173
  const gap = 12
  const mx = 16
  const ph = 118
  const rowY = [64, 64 + ph + 14]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f72}" role="img" aria-label="The format-family map: eight labelled panels arranged in two rows of four, one per family, each listing its member file extensions and carrying a badge with its member count. Documents has 5 members, spreadsheets 3, presentations 2, images 7, audio 5, video 5, archives 5, data and code 5. A corner badge carries the census total of 37 extensions.">`)
  s.push(cf72T(W / 2, 26, 12, c72.teal, 'middle', 'THE FORMAT-FAMILY MAP - 8 FAMILIES, 37 EXTENSIONS', true))
  s.push(cf72T(W / 2, 44, 9.5, c72.tealInk, 'middle', 'the working-set census this lesson carries: every extension below is pinned in the engine'))
  /* the census-total corner badge */
  s.push(`<circle cx="716" cy="30" r="17" fill="${c72.accent}" stroke="${c72.conn}" stroke-width="1.5"/>`)
  s.push(cf72T(716, 34.5, 13, c72.white, 'middle', '37', true))
  cf72Families.forEach((fam, k) => {
    const col = k % 4
    const row = Math.floor(k / 4)
    const x0 = mx + col * (pw + gap)
    const y0 = rowY[row]
    const cx = x0 + pw / 2
    s.push(`<rect x="${x0}" y="${y0}" width="${pw}" height="${ph}" rx="7" fill="${c72.white}" stroke="${c72.struct}" stroke-width="2"/>`)
    s.push(cf72T(cx, y0 + 24, 10, c72.ink, 'middle', fam[0], true))
    s.push(cf72T(cx, y0 + 40, 9, c72.tealInk, 'middle', fam[2]))
    s.push(cf72Badge(x0 + pw - 18, y0 + 18, fam[1].length))
    /* extensions, three to a line — all geometry derived */
    const lines: string[] = []
    for (let i = 0; i < fam[1].length; i += 3) lines.push(fam[1].slice(i, i + 3).join(' '))
    lines.forEach((ln, i) => s.push(cf72T(x0 + 12, y0 + 62 + i * 16, 9.5, c72.tealInk, 'start', ln)))
    s.push(cf72T(cx, y0 + 110, 9, c72.mid, 'middle', `${fam[1].length} member${fam[1].length > 1 ? 's' : ''}`))
  })
  /* the census strip */
  s.push(`<rect x="${mx}" y="326" width="${W - 2 * mx}" height="54" rx="8" fill="${c72.panelB}" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(cf72T(36, 348, 10, c72.ink, 'start', 'THE CENSUS: 8 FAMILIES, 37 EXTENSIONS IN THE WORKING SET', true))
  s.push(cf72T(36, 368, 9.5, c72.tealInk, 'start', 'and .jpg with .jpeg are one format under two spellings - so 37 extensions name 36 distinct formats'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE B — TEXT VS BINARY, BYTE BY BYTE: the .txt strip shows   */
/* readable characters above their byte cells; the .png strip shows     */
/* signature bytes then noise cells                                    */
/* ================================================================== */
const cf72StripSvg = (): string => {
  const W = 760
  const H = 300
  const s: string[] = []
  const txtChars = ['H', 'e', 'l', 'l', 'o', '!']
  const txtHex = ['48', '65', '6C', '6C', '6F', '21']
  const pngSig = ['89', '50', '4E', '47', '0D', '0A', '1A', '0A']
  const pngNoise = ['9A', '3F', '00', 'D7']
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f72}" role="img" aria-label="Text versus binary, byte by byte. The notes.txt strip shows six cells each holding a readable character above its byte value in hex: H is 48, e is 65, l is 6C, l is 6C, o is 6F, exclamation is 21. The photo.png strip shows its first eight cells holding the PNG signature bytes 89 50 4E 47 0D 0A 1A 0A highlighted, followed by noise bytes. The caption strip pins that the extension is a label while the bytes are the truth.">`)
  s.push(cf72T(W / 2, 26, 12, c72.teal, 'middle', 'TEXT VS BINARY, BYTE BY BYTE', true))
  s.push(cf72T(W / 2, 44, 9.5, c72.tealInk, 'middle', 'same disk, same bytes-as-cells - one file reads back, the other only its owning program understands'))
  /* strip 1: notes.txt */
  s.push(`<rect x="24" y="70" width="110" height="54" rx="7" fill="${c72.faint}" stroke="${c72.tealInk}" stroke-width="2"/>`)
  s.push(cf72T(79, 92, 11, c72.tealInk, 'middle', 'notes.txt', true))
  s.push(cf72T(79, 110, 9, c72.tealInk, 'middle', 'plain text'))
  txtChars.forEach((ch, i) => {
    const x = 150 + i * 56
    s.push(`<rect x="${x}" y="70" width="52" height="54" rx="5" fill="${c72.white}" stroke="${c72.struct}" stroke-width="1.6"/>`)
    s.push(cf72T(x + 26, 92, 12, c72.ink, 'middle', ch, true))
    s.push(cf72T(x + 26, 112, 9.5, c72.tealInk, 'middle', txtHex[i]))
  })
  s.push(cf72T(500, 100, 9.5, c72.tealInk, 'start', 'every byte is a character code -'))
  s.push(cf72T(500, 116, 9.5, c72.tealInk, 'start', 'the strip reads back in any editor'))
  /* strip 2: photo.png */
  s.push(`<rect x="24" y="150" width="110" height="54" rx="7" fill="${c72.panelA}" stroke="${c72.accent}" stroke-width="2"/>`)
  s.push(cf72T(79, 172, 11, c72.accent, 'middle', 'photo.png', true))
  s.push(cf72T(79, 190, 9, c72.accent, 'middle', 'binary'))
  const pngCells = [...pngSig, ...pngNoise]
  pngCells.forEach((hx, i) => {
    const x = 150 + i * 40
    const isSig = i < pngSig.length
    s.push(`<rect x="${x}" y="150" width="36" height="54" rx="5" fill="${isSig ? c72.teal : c72.white}" stroke="${isSig ? c72.tealInk : c72.mid}" stroke-width="1.6"/>`)
    s.push(cf72T(x + 18, 174, 9.5, isSig ? c72.white : c72.ink, 'middle', hx, isSig))
    s.push(cf72T(x + 18, 194, 9, isSig ? c72.white : c72.mid, 'middle', isSig ? 'sig' : 'raw'))
  })
  s.push(cf72T(636, 170, 9.5, c72.tealInk, 'start', 'signature,'))
  s.push(cf72T(636, 186, 9.5, c72.tealInk, 'start', 'then raw'))
  s.push(cf72T(636, 202, 9.5, c72.tealInk, 'start', 'bytes'))
  s.push(cf72T(W / 2, 224, 9.5, c72.ink, 'middle', '89 50 4E 47 0D 0A 1A 0A = the PNG signature - then bytes only its owning program understands', true))
  /* the truth strip */
  s.push(`<rect x="24" y="240" width="${W - 48}" height="48" rx="8" fill="${c72.panelB}" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(cf72T(W / 2, 260, 10, c72.ink, 'middle', 'the extension is a label, the bytes are the truth', true))
  s.push(cf72T(W / 2, 278, 9.5, c72.tealInk, 'middle', 'rename report.pdf to report.txt and zero content bytes change - only the label lies'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE C — THE MAGIC-NUMBER WITNESS: a hex-viewer strip of 16   */
/* cells per row for PNG / JPEG / PDF / ZIP, signature cells           */
/* highlighted, the ASCII decode beside each row                       */
/* ================================================================== */
const cf72MagicSvg = (): string => {
  const W = 760
  const H = 336
  const s: string[] = []
  const rows: Array<[string, string[], string, string[]]> = [
    ['PNG', ['89', '50', '4E', '47', '0D', '0A', '1A', '0A'], 'spells PNG', ['B4', '7F', 'E2', '00', '5D', '93', '28', '1A']],
    ['JPEG', ['FF', 'D8', 'FF'], 'no letters', ['E0', '00', '10', '4A', '46', '49', '46', '00', '01', '02', 'C0', 'A7', '3B']],
    ['PDF', ['25', '50', '44', '46'], 'reads %PDF', ['2D', '31', '2E', '34', '0A', '25', 'C7', 'EC', '8F', 'A2', '00', '9B']],
    ['ZIP', ['50', '4B', '03', '04'], 'spells PK', ['14', '00', '00', '00', '08', '00', '1B', '4E', '2F', '61', '5C', '8D']],
  ]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f72}" role="img" aria-label="The magic-number witness: four hex-viewer rows of sixteen byte cells each, for PNG, JPEG, PDF and ZIP. In each row the leading signature cells are highlighted in teal: PNG begins 89 50 4E 47 0D 0A 1A 0A, JPEG begins FF D8 FF, PDF begins 25 50 44 46 which reads percent P D F, and ZIP begins 50 4B 03 04 whose first two bytes spell P K. The note under the rows states that the extension can lie while the signature is what file-type checkers and antivirus actually read.">`)
  s.push(cf72T(W / 2, 26, 12, c72.teal, 'middle', 'THE MAGIC-NUMBER WITNESS - WHAT THE FIRST BYTES SAY', true))
  s.push(cf72T(W / 2, 44, 9.5, c72.tealInk, 'middle', 'a hex viewer reads the head of the file itself: the signature the creating program wrote, before any label is consulted'))
  rows.forEach((r, k) => {
    const y0 = 76 + k * 56
    s.push(cf72T(78, y0 + 16, 11, c72.ink, 'end', r[0], true))
    const cells = [...r[1], ...r[3]]
    cells.forEach((hx, i) => {
      const x = 88 + i * 36
      const isSig = i < r[1].length
      s.push(`<rect x="${x}" y="${y0}" width="32" height="24" rx="4" fill="${isSig ? c72.teal : c72.white}" stroke="${isSig ? c72.tealInk : c72.mid}" stroke-width="1.4"/>`)
      s.push(cf72T(x + 16, y0 + 16, 9.5, isSig ? c72.white : c72.ink, 'middle', hx, isSig))
    })
    s.push(cf72T(672, y0 + 16, 9.5, c72.tealInk, 'start', r[2]))
  })
  s.push(`<rect x="24" y="284" width="${W - 48}" height="40" rx="8" fill="${c72.panelB}" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(cf72T(W / 2, 302, 10, c72.ink, 'middle', 'the extension can lie; the signature is what file-type checkers and antivirus actually read', true))
  s.push(cf72T(W / 2, 318, 9.5, c72.tealInk, 'middle', 'one byte mostly decides the sniff - the seven pinned first bytes are pairwise distinct'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE D — LOSSY VS LOSSLESS: the same source image flowing     */
/* into two pipelines, with the 12-byte -> 3-byte RLE witness strip    */
/* inset (and the ABABABAB failure)                                    */
/* ================================================================== */
const cf72PipeSvg = (): string => {
  const W = 760
  const H = 326
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f72}" role="img" aria-label="Lossy versus lossless compression. One source image box at the top flows into two pipelines. The lossless pipeline, labelled PNG, ZIP, FLAC, states that every bit returns when the file is re-expanded, and that a ZIP that loses bits is simply corrupt. The lossy pipeline, labelled JPEG, MP3, states that discarded detail never returns and that re-saving a JPEG again and again causes generation loss. An inset shows the run-length witness: twelve A cells compress to the three cells 1, 2, A at ratio 4 to 1 saving 75 percent, while ABABABAB of eight bytes expands to sixteen bytes, a two-times blow-up.">`)
  s.push(cf72T(W / 2, 26, 12, c72.teal, 'middle', 'LOSSY VS LOSSLESS - TWO PIPELINES FROM ONE SOURCE', true))
  s.push(cf72T(W / 2, 44, 9.5, c72.tealInk, 'middle', 'the compression question every format answers before it is written: must every bit come back?'))
  /* the source */
  s.push(`<rect x="250" y="58" width="260" height="44" rx="7" fill="${c72.white}" stroke="${c72.struct}" stroke-width="2"/>`)
  s.push(cf72T(380, 76, 10.5, c72.ink, 'middle', 'THE SAME SOURCE IMAGE', true))
  s.push(cf72T(380, 93, 9, c72.tealInk, 'middle', 'a photograph you want to keep'))
  /* connectors */
  s.push(`<line x1="330" y1="102" x2="199" y2="124" stroke="${c72.tealInk}" stroke-width="1.6"/>`)
  s.push(`<line x1="430" y1="102" x2="561" y2="124" stroke="${c72.warn}" stroke-width="1.6"/>`)
  /* lossless panel */
  s.push(`<rect x="24" y="124" width="350" height="118" rx="8" fill="${c72.faint}" stroke="${c72.tealInk}" stroke-width="2"/>`)
  s.push(cf72T(199, 146, 10.5, c72.tealInk, 'middle', 'LOSSLESS - PNG, ZIP, FLAC', true))
  s.push(cf72T(199, 166, 9.5, c72.ink, 'middle', 'compress -> re-expand: every bit returns'))
  s.push(cf72T(199, 182, 9.5, c72.ink, 'middle', 'the file comes back bit for bit'))
  s.push(cf72T(199, 198, 9.5, c72.ink, 'middle', 'required for text, data and archives:'))
  s.push(cf72T(199, 218, 9.5, c72.tealInk, 'middle', 'a ZIP that loses bits is simply corrupt', true))
  /* lossy panel */
  s.push(`<rect x="386" y="124" width="350" height="118" rx="8" fill="${c72.panelA}" stroke="${c72.warn}" stroke-width="2"/>`)
  s.push(cf72T(561, 146, 10.5, c72.warn, 'middle', 'LOSSY - JPEG, MP3, AAC', true))
  s.push(cf72T(561, 166, 9.5, c72.ink, 'middle', 'discard detail -> smaller, forever poorer'))
  s.push(cf72T(561, 182, 9.5, c72.ink, 'middle', 'JPEG targets detail the eye barely misses'))
  s.push(cf72T(561, 198, 9.5, c72.ink, 'middle', 'MP3 removes barely-audible sound'))
  s.push(cf72T(561, 218, 9.5, c72.warn, 'middle', 're-saving again and again = generation loss', true))
  /* the RLE witness inset */
  const cell = (x: number, y: number, w: number, txt: string, hot: boolean): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="18" rx="3" fill="${hot ? c72.teal : c72.white}" stroke="${hot ? c72.tealInk : c72.mid}" stroke-width="1.2"/>` +
    cf72T(x + w / 2, y + 13, 9.5, hot ? c72.white : c72.ink, 'middle', txt, hot)
  s.push(cf72T(24, 274, 9.5, c72.tealInk, 'start', 'RLE witness:', true))
  for (let i = 0; i < 12; i++) s.push(cell(110 + i * 17, 264, 15, 'A', false))
  s.push(`<line x1="320" y1="273" x2="344" y2="273" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(`<polygon points="342,268 342,278 350,273" fill="${c72.conn}"/>`)
  '12A'.split('').forEach((ch, i) => s.push(cell(354 + i * 17, 264, 15, ch, true)))
  s.push(cf72T(415, 277, 9.5, c72.ink, 'start', '12 -> 3 bytes : 4:1 : 75% saved', true))
  s.push(cf72T(24, 304, 9.5, c72.warn, 'start', 'the failure:', true))
  for (let i = 0; i < 8; i++) s.push(cell(110 + i * 17, 294, 15, i % 2 === 0 ? 'A' : 'B', false))
  s.push(`<line x1="250" y1="303" x2="274" y2="303" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(`<polygon points="272,298 272,308 280,303" fill="${c72.conn}"/>`)
  '1A1B1A1B1A1B1A1B'.split('').forEach((ch, i) => s.push(cell(284 + i * 17, 294, 15, ch, true)))
  s.push(cf72T(566, 307, 9.5, c72.warn, 'start', '8 -> 16 bytes : 2x expansion', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 1 — the magic-number sniff board                     */
/* ================================================================== */
const cf72SniffSvg = (): string => {
  const W = 760
  const H = 220
  const s: string[] = []
  const cards: Array<[string, string, string, string]> = [
    ['89 50 4E 47 ...', 'bytes 2-4 spell P-N-G', 'PNG', 'an image'],
    ['FF D8 FF ...', 'no readable letters', 'JPEG', 'a photograph'],
    ['25 50 44 46 ...', 'reads %PDF', 'PDF', 'a document'],
    ['50 4B 03 04 ...', 'spells PK', 'ZIP', 'or an office package'],
  ]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f72}" role="img" aria-label="The magic-number sniff board: four cards, each showing a file's leading bytes and the format they prove. Bytes 89 50 4E 47 prove a PNG image; FF D8 FF proves a JPEG photograph; 25 50 44 46 reads percent P D F and proves a PDF document; 50 4B 03 04 spells P K and proves a ZIP archive or an office document package.">`)
  s.push(cf72T(W / 2, 26, 11.5, c72.teal, 'middle', 'THE SNIFF BOARD - FOUR FILES, FOUR SIGNATURES', true))
  cards.forEach((c, k) => {
    /* the RUN 15 cosmetic rider: pitch 352 < width 356 fused the strokes at
       the column junction (376 < 380); width 352 at pitch 360 now leaves an
       8-unit gap with symmetric 24-unit side margins (24 + 352 + 8 + 352 + 24 = 760) */
    const x0 = 24 + (k % 2) * 360
    const y0 = 48 + Math.floor(k / 2) * 88
    s.push(`<rect x="${x0}" y="${y0}" width="352" height="76" rx="8" fill="${c72.white}" stroke="${c72.struct}" stroke-width="2"/>`)
    s.push(cf72T(x0 + 16, y0 + 30, 11, c72.tealInk, 'start', c[0], true))
    s.push(cf72T(x0 + 16, y0 + 52, 9.5, c72.tealInk, 'start', c[1]))
    s.push(`<rect x="${x0 + 236}" y="${y0 + 18}" width="104" height="40" rx="6" fill="${c72.faint}" stroke="${c72.tealInk}" stroke-width="1.8"/>`)
    s.push(cf72T(x0 + 288, y0 + 36, 12, c72.tealInk, 'middle', c[2], true))
    s.push(cf72T(x0 + 288, y0 + 52, 9, c72.tealInk, 'middle', c[3]))
  })
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 2 — the RLE arithmetic board (encode + failure)      */
/* ================================================================== */
const cf72RleSvg = (): string => {
  const W = 760
  const H = 296
  const s: string[] = []
  const cell = (x: number, y: number, txt: string, hot: boolean): string =>
    `<rect x="${x}" y="${y}" width="17" height="20" rx="3" fill="${hot ? c72.teal : c72.white}" stroke="${hot ? c72.tealInk : c72.mid}" stroke-width="1.2"/>` +
    cf72T(x + 8.5, y + 14, 9.5, hot ? c72.white : c72.ink, 'middle', txt, hot)
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f72}" role="img" aria-label="The run-length encoding arithmetic board. Row one: sixteen B cells compress to the three cells 1, 6, B, saving 13 of 16 bytes, which is 81.25 percent. Row two: twelve A cells compress to the three cells 1, 2, A, a ratio of 4 to 1 saving 75 percent. Row three, the failure: ABABABAB of eight alternating bytes expands to sixteen cells 1A1B1A1B1A1B1A1B, a two-times expansion. The caption notes that compression is a bet on pattern, never a law.">`)
  s.push(cf72T(W / 2, 26, 11.5, c72.teal, 'middle', 'THE RLE ARITHMETIC BOARD - ENCODE, THEN THE HONEST FAILURE', true))
  /* row 1: 16 B's */
  s.push(cf72T(24, 72, 9.5, c72.tealInk, 'start', '16 B\'s:', true))
  for (let i = 0; i < 16; i++) s.push(cell(130 + i * 19, 58, 'B', false))
  s.push(`<line x1="442" y1="68" x2="462" y2="68" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(`<polygon points="460,63 460,73 468,68" fill="${c72.conn}"/>`)
  '16B'.split('').forEach((ch, i) => s.push(cell(472 + i * 19, 58, ch, true)))
  s.push(cf72T(540, 72, 9.5, c72.ink, 'start', '16 -> 3 : saves 13 = 81.25%', true))
  /* row 2: 12 A's */
  s.push(cf72T(24, 126, 9.5, c72.tealInk, 'start', '12 A\'s:', true))
  for (let i = 0; i < 12; i++) s.push(cell(130 + i * 19, 112, 'A', false))
  s.push(`<line x1="366" y1="122" x2="386" y2="122" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(`<polygon points="384,117 384,127 392,122" fill="${c72.conn}"/>`)
  '12A'.split('').forEach((ch, i) => s.push(cell(396 + i * 19, 112, ch, true)))
  s.push(cf72T(464, 126, 9.5, c72.ink, 'start', '12 -> 3 : 4:1 : saves 9 = 75%', true))
  /* row 3: the failure */
  s.push(cf72T(24, 180, 9.5, c72.warn, 'start', 'failure:', true))
  for (let i = 0; i < 8; i++) s.push(cell(130 + i * 19, 166, i % 2 === 0 ? 'A' : 'B', false))
  s.push(`<line x1="290" y1="176" x2="310" y2="176" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(`<polygon points="308,171 308,181 316,176" fill="${c72.conn}"/>`)
  '1A1B1A1B1A1B1A1B'.split('').forEach((ch, i) => s.push(cell(320 + i * 19, 166, ch, true)))
  s.push(cf72T(636, 180, 9.5, c72.warn, 'start', '8 -> 16 : 2x', true))
  /* decode note + caption strip */
  s.push(cf72T(W / 2, 212, 9.5, c72.tealInk, 'middle', 'decode runs it back: 12A -> AAAAAAAAAAAA, and 6A4B -> AAAAAABBBB (10 bytes from 4)'))
  s.push(`<rect x="24" y="232" width="${W - 48}" height="52" rx="8" fill="${c72.panelB}" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(cf72T(W / 2, 252, 10, c72.ink, 'middle', 'compression is a bet on pattern, never a law', true))
  s.push(cf72T(W / 2, 272, 9.5, c72.tealInk, 'middle', 'no runs -> the count+symbol pairs cost more than the bytes they replace'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 3 — the office-is-ZIP panel (the rename witness)     */
/* ================================================================== */
const cf72OfficeSvg = (): string => {
  const W = 760
  const H = 256
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f72}" role="img" aria-label="The office-is-ZIP witness. On the left, a report.docx file box whose first four byte cells read 50 4B 03 04, highlighted, spelling P K. A rename arrow in the middle, labelled rename a copy to report.zip, leads to an archive-tool window on the right that lists the package parts: content types xml, word document xml and media photo png. The bottom strip lists the six office extensions docx, xlsx, pptx, odt, ods and odp, all of which sniff as PK, and states that the OASIS OpenDocument specification defines ODF files as ZIP packages.">`)
  s.push(cf72T(W / 2, 26, 11.5, c72.teal, 'middle', 'THE OFFICE-IS-ZIP WITNESS - SAME BYTES, TWO CONTRACTS', true))
  /* the .docx box */
  s.push(`<rect x="24" y="48" width="240" height="96" rx="8" fill="${c72.white}" stroke="${c72.struct}" stroke-width="2"/>`)
  s.push(cf72T(144, 68, 11, c72.ink, 'middle', 'report.docx', true))
  s.push(cf72T(144, 84, 9, c72.tealInk, 'middle', 'first bytes on disk:'))
  const zipBytes = ['50', '4B', '03', '04']
  zipBytes.forEach((hx, i) => {
    const x = 48 + i * 36
    s.push(`<rect x="${x}" y="92" width="32" height="20" rx="4" fill="${c72.teal}" stroke="${c72.tealInk}" stroke-width="1.4"/>`)
    s.push(cf72T(x + 16, 106, 9.5, c72.white, 'middle', hx, true))
  })
  s.push(cf72T(196, 106, 9.5, c72.tealInk, 'start', 'spells PK'))
  s.push(cf72T(144, 132, 9, c72.tealInk, 'middle', 'a ZIP package of XML parts'))
  /* the rename arrow */
  s.push(cf72T(330, 82, 9.5, c72.conn, 'middle', 'rename a COPY', true))
  s.push(`<line x1="290" y1="96" x2="386" y2="96" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(`<polygon points="384,90 384,102 396,96" fill="${c72.conn}"/>`)
  s.push(cf72T(338, 116, 9.5, c72.tealInk, 'middle', 'report.zip'))
  /* the archive window */
  s.push(`<rect x="400" y="48" width="336" height="96" rx="8" fill="${c72.white}" stroke="${c72.struct}" stroke-width="2"/>`)
  s.push(`<rect x="400" y="48" width="336" height="20" rx="8" fill="${c72.panelB}" stroke="${c72.conn}" stroke-width="1.4"/>`)
  s.push(cf72T(568, 62, 9.5, c72.ink, 'middle', 'archive tool - report.zip', true))
  s.push(cf72T(416, 84, 9.5, c72.tealInk, 'start', '[content_types].xml'))
  s.push(cf72T(416, 100, 9.5, c72.tealInk, 'start', 'word/document.xml - the prose you typed'))
  s.push(cf72T(416, 116, 9.5, c72.tealInk, 'start', 'media/photo1.png - the image you placed'))
  s.push(cf72T(568, 138, 9, c72.mid, 'middle', 'it opens - the bytes never changed'))
  /* the six-extension strip */
  s.push(`<rect x="24" y="160" width="${W - 48}" height="84" rx="8" fill="${c72.panelB}" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(cf72T(W / 2, 182, 10, c72.ink, 'middle', 'the 6 office extensions: .docx .xlsx .pptx (OOXML) + .odt .ods .odp (ODF)', true))
  s.push(cf72T(W / 2, 202, 9.5, c72.tealInk, 'middle', 'ALL sniff 50 4B = PK - modern office documents are ZIP packages of XML parts'))
  s.push(cf72T(W / 2, 222, 9.5, c72.tealInk, 'middle', 'the OASIS OpenDocument specification defines ODF files as ZIP packages'))
  s.push(cf72T(W / 2, 238, 9, c72.mid, 'middle', 'same bytes, two contracts - only the label changed'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 4 — the lossy/lossless classification ladder         */
/* ================================================================== */
const cf72LadderSvg = (): string => {
  const W = 760
  const H = 298
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f72}" role="img" aria-label="The classification ladder for choosing lossy or lossless by purpose. The left panel, lossy, when the eye or ear forgives, lists: a photo album for the web becomes JPEG, a music library on a phone becomes MP3 or AAC, and the detail discarded is gone for good. The right panel, lossless, when every bit must return, lists: a spreadsheet backup goes to ZIP or the already-ZIP xlsx, text and data go to ZIP, and a ZIP that loses bits is simply corrupt. The bottom strip asks: must this file come back bit for bit?">`)
  s.push(cf72T(W / 2, 26, 11.5, c72.teal, 'middle', 'THE CLASSIFICATION LADDER - LOSSY OR LOSSLESS, BY PURPOSE', true))
  /* lossy panel */
  s.push(`<rect x="24" y="48" width="356" height="170" rx="8" fill="${c72.panelA}" stroke="${c72.warn}" stroke-width="2"/>`)
  s.push(cf72T(202, 70, 10, c72.warn, 'middle', 'LOSSY - WHEN THE EYE OR EAR FORGIVES', true))
  s.push(cf72T(202, 96, 9.5, c72.ink, 'middle', 'photo album for the web -> JPEG'))
  s.push(cf72T(202, 116, 9.5, c72.ink, 'middle', 'music library on a phone -> MP3 / AAC'))
  s.push(cf72T(202, 136, 9.5, c72.ink, 'middle', 'video inside .mp4 / .mkv is usually lossy'))
  s.push(cf72T(202, 166, 9.5, c72.warn, 'middle', 'the detail discarded is gone for good', true))
  s.push(cf72T(202, 190, 9, c72.mid, 'middle', 'size bought with permanent detail'))
  /* lossless panel */
  s.push(`<rect x="380" y="48" width="356" height="170" rx="8" fill="${c72.faint}" stroke="${c72.tealInk}" stroke-width="2"/>`)
  s.push(cf72T(558, 70, 10, c72.tealInk, 'middle', 'LOSSLESS - EVERY BIT MUST RETURN', true))
  s.push(cf72T(558, 96, 9.5, c72.ink, 'middle', 'spreadsheet backup -> ZIP'))
  s.push(cf72T(558, 116, 9.5, c72.ink, 'middle', '(.xlsx is already a ZIP package)'))
  s.push(cf72T(558, 136, 9.5, c72.ink, 'middle', 'text, data, master archives -> ZIP / FLAC / PNG'))
  s.push(cf72T(558, 166, 9.5, c72.tealInk, 'middle', 'a ZIP that loses bits is simply corrupt', true))
  s.push(cf72T(558, 190, 9, c72.mid, 'middle', 'required for text, data, archives'))
  /* the deciding strip */
  s.push(`<rect x="24" y="234" width="${W - 48}" height="52" rx="8" fill="${c72.panelB}" stroke="${c72.conn}" stroke-width="2"/>`)
  s.push(cf72T(W / 2, 254, 10, c72.ink, 'middle', 'ask first: must this file come back bit for bit?', true))
  s.push(cf72T(W / 2, 274, 9.5, c72.tealInk, 'middle', 'if yes - lossless only; if the eye may forgive - lossy buys size'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 5 — the double-extension strip (the disguise)        */
/* ================================================================== */
const cf72DoubleSvg = (): string => {
  const W = 760
  const H = 200
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f72}" role="img" aria-label="The double-extension trick, anatomy of a disguise. The real name invoice.pdf.exe is drawn as three boxes: invoice, dot pdf, and dot exe, with exe marked in warning red as the hidden truth. Below, with known extensions hidden, Windows displays the name as invoice.pdf, and the exe is invisible. The final line states that the operating system launches by the final extension, so this file is an executable and not a document, documented as technique T1036.007.">`)
  s.push(cf72T(W / 2, 26, 11.5, c72.teal, 'middle', 'THE DOUBLE-EXTENSION TRICK - ANATOMY OF A DISGUISE', true))
  /* the real name */
  s.push(cf72T(200, 58, 9.5, c72.tealInk, 'middle', 'the real name - 2 dots:'))
  s.push(`<rect x="240" y="66" width="120" height="32" rx="6" fill="${c72.white}" stroke="${c72.ink}" stroke-width="1.8"/>`)
  s.push(cf72T(300, 87, 10.5, c72.ink, 'middle', 'invoice', true))
  s.push(`<rect x="364" y="66" width="84" height="32" rx="6" fill="${c72.panelB}" stroke="${c72.conn}" stroke-width="1.8"/>`)
  s.push(cf72T(406, 87, 10.5, c72.conn, 'middle', '.pdf', true))
  s.push(cf72T(406, 54, 9, c72.mid, 'middle', 'the visible bait'))
  s.push(`<rect x="452" y="66" width="84" height="32" rx="6" fill="${c72.panelA}" stroke="${c72.warn}" stroke-width="2"/>`)
  s.push(cf72T(494, 87, 10.5, c72.warn, 'middle', '.exe', true))
  s.push(cf72T(494, 54, 9, c72.warn, 'middle', 'the hidden truth'))
  /* what Windows shows */
  s.push(cf72T(200, 130, 9.5, c72.tealInk, 'middle', 'extensions hidden, it displays:'))
  s.push(`<rect x="352" y="112" width="150" height="32" rx="6" fill="${c72.white}" stroke="${c72.ink}" stroke-width="1.8"/>`)
  s.push(cf72T(427, 133, 10.5, c72.ink, 'middle', 'invoice.pdf', true))
  s.push(cf72T(580, 133, 9.5, c72.warn, 'start', 'the .exe is invisible'))
  /* the verdict */
  s.push(cf72T(W / 2, 172, 9.5, c72.ink, 'middle', 'the OS launches by the FINAL extension - this file is an executable, not a document', true))
  s.push(cf72T(W / 2, 190, 9, c72.mid, 'middle', 'documented as MITRE ATT&amp;CK technique T1036.007 - show your extensions, always'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lesson72: Lesson = {
  id: 'cf-file-formats-the-extension-contracts',
  number: '7.2',
  title: 'File Formats: the Extension Contracts',
  concepts: [
    'the extension as a promise about file contents',
    'the format-family census: 8 families, 37 extensions',
    'plain text versus binary files',
    'lossless versus lossy compression',
    'run-length encoding and its honest failure',
    'magic numbers: signatures at the head of the file',
    'office documents as ZIP packages',
    'the double-extension trick and hidden extensions',
  ],
  objectives: [
    'By the end of this lesson you can say what a file extension is - the letters after the final dot of a file name, a promise about the contents that the OS and apps read to pick the icon and the opening program - and you can explain why it is a label, not a guarantee, proving it with the renaming witness: report.pdf renamed to report.txt changes zero content bytes.',
    'By the end of this lesson you can recite the format-family census - 8 families holding 37 extensions in the working set: documents 5, spreadsheets 3, presentations 2, images 7 (the largest), audio 5, video 5, archives 5, data and code 5 - and drop any of the 37 extensions into the right family on sight, remembering that .jpg and .jpeg are one format under two spellings.',
    'By the end of this lesson you can tell plain text files from binary files by their bytes, run the final-dot rule on any file name however many dots it carries, and explain why text survives sloppy round trips that corrupt binary files.',
    'By the end of this lesson you can sort formats into lossless (PNG, GIF, FLAC, ZIP - every bit returns) and lossy (JPEG, MP3, AAC - thrown-away detail never returns), do run-length encoding arithmetic (12 bytes to 3 bytes at 4:1 saving 75%, plus the ABABABAB failure at 2x expansion), and price a raw bitmap at $1920 \\times 1080 \\times 3 = 6{,}220{,}800$ bytes $= 5.93$ MiB $= 6.22$ MB.',
    'By the end of this lesson you can identify a file from its magic number - PNG 89 50 4E 47 0D 0A 1A 0A, JPEG FF D8 FF, PDF 25 50 44 46, ZIP 50 4B 03 04, GIF 47 49 46 38, EXE 4D 5A, ID3 49 44 33 - and explain why file-type checkers and antivirus trust the signature rather than the label.',
    'By the end of this lesson you can explain that the six office extensions .docx, .xlsx, .pptx, .odt, .ods and .odp all sniff as PK because office documents are ZIP packages of XML parts, and guard yourself against the double-extension trick (invoice.pdf.exe, MITRE ATT&CK T1036.007) by turning on extensions in your file manager.',
  ],
  prerequisites: ['cf-file-management-files-folders-and-the-desktop-metaphor'],
  sources: ['cs-cf-web-ground-ch07'],
  blocks: [
    // ================================================================
    // 1. THE CONTRACT AT THE END OF THE NAME
    // ================================================================
    { kind: 'heading', text: 'The Promise at the End of the Name' },
    { kind: 'para', text: 'Lesson 7.1 gave you the digital filing cabinet: files with names, folders as drawers, the desktop picture that makes both easy to see. That lesson answered where a file lives. It skipped one question on purpose - the question you ask the moment you actually find a file: what is inside? Picture two files sitting side by side in one folder. Both are named after the same holiday. Both are a few hundred kilobytes long. One opens in a photo viewer and shows a photograph. The other opens in a text editor and shows noise. What makes them different? Not the name. Not the size. It is the file\'s **format** - the agreed way the bytes inside are laid out. And the first clue the computer reaches for is written at the end of the name itself.' },
    { kind: 'para', text: 'That little clue works harder than it looks. Watch what happens when you double-click a file. The operating system reads the name\'s ending. It looks up which program promised to handle that ending. It draws the matching icon. It launches that program with the file. The same suffix does two more jobs. A web server announces the format in a header when it sends a page, so the browser knows how to draw it. And when your email provider refuses an attachment, it is usually the ending it refuses. One suffix, three duties: choose the icon, choose the program, announce the type. This lesson is about that suffix. What does it honestly promise? Where did it come from? How do you read the families of formats it names? And - most important of all - when does it lie?' },
    { kind: 'callout', tone: 'definition', title: 'Definition — file format and extension', text: 'A **file format** is said to be the agreed structure in which a file\'s bytes are laid out so that a program can read them back. The **extension** is said to be the suffix after the final dot in a filename - a promise about the format of the contents, a label the OS and apps read to choose the icon and the opening program. In five-year-old words: the format is the way the toys are packed inside the box; the extension is the sticker on the outside that says what is inside. For a name of the form *base.ext*, the extension is *ext* - and the dot separates the human-facing name from the machine-facing claim.' },
    { kind: 'para', text: 'Read the definition\'s last clause twice, because the whole lesson hangs on it. The extension is a **promise**. And a promise is not the thing promised. Can you feel the difference? When a file is named report.pdf, the name claims the contents follow the PDF format. Whether they really do is a separate fact about the bytes - checked in section 8 by reading the file\'s own head. So the extension is a **label, not a guarantee**. The gap between the label and the contents is where every confusion in this subject lives. Some of it is harmless: a mis-named file that will not open. Some of it is dangerous: a disguised executable that does open, in section 10.' },
    { kind: 'para', text: 'For example, run the renaming witness - the smallest experiment in the whole chapter. Take a genuine PDF called report.pdf. Rename it report.txt. What changes? The icon changes, because the OS now reads the .txt claim. The program that launches on a double-click changes, because the OS honours the new label. The content bytes? **Zero of them change.** The file does not become a text file. It becomes a PDF wearing a text file\'s name-tag. Reverse the rename, and the PDF is exactly itself again. Nothing was gained. Nothing was lost. The rename never touched the contents.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) the **name** changed - report.txt now, where report.pdf was before;',
      '(ii) the **icon** changed - the OS draws what the label claims, not what the bytes are;',
      '(iii) the **launching program** changed - a text editor is invited instead of a PDF reader;',
      '(iv) the **bytes inside** changed not at all - zero content bytes, the promise and the truth now disagree.',
    ] },
    { kind: 'callout', tone: 'theorem', title: 'Theorem — the last dot wins', text: 'If a file name carries at least one dot, the extension is the part after the **final** dot - and that final suffix alone is what the OS consults when choosing the icon and the launching program. For the name *a.b.c*, the extension is *c*. Not *b*. Not *b.c*. Hence a file named invoice.pdf.exe is, to the operating system, an executable called invoice.pdf - never a PDF at all. The middle suffix is decoration: the eye reads it, the machine ignores it.' },
    { kind: 'para', text: 'The theorem sounds mild. It is not. It says the machine and your eye can disagree about what a file is. Your eye reads left to right and stops at the first sensible word. The OS reads backwards and stops at the last dot. Most of the time the disagreement is invisible - most files have one dot, and both readers agree. But the moment a name carries two dots, the disagreement becomes a weapon. Section 10 shows the classic one. For now, hold the rule itself: count the dots, ignore all but the last.' },
    { kind: 'example', title: 'Illustration 1. The renaming witness: report.pdf is renamed report.txt. What changes, what does not - and what is the file, really?', steps: [
      'Take the three things that could change: the name, the launch choice, the contents.',
      'So, the name changes - the label now claims plain text - and the OS draws a text icon and invites a text editor.',
      'Now, open that editor on the file and read: the first four characters are %PDF, then noise - the bytes are still a PDF, whatever the label says.',
      'Check the count of changed content bytes: zero - a rename rewrites the directory entry, never the file.',
      'Hence the file really is a PDF wearing a text name-tag - reverse the rename and everything works again. The label lied; the bytes never noticed.',
    ] },
    { kind: 'example', title: 'Illustration 2. The final-dot rule: find the extension of each name - (a) my.notes.txt, (b) archive.tar.gz, (c) resume, (d) Q3BUDGET.XLS.', steps: [
      'Take each name and ask only: where is the last dot?',
      'So, (a) my.notes.txt has dots after my and after notes; the last one precedes txt - the extension is .txt.',
      'Now, (b) archive.tar.gz: the last dot sits before gz - the extension is .gz, and the .tar before it is just part of the name your eye reads.',
      'And, (c) resume carries no dot at all - it has no extension, and the OS must guess from the bytes alone.',
      'Check (d): Q3BUDGET.XLS has one dot; the extension is .XLS, and the capitals are cosmetic - extensions are letters, not volume.',
      'Hence the rule pays out: count the dots, read only after the last - .txt, .gz, none, .XLS.',
    ] },
    // ================================================================
    // 2. A SHORT HISTORY OF THE DOT
    // ================================================================
    { kind: 'heading', text: 'Where the Dot Came From' },
    { kind: 'para', text: 'Where did this habit come from, and why does it look the way it does? The honest answer: your file name rules are a fifty-year-old compromise nobody can renegotiate now. In 1974, the operating system CP/M fixed the dot convention. A file name was at most 8 characters, then a dot, then an extension of at most 3 characters. That **8+3** budget gave the machine a tidy 12 characters in total. The three-letter suffix was expected to carry the format claim - TXT for text, BAS for BASIC source, ASM for assembler. It was a filing decision made for kilobyte-sized disks - disks so small that every character counted. And then it hardened into habit.' },
    { kind: 'callout', tone: 'historical', title: 'Historical note — from CP/M to the 255-character name', text: 'CP/M (1974) fixed the dot convention with **8+3** names. MS-DOS and its FAT file system inherited the convention wholesale, so a whole generation of software learned to expect three-letter extensions. Then VFAT, arriving with Windows 95 in **1995**, finally allowed long names and names with several dots - yet the reading rule did not move: the **LAST dot still starts the extension**. Modern file systems such as NTFS and the Linux family allow names up to **255 characters**, and .html, .docx and .webp would be impossible without that freedom. And here is a coincidence worth a smile: 1995 - 1974 = 21 years from the 12-character budget to the long name, and floor(255/12) = 21 - the same 21 again, now counting how many old budgets fit inside one new name.' },
    { kind: 'para', text: 'Notice what the history explains - and what it does not. It explains why so many extensions are exactly three letters (.txt, .pdf, .exe, .zip, .mp3): they are grandchildren of the 8+3 rule. It explains why the three-letter habit persisted even where longer suffixes became legal (.html, .docx, .webp, .flac). And it explains why the final-dot rule exists at all. When names could hold only one dot, there was nothing to decide. When VFAT allowed many dots, the backward-compatible reading was the one that kept old programs working - read backwards, stop at the last dot. What history does not explain is which formats exist and what they mean. That is not a convention. That is a census - and the census is next.' },
    { kind: 'para', text: 'File one specimen away in your head as the shape of the whole era. A 1980s accountant kept a file named Q3BUDGET.XLS: eight characters before the dot (Q3BUDGET - the quarter-three budget), three after (XLS - the spreadsheet claim). Everything the old system allowed, used to the last character. The modern child of that file might be called Q3-budget-final-revision.xlsx - 24 characters before the dot, four after. And the machine reads it by exactly the same rule the 1974 machine would have used, had it been able to see the name at all. The rule: find the last dot, read what follows.' },

    // ================================================================
    // 3. THE FORMAT-FAMILY CENSUS
    // ================================================================
    { kind: 'heading', text: 'Counting the Format Families' },
    { kind: 'para', text: 'You now know what an extension is and where it came from. The next honest step is a working set of the extensions themselves. Not an encyclopaedia - new formats are born faster than any list can stay young. Just a **census**: a count of the ones a computer-literate person actually meets, sorted into families by what they hold. The census below is the one this book carries: **8 families, 37 extensions**. It is deliberately small enough to memorise and large enough to be useful - a pocket map, not an atlas. And every count in it is pinned by the lesson\'s engine, so the arithmetic you are about to read is arithmetic you can trust.' },
    { kind: 'table', caption: 'The format-family census: 8 families, 37 extensions. Images is the largest family at 7; documents, audio, video, archives and data-and-code hold 5 each; spreadsheets hold 3 and presentations 2. With its counts column, this table is the most examinable object in the lesson - hold it firmly.', head: ['Family', 'Extensions in the working set', 'Count'], rows: [
      ['documents', '.txt, .odt, .docx, .pdf, .md', '5'],
      ['spreadsheets', '.ods, .xlsx, .csv', '3'],
      ['presentations', '.odp, .pptx', '2'],
      ['images (the largest)', '.png, .jpg, .jpeg, .gif, .svg, .bmp, .webp', '7'],
      ['audio', '.mp3, .wav, .flac, .aac, .ogg', '5'],
      ['video', '.mp4, .mkv, .avi, .mov, .webm', '5'],
      ['archives', '.zip, .rar, .7z, .tar, .gz', '5'],
      ['data and code', '.json, .xml, .html, .py, .js', '5'],
    ] },
    { kind: 'para', text: 'Check the census\'s own arithmetic before you trust it - a census you have checked is a census you own. The family counts run 5, 3, 2, 7, 5, 5, 5, 5. Their sum is $5 + 3 + 2 + 7 + 5 + 5 + 5 + 5 = 37$ - the total printed in the table\'s caption. The images family, at 7 members, is the largest of the eight. Presentations, at 2, is the smallest. Five families tie at 5. Now one honest footnote belongs inside the count itself. The extensions .jpg and .jpeg are **the same format under two spellings** - a JPEG image may carry either suffix, for reasons buried in old file name limits - so the 37 extensions name 36 distinct formats. Counting extensions and counting formats are different questions. The census answers the first and admits the second.' },
    { kind: 'figure', caption: 'The format-family map: 8 families, 37 extensions in the working set, each panel carrying its members and its count. Documents 5, spreadsheets 3, presentations 2, images 7 (the largest), audio 5, video 5, archives 5, data and code 5 - and .jpg with .jpeg are one format under two spellings, so the honest format count is 36. Hold the panel shapes, not the single cells: the map is for navigating, not for memorising.', svg: cf72MapSvg() },
    { kind: 'para', text: 'Walk the map once, family by family, saying what each is for in a single clause. **Documents** (.txt, .odt, .docx, .pdf, .md) hold prose - letters, reports, pages. **Spreadsheets** (.ods, .xlsx, .csv) hold grids of rows and columns; .csv is the plain-text dialect of the grid, readable by anything. **Presentations** (.odp, .pptx) hold slides for the projector. **Images** (.png, .jpg, .jpeg, .gif, .svg, .bmp, .webp) hold pixels and drawings - the largest family, because still images are the most varied cargo. **Audio** (.mp3, .wav, .flac, .aac, .ogg) holds recorded sound. **Video** (.mp4, .mkv, .avi, .mov, .webm) holds moving pictures with sound. **Archives** (.zip, .rar, .7z, .tar, .gz) hold packages of other files, squeezed for storage or travel. And **data and code** (.json, .xml, .html, .py, .js) holds structured text written for machines to read back - including the programs themselves.' },
    { kind: 'para', text: 'Two exam-shaped observations live inside the census, and each deserves its own paragraph. First, the **office pairs**. The LibreOffice trio .odt, .ods, .odp (the OpenDocument formats) faces the Microsoft trio .docx, .xlsx, .pptx across the same three duties: .odt and .docx for text documents, .ods and .xlsx for spreadsheets, .odp and .pptx for presentations. School syllabi in the CBSE IT-402 stream examine exactly this mapping, and section 9 will show these six extensions sharing a deeper secret than their names admit. Second, the **archive family\'s tar-and-gz habit**: .tar packs many files into one (a tape-archive idea), and .gz then squeezes that one file. That is why the name archive.tar.gz you met in Illustration 2 carries two suffixes - one for the packer, one for the squeezer. Only the last one starts the true extension.' },
    { kind: 'example', title: 'Illustration 3. The census run: place .xlsx, .odp, .flac, .webm, .7z and .md into their families.', steps: [
      'Take each extension and ask the family question: what kind of cargo does this suffix promise?',
      'So, .xlsx promises a spreadsheet grid - the Microsoft side of the office pair - and .odp promises a presentation - the LibreOffice side.',
      'Now, .flac promises audio, and .webm promises video; both are formats designed for the web era.',
      'And, .7z promises an archive package, while .md promises a document - the lightweight Markdown dialect of prose.',
      'Check against the census table: spreadsheets, presentations, audio, video, archives, documents - all six placements land in different families.',
      'Hence the placements: .xlsx spreadsheets, .odp presentations, .flac audio, .webm video, .7z archives, .md documents.',
    ] },

    // ================================================================
    // 4. PLAIN TEXT AND BINARY: TWO KINDS OF BYTES
    // ================================================================
    { kind: 'heading', text: 'Two Kinds of Bytes: Plain Text and Binary' },
    { kind: 'para', text: 'The census sorted formats by cargo. This section sorts them by a deeper property: what their bytes look like when you force a human reading on them. Imagine opening a file and reading it one byte at a time. Either every byte is a character code from some agreed alphabet (ASCII, UTF-8), so the file reads back as lines of text. Or the bytes are raw values - measurements, table entries, machine instructions - that only the owning program can interpret. The first kind is **plain text**. The second is **binary**. The split cuts straight across the census: .txt, .csv, .html, .json and .py are plain text; .png, .jpg, .docx, .exe and .mp3 are binary.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — plain text and binary files', text: 'A **plain text** file is said to be one whose every byte is a character code in an agreed alphabet, so that any text editor reads it back as lines of characters - .txt, .csv, .html, .json and .py are the census\'s text members. A **binary** file is said to be one whose bytes are raw values meaningful only to the program that owns the format - .png, .jpg, .docx, .exe, .mp3 and friends. In five-year-old words: a plain text file is a letter anyone can open and read; a binary file is a music box only its owning program knows how to play. Text means byte $=$ character, everywhere; binary means byte $=$ whatever the format says it is.' },
    { kind: 'para', text: 'Take the smallest witness from each side and lay the bytes side by side. A file holding the word Hello carries the bytes 48 65 6C 6C 6F. And 48 is the code for H, 65 for e, 6C for l, 6C again, 6F for o. Every byte is a letter. Five little bytes, one friendly word - and it opens in any editor on any machine. Now a PNG file begins 89 50 4E 47 0D 0A 1A 0A. Only the middle of that, 50 4E 47, happens to spell P-N-G. The 89 is not a letter at all. The rest are numbers the PNG format assigns meanings to (you will read them properly in section 8). Open that PNG in Notepad and you see noise. Why? Not because the file is broken. Because you are reading bytes as letters, when only their owning program was ever invited to read them.' },
    { kind: 'figure', caption: 'Text versus binary, byte by byte. The .txt strip shows each readable character above its byte cell - H is 48, e is 65, l is 6C, l is 6C, o is 6F - every byte a character code. The .png strip shows the eight signature bytes 89 50 4E 47 0D 0A 1A 0A highlighted, then raw bytes only the owning program understands. The bottom strip pins the lesson\'s refrain: the extension is a label, the bytes are the truth.', svg: cf72StripSvg() },
    { kind: 'example', title: 'Illustration 4. The Notepad test: what do you see when (a) a .csv file and (b) a .jpg file are opened in a plain text editor? Explain the difference.', steps: [
      'Take the definition\'s dividing question to each file: is every byte a character code?',
      'So, (a) the .csv is plain text - its bytes are character codes, and the editor shows rows of values separated by commas: readable, if ugly.',
      'Now, (b) the .jpg is binary - its bytes are raw values the JPEG format assigns meanings to, and the editor shows noise: odd glyphs, fragments like JFIF perhaps, but no sense.',
      'Check the moral: the editor did not damage either file - it only read both as text, which is exactly right for one and exactly wrong for the other.',
      'Hence the test itself: text reads back everywhere; binary reads back only in its owning program - and the noise you see is the proof you opened the wrong door.',
    ] },
    { kind: 'para', text: 'The split matters for a thoroughly practical reason: **round trips** - sending a file out through a channel and getting it back intact. Plain text survives being copied through any channel that passes bytes faithfully - email bodies, copy-paste, version control, a pen drive. Binary files need more care. Some older channels were built for text, and they quietly "help" by translating what they believe are line endings. The classic failure is the old FTP story. FTP offered an ASCII mode intended for text, in which it rewrote line-ending bytes to suit the receiving system. A photograph sent through ASCII mode arrived with its bytes translated - and a translated binary file is a **corrupted** binary file. The rule the era taught is still the rule: text through text channels, binary through channels that promise to touch nothing.' },
    { kind: 'callout', tone: 'warn', title: 'Caution — the ASCII-mode trap', text: 'When a transfer tool offers you a text mode and a binary mode, the safe rule is: use binary mode (often called raw or image mode) unless you personally know the cargo is plain text. The old FTP ASCII mode rewrote line-ending bytes it assumed were text conventions. Run on a .png or .zip, it "fixed" bytes that were measurements - and the arrived file was corrupt. Often subtly. Sometimes visibly. Always preventably. Text survives translation; binary is destroyed by it.' },
    { kind: 'para', text: 'One more observation before the section closes, because it will pay off twice later. Look at the text-side formats - .csv, .json, .xml, .html, .py. They are exactly the formats meant to be read and written by **programs** as well as people: data interchange and source code. The binary side holds the formats meant for the senses: images, sound, video, and the packaged documents of the office suites. The split is not snobbery; it is engineering. Text that must survive every channel is kept as text. Everything else is free to lay its bytes out however its owning program finds fastest - and that freedom is what the next section spends.' },
    // ================================================================
    // 5. WHY FILES SHRINK: LOSSLESS AND LOSSY
    // ================================================================
    { kind: 'heading', text: 'Why Files Shrink: Lossless and Lossy' },
    { kind: 'para', text: 'Every binary format answers one question before its first byte is written. And the question is not "how do I store this?" - it is "what may I throw away?" **Compression** is the craft of storing a file in fewer bytes than its raw form needs, and it comes in exactly two honest kinds. **Lossless** compression keeps every bit: the squeezed file re-expands to the exact original, byte for byte, and nothing is ever missing. **Lossy** compression throws detail away forever: it keeps what the eye or ear is unlikely to miss and drops the rest. And what is dropped cannot be rebuilt. The census\'s formats sort cleanly: PNG, GIF, FLAC and ZIP are lossless. JPEG, MP3 and AAC are lossy. And the video carried inside .mp4 and .mkv is usually lossy too.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — lossless and lossy compression', text: '**Lossless compression** is said to be compression that preserves every bit of the original, so that the file re-expands to the exact original - PNG, GIF, FLAC and ZIP are the census\'s lossless members, and lossless is *required* for text, data and archives: a ZIP that loses bits is simply corrupt. **Lossy compression** is said to be compression that discards detail permanently and irreversibly - JPEG targets high-frequency image detail the eye barely misses, MP3 and AAC remove barely-audible sound, and the discarded detail can never be rebuilt from the smaller file. In five-year-old words: lossless is a promise bracelet - every bead comes back when you unclip it; lossy is a shared cookie - once eaten, it is gone for good. Lossless means $\\text{decode}(\\text{encode}(x)) = x$ for every $x$; lossy means it holds only for the bits the format chose to keep.' },
    { kind: 'para', text: 'The two kinds buy the same thing - fewer bytes - at very different prices, and the price decides where each may be used. Lossless is the only honest choice whenever the bytes are *data*: text, spreadsheets, program code, database dumps. There is no "almost correct" version of your bank statement. An archive that loses a bit here and there is not a smaller archive - it is a broken one. The definition\'s blunt clause, a ZIP that loses bits is simply corrupt, is the whole rule. Lossy is licensed only where a human sense sits at the end of the chain and can forgive. A photograph may shed detail your eye will never find. A song may shed frequencies your ear will never hear. And the file shrinks dramatically in exchange.' },
    { kind: 'table', caption: 'The two kinds of compression, side by side. Read the last row first: the blunt clause is the dividing line every exam question secretly asks.', head: ['Property', 'Lossless (PNG, GIF, FLAC, ZIP)', 'Lossy (JPEG, MP3, AAC, video in .mp4/.mkv)'], rows: [
      ['What it keeps', 'every bit of the original', 'what the eye or ear barely misses'],
      ['What it costs', 'nothing lost; smaller savings on noisy content', 'detail discarded, permanently'],
      ['Round trip', 're-expands to the exact original', 're-expands to an approximation'],
      ['Licensed for', 'text, data, archives, masters', 'photographs, music, video for delivery'],
      ['The blunt clause', 'a ZIP that loses bits is simply corrupt', 'the discarded detail cannot be rebuilt'],
    ] },
    { kind: 'para', text: 'One lossy habit deserves its own warning, because it ruins work quietly. Open a JPEG. Edit it a little. Save it as JPEG again. Open it again next week, and save it again. Every save runs the lossy discard on an already-discarded image. The quality ratchets downward, generation by generation, and nothing recovers the lost ground. It is like photocopying a photocopy: each copy comes out a little fainter. The industry name is **generation loss**. The professional habit it teaches is simple. Keep a lossless master (.png for a graphic, or the camera\'s original) and export lossy copies for delivery - never re-compress the compressed. One master, many copies, and the master never leaves lossless ground.' },
    { kind: 'callout', tone: 'warn', title: 'Caution — generation loss', text: 'Re-saving a JPEG again and again degrades it further each time, because every save discards fresh detail from an image whose detail was already discarded. The discarded detail cannot be rebuilt - lossy compression is a one-way door. Keep a lossless master (a .png, or the camera original), edit that, and export JPEG copies for sending. Never make a career of compressing the compressed.' },
    { kind: 'figure', caption: 'Lossy versus lossless: one source image, two pipelines. The lossless pipeline (PNG, ZIP, FLAC) re-expands to the exact original - every bit returns - and is required for text, data and archives. The lossy pipeline (JPEG, MP3) buys its smaller size with detail that never returns, and re-saving compounds the loss. The inset carries the run-length witness: twelve A bytes become the pair 12A at ratio 4:1, saving 75% - while ABABABAB, with no runs at all, doubles to 16 bytes. Compression is a bet on pattern, never a law.', svg: cf72PipeSvg() },

    // ================================================================
    // 6. RUN-LENGTH ENCODING: THE HONEST WITNESS
    // ================================================================
    { kind: 'heading', text: 'Run-Length Encoding: the Smallest Squeeze' },
    { kind: 'para', text: 'What does a compression method actually *do*? The honest answer can be shown with the smallest method ever deployed: **run-length encoding**, RLE - it compresses runs, unbroken stretches of the same byte. The idea is one sentence: replace each run by the pair *count followed by symbol*. Picture packing a suitcase: you do not write shirt, shirt, shirt twelve times - you write 12 shirts. Twelve A bytes in a row become the three bytes 12A. The decoder reads the count, reads the symbol, writes the symbol that many times - and the original is back, bit for bit. RLE is lossless by construction. It promises nothing except a shorter way to say what was said, and it keeps that promise exactly.' },
    { kind: 'derivation', title: 'The RLE witness: twelve bytes become three', statement: 'A file holds the twelve bytes AAAAAAAAAAAA - one run of twelve identical symbols. Price the run-length encoding of this file: its length, its ratio, and its saving.', steps: [
      { label: 'Count the run', formula: 'A^{12} = \\text{AAAAAAAAAAAA}', explanation: 'The whole file is one maximal run: twelve copies of the same byte, and nothing else - exactly the terrain RLE was built for.' },
      { label: 'Write the pair', formula: '\\text{RLE} = 12A', explanation: 'The count goes first, the symbol second: the pair 12A says "twelve A" in three bytes - two digits and one letter.' },
      { label: 'Price the output', formula: '3\\ \\text{bytes} = 2\\ \\text{digits} + 1\\ \\text{symbol}', explanation: 'The honest cost of the compressed form is three bytes on disk, against the twelve the raw run occupied.' },
      { label: 'State the ratio', formula: '12 : 3 = 4 : 1', explanation: 'Original to compressed, the file shrank by a factor of four - four raw bytes for every one compressed byte.' },
      { label: 'State the saving', formula: '\\frac{12 - 3}{12} = \\frac{9}{12} = 75\\%', explanation: 'Nine of the twelve bytes were saved, and nine-twelfths is three-quarters: a 75% saving, pinned green by the engine.' },
    ], result: 'Hence the run AAAAAAAAAAAA encodes to the pair $12A$ - $3$ bytes for $12$, a ratio of $4{:}1$ and a saving of $9$ bytes $= 75\\%$ - and the decode $12A \\to AAAAAAAAAAAA$ returns every original bit.' },
    { kind: 'para', text: 'So far RLE looks like free money. And this is exactly the moment a textbook owes you the counter-example. Run the same encoder on a file with **no runs**: the eight alternating bytes ABABABAB. Every symbol differs from its neighbour, so every run has length exactly one. The encoder dutifully writes a pair for each: 1A, 1B, 1A, 1B, and so on to the end. The output is 1A1B1A1B1A1B1A1B - sixteen bytes to store eight. The "compressed" file is **twice the size** of the original: a 2x expansion. The method does its damage exactly where it promised to help.' },
    { kind: 'derivation', title: 'The honest failure: ABABABAB doubles', statement: 'A file holds the eight alternating bytes ABABABAB - no two adjacent bytes equal, hence no run longer than one. Price the run-length encoding of this file.', steps: [
      { label: 'Count the runs', formula: '\\text{8 runs, each of length } 1', explanation: 'Every byte differs from both its neighbours, so the file is eight maximal runs of one byte apiece - the worst terrain RLE can meet.' },
      { label: 'Write every pair', formula: '\\text{RLE} = 1A\\,1B\\,1A\\,1B\\,1A\\,1B\\,1A\\,1B', explanation: 'The encoder must emit a count and a symbol for each run, even when the count is one and the pair says nothing the byte did not.' },
      { label: 'Price the output', formula: '8 \\times 2 = 16\\ \\text{bytes}', explanation: 'Eight pairs at two bytes each: sixteen bytes on disk, against the eight the raw file occupied.' },
      { label: 'State the expansion', formula: '\\frac{16}{8} = 2', explanation: 'The compressed form is twice the original - an expansion factor of 2, the arithmetic sign flipped against the method\'s purpose.' },
    ], result: 'Hence ABABABAB encodes to $1A1B1A1B1A1B1A1B$ - $16$ bytes for $8$, a $2\\times$ **expansion** - so compression is a bet on pattern, never a law.' },
    { kind: 'equation', latex: '\\text{RLE}(x) = \\sum_{\\text{runs}} \\bigl(\\text{count}_i,\\ \\text{symbol}_i\\bigr) \\tag{1}', note: 'The run-length law: every maximal run of identical bytes becomes one count-plus-symbol pair. When runs are long the file shrinks (12 bytes to 3, a 4:1 ratio); when every run has length one the pairs cost double and the file grows (ABABABAB: 8 bytes to 16, a 2x expansion).' },
    { kind: 'equation', latex: '\\text{saving} = \\frac{o - c}{o} \\times 100\\% \\tag{2}', note: 'The compression saving, in the original size o and the compressed size c. The pinned witnesses: (12 - 3)/12 = 75% for the twelve-A run, and (16 - 3)/16 = 81.25% for a sixteen-B run - while ABABABAB manages (8 - 16)/8 = -100%, a saving of minus one hundred percent, which is to say a doubling.' },
    { kind: 'example', title: 'Illustration 5. The encode run: compress AAAAAAAAAAAA, then sixteen B bytes (BBBBBBBBBBBBBBBB) - state each ratio and saving.', steps: [
      'Take the first file: one run of twelve A\'s.',
      'So, the pair is 12A - three bytes for twelve, a ratio of $12 : 3 = 4{:}1$.',
      'Now, the saving: $(12 - 3)/12 = 9/12 = 75\\%$ - nine bytes kept in the pocket.',
      'And, the second file: one run of sixteen B\'s, so the pair is 16B - again three bytes.',
      'Check its arithmetic: ratio $16 : 3$, and the saving $(16 - 3)/16 = 13/16 = 81.25\\%$ - longer runs pay better, as the method bets they will.',
      'Hence 12A at 4:1 saving 75%, and 16B at 16:3 saving 81.25% - the same three-byte pair, richer as the run grows.',
    ] },
    { kind: 'example', title: 'Illustration 6. The failure run: compress ABABABAB, then decode 12A and 6A4B to show the way back.', steps: [
      'Take the alternating file ABABABAB: no two adjacent bytes match, so every run has length one.',
      'So, the encoder writes a pair for each single byte: 1A 1B 1A 1B 1A 1B 1A 1B.',
      'Now, price it: eight pairs of two bytes is $8 \\times 2 = 16$ bytes for the original 8 - a $2\\times$ expansion, compression running backwards.',
      'And, decoding proves the method keeps its word where it does work: 12A reads back as AAAAAAAAAAAA, and 6A4B reads back as AAAAAABBBB - six A\'s then four B\'s, ten bytes stored in four.',
      'Hence RLE is honest but conditional: long runs shrink (12 to 3), no runs swell (8 to 16) - a bet on pattern, never a law.',
    ] },
    { kind: 'formula', name: 'The RLE pair', latex: '\\text{run} \\to (\\text{count})(\\text{symbol})', note: 'Run-length encoding replaces each maximal run of identical bytes by its count then its symbol: AAAAAAAAAAAA becomes 12A (3 bytes, 4:1, 75% saved); ABABABAB becomes 1A1B1A1B1A1B1A1B (16 bytes for 8 - a 2x expansion when the file has no runs at all).' },
    { kind: 'formula', name: 'The compression saving', latex: '\\text{saving} = \\frac{o - c}{o} \\times 100\\%', note: 'Original size o, compressed size c. Pinned runs: 9/12 = 75% for 12A, 13/16 = 81.25% for 16B, and a negative saving (a doubling) for the ABABABAB failure.' },

    // ================================================================
    // 7. THE RAW BITMAP: WHY COMPRESSION EXISTS
    // ================================================================
    { kind: 'heading', text: 'The Raw Bitmap: Why We Squeeze at All' },
    { kind: 'para', text: 'Why does the format world bother with compression at all? Because the alternative is enormous - and the arithmetic of the alternative is worth doing once, slowly. A digital photograph at Full HD resolution is a grid of $1920 \\times 1080$ pixels. Each pixel stores its colour as three bytes - one for red, one for green, one for blue. Three tiny pots of paint for every tiny square. Store every one of those bytes with no cleverness whatsoever, and you have the **raw bitmap**: the honest, uncompressed floor beneath every image format. Price it, and the case for PNG and JPEG makes itself.' },
    { kind: 'derivation', title: 'The raw bitmap\'s honest size', statement: 'A Full HD image measures 1920 pixels wide by 1080 pixels high, and stores 3 bytes (RGB) per pixel. Compute the size of its raw bitmap in bytes, then read that size in both binary and decimal units.', steps: [
      { label: 'Count the pixels', formula: '1920 \\times 1080 = 2{,}073{,}600', explanation: 'The grid holds just over two million pixels - the pixel count is the width times the height, nothing more.' },
      { label: 'Price each pixel', formula: '3\\ \\text{bytes} = 1R + 1G + 1B', explanation: 'One byte of red, one of green, one of blue: three bytes buy one pixel its full colour.' },
      { label: 'Multiply', formula: '2{,}073{,}600 \\times 3 = 6{,}220{,}800\\ \\text{bytes}', explanation: 'Pixels times bytes per pixel: the raw bitmap is 6,220,800 bytes, and this is the number every exam answer should reach.' },
      { label: 'Read in binary units', formula: '\\frac{6{,}220{,}800}{2^{20}} = \\frac{6{,}220{,}800}{1{,}048{,}576} = 5.93\\ \\text{MiB}', explanation: 'Divide by the binary megabyte 2 to the 20 - 1,048,576 bytes - and the file reads as 5.93 MiB, the unit operating systems report.' },
      { label: 'Read in decimal units', formula: '\\frac{6{,}220{,}800}{10^{6}} = 6.22\\ \\text{MB}', explanation: 'Divide instead by the decimal million and the same file reads as 6.22 MB - the unit storage marketing prefers, and the reason the two figures disagree.' },
    ], result: 'Hence the raw bitmap is $1920 \\times 1080 \\times 3 = 6{,}220{,}800$ bytes, which reads as $5.93$ MiB in binary units or $6.22$ MB in decimal units - one file, two honest numbers, and the unit decides which.' },
    { kind: 'equation', latex: '\\text{raw bytes} = \\text{width} \\times \\text{height} \\times 3 = 1920 \\times 1080 \\times 3 = 6{,}220{,}800 \\tag{3}', note: 'The raw-bitmap law at the pinned Full HD run: pixel count times three bytes a pixel. In bits the same file is 6,220,800 x 8 = 49,766,400 bits - a figure examiners use to test the byte-bit boundary.' },
    { kind: 'equation', latex: '\\text{MiB} = \\frac{\\text{bytes}}{2^{20}}, \\qquad \\text{MB} = \\frac{\\text{bytes}}{10^{6}} \\tag{4}', note: 'The unit double-reading: the same 6,220,800 bytes is 5.93 MiB (binary, the OS convention) and 6.22 MB (decimal, the marketing convention). Name the unit when you state a size - 5.93 and 6.22 are both honest, and only the unit separates them.' },
    { kind: 'para', text: 'Now the case for the formats writes itself. That single photograph, raw, costs 6,220,800 bytes - over six megabytes for one picture, before you have taken a second. A photo library of a few thousand such images would demand terabytes. A web page carrying three of them would crawl. And every one of those bytes is stored with zero cleverness. **PNG** squeezes the bitmap losslessly. It finds patterns (runs of colour, repeated rows - cousins of the run-length idea you just priced) and stores those instead, returning every original bit on demand. **JPEG** throws detail away - the high-frequency fine texture your eye barely misses - and in exchange shrinks the same photograph to a few hundred kilobytes. Neither is "better". They are the two prices from section 5, offered for the same cargo.' },
    { kind: 'para', text: 'Notice, too, what the raw-bitmap arithmetic does for your judgement of every storage claim you will ever hear. When a drive is sold in decimal MB and your OS reports binary MiB, the "missing" space was never missing. The two megabytes are different megabytes, and $6{,}220{,}800$ bytes is genuinely both $5.93$ MiB and $6.22$ MB. When a camera boasts of RAW files at so many megabytes a shot, you can now price what that means in pixels and bytes per pixel. And when an examination asks for the size of an uncompressed image, the three-factor product - width, height, bytes per pixel - is the entire method. The rest, as with the transfer-rate genres of earlier chapters, is bookkeeping.' },
    { kind: 'example', title: 'Illustration 7. The raw-bitmap witness: price a 1920 x 1080 image at 3 bytes a pixel, in bytes, MiB and MB - then re-run the law for 800 x 600.', steps: [
      'Take the law: raw bytes $=$ width $\\times$ height $\\times$ bytes per pixel.',
      'So, the pixel count is $1920 \\times 1080 = 2{,}073{,}600$, and at three bytes a pixel the file is $2{,}073{,}600 \\times 3 = 6{,}220{,}800$ bytes.',
      'Now, read it both ways: $6{,}220{,}800 / 1{,}048{,}576 = 5.93$ MiB, and $6{,}220{,}800 / 1{,}000{,}000 = 6.22$ MB - same file, two honest units.',
      'And, re-run for $800 \\times 600$: that is $480{,}000$ pixels, so $480{,}000 \\times 3 = 1{,}440{,}000$ bytes - 1.44 MB decimal, 1.37 MiB binary.',
      'Check the shape of both answers: pixels first, bytes per pixel second, unit named last - and the two unit readings always straddle each other by about five percent.',
      'Hence the Full HD bitmap is 6,220,800 bytes = 5.93 MiB = 6.22 MB, and the 800 x 600 bitmap is 1,440,000 bytes = 1.44 MB = 1.37 MiB.',
    ] },
    { kind: 'formula', name: 'The raw-bitmap law', latex: '\\text{bytes} = \\text{width} \\times \\text{height} \\times \\text{bytes per pixel}', note: 'The pinned run: 1920 x 1080 x 3 = 6,220,800 bytes = 5.93 MiB = 6.22 MB. RGB images carry 3 bytes a pixel; re-run the law with whatever resolution you are given.' },
    { kind: 'formula', name: 'The unit double-reading', latex: '\\text{MiB} = \\frac{\\text{bytes}}{2^{20}}, \\quad \\text{MB} = \\frac{\\text{bytes}}{10^{6}}', note: 'One file, two honest readings: 6,220,800 bytes is 5.93 MiB to the OS and 6.22 MB to the decimal world. Always name the unit.' },
    // ================================================================
    // 8. MAGIC NUMBERS: THE REAL IDENTITY
    // ================================================================
    { kind: 'heading', text: 'Magic Numbers: What the File Really Is' },
    { kind: 'para', text: 'The lesson began with a promise that was not a guarantee. Now meet the guarantee. If the extension is what the file *claims* to be, what does the machine check when the claim matters? When an antivirus scans an attachment. When a file manager draws its honest preview. When a server decides whether an upload is really a photograph. The answer has been quietly visible in every figure since section 4. The first bytes of a well-formed file carry a fixed pattern, written there by the creating program itself. That pattern identifies the format whatever the name says. These leading bytes are called **magic numbers**, or the file\'s **signature**. They are the file\'s real identity - the secret handshake at the door, not the name-tag pinned at the front.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — magic number (file signature)', text: 'A **magic number** is said to be the fixed sequence of bytes at the head of a well-formed file - written by the creating program, defined by the format\'s specification - that identifies the file\'s format regardless of its name. In five-year-old words: the extension is a name-tag someone pinned on from outside; the magic number is a birthmark the file was born with. The extension is a claim carried *beside* the bytes; the signature is a fact carried *inside* them. When the two disagree, the bytes are the file. (The name "magic" is old UNIX slang - the pattern lives in a database the file command historically called its magic file.)' },
    { kind: 'table', caption: 'The magic-number bank this lesson carries: seven pinned signatures, each a few bytes long, each living in the file\'s head. Read the "what it says" column aloud once - most of the signatures literally spell themselves. They are tiny name-tags written in the file\'s own hand.', head: ['Format', 'First bytes (hex)', 'What the bytes say', 'The file is'], rows: [
      ['PNG', '89 50 4E 47 0D 0A 1A 0A (8 bytes)', 'the middle three spell P-N-G', 'an image'],
      ['JPEG', 'FF D8 FF (3 bytes)', 'no readable letters', 'a photograph'],
      ['PDF', '25 50 44 46 (4 bytes)', 'reads %PDF', 'a document'],
      ['ZIP', '50 4B 03 04 (4 bytes)', 'the first two spell PK', 'an archive - or an office package'],
      ['GIF', '47 49 46 38 (4 bytes)', 'spells GIF8', 'an image'],
      ['Windows EXE', '4D 5A (2 bytes)', 'spells MZ', 'an executable program'],
      ['MP3 with an ID3 tag', '49 44 33 (3 bytes)', 'spells ID3', 'audio'],
    ] },
    { kind: 'para', text: 'Two of these signatures deserve a slow read, because their design is a lesson in itself. The PNG signature is **89 50 4E 47 0D 0A 1A 0A** - eight bytes, and not one of them accidental. The first, 89 hex (137), sits deliberately outside the 7-bit ASCII range: a file whose first byte is 89 cannot be plain text. So a text-mode transfer that mangles bytes is exposed at once. The 0D 0A in the middle is the CR LF pair - the exact bytes a text-mode channel would rewrite. So a PNG that survived a line-ending translation wrongly is caught by its own head. And the 1A is Ctrl+Z, the old end-of-file marker: a system that stopped reading at 1A would truncate the file at once and say so. The signature is not a mere name-tag; it is a minefield for sloppy transfers. The Windows EXE signature **4D 5A** spells MZ - by widely repeated account, the initials of Mark Zbikowski, one of MS-DOS\'s architects. Treat the namesake as honest folklore, but the two bytes as hard fact: every Windows program you have ever run begins its life on disk with MZ.' },
    { kind: 'figure', caption: 'The magic-number witness: four hex-viewer rows of sixteen byte cells each. PNG begins 89 50 4E 47 0D 0A 1A 0A - the middle three bytes spelling P-N-G; JPEG begins FF D8 FF with no readable letters; PDF begins 25 50 44 46, which reads %PDF; ZIP begins 50 4B 03 04, whose first two bytes spell PK. The extension can lie; the signature is what file-type checkers and antivirus actually read. Read the teal cells: each row opens with its own fingerprint.', svg: cf72MagicSvg() },
    { kind: 'para', text: 'Notice one more property of the bank, visible the moment you lay the rows side by side. The seven pinned first bytes - 89, FF, 25, 50, 47, 4D, 49 - are pairwise distinct. One byte, read once, mostly decides the sniff. That is not luck; it is why the signatures were chosen where they were. A file-type checker does not read your whole photograph to know it is a photograph. It reads eight bytes, consults a table like the one above, and knows. The procedure is worth writing down as an algorithm. It is the honest version of what your operating system quietly does every time it refuses to open a mislabelled file.' },
    { kind: 'algorithm', title: 'How a file-type checker identifies a file honestly', lines: [
      { code: 'read the first 8 bytes of the file', note: 'Every pinned signature lives in the first 8 bytes - PNG\'s is the longest, at exactly 8.' },
      { code: 'compare them against the signature table', note: 'PNG 89 50 4E 47 0D 0A 1A 0A; JPEG FF D8 FF; PDF 25 50 44 46; ZIP 50 4B 03 04; GIF 47 49 46 38; EXE 4D 5A; ID3 49 44 33.' },
      { code: 'if a signature matches, report that format', note: 'The bytes are the file\'s real identity - this verdict outranks whatever the name claims.' },
      { code: 'if none matches, only then consult the extension', note: 'The label is a fallback witness, not the primary one: honest for well-named files, worthless for renamed ones.' },
      { code: 'if label and signature disagree, flag the file', note: 'A PDF-named file sniffing as MZ (4D 5A) is not a typing accident - it is the classic disguise marker.' },
      { code: 'act on the signature, never on the label alone', note: 'Antivirus and upload filters follow exactly this order; so should your judgement.' },
    ], note: 'The whole check costs eight bytes of reading - which is why it can run on every file a mail server receives, without slowing the mail one bit.' },
    { kind: 'callout', tone: 'theorem', title: 'Theorem — the two-identity law', text: 'Every file carries two identities. The **label** - its extension, carried beside the bytes, chosen by whoever named the file. And the **signature** - its leading bytes, carried inside the file, written by the program that created it. When the two agree, the file is what it says. When they disagree, the bytes are the file and the label is a costume. Hence every trustworthy file-type decision - icon previews, antivirus verdicts, upload filters - reads the signature first and treats the extension as a claim to be checked, never as a fact to be obeyed.' },
    { kind: 'example', title: 'Illustration 8. The sniff run: identify each file from its first bytes alone - (a) 89 50 4E 47 0D 0A 1A 0A, (b) FF D8 FF, (c) 25 50 44 46, (d) 50 4B 03 04 - and say what the middle bytes spell.', steps: [
      'Take each head to the signature table and match it, byte for byte.',
      'So, (a) is the full eight-byte PNG signature - and its middle three bytes, 50 4E 47, spell P-N-G: an image.',
      'Now, (b) FF D8 FF is the three-byte JPEG head, no readable letters: a photograph.',
      'And, (c) 25 50 44 46 reads %PDF: a document.',
      'Check (d): 50 4B 03 04 is the ZIP signature - its first two bytes spell PK - so the file is an archive, or an office document package (section 9 explains why both answers are true).',
      'Hence (a) PNG, (b) JPEG, (c) PDF, (d) ZIP-or-office - four verdicts, eight bytes each at most, no label consulted.',
    ] },
    { kind: 'para', text: 'A boundary note before the section closes, so the lesson does not claim more than it owns. Signatures are convention, not physics: a format is *defined* by its specification, and most specifications *require* the signature in well-formed files. That is why the sniff works so reliably in practice. But a damaged file may lose its head. And a hostile file may embed one format inside another (a ZIP inside a PDF is legal and occasionally legitimate). The full theory of malicious file handling - extension spoofing, signature crafting, the malware census - belongs to the **Cybersecurity** book on this shelf. Lesson 7.3 walks the first stretch of that ground. This lesson\'s claim is the smaller, honest one: the label can lie, the head rarely does, and knowing both is knowing the file.' },

    // ================================================================
    // 9. OFFICE DOCUMENTS ARE ZIP PACKAGES
    // ================================================================
    { kind: 'heading', text: 'The Secret: Office Documents Are ZIP Packages' },
    { kind: 'para', text: 'Now the secret promised in section 3 - the best party trick in the format world. Take any modern office document: report.docx from a word processor, budget.xlsx from a spreadsheet, slides.pptx from a presentation - or their LibreOffice cousins report.odt, budget.ods, slides.odp. Read its first four bytes, exactly as section 8 taught you. Every one of them begins **50 4B 03 04**. The first two bytes spell PK. Every modern office document is, byte for byte, **a ZIP archive**.' },
    { kind: 'callout', tone: 'insight', title: 'Note — the office formats are ZIP packages of XML parts', text: 'The OOXML trio (.docx, .xlsx, .pptx) and the ODF trio (.odt, .ods, .odp) - **6 extensions** - ALL sniff as **50 4B** PK. Why? Because a modern office document is a ZIP package whose members are XML parts: the prose in one part, the styles in another, each embedded image sitting inside as its own PNG or JPEG file. The OASIS OpenDocument specification defines ODF files as ZIP packages outright; Microsoft\'s OOXML follows the same packaging idea. Rename a COPY of report.docx to report.zip and any archive tool opens it - same bytes, two contracts.' },
    { kind: 'para', text: 'Run the experiment properly, because seeing it once beats being told thrice. Copy report.docx - a copy, not the original, because a careful experimenter never risks the master. Rename the copy report.zip. Double-click. An archive tool opens it and lists the package. A part named for content types. A folder holding word/document.xml - the prose you typed, stored as XML. A media folder holding photo1.png exactly as you placed it. Style parts, setting parts, and friends. Nothing was converted. Nothing was extracted. The ZIP was always there - the document was a suitcase of small parts all along. Reverse the rename, and the word processor opens the document as if nothing had happened - because nothing has. The extension decided which *door* you walked through, and both doors open onto the same room.' },
    { kind: 'para', text: 'This is the cleanest witness in the whole lesson for the difference between a format and its label, and it earns the last definition of the chapter. A **container** is a format whose job is to hold other formats inside it. The ZIP package holds XML parts and images. The .mp4 and .mkv video files are containers holding one video stream and one or more audio streams - each itself compressed, usually lossily. The .tar archive holds whatever was packed into it. The container explains the census\'s odd couplets - .tar.gz (a tar container inside a gz squeeze) and .mp4 (an audio stream riding inside a video container). It also explains why a "video file" is really a small bundle of files wearing one name.' },
    { kind: 'example', title: 'Illustration 9. The office rename witness: copy report.docx, rename the copy report.zip - what do the first bytes show, what does the archive tool list, and what does the experiment prove?', steps: [
      'Take the copy\'s head to the signature table: the first four bytes are 50 4B 03 04 - PK - the ZIP signature, on a file whose label claims a word-processor document.',
      'So, the archive tool opens it at once and lists the package: the content-types part, word/document.xml holding the prose, media/photo1.png holding the placed image.',
      'Now, check the label side: the word processor also still opens the file - both doors open onto the same bytes.',
      'And, count the family: .docx, .xlsx, .pptx and .odt, .ods, .odp - 6 extensions, all sniffing PK, all ZIP packages of XML parts.',
      'Hence the proof: the extension is a door, not a room - same bytes, two contracts, and the signature told the truth first.',
    ] },

    // ================================================================
    // 10. THE DOUBLE-EXTENSION TRICK
    // ================================================================
    { kind: 'heading', text: 'The Double-Extension Trick' },
    { kind: 'para', text: 'Everything in this lesson now assembles into one caution, and it begins in a place you have almost certainly met. **Windows Explorer hides known extensions by default**: a file named invoice.pdf shows as invoice, because the OS decides the suffix is clutter your eye does not need. The intention is tidiness - and hide-and-seek is fun for children, not for file names. The consequence: the eye no longer sees the part of the name that carries the machine\'s contract. And where the eye cannot see the last dot, the last-dot theorem becomes an attack surface.' },
    { kind: 'callout', tone: 'warn', title: 'Caution — the double-extension trick', text: 'A hostile file named **invoice.pdf.exe** displays, with known extensions hidden, as **invoice.pdf** - a document icon and an innocent name. The eye reads "PDF"; the OS, obeying the last-dot rule, reads the final extension **exe** and launches an **executable**. The disguise is documented openly as technique **T1036.007** in the MITRE ATT&CK knowledge base (masquerading by double file extension), and the countermeasure is one setting: **show file extensions, always**. An extension you cannot see is a contract you cannot read; an extension you can read is a disguise that fails.' },
    { kind: 'para', text: 'Walk the trick\'s anatomy once, slowly - every part of it is a fact you already own. The name invoice.pdf.exe carries **2 dots**, so it has three parts: invoice, pdf, exe. The machine reads the extension after the **final** dot - exe, an executable - and launches accordingly, wearing whatever icon the attacker arranged. Your eye, reading left to right, stops at the first convincing word - invoice.pdf, a document - especially when the OS helpfully hides the true ending. With extensions hidden, the display is literally **invoice.pdf**: 11 characters, of which the entire .exe - the only part the machine will act on - is invisible. The gap between the two readers, which section 1 called a curiosity, is here the whole exploit.' },
    { kind: 'example', title: 'Illustration 10. The disguise counted: for the name invoice.pdf.exe - how many dots, what true extension, what the OS launches, and what the user sees with extensions hidden?', steps: [
      'Take the name and count the dots: invoice, then pdf, then exe - 2 dots, three parts.',
      'So, by the last-dot rule the true extension is **exe** - the file is an executable, whatever its middle name says.',
      'Now, the OS launches by that final extension: a program runs - this is not a document being viewed but an executable being started.',
      'And, with known extensions hidden, the display shows only **invoice.pdf** - 11 characters, the .exe invisible, the bait fully dressed.',
      'Check the countermeasure: show extensions, always - the name then displays in full, and the second dot is a warning sign no icon can hide.',
      'Hence 2 dots, extension exe, an executable launched, a disguised invoice.pdf displayed - and one setting that defeats the whole trick.',
    ] },
    { kind: 'para', text: 'The honest close of this caution is proportion, not panic. The trick is old, well documented, and reliably defeated by the display setting. The deeper theory - how disguised executables are social-engineered into mailboxes, what malware families do once launched, how defences layer against all of it - is the ground of the **Cybersecurity** book. Lesson 7.3 begins that census from this doorstep. What this lesson contributes is the mechanic. You now know exactly which part of a file name the machine obeys, and exactly which part your eye is tempted by. You know exactly why those two readers can be turned against each other. Show your extensions. Read the last dot first. And the trick is a spelling error rather than a trap.' },

    // ================================================================
    // 11. CLOSING
    // ================================================================
    { kind: 'heading', text: 'What You Now Carry Forward' },
    { kind: 'para', text: 'Take stock, because lesson 7.3 builds directly on this ground. You can now say what an extension is - the letters after the final dot, a label the OS and apps read to choose icon and program. And you can prove with the renaming witness that it changes zero content bytes. You can recite the format-family census: 8 families, 37 extensions, images the largest at 7. You can tell plain text from binary by asking one question of every byte, and explain why text survives the round trips that corrupt binary files. You can sort lossless (PNG, GIF, FLAC, ZIP - every bit returns) from lossy (JPEG, MP3, AAC - thrown-away detail never returns). You can price run-length encoding both ways: 12 bytes to 3 at 4:1 saving 75%, and ABABABAB doubled to 16, a 2x expansion. And you can compute a raw bitmap at $1920 \\times 1080 \\times 3 = 6{,}220{,}800$ bytes $= 5.93$ MiB $= 6.22$ MB. You can sniff a file from its magic numbers, name the six office extensions that all begin PK, and dismantle the double-extension trick by counting dots. The machinery beneath all this - how file systems actually store the names and the bytes - is **Operating Systems** ground on this shelf. The cloud that carries files between machines is **Computer Networks** ground. The threats that abuse names are **Cybersecurity** ground - and 7.3 walks in next.' },
    { kind: 'callout', tone: 'exam', title: 'Where this lesson is examined', text: 'Banking and SSC computer-awareness sections ask this material as identification: which extension belongs to which family, which of a listed set is an image/audio/video/archive format, which are executable, and what .jpg with .jpeg are (the same format, two spellings). CBSE\'s IT-402 stream examines the digital-documentation ground directly: .odt for text documents, .ods for spreadsheets, .odp for presentations - the LibreOffice OpenDocument trio against the Microsoft .docx/.xlsx/.pptx trio - and file-extension basics appear in its foundation papers. Cambridge 9618-style papers ask you to reason about file types and formats: lossy versus lossless for a stated purpose, the size of an uncompressed bitmap (width x height x bytes per pixel), and why compression suits one delivery and not another. Every item in this lesson\'s exercise sets marked exam-style is OUR OWN composition in the style of these papers - never a quotation from any real paper.' },
    { kind: 'terms', items: [
      { term: 'file format', def: 'the agreed way a file\'s bytes are laid out inside the file, so a program can read them back.' },
      { term: 'extension', def: 'the letters after the final dot of a file name - a promise about the contents; a label the OS and apps read to choose icon and program, not a guarantee.' },
      { term: 'plain text', def: 'a file whose every byte is a character code, so any editor reads it back - .txt, .csv, .html, .json, .py.' },
      { term: 'binary', def: 'a file whose bytes are raw values only the owning program interprets - .png, .jpg, .docx, .exe, .mp3; corrupted by text-mode translation.' },
      { term: 'lossless', def: 'compression that preserves every bit: the file re-expands to the exact original (PNG, GIF, FLAC, ZIP); required for text, data and archives.' },
      { term: 'lossy', def: 'compression that discards detail permanently (JPEG, MP3, AAC): the discarded detail cannot be rebuilt, and re-saving compounds the loss (generation loss).' },
      { term: 'compression', def: 'storing a file in fewer bytes than its raw form - a bet on pattern, never a law: AAAAAAAAAAAA shrinks to 12A, but ABABABAB doubles.' },
      { term: 'run-length encoding', def: 'the smallest lossless method: replace each maximal run of identical bytes by the pair count then symbol - 12 A bytes become 12A (3 bytes, 4:1, 75% saved).' },
      { term: 'magic number', def: 'the fixed leading bytes of a well-formed file that identify its format regardless of name - PNG 89 50 4E 47 0D 0A 1A 0A, JPEG FF D8 FF, PDF 25 50 44 46, ZIP 50 4B 03 04.' },
      { term: 'signature', def: 'the same leading bytes under their other name: the fact carried inside the file, which outranks the extension\'s claim when the two disagree.' },
      { term: 'archive', def: 'a package of other files squeezed for storage or travel - .zip, .rar, .7z, .tar, .gz; a ZIP that loses bits is simply corrupt.' },
      { term: 'container', def: 'a format whose job is to hold other formats inside: the office ZIP holding XML parts, or .mp4 holding video and audio streams together.' },
    ] },
    // ================================================================
    // QUIZ
    // ================================================================
    { kind: 'quiz', title: 'Check yourself before you move on', items: [
      { q: 'Which part of the file name invoice.pdf.exe does Windows read to decide which program to launch?',
        options: ['The final extension - .exe - chooses the program', 'The first extension - .pdf - chooses the program', 'The file\'s size in bytes chooses the program', 'The folder the file sits in chooses the program'],
        answer: 0,
        explain: 'The last-dot rule wins: the OS reads the extension after the FINAL dot, which here is .exe - so an executable program is launched - Option A. Option B fails because .pdf is the part before the last dot: to the machine it is decoration inside the base name, whatever the eye reads. Option C fails because the file\'s size has no vote in the launch decision - a 4 KB .txt and a 4 GB .txt both open in an editor. Option D fails because the folder only says where the file lives; the name alone decides the door.' },
      { q: 'A 1920 x 1080 photograph is stored as a raw bitmap at 3 bytes (RGB) per pixel, with no compression. How large is the file?',
        options: ['2,073,600 bytes', 'About 2.07 MB', '6,220,800 bits', '5.93 MB', '6,220,800 bytes'],
        answer: 4,
        explain: 'The raw-bitmap law says it plainly: 1920 x 1080 x 3 = 6,220,800 bytes - Option E. Option A fails because 2,073,600 is the pixel count, the product before the 3 bytes a pixel are paid. Option B fails for the same reason - it merely renames the pixel count in decimal megabytes. Option C fails because it confuses bytes with bits: 6,220,800 is the byte count, and in bits the file would be 6,220,800 x 8 = 49,766,400 bits. Option D fails because 5.93 is the binary reading in MiB, not MB - the decimal MB reading of the same file is 6.22; name the unit you used.' },
      { q: 'Run-length encoding compresses the twelve bytes AAAAAAAAAAAA. What is the honest output?',
        options: ['AAAA (4 bytes)', 'A12 (2 bytes)', '12A (3 bytes)', 'AA (2 bytes)'],
        answer: 2,
        explain: 'Each maximal run becomes the pair count then symbol. So twelve A\'s become 12A - three bytes, a 4:1 ratio and a 75% saving - Option C. Option A fails because it keeps a sample of the run, not its length: the decoder could not know how many A\'s to write back. Option B fails because it reverses the pair - the count must precede the symbol, and a decoder reading A12 would expand wrongly. Option D fails because it stores neither count nor claim - it is just a shorter run, and expansion is guesswork.' },
      { q: 'A file\'s first four bytes are 50 4B 03 04. What is the file?',
        options: ['A PNG image', 'A ZIP archive - or an office document package', 'A PDF document', 'A plain text file'],
        answer: 1,
        explain: '50 4B 03 04 is the ZIP signature - the first two bytes spell PK - and the same head is carried by every modern office package, so the file is a ZIP archive or an office document - Option B. Option A fails because a PNG begins 89 50 4E 47 0D 0A 1A 0A, whose first byte is 89, not 50. Option C fails because a PDF begins 25 50 44 46, which reads %PDF - a different first byte, 25. Option D fails because plain text begins with readable character codes, and 03 and 04 are control bytes no text file would lead with.' },
      { q: 'Which one of these four formats is lossy?',
        options: ['PNG', 'FLAC', 'ZIP', 'JPEG'],
        answer: 3,
        explain: 'JPEG is lossy: it discards high-frequency image detail permanently, which is why re-saving it again and again degrades it further - Option D. Option A fails because PNG is lossless: the file re-expands to the exact original, every bit returning. Option B fails because FLAC is lossless audio - the point of the format is the perfect return of the recording. Option C fails because ZIP is lossless by definition: an archive that lost bits would not be a smaller archive but a corrupt one.' },
    ] },

    // ================================================================
    // EXERCISES
    // ================================================================
    { kind: 'exercises', title: 'Exercise Set 7.2', sets: [
      {
        level: 'L1',
        questions: [
          { q: 'Sort these five extensions into their census families: (a) .xlsx, (b) .png, (c) .mp3, (d) .zip, (e) .odp.',
            solution: [
              'Take each suffix to the census table and ask the family question: what cargo does it promise?',
              'So, (a) .xlsx promises a spreadsheet - the Microsoft side of the office pair - and (b) .png promises an image.',
              'Now, (c) .mp3 promises audio, and (d) .zip promises an archive package.',
              'And, (e) .odp promises a presentation - the LibreOffice side of its pair.',
              'Hence the placements: (a) spreadsheets, (b) images, (c) audio, (d) archives, (e) presentations - five families, one member each.',
            ],
            answer: '(a) spreadsheets, (b) images, (c) audio, (d) archives, (e) presentations' },
          { q: 'Spot the odd one out, with a reason: .txt, .csv, .html, .jpg.',
            solution: [
              'Take the dividing question from section 4: is every byte a character code?',
              'So, .txt, .csv and .html are all plain text - their bytes are characters, readable in any editor.',
              'Now, .jpg is binary: its bytes are raw values only the JPEG format assigns meanings to.',
              'Hence .jpg is the odd one out - the only binary file among four, and the only one a text editor shows as noise.',
            ],
            answer: '.jpg - the only binary file; .txt, .csv and .html are plain text' },
          { q: 'Apply the final-dot rule: for each name, count the dots and name the true extension - (a) photo.album.png, (b) archive.tar.gz.',
            solution: [
              'Take each name and ask only: where is the last dot?',
              'So, (a) photo.album.png has 2 dots - after photo and after album - and the last precedes png: the extension is .png.',
              'Now, (b) archive.tar.gz also has 2 dots, and the last precedes gz: the extension is .gz, with .tar part of the name the eye reads.',
              'Hence both names carry 2 dots, and the true extensions are .png and .gz - the machine reads backwards and stops at the last dot.',
            ],
            answer: '(a) 2 dots, extension .png; (b) 2 dots, extension .gz' },
          { q: 'Classify each format as lossy or lossless, with the clause that proves it: PNG, JPEG, FLAC, MP3.',
            solution: [
              'Take the dividing question: must every bit come back?',
              'So, PNG re-expands to the exact original and FLAC returns the recording bit for bit - both lossless.',
              'Now, JPEG discards high-frequency image detail permanently and MP3 removes barely-audible sound - both lossy.',
              'Hence PNG and FLAC are lossless (every bit returns), JPEG and MP3 are lossy (the discarded detail cannot be rebuilt).',
            ],
            answer: 'PNG and FLAC lossless; JPEG and MP3 lossy' },
          { q: 'Name the office extension (both the LibreOffice and the Microsoft spelling) for each duty: (a) a text document, (b) a spreadsheet, (c) a presentation. Which trio is the OpenDocument family?',
            solution: [
              'Take the duties one at a time and read the office pairs from the census.',
              'So, (a) a text document is .odt (LibreOffice) or .docx (Microsoft).',
              'Now, (b) a spreadsheet is .ods or .xlsx, and (c) a presentation is .odp or .pptx.',
              'And, the OpenDocument trio is the LibreOffice side: .odt, .ods, .odp - defined by the OASIS specification as ZIP packages.',
              'Hence the pairs are .odt/.docx, .ods/.xlsx and .odp/.pptx, and the ODF trio is .odt, .ods, .odp.',
            ],
            answer: '(a) .odt / .docx, (b) .ods / .xlsx, (c) .odp / .pptx; the OpenDocument trio is .odt, .ods, .odp' },
          { q: 'A genuine report.pdf is renamed report.txt. How many content bytes change? What will a check of the file\'s first four bytes show?',
            solution: [
              'Take the renaming witness: a rename rewrites the directory entry, never the file.',
              'So, zero content bytes change - the icon and the invited program change, the bytes do not.',
              'Now, check the head: the first four bytes are still 25 50 44 46, which reads %PDF.',
              'Hence the file is a PDF wearing a text name-tag - the head still reads 25 50 44 46, the label lied, the bytes did not, and reversing the rename restores everything.',
            ],
            answer: 'zero content bytes change; the head still reads 25 50 44 46 (%PDF)' },
        ],
      },
      {
        level: 'L2',
        questions: [
          { q: 'A file\'s first eight bytes are 89 50 4E 47 0D 0A 1A 0A. Identify the format, decode the readable middle, and say what the 89 and the 0D 0A are doing there.',
            solution: [
              'Take the head to the signature table and match all eight bytes.',
              'So, it is the PNG signature - and the middle three bytes 50 4E 47 spell P-N-G.',
              'Now, the leading 89 (137) sits outside 7-bit ASCII, so a text-mode transfer that mangles the file is exposed at once.',
              'And, the 0D 0A is the CR LF pair - exactly what a line-ending translation would rewrite - so the signature doubles as a transfer detector.',
              'Hence the file is a PNG image - the middle three bytes 50 4E 47 spell P-N-G, and the leading 89 confirms it is binary.',
            ],
            answer: 'PNG - an image: the middle three bytes 50 4E 47 spell P-N-G',
            figures: [{ caption: 'The sniff board: four leading-byte cards and the formats they prove - 89 50 4E 47 is PNG, FF D8 FF is JPEG, 25 50 44 46 reads %PDF, and 50 4B 03 04 spells PK. One card, one verdict.', svg: cf72SniffSvg() }] },
          { q: 'Identify each file from its head alone: (a) 25 50 44 46, (b) FF D8 FF, (c) 50 4B 03 04 - and for (c) give both honest readings.',
            solution: [
              'Take each head to the signature table, byte for byte.',
              'So, (a) 25 50 44 46 reads %PDF - a document.',
              'Now, (b) FF D8 FF is the JPEG head, with no readable letters - a photograph.',
              'And, (c) 50 4B 03 04 spells PK - a ZIP archive, or an office document package, because the office six are ZIPs.',
              'Hence (a) PDF - 25 50 44 46 reads %PDF; (b) JPEG - FF D8 FF; (c) ZIP or an office package - 50 4B 03 04, PK.',
            ],
            answer: '(a) PDF, (b) JPEG, (c) ZIP - or an office document package' },
          { q: 'Run-length encode the sixteen bytes BBBBBBBBBBBBBBBB. State the output, its length, the ratio, and the saving (2 decimal places where needed).',
            solution: [
              'Take the run: sixteen identical B bytes - one maximal run, the terrain RLE loves.',
              'So, the pair is count then symbol: 16B - three bytes, two digits and one letter.',
              'Now, the ratio is original to compressed: 16 : 3.',
              'And, the saving: (16 - 3)/16 = 13/16 = 81.25% - thirteen bytes kept in the pocket.',
              'Hence the encoding is 16B - 3 bytes for 16, a ratio of 16:3 and a saving of 13 bytes = 81.25%.',
            ],
            answer: '16B - 3 bytes for 16: ratio 16:3, saving 13 bytes = 81.25%',
            figures: [{ caption: 'The RLE arithmetic board: sixteen B bytes compress to 16B saving 13 of 16 bytes (81.25%); twelve A bytes compress to 12A at 4:1 saving 75%; and ABABABAB, with no runs, doubles to 16 bytes. Count the cells if you doubt it.', svg: cf72RleSvg() }] },
          { q: 'Decode the run-length string 6A4B. How many bytes went in, how many come out, and what does the decode prove about the method?',
            solution: [
              'Take the string pair by pair: 6A then 4B.',
              'So, 6A writes six A bytes - AAAAAA - and 4B writes four B bytes - BBBB.',
              'Now, count the ledger: 4 bytes in (6, A, 4, B), 10 bytes out (AAAAAABBBB).',
              'And, the decode proves the round trip: run-length encoding is lossless - decode(encode(x)) returns x exactly.',
              'Hence 6A4B expands to AAAAAABBBB - 4 bytes in, 10 bytes out, and not a bit changed on the way.',
            ],
            answer: 'AAAAAABBBB - 4 bytes in, 10 bytes out' },
          { q: 'Price the raw bitmap of an 800 x 600 image at 3 bytes (RGB) per pixel: give the bytes, then both unit readings.',
            solution: [
              'Take the raw-bitmap law: bytes = width x height x bytes per pixel.',
              'So, the pixel count is 800 x 600 = 480,000, and at three bytes a pixel the file is 480,000 x 3 = 1,440,000 bytes.',
              'Now, read it both ways: 1,440,000 / 1,000,000 = 1.44 MB decimal, and 1,440,000 / 1,048,576 = 1.37 MiB binary.',
              'Hence the bitmap is 1,440,000 bytes - 1.44 MB to the decimal megabyte, 1.37 MiB to the binary - and both readings are honest.',
            ],
            answer: '1,440,000 bytes = 1.44 MB decimal = 1.37 MiB binary' },
        ],
      },
      {
        level: 'L3',
        questions: [
          { q: 'The honest failure: run-length encode ABABABAB, price the output, and explain why the method fails exactly here.',
            solution: [
              'Take the file: eight alternating bytes, no two adjacent equal - so every run has length one.',
              'So, the encoder writes a pair for each single byte: 1A 1B 1A 1B 1A 1B 1A 1B.',
              'Now, price it: eight pairs at two bytes each is 16 bytes, against the original 8 - a 2x expansion.',
              'And, the reason is structural: with no runs, every count+symbol pair costs double what the byte it names cost.',
              'Hence ABABABAB encodes to 1A1B1A1B1A1B1A1B - 16 bytes for 8, a 2x expansion - compression is a bet on pattern, never a law.',
            ],
            answer: '1A1B1A1B1A1B1A1B - 16 bytes for 8: a 2x expansion, because with no runs every pair costs double' },
          { q: 'A colleague insists a .docx file cannot be a ZIP because "the extension says document". Describe the experiment that settles the matter, what the first bytes show, and which six extensions share the signature.',
            solution: [
              'Take the colleague\'s claim seriously: the extension is a label, and labels are exactly what this lesson audits.',
              'So, copy report.docx - a copy, never the master - and rename the copy report.zip.',
              'Now, open it: any archive tool lists the package - the content-types part, word/document.xml, media/photo1.png - nothing was converted.',
              'And, the head settles it: the first four bytes are 50 4B 03 04, spelling PK - the ZIP signature, on a file labelled as a document.',
              'Hence the experiment stands: first bytes 50 4B 03 04 (PK), and the 6 office extensions .docx .xlsx .pptx .odt .ods .odp all share it - the label is a door, not the room.',
            ],
            answer: 'rename a copy to .zip and it opens: the head reads 50 4B 03 04 (PK); the 6 extensions .docx .xlsx .pptx .odt .ods .odp all sniff PK',
            figures: [{ caption: 'The office-is-ZIP witness: report.docx whose head reads 50 4B 03 04 (PK), renamed to report.zip and opened in an archive tool that lists the XML parts - same bytes, two contracts.', svg: cf72OfficeSvg() }] },
          { q: 'With known extensions hidden, a mail attachment displays as invoice.pdf. State the full anatomy of the worst-case file - dots, parts, true extension, what launches - and the one-setting countermeasure.',
            solution: [
              'Take the worst case the display admits: the true name could be invoice.pdf.exe.',
              'So, the anatomy: 2 dots, three parts - invoice, pdf, exe - and the true extension is .exe, the part after the final dot.',
              'Now, what launches: the OS obeys the last dot, so an executable program starts - the .pdf in the middle is bait for the eye.',
              'And, the countermeasure is one setting: show file extensions, always - the second dot then displays, and no icon can hide it.',
              'Hence the worst case is invoice.pdf.exe - 2 dots, true extension .exe, an executable launched - defeated by showing extensions (MITRE ATT&CK documents the trick as T1036.007).',
            ],
            answer: 'worst case invoice.pdf.exe - 2 dots, true extension .exe, an executable launches; countermeasure: show extensions',
            figures: [{ caption: 'The double-extension trick, anatomised: the real name invoice.pdf.exe carries 2 dots, the .exe is the hidden truth the OS launches, and with extensions hidden the display shows only invoice.pdf.', svg: cf72DoubleSvg() }] },
          { q: 'Exam-style. Choose and justify the format for each purpose: (a) a photo album delivered on a web gallery; (b) a spreadsheet backup kept for archival. Name the compression class in each case and the clause that decides it.',
            solution: [
              'Take the deciding question to each purpose: must this file come back bit for bit?',
              'So, (a) the album is for eyes - the eye forgives discarded detail, so JPEG (lossy) buys its small size legitimately.',
              'Now, (b) the spreadsheet is data - there is no "almost correct" version of a ledger, so lossless is required: ZIP it, or keep the .xlsx (already a ZIP package).',
              'And, the deciding clauses: lossy means the discarded detail cannot be rebuilt; lossless means every bit returns - and a ZIP that loses bits is simply corrupt.',
              'Hence (a) JPEG, lossy - the eye may forgive, and size wins; (b) ZIP (or the already-ZIP .xlsx), lossless - data must return exactly.',
            ],
            answer: '(a) JPEG, lossy - the eye forgives and size wins; (b) ZIP (or the already-ZIP .xlsx), lossless - a spreadsheet that loses bits is corrupt',
            figures: [{ caption: 'The classification ladder: lossy is licensed when the eye or ear forgives (JPEG for the web album, MP3 for a phone library); lossless is required when every bit must return (ZIP for the spreadsheet backup, and .xlsx is already a ZIP package).', svg: cf72LadderSvg() }] },
        ],
      },
    ] },
  ],
}


/**
 * part-cf73.ts — CS RUN 14 seat cf73 (the MANAGEMENT lesson).
 *
 * Lesson 7.3 'Managing and Protecting Your Digital Space' of Computer
 * Fundamentals chapter 7 'Files and Your Digital Space'. The chapter's
 * closing lesson ties 7.1 (files, folders, the desktop metaphor) and 7.2
 * (formats and extension contracts) into practice: the workspace craft
 * (folder architecture by subject then date, lowercase-hyphen naming,
 * zero-padded versions v01..v10, ISO dates 2026-11-29 that sort as
 * strings), THE STORAGE-UNIT LADDER climbed twice (binary KiB/MiB/GiB/TiB
 * on rungs of 1,024 = 2^10/2^20/2^30/2^40; decimal kB/MB/GB/TB on rungs
 * of 1,000 = 10^3..10^12; the IEC 1998 kibibyte resolution), the
 * marketing witness (1 TB = 10^12/2^30 = 931.32 GiB, gap 92.68 GiB;
 * 500 GB = 465.66 GiB; the gap ladder 2.34/4.63/6.87/9.05 percent),
 * backup and the 3-2-1 rule (3 copies = 1 original + 2 backups, 2 media
 * kinds from the six-kind census, 1 offsite; optical ladder CD 700 MB,
 * DVD 4.7 GB, Blu-ray 25 GB; the honest 3-2-1-1-0 and 4-3-2
 * extensions), the entropy ladder (E = L x log2 N: 8/26 = 37.60,
 * 8/62 = 47.63, 12/26 = 56.41, 16/26 = 75.21, 12/62 = 71.45,
 * 16/62 = 95.27, 20/26 = 94.01 bits; the search spaces 10^4 = 10,000,
 * 62^8 = 218,340,105,584,896, 26^16 and 62^16; NIST SP 800-63B
 * minimum 8, allow 64), encryption and decryption (plaintext, ciphertext,
 * key, the HTTPS padlock, full-disk encryption), the six-member malware
 * census (virus, worm, trojan, ransomware, spyware, adware) and the
 * scanner's watch, and the digital footprint (active vs passive, the
 * four-item hygiene census, the cloud-storage honesty). The deep theory
 * rides the 'Cybersecurity', 'Cryptography', 'Computer Networks' and
 * 'Operating Systems' books on this shelf.
 *
 * Every number printed here is pinned green by v-cf73.ts (66 engine
 * checks ran GREEN before this prose was written; the pin block closes
 * the ring). All figures are self-contained computed SVGs in the house
 * palette; every geometry constant is derived, never eyeballed.
 * Study-never-reproduce: every roster, witness, figure, Illustration,
 * quiz item and exercise is OUR OWN.
 */

/* palette (vivid set; never blue/indigo) — SPEC_CORE */
const c73 = {
  struct: '#2563eb', ink: '#1e293b', mid: '#64748b', teal: '#059669',
  tealInk: '#334155', conn: '#d97706', accent: '#7c3aed', warn: '#dc2626',
  panelA: '#e2e8f0', panelB: '#e2e8f0', faint: '#94a3b8', white: '#ffffff',
  paper: '#ffffff',
}
const f73 = 'ui-sans-serif, system-ui, sans-serif'

/* text helper — one canonical attribute order (x, y, weight, size,
   fill, anchor) so the engine's clip audit can parse every label */
function cf73T(x: number, y: number, size: number, fill: string, anchor: 'start' | 'middle' | 'end', txt: string, bold = false): string {
  return `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}"${bold ? ' font-weight="bold"' : ''} font-size="${size}" fill="${fill}" text-anchor="${anchor}">${txt}</text>`
}

/* small numbered badge — the census counter used on every figure */
const cf73Badge = (bx: number, by: number, n: number): string =>
  `<circle cx="${bx}" cy="${by}" r="11" fill="${c73.teal}" stroke="${c73.tealInk}" stroke-width="1.5"/>` +
  cf73T(bx, by + 3.5, 10, c73.white, 'middle', String(n), true)

/* ================================================================== */
/* BODY FIGURE A — the storage ladder, twice: the binary IEC family    */
/* (rungs x 1,024) beside the decimal SI family (rungs x 1,000),       */
/* the 1 TB = 931.32 GiB witness joining them at the foot              */
/* ================================================================== */
const cf73LadderSvg = (): string => {
  const W = 760
  const H = 310
  const s: string[] = []
  const binRungs = ['1 KiB = 1,024 B = 2¹⁰', '1 MiB = 1,048,576 B = 2²⁰', '1 GiB = 1,073,741,824 B = 2³⁰', '1 TiB = 1,099,511,627,776 B = 2⁴⁰']
  const decRungs = ['1 kB = 1,000 B = 10³', '1 MB = 1,000,000 B = 10⁶', '1 GB = 1,000,000,000 B = 10⁹', '1 TB = 1,000,000,000,000 B = 10¹²']
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f73}" role="img" aria-label="The storage ladder climbed twice: two panels side by side. The left panel shows the binary family software reports, whose rungs multiply by 1,024 - one kibibyte equals 1,024 bytes, one mebibyte equals 1,048,576 bytes, one gibibyte equals 1,073,741,824 bytes, one tebibyte equals 1,099,511,627,776 bytes. The right panel shows the decimal family drive makers print, whose rungs multiply by 1,000. A witness strip joins them: a drive sold as 1 terabyte holds 10 to the 12 bytes, which the operating system reports as 931.32 gibibytes, a gap of 92.68 gibibytes, and the gap ladder grows 2.34, 4.63, 6.87 and 9.05 percent up the rungs. Nobody stole anything - two number systems.">`)
  s.push(cf73T(W / 2, 24, 12, c73.teal, 'middle', 'THE STORAGE LADDER, CLIMBED TWICE - 1024 VS 1000', true))
  s.push(cf73T(W / 2, 42, 9.5, c73.tealInk, 'middle', 'software counts in binary thousands; drive labels count in decimal thousands - one honest division joins them below'))
  /* left panel: the binary family */
  s.push(`<rect x="20" y="54" width="352" height="168" rx="8" fill="${c73.white}" stroke="${c73.struct}" stroke-width="2"/>`)
  s.push(cf73T(196, 72, 10.5, c73.ink, 'middle', 'BINARY - WHAT SOFTWARE REPORTS', true))
  s.push(cf73T(196, 86, 9.5, c73.tealInk, 'middle', 'every rung x 1,024 (the IEC family)'))
  binRungs.forEach((r, i) => {
    const y = 98 + i * 30
    const bw = 196 + i * 36
    s.push(`<rect x="32" y="${y}" width="${bw}" height="20" rx="4" fill="${i % 2 === 0 ? c73.panelB : c73.panelA}" stroke="${c73.conn}" stroke-width="1.8"/>`)
    s.push(cf73T(40, y + 14, 9.5, c73.ink, 'start', r, true))
  })
  /* right panel: the decimal family */
  s.push(`<rect x="388" y="54" width="352" height="168" rx="8" fill="${c73.white}" stroke="${c73.struct}" stroke-width="2"/>`)
  s.push(cf73T(564, 72, 10.5, c73.ink, 'middle', 'DECIMAL - WHAT DRIVE LABELS PRINT', true))
  s.push(cf73T(564, 86, 9.5, c73.tealInk, 'middle', 'every rung x 1,000 (the SI family)'))
  decRungs.forEach((r, i) => {
    const y = 98 + i * 30
    const bw = 196 + i * 36
    s.push(`<rect x="400" y="${y}" width="${bw}" height="20" rx="4" fill="${i % 2 === 0 ? c73.panelB : c73.panelA}" stroke="${c73.conn}" stroke-width="1.8"/>`)
    s.push(cf73T(408, y + 14, 9.5, c73.ink, 'start', r, true))
  })
  /* the witness strip */
  s.push(`<rect x="20" y="234" width="720" height="64" rx="8" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(cf73T(W / 2, 252, 10, c73.ink, 'middle', 'THE WITNESS: a drive sold as 1 TB holds 10¹² B = 931.32 GiB - the gap is 1,024 - 931.32 = 92.68 GiB', true))
  s.push(cf73T(W / 2, 268, 9.5, c73.tealInk, 'middle', 'the gap ladder grows with the rung: kB 2.34% | MB 4.63% | GB 6.87% | TB 9.05%'))
  s.push(cf73T(W / 2, 284, 9.5, c73.tealInk, 'middle', 'nobody stole anything - two number systems, one honest division'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE B — the 3-2-1 triangle: original + backup 1 inside the  */
/* house, backup 2 (the cloud) outside it, beyond the reach of the     */
/* room's disasters                                                    */
/* ================================================================== */
const cf73TriangleSvg = (): string => {
  const W = 760
  const H = 360
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f73}" role="img" aria-label="The 3-2-1 triangle: a house outline contains two nodes - the original on the laptop SSD and backup 1 on an external hard disk - joined by an arrow marked second copy. Backup 2 is a cloud node drawn outside the house, reached by a dashed arrow labelled the offsite leap, one copy leaves the room. A red line notes that ransomware and fire reach both drives inside the room, while the cloud copy stays untouched. Three badges count the rule: 3 copies, 2 media kinds, 1 offsite.">`)
  s.push(cf73T(W / 2, 24, 12, c73.teal, 'middle', 'THE 3-2-1 TRIANGLE - THREE COPIES, TWO MEDIA, ONE OFFSITE', true))
  s.push(cf73T(W / 2, 42, 9.5, c73.tealInk, 'middle', 'the original plus two backups; the offsite copy lives outside the house, beyond the reach of ransomware and fire'))
  /* the house */
  s.push(`<path d="M 60,118 L 200,62 L 340,118 L 340,296 L 60,296 Z" fill="${c73.paper}" stroke="${c73.struct}" stroke-width="2"/>`)
  s.push(cf73T(200, 134, 9.5, c73.tealInk, 'middle', 'every drive in this room shares one fate'))
  /* node 1: the original */
  s.push(`<rect x="90" y="148" width="125" height="58" rx="7" fill="${c73.white}" stroke="${c73.teal}" stroke-width="2"/>`)
  s.push(cf73T(152.5, 166, 9.5, c73.ink, 'middle', 'ORIGINAL', true))
  s.push(cf73T(152.5, 180, 9, c73.tealInk, 'middle', 'laptop SSD - flash'))
  s.push(cf73T(152.5, 194, 9, c73.tealInk, 'middle', 'copy 1 of 3'))
  /* node 2: backup 1 */
  s.push(`<rect x="90" y="224" width="125" height="58" rx="7" fill="${c73.white}" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(cf73T(152.5, 242, 9.5, c73.ink, 'middle', 'BACKUP 1', true))
  s.push(cf73T(152.5, 256, 9, c73.tealInk, 'middle', 'external HDD - disk'))
  s.push(cf73T(152.5, 270, 9, c73.tealInk, 'middle', 'copy 2 of 3'))
  /* the internal edge */
  s.push(`<line x1="152.5" y1="206" x2="152.5" y2="221" stroke="${c73.ink}" stroke-width="2"/>`)
  s.push(`<polygon points="147,220 158,220 152.5,228" fill="${c73.ink}"/>`)
  s.push(cf73T(162, 219, 9, c73.tealInk, 'start', 'second copy'))
  /* node 3: the cloud, offsite */
  s.push(`<rect x="540" y="192" width="125" height="62" rx="10" fill="${c73.white}" stroke="${c73.struct}" stroke-width="2"/>`)
  s.push(cf73T(602.5, 210, 9.5, c73.ink, 'middle', 'BACKUP 2', true))
  s.push(cf73T(602.5, 224, 9, c73.tealInk, 'middle', 'cloud - offsite'))
  s.push(cf73T(602.5, 238, 9, c73.tealInk, 'middle', 'copy 3 of 3'))
  /* the offsite leap */
  s.push(`<line x1="340" y1="210" x2="536" y2="218" stroke="${c73.tealInk}" stroke-width="2" stroke-dasharray="7 5"/>`)
  s.push(`<polygon points="535,212 535,226 548,219" fill="${c73.tealInk}"/>`)
  s.push(cf73T(440, 200, 9, c73.tealInk, 'middle', 'the offsite leap - 1 copy leaves the room'))
  /* the threats and the survivor */
  s.push(cf73T(200, 312, 9, c73.warn, 'middle', 'ransomware + fire reach both drives here'))
  s.push(cf73T(602.5, 272, 9, c73.teal, 'middle', 'untouched by the room\'s disasters'))
  /* the three badges */
  s.push(cf73Badge(250, 332, 3))
  s.push(cf73T(266, 336, 9.5, c73.ink, 'start', '3 COPIES', true))
  s.push(cf73Badge(350, 332, 2))
  s.push(cf73T(366, 336, 9.5, c73.ink, 'start', '2 MEDIA KINDS', true))
  s.push(cf73Badge(470, 332, 1))
  s.push(cf73T(486, 336, 9.5, c73.ink, 'start', '1 OFFSITE', true))
  s.push(cf73T(350, 352, 9, c73.tealInk, 'middle', 'the rule asks >= 2 media kinds; this audit runs 3 honest kinds'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE C — length beats complexity: the entropy rows as a bar  */
/* chart, every height COMPUTED from the pinned values                 */
/* ================================================================== */
const cf73EntropySvg = (): string => {
  const W = 760
  const H = 330
  const s: string[] = []
  const base = 252
  const pxPerBit = 1.9
  const vals = [37.6, 47.63, 56.41, 75.21, 95.27, 94.01]
  const shapes = ['8 lower', '8 mix', '12 lower', '16 lower', '16 mix', '20 lower']
  const alphs = ['N = 26', 'N = 62', 'N = 26', 'N = 26', 'N = 62', 'N = 26']
  const mix = [false, true, false, false, true, false]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f73}" role="img" aria-label="Length beats complexity, drawn as six bars of password entropy in bits. The bars read: 8 lowercase letters 37.60 bits, 8 full-mix characters 47.63 bits, 12 lowercase 56.41 bits, 16 lowercase 75.21 bits, 16 full-mix 95.27 bits, 20 lowercase 94.01 bits. A dashed line marks the 8-full-mix level of 47.63 bits, and the 16-lowercase bar towers over it. The headline: 16 lowercase beats 8 full-mix, and 20 lowercase nearly matches 16 full-mix.">`)
  s.push(cf73T(W / 2, 24, 12, c73.teal, 'middle', 'LENGTH BEATS COMPLEXITY - THE ENTROPY LADDER IN BARS', true))
  s.push(cf73T(W / 2, 42, 9.5, c73.tealInk, 'middle', 'E = L x log2(N) in bits: pale bars stay lowercase (N = 26); deep bars use the full 62-symbol mix'))
  /* legend */
  s.push(`<rect x="90" y="52" width="14" height="10" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="1.5"/>`)
  s.push(cf73T(110, 61, 9, c73.tealInk, 'start', 'lowercase only (N = 26)'))
  s.push(`<rect x="270" y="52" width="14" height="10" fill="${c73.teal}" stroke="${c73.tealInk}" stroke-width="1.5"/>`)
  s.push(cf73T(290, 61, 9, c73.tealInk, 'start', 'full mix (N = 62)'))
  /* the 8-full-mix reference line */
  const refY = base - 47.63 * pxPerBit
  s.push(`<line x1="70" y1="${refY}" x2="730" y2="${refY}" stroke="${c73.tealInk}" stroke-width="1.5" stroke-dasharray="6 4"/>`)
  s.push(cf73T(74, refY - 5, 9, c73.tealInk, 'start', 'the 8-full-mix line: 47.63 bits'))
  /* the bars */
  vals.forEach((v, i) => {
    const x = 70 + i * 110 + 24
    const h = v * pxPerBit
    const y = base - h
    s.push(`<rect x="${x}" y="${y}" width="62" height="${h}" rx="3" fill="${mix[i] ? c73.teal : c73.panelB}" stroke="${mix[i] ? c73.tealInk : c73.conn}" stroke-width="1.8"/>`)
    s.push(cf73T(x + 31, y - 6, 9.5, c73.ink, 'middle', v.toFixed(2), true))
    s.push(cf73T(x + 31, base + 16, 9.5, c73.ink, 'middle', shapes[i], true))
    s.push(cf73T(x + 31, base + 30, 9, c73.tealInk, 'middle', alphs[i]))
  })
  /* the axis and the headline strip */
  s.push(`<line x1="70" y1="${base}" x2="730" y2="${base}" stroke="${c73.ink}" stroke-width="2"/>`)
  s.push(`<rect x="70" y="292" width="660" height="32" rx="8" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(cf73T(380, 306, 10, c73.ink, 'middle', 'the headline: 16 lowercase (75.21 bits) towers over 8 full-mix (47.63)', true))
  s.push(cf73T(380, 320, 9.5, c73.tealInk, 'middle', 'and 20 lowercase (94.01) nearly matches 16 full-mix (95.27) - length beats complexity'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE D — the malware census: six panels, one line each,      */
/* the trojan panel carrying the invoice.pdf.exe strip from 7.2        */
/* ================================================================== */
const cf73MalwareSvg = (): string => {
  const W = 760
  const H = 350
  const s: string[] = []
  const xs = [16, 262, 508]
  const ys = [54, 174]
  const pw = 236
  const ph = 112
  const panels = [
    { t: 'VIRUS', l1: 'attaches to your files,', l2: 'replicates when you run', tag: 'the hitchhiker' },
    { t: 'WORM', l1: 'self-spreads over networks,', l2: 'no click needed', tag: 'the traveller' },
    { t: 'TROJAN', l1: 'masquerades as something', l2: 'useful until you run it', tag: 'the 7.2 double-extension disguise' },
    { t: 'RANSOMWARE', l1: 'encrypts your files,', l2: 'then demands payment', tag: 'the 3-2-1 rule answers it' },
    { t: 'SPYWARE', l1: 'watches you silently -', l2: 'keystrokes, habits, data', tag: 'the observer' },
    { t: 'ADWARE', l1: 'pushes ads at you,', l2: 'hijacks the browsing day', tag: 'the nuisance' },
  ]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f73}" role="img" aria-label="The malware census in six panels. Virus attaches to your files and replicates when you run them. Worm self-spreads over networks with no click needed. Trojan masquerades as something useful until you run it, carrying the invoice.pdf.exe double-extension strip. Ransomware encrypts your files and demands payment - the 3-2-1 rule answers it. Spyware watches you silently. Adware pushes ads at you. The bottom strip: the antivirus answer is signature scanning plus behaviour watching, with definitions kept updated.">`)
  s.push(cf73T(W / 2, 24, 12, c73.teal, 'middle', 'THE MALWARE CENSUS - SIX MEMBERS, ONE LINE EACH', true))
  s.push(cf73T(W / 2, 42, 9.5, c73.tealInk, 'middle', 'malware: any software written to do harm; the deep threat theory rides the Cybersecurity book'))
  panels.forEach((p, i) => {
    const x0 = xs[i % 3]
    const y0 = ys[Math.floor(i / 3)]
    const cx = x0 + pw / 2
    s.push(`<rect x="${x0}" y="${y0}" width="${pw}" height="${ph}" rx="8" fill="${c73.white}" stroke="${c73.struct}" stroke-width="2"/>`)
    s.push(cf73Badge(x0 + 16, y0 + 16, i + 1))
    s.push(cf73T(cx, y0 + 20, 10.5, c73.ink, 'middle', p.t, true))
    s.push(cf73T(cx, y0 + 40, 9.5, c73.tealInk, 'middle', p.l1))
    s.push(cf73T(cx, y0 + 54, 9.5, c73.tealInk, 'middle', p.l2))
    if (p.t === 'TROJAN') {
      s.push(`<rect x="${cx - 60}" y="${y0 + 64}" width="120" height="17" rx="4" fill="${c73.white}" stroke="${c73.warn}" stroke-width="1.8"/>`)
      s.push(cf73T(cx, y0 + 76.5, 9, c73.warn, 'middle', 'invoice.pdf.exe', true))
    }
    s.push(cf73T(cx, y0 + 98, 9, c73.teal, 'middle', p.tag))
  })
  s.push(`<rect x="16" y="296" width="728" height="38" rx="8" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(cf73T(380, 310, 10, c73.ink, 'middle', 'the antivirus answer: signature scanning + behaviour watching - keep the definitions updated', true))
  s.push(cf73T(380, 324, 9.5, c73.tealInk, 'middle', 'the scanner reads the census: name the member, name the cure'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 1 — the 500 GB marketing audit board                */
/* ================================================================== */
const cf73Audit500Svg = (): string => {
  const W = 760
  const H = 240
  const s: string[] = []
  const boxes = [
    { x: 40, t: 'SOLD AS', n: '500 GB', d1: 'decimal label:', d2: '5 x 10¹¹ bytes', col: c73.accent },
    { x: 275, t: 'OS REPORTS', n: '465.66 GiB', d1: 'binary units:', d2: '5 x 10¹¹ / 2³⁰', col: c73.ink },
    { x: 510, t: 'THE SHORTFALL', n: '34.34 GiB', d1: 'against 500 GiB:', d2: '500 - 465.66', col: c73.warn },
  ]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f73}" role="img" aria-label="The 500 gigabyte marketing audit: three boxes. The drive is sold as 500 GB, a decimal label meaning 5 times 10 to the 11 bytes. The operating system reports 465.66 gibibytes, dividing those bytes by 2 to the 30. The shortfall against 500 gibibytes is 34.34 gibibytes. The law: reported gibibytes equal label bytes divided by 2 to the 30.">`)
  s.push(cf73T(W / 2, 26, 11, c73.teal, 'middle', 'THE 500 GB MARKETING AUDIT - ONE HONEST DIVISION', true))
  boxes.forEach((b) => {
    const cx = b.x + 105
    s.push(`<rect x="${b.x}" y="44" width="210" height="104" rx="8" fill="${c73.white}" stroke="${c73.struct}" stroke-width="2"/>`)
    s.push(cf73T(cx, 64, 10, c73.ink, 'middle', b.t, true))
    s.push(cf73T(cx, 92, 20, b.col, 'middle', b.n, true))
    s.push(cf73T(cx, 112, 9, c73.tealInk, 'middle', b.d1))
    s.push(cf73T(cx, 126, 9, c73.tealInk, 'middle', b.d2))
  })
  s.push(`<polygon points="252,90 252,102 264,96" fill="${c73.conn}"/>`)
  s.push(`<polygon points="487,90 487,102 499,96" fill="${c73.conn}"/>`)
  s.push(`<rect x="16" y="164" width="728" height="48" rx="8" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(cf73T(380, 182, 10, c73.ink, 'middle', 'the law: reported GiB = label bytes / 2³⁰ = 5 x 10¹¹ / 1,073,741,824 = 465.66', true))
  s.push(cf73T(380, 198, 9.5, c73.tealInk, 'middle', 'and the same honest division at 1 TB: 10¹² / 2³⁰ = 931.32 GiB, gap 92.68 GiB'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 2 — the entropy computation board                   */
/* ================================================================== */
const cf73EntropyBoardSvg = (): string => {
  const W = 760
  const H = 260
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f73}" role="img" aria-label="The entropy computation board, working the law E equals L times log base 2 of N twice. Row one: a 10-character lowercase password gives E = 10 x log2(26) = 10 x 4.7004 = 47.00 bits, the lowercase alphabet having 26 symbols. Row two: a 20-character full-mix password gives E = 20 x log2(62) = 20 x 5.9542 = 119.08 bits, the full mix having 62 symbols. The check: 10 lowercase doubled is 20 lowercase at 94.01 bits, twice 47.00, as the law promises.">`)
  s.push(cf73T(W / 2, 24, 11, c73.teal, 'middle', 'THE ENTROPY BOARD - E = L x log2(N), WORKED TWICE', true))
  s.push(`<rect x="30" y="44" width="700" height="74" rx="8" fill="${c73.white}" stroke="${c73.struct}" stroke-width="2"/>`)
  s.push(cf73T(46, 66, 10, c73.ink, 'start', '10 LOWERCASE', true))
  s.push(cf73T(46, 88, 9.5, c73.tealInk, 'start', 'E = 10 x log2(26) = 10 x 4.7004 = 47.00 bits', true))
  s.push(cf73T(714, 66, 9, c73.tealInk, 'end', 'the lowercase alphabet has N = 26 symbols'))
  s.push(`<rect x="30" y="132" width="700" height="74" rx="8" fill="${c73.white}" stroke="${c73.struct}" stroke-width="2"/>`)
  s.push(cf73T(46, 154, 10, c73.ink, 'start', '20 FULL MIX (a-z A-Z 0-9)', true))
  s.push(cf73T(46, 176, 9.5, c73.tealInk, 'start', 'E = 20 x log2(62) = 20 x 5.9542 = 119.08 bits', true))
  s.push(cf73T(714, 154, 9, c73.tealInk, 'end', 'the full mix has N = 62 symbols'))
  s.push(`<rect x="30" y="222" width="700" height="30" rx="6" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(cf73T(380, 241, 9.5, c73.tealInk, 'middle', 'check the linearity: 10 lowercase doubled is 20 lowercase = 94.01 bits - twice 47.00, as the law promises'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 3 — the folder-copy illusion, audited and failed    */
/* ================================================================== */
const cf73IllusionSvg = (): string => {
  const W = 760
  const H = 270
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f73}" role="img" aria-label="The folder-copy illusion, audited. A laptop SSD box contains the original photos folder and a backup folder copy on the same physical medium - one medium, one fate: 2 copies, 1 medium, 0 offsite. The verdict board fails all three numbers: 3 copies, no, the folder copy dies with the drive it lives on; 2 media kinds, no, everything sits on the one SSD; 1 offsite, no, nothing has left the room. The fix: add an external hard disk for the second medium and one cloud copy for the offsite one.">`)
  s.push(cf73T(W / 2, 24, 11, c73.teal, 'middle', 'THE FOLDER-COPY ILLUSION - A 3-2-1 AUDIT, FAILED', true))
  /* the laptop SSD with its two folder copies */
  s.push(`<rect x="30" y="48" width="250" height="120" rx="8" fill="${c73.white}" stroke="${c73.teal}" stroke-width="2"/>`)
  s.push(cf73T(155, 68, 10, c73.ink, 'middle', 'THE LAPTOP SSD', true))
  s.push(`<rect x="46" y="84" width="108" height="30" rx="5" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="1.5"/>`)
  s.push(cf73T(100, 103, 9, c73.tealInk, 'middle', 'original photos'))
  s.push(`<rect x="162" y="84" width="102" height="30" rx="5" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="1.5"/>`)
  s.push(cf73T(213, 103, 9, c73.tealInk, 'middle', 'backup copy'))
  s.push(cf73T(155, 132, 9, c73.tealInk, 'middle', 'one physical medium - one fate'))
  s.push(cf73T(155, 148, 9, c73.warn, 'middle', '2 copies, 1 medium, 0 offsite', true))
  /* the verdict board */
  s.push(`<rect x="310" y="48" width="420" height="120" rx="8" fill="${c73.paper}" stroke="${c73.warn}" stroke-width="2"/>`)
  s.push(cf73T(520, 68, 10.5, c73.warn, 'middle', 'THE VERDICT', true))
  s.push(cf73T(520, 90, 9.5, c73.ink, 'middle', '3 copies? NO - the folder copy dies with the drive it lives on'))
  s.push(cf73T(520, 108, 9.5, c73.ink, 'middle', '2 media kinds? NO - everything sits on the one SSD'))
  s.push(cf73T(520, 126, 9.5, c73.ink, 'middle', '1 offsite? NO - nothing has left the room'))
  /* the fix strip */
  s.push(`<rect x="30" y="186" width="700" height="58" rx="8" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(cf73T(380, 204, 10, c73.ink, 'middle', 'THE FIX', true))
  s.push(cf73T(380, 222, 9.5, c73.ink, 'middle', 'add an external HDD (the second medium) and one cloud copy (the offsite 1)'))
  s.push(cf73T(380, 238, 9.5, c73.tealInk, 'middle', 'then the count runs 3 copies on >= 2 media with 1 offsite - the rule satisfied'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 4 — the conversion ladder, both systems             */
/* ================================================================== */
const cf73ConvertSvg = (): string => {
  const W = 760
  const H = 250
  const s: string[] = []
  const boxes = [
    { x: 40, t: '4,194,304 KiB', d: 'the starting pile' },
    { x: 285, t: '4,096 MiB', d: 'one rung down' },
    { x: 530, t: '4 GiB', d: 'the binary summit' },
  ]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f73}" role="img" aria-label="The conversion ladder: 4,194,304 kibibytes divided by 1,024 gives 4,096 mebibytes, divided by 1,024 again gives 4 gibibytes. A decimal aside notes the same digits read as kilobytes give 4.19 gigabytes. The ledger checks: 4 x 1,024 x 1,024 = 4,194,304 - every rung multiplies by 1,024. Both ladders are honest; name the one you climbed.">`)
  s.push(cf73T(W / 2, 24, 11, c73.teal, 'middle', 'THE CONVERSION LADDER - 4,194,304 KiB, CLIMBED HONESTLY', true))
  boxes.forEach((b) => {
    const cx = b.x + 95
    s.push(`<rect x="${b.x}" y="56" width="190" height="64" rx="8" fill="${c73.white}" stroke="${c73.struct}" stroke-width="2"/>`)
    s.push(cf73T(cx, 80, 10, c73.ink, 'middle', b.t, true))
    s.push(cf73T(cx, 98, 9, c73.tealInk, 'middle', b.d))
  })
  s.push(`<line x1="232" y1="88" x2="281" y2="88" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(`<polygon points="280,82 280,94 291,88" fill="${c73.conn}"/>`)
  s.push(cf73T(257, 78, 9, c73.accent, 'middle', '/ 1,024'))
  s.push(`<line x1="477" y1="88" x2="526" y2="88" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(`<polygon points="525,82 525,94 536,88" fill="${c73.conn}"/>`)
  s.push(cf73T(502, 78, 9, c73.accent, 'middle', '/ 1,024'))
  s.push(`<rect x="40" y="140" width="680" height="44" rx="8" fill="${c73.white}" stroke="${c73.mid}" stroke-width="2"/>`)
  s.push(cf73T(380, 158, 9.5, c73.ink, 'middle', 'the decimal reading of the same digits: 4,194,304 kB = 4,194,304 / 10⁶ = 4.19 GB'))
  s.push(cf73T(380, 174, 9.5, c73.tealInk, 'middle', 'both ladders are honest - name the one you climbed'))
  s.push(`<rect x="40" y="196" width="680" height="36" rx="8" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(cf73T(380, 218, 9.5, c73.ink, 'middle', 'the ledger: 4 x 1,024 x 1,024 = 4,194,304 - every rung multiplies by 1,024', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 5 — the 2 TB marketing audit board                  */
/* ================================================================== */
const cf73Audit2TbSvg = (): string => {
  const W = 760
  const H = 240
  const s: string[] = []
  const boxes = [
    { x: 40, t: 'SOLD AS', n: '2 TB', d1: 'decimal label:', d2: '2 x 10¹² bytes', col: c73.accent },
    { x: 275, t: 'OS REPORTS', n: '1,862.65 GiB', d1: 'binary units:', d2: '2 x 10¹² / 2³⁰', col: c73.ink },
    { x: 510, t: 'THE SHORTFALL', n: '185.35 GiB', d1: 'against 2,048 GiB:', d2: '2,048 - 1,862.65', col: c73.warn },
  ]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f73}" role="img" aria-label="The 2 terabyte marketing audit: three boxes. The drive is sold as 2 TB, meaning 2 times 10 to the 12 bytes. The operating system reports 1,862.65 gibibytes. The shortfall against 2,048 gibibytes is 185.35 gibibytes. The gap ladder grows with the rung: 2.34 percent at kilobytes, 4.63 at megabytes, 6.87 at gigabytes, 9.05 at terabytes.">`)
  s.push(cf73T(W / 2, 26, 11, c73.teal, 'middle', 'THE 2 TB MARKETING AUDIT - THE GAP LADDER AT WORK', true))
  boxes.forEach((b) => {
    const cx = b.x + 105
    s.push(`<rect x="${b.x}" y="44" width="210" height="104" rx="8" fill="${c73.white}" stroke="${c73.struct}" stroke-width="2"/>`)
    s.push(cf73T(cx, 64, 10, c73.ink, 'middle', b.t, true))
    s.push(cf73T(cx, 92, 20, b.col, 'middle', b.n, true))
    s.push(cf73T(cx, 112, 9, c73.tealInk, 'middle', b.d1))
    s.push(cf73T(cx, 126, 9, c73.tealInk, 'middle', b.d2))
  })
  s.push(`<polygon points="252,90 252,102 264,96" fill="${c73.conn}"/>`)
  s.push(`<polygon points="487,90 487,102 499,96" fill="${c73.conn}"/>`)
  s.push(`<rect x="16" y="164" width="728" height="48" rx="8" fill="${c73.panelB}" stroke="${c73.conn}" stroke-width="2"/>`)
  s.push(cf73T(380, 182, 10, c73.ink, 'middle', 'the law again: reported GiB = label bytes / 2³⁰ - 2 x 10¹² / 1,073,741,824 = 1,862.65', true))
  s.push(cf73T(380, 198, 9.5, c73.tealInk, 'middle', 'and the gap ladder grows with the rung: kB 2.34%, MB 4.63%, GB 6.87%, TB 9.05%'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lesson73: Lesson = {
  id: 'cf-managing-and-protecting-your-digital-space',
  number: '7.3',
  title: 'Managing and Protecting Your Digital Space',
  concepts: [
    'the workspace craft: folder architecture, naming, honest versioning',
    'the storage-unit ladder: binary 1,024 rungs and decimal 1,000 rungs',
    'the marketing witness: 1 TB = 931.32 GiB and the gap ladder',
    'backup and the 3-2-1 rule: three copies, two media, one offsite',
    'password entropy and the NIST guidance: length beats complexity',
    'encryption, the malware census and your digital footprint',
  ],
  objectives: [
    'By the end of this lesson you can design a folder tree your future self can navigate months later - projects by subject, then by date - name files in lowercase with hyphens, zero-pad versions v01..v10, and write ISO dates such as 2026-11-29 that sort chronologically as strings, and refuse the report-final-FINAL-v2 anti-pattern.',
    'By the end of this lesson you can climb the storage-unit ladder in both families: $1$ KiB $= 1{,}024$ B, $1$ MiB $= 1{,}048{,}576$ B, $1$ GiB $= 1{,}073{,}741{,}824$ B and $1$ TiB $= 1{,}099{,}511{,}627{,}776$ B, each rung $\\times 1{,}024$, next to the decimal kB, MB, GB, TB whose rungs go $\\times 1{,}000$ - and read an older book\'s KB honestly by asking which family it means.',
    'By the end of this lesson you can run the marketing witness yourself: a drive sold as 1 TB holds $10^{12}/2^{30} = 931.32$ GiB, a gap of $92.68$ GiB; a 500 GB drive shows $465.66$ GiB; and the gap ladder grows $2.34\\%$, $4.63\\%$, $6.87\\%$, $9.05\\%$ as you climb the rungs - nobody stole anything.',
    'By the end of this lesson you can audit any arrangement against the 3-2-1 rule - 3 copies (1 original + 2 backups) on at least 2 kinds of media with 1 copy offsite - recite the six-kind media census, and price the optical ladder: CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB.',
    'By the end of this lesson you can price password entropy with $E = L \\times \\log_2 N$ (8 lowercase $= 37.60$ bits, 8 full-mix $= 47.63$, 16 lowercase $= 75.21$, 16 full-mix $= 95.27$), say why length beats complexity, and apply the NIST SP 800-63B guidance: minimum 8 characters, systems should allow at least 64, no forced composition rules, no forced rotation.',
    'By the end of this lesson you can define encryption, plaintext, ciphertext and key, classify all six members of the malware census - virus, worm, trojan, ransomware, spyware, adware - and sort your digital footprint into active and passive, while reciting the four-item privacy hygiene census.',
  ],
  prerequisites: ['cf-file-management-files-folders-and-the-desktop-metaphor', 'cf-file-formats-the-extension-contracts'],
  sources: ['cs-cf-web-ground-ch07'],
  blocks: [
    // ================================================================
    // 1. THE WORKSPACE CRAFT
    // ================================================================
    { kind: 'heading', text: 'The Craft of a Tidy, Findable Workspace' },
    { kind: 'para', text: 'Lessons 7.1 and 7.2 laid the ground for you. Lesson 7.1 gave you files, folders and the desktop metaphor. Lesson 7.2 gave the extension contracts - the endings that let a file say what it is. Now one practical question is left, and it closes the chapter. You own a digital space. How do you keep it worth living in? Think of a bedroom. Toys all over the floor is one kind of room. A shelf with a label on every box is another kind. Your computer offers you the same choice. Managing your digital space is a craft with three parts. First, arrange it so future-you can find things again. Second, measure it in the honest units. Third, protect it against the honest dangers. The machinery underneath - how the file system really stores a folder, what a directory entry is - belongs to the **Operating Systems** book on this shelf. This lesson stays at the craft level. That is the level every computer user needs.' },
    { kind: 'para', text: 'Start with the plainest test there is. It is six months from now. Open your Documents folder. Can you find the biology notes you wrote in the second week of term? If that thought frightens you, the arrangement is wrong. The fix is boring and old, and it works: **one folder per subject, then dates or units inside**. Picture a toy shelf. One box for the cars, one box for the puzzles, and inside each box the small things sit in order. A **folder architecture** - the plan of your folders, like a map of the rooms in a house - is a promise you make to your future self. The promise is cheap to keep: a root folder for the year, one child folder per subject, and inside each subject the units or the months, in order. Depth of two or three is plenty. Deeper trees are where files go to be forgotten.' },
    { kind: 'table', caption: 'One school year, one tree - our own worked example. Every path is two small hops from the root, and every name sorts the way time really flows.', head: ['Path', 'What lives there', 'Why it earns its place'], rows: [
      ['school-2026/', 'the root for the whole year', 'the year in the name keeps 2026 beside 2025, never inside it'],
      ['school-2026/biology/', 'one folder per subject, lowercase', 'a subject is the first thing you remember; the name is the second'],
      ['school-2026/biology/unit-01-cell-basics/', 'one folder per unit, zero-padded', 'unit-10 sorts after unit-02 because the padding forces it to'],
      ['school-2026/mathematics/mocks/', 'the practice runs, kept apart', 'work in progress must never blend with the marked record'],
      ['school-2026/projects/science-fair-2027/', 'the long-running project', 'projects outlive units; they get their own branch'],
      ['school-2026/archive/', 'last term\'s finished units', 'done things move down and out of the way, never deleted in anger'],
    ] },
    { kind: 'para', text: 'Naming is the second half of the craft, and it has one law: **lowercase, hyphens, no spaces**. Why so strict? A name like biology-field-notes-october survives every tool you will ever point at it - command lines, URLs, scripts, other operating systems. Spaces do not. The moment a URL carries a space, the space becomes %20. And a terminal makes you wrap spaced names in a quotation dance, every single time. Capital letters are a private code only you know. A hyphen is a public code every machine reads the same way. One more move inside the name: order the parts from big to small - subject, then topic, then date. Then alphabetical order and logical order agree. Sorted by letter, sorted by sense - the same list.' },
    { kind: 'para', text: 'Versions deserve their own paragraph, because files breed. You draft. A teacher comments. You redraft. By Friday there are seven files pretending to be the report. Which one is real? The honest discipline is a **zero-padded version counter** - padding means adding zeros at the front, so v1 becomes v01. So: report-v01, report-v02, ... report-v10. Padding keeps string order equal to number order: v10 sorts after v09 and never wedges itself between v1 and v2 the way an unpadded v10 does. Dates belong in the name too, but only in **ISO order** - 2026-11-29, year first, month second, day last - for the same reason: a string sort of ISO dates is a chronological sort, always. Write 29-11-2026 instead, and the sort happily puts the 9th of November before the 15th of March. Why? It is comparing characters, not calendars.' },
    { kind: 'example', title: 'Illustration 1. Sort these the way the computer actually lists them, and say which orders lie about time: (a) report-v1.docx, report-v2.docx, report-v10.docx; (b) notes-2026-03-15.txt, notes-2026-11-29.txt, notes-2025-12-31.txt; (c) the same two March and November dates written day-first, 15-03-2026 and 09-11-2026.', steps: [
      'Take (a) first: the computer sorts strings, one character at a time.',
      'So, report-v1, then report-v10, then report-v2 - the \'1\' of v10 beats the \'2\' of v2. That order is a lie about time.',
      'Now, the fix is padding: report-v01, report-v02, report-v10 - which sorts exactly as the numbers do.',
      'Take (b): ISO dates sort as strings into notes-2025-12-31, notes-2026-03-15, notes-2026-11-29 - and that is also the true order in time.',
      'And (c) shows the trap from the other side: day-first, the sort puts 09-11-2026 before 15-03-2026, because it reads November\'s \'09\' as smaller than March\'s \'15\'.',
      'Hence two rules only: pad the version counter, and year-month-day the date - then every sort tells the truth.',
    ] },
    { kind: 'algorithm', title: 'The yearly workspace drill', lines: [
      { code: 'school-2026/                 # one root for the year', note: 'the year in the name: 2026 sorts beside 2025, never inside it' },
      { code: '  biology/  chemistry/  mathematics/ ...', note: 'one folder per subject, lowercase, hyphens only - no spaces, no capitals' },
      { code: '  biology/unit-01-cell-basics/', note: 'units zero-padded: unit-10 must sort after unit-02' },
      { code: '  mathematics/mocks/', note: 'practice runs quarantined from the marked record' },
      { code: 'file name: 2026-11-29-lab-observations-v01.odt', note: 'ISO date first, then topic, then a padded version counter' },
      { code: 'final draft: report-v03.docx (never report-final-FINAL-v2)', note: 'one honest counter; adjectives are not version numbers' },
      { code: 'term end: move finished units to school-2026/archive/', note: 'done work moves down and out of sight, never deleted in anger' },
    ], note: 'Run the drill once a term and the tree stays navigable; skip it and by spring the root folder is a landfill.' },
    { kind: 'callout', tone: 'warn', title: 'Caution - report-final-FINAL-v2 is a cry for help', text: 'Look at the filename report-final-FINAL-v2.docx. It is the honest archive of a person who stopped trusting their own versioning. It says final twice, in two different cases, plus a version number that argues with both. A week later, a report-final-FINAL-v2-REAL will sit beside it. Can you hear the panic grow? The cure is one zero-padded counter and nothing else: report-v03 is unambiguous, sortable, and calm. Adjectives are not version numbers. Only counters are.' },
    { kind: 'callout', tone: 'insight', title: 'Note - the sort is the story', text: 'Every naming rule in this section is secretly one rule: make the computer\'s simple alphabetical sort tell the truth about time and importance. Lowercase-hyphens keep names portable between tools. Zero-padding lets number order survive a string sort. ISO dates let the calendar survive it. You are not decorating filenames - you are arranging for the day six months from now, when the only thing searching your digital space is a sorted list.' },
    { kind: 'para', text: 'One more habit completes the craft, and it is the smallest: **the download folder is a waiting room, not a home**. Files land there. They get their proper name. Then they move to their proper subject folder, the same day or week. Let the waiting room become the archive, and every rule above dies at the front door. The space is arranged now - so the next question is how to measure it. That is where the honest arithmetic of this chapter begins.' },

    // ================================================================
    // 2. THE STORAGE-UNIT LADDER
    // ================================================================
    { kind: 'heading', text: 'Climbing the Storage-Unit Ladder - Twice' },
    { kind: 'para', text: 'Ask how big a gigabyte is, and you will get two honest answers - because there are two ladders of storage units in the world. The trouble between them is the most-asked practical question in this chapter. The **binary ladder** - the counting-in-twos family - is what your software speaks: operating systems, file managers and memory counters have always counted bytes in powers of two, because memory and addressing are binary machinery. The **decimal ladder** is what drive makers print on the box. Its SI prefixes kilo, mega, giga and tera mean 1,000, 1,000,000, 1,000,000,000 and 1,000,000,000,000 - clean powers of ten, marketing-friendly, and legally defensible. Both ladders are honest. They are just not the same ladder.' },
    { kind: 'callout', tone: 'definition', title: 'Definition - the binary storage units', text: 'In the binary ladder, **1 KiB (one kibibyte) is said to be** $2^{10} = 1{,}024$ bytes, and each rung above is $1{,}024$ times the one below: $1$ MiB (mebibyte) $= 1{,}048{,}576$ B, $1$ GiB (gibibyte) $= 1{,}073{,}741{,}824$ B, $1$ TiB (tebibyte) $= 1{,}099{,}511{,}627{,}776$ B. Symbolically: $1$ KiB $= 2^{10}$ B, $1$ MiB $= 2^{20}$ B, $1$ GiB $= 2^{30}$ B, $1$ TiB $= 2^{40}$ B - every rung an exact power of two, every climb a factor of $1{,}024$. In five-year-old words: every step up this ladder multiplies by 1,024. Step one is the kibibyte, then the mebibyte, the gibibyte, the tebibyte - the same climb, again and again. This is the ladder your software climbs when it counts bytes.' },
    { kind: 'para', text: 'For example, walk the binary ladder the way an examination wants - one honest rung at a time:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) 1 KiB = 1,024 B - the first rung, 2¹⁰;',
      '(ii) 1 MiB = 1,024 KiB = 1,024 x 1,024 = 1,048,576 B - 2²⁰;',
      '(iii) 1 GiB = 1,024 MiB = 1,073,741,824 B - 2³⁰;',
      '(iv) 1 TiB = 1,024 GiB = 1,099,511,627,776 B - 2⁴⁰;',
      '(v) and one rung beyond the exam: 1 PB (petabyte) = 1,024 TiB = 2⁵⁰ = 1,125,899,906,842,624 B.',
    ] },
    { kind: 'table', caption: 'The binary ladder in full, in the rungs your software reports. Learn the powers of two and the comma-formatted byte counts; both are exam currency.', head: ['Unit', 'Name', 'In bytes', 'As a power of 2', 'The climb'], rows: [
      ['1 KiB', 'kibibyte', '1,024', '$2^{10}$', 'x 1,024 up'],
      ['1 MiB', 'mebibyte', '1,048,576', '$2^{20}$', 'x 1,024 up'],
      ['1 GiB', 'gibibyte', '1,073,741,824', '$2^{30}$', 'x 1,024 up'],
      ['1 TiB', 'tebibyte', '1,099,511,627,776', '$2^{40}$', 'x 1,024 up'],
      ['1 PB', 'petabyte', '1,125,899,906,842,624', '$2^{50}$', 'x 1,024 up'],
    ] },
    { kind: 'equation', latex: '1\\ \\text{KiB} = 2^{10}\\ \\text{B} = 1{,}024\\ \\text{B};\\quad 1\\ \\text{MiB} = 2^{20}\\ \\text{B};\\quad 1\\ \\text{GiB} = 2^{30}\\ \\text{B};\\quad 1\\ \\text{TiB} = 2^{40}\\ \\text{B} \\tag{1}', note: 'The binary ladder in one line: every rung is an exact power of two, and every climb is x 1,024. This is the ladder your operating system\'s file manager speaks when it reports sizes.' },
    { kind: 'para', text: 'Now climb the other ladder. The **decimal units** borrow the SI prefixes the way physicists use them: kilo is a thousand, mega a million, giga a billion, tera a trillion. A drive sold as 500 GB is sold as 500 x $10^9$ bytes - 500,000,000,000 of them, counted in tens. The label is not lying. The table of this ladder is almost too easy - and that easiness is exactly why the two ladders tangle. The words sound identical while the numbers differ by up to ten percent, as the next section prices precisely.' },
    { kind: 'table', caption: 'The decimal ladder - what the drive makers print on the box. The SI prefixes are clean powers of ten, and the gap against the binary rungs grows with every step.', head: ['Unit', 'Prefix meaning', 'In bytes', 'As a power of 10'], rows: [
      ['1 kB', 'kilo = thousand', '1,000', '$10^{3}$'],
      ['1 MB', 'mega = million', '1,000,000', '$10^{6}$'],
      ['1 GB', 'giga = billion', '1,000,000,000', '$10^{9}$'],
      ['1 TB', 'tera = trillion', '1,000,000,000,000', '$10^{12}$'],
    ] },
    { kind: 'equation', latex: '1\\ \\text{kB} = 10^{3}\\ \\text{B},\\quad 1\\ \\text{MB} = 10^{6}\\ \\text{B},\\quad 1\\ \\text{GB} = 10^{9}\\ \\text{B},\\quad 1\\ \\text{TB} = 10^{12}\\ \\text{B} \\tag{2}', note: 'The decimal ladder: the SI family, every rung x 1,000. This is the ladder printed on the box the drive ships in.' },
    { kind: 'figure', caption: 'The storage ladder, climbed twice: the binary family (software, rungs x 1,024) beside the decimal family (drive labels, rungs x 1,000), with the 1 TB = 931.32 GiB witness joining them at the foot. Read one rung from each family, and the whole 1000-versus-1024 story sits on the page: same words, different arithmetic, and a gap that grows with every rung you climb.', svg: cf73LadderSvg() },
    { kind: 'callout', tone: 'historical', title: 'Historical note - the IEC resolution of 1998', text: 'For decades everybody wrote KB and meant 1,024, because early machines counted in binary and the SI words were simply borrowed. The borrowing got awkward as drives grew, and the two readings drifted apart in the courts as well as the shops. In 1998 the International Electrotechnical Commission (IEC) resolved it the honest way: the 1,024 family received its OWN names - kibibyte KiB, mebibyte MiB, gibibyte GiB, tebibyte TiB - leaving kB, MB, GB and TB free to mean exactly 1,000-family quantities, as SI intends. Software, standards bodies and (slowly) the world have been adopting the distinction since. Older books - and many examinations - still write KB for both readings. Read the context before you answer.' },
    { kind: 'para', text: 'That last sentence is worth rehearsing, because examinations have not all caught up with 1998. When an older paper writes **1 GB = 1,048,576 KB**, it is using the binary reading - $1{,}024 \\times 1{,}024$ - and calling both rungs by old names. When a drive box writes **500 GB**, it is using the decimal reading. The skill is not memorising one convention. It is naming the one a given source is using: look for the tell-tale IEC spellings (KiB with the capital I), the powers of two, or the SI words - then answer in the source\'s own system. Our engine pins both readings, so the arithmetic never depends on the spelling.' },
    { kind: 'example', title: 'Illustration 2. Climb within the binary ladder: (a) 1 KiB into bytes; (b) 512 KiB into bytes; (c) 1 GiB into MiB; (d) 1 TiB into GiB.', steps: [
      'Take each rung as $\\times 1{,}024$ over the one below.',
      'So, (a) $1$ KiB $= 2^{10} = 1{,}024$ B.',
      'Now, (b) $512$ KiB $= 512 \\times 1{,}024 = 524{,}288$ B.',
      'And, (c) climbing to gibibytes changes nothing but the name: $1$ GiB $= 1{,}024$ MiB.',
      'Then, (d) $1$ TiB $= 1{,}024$ GiB - the same factor at every rung, which is the whole ladder.',
      'Hence 1,024 B; 524,288 B; 1,024 MiB; 1,024 GiB - four conversions, one multiplier.',
    ] },
    { kind: 'example', title: 'Illustration 3. Spot the family first, then convert: (a) an old syllabus states 1 GB = 1,048,576 KB - which ladder is that? (b) A drive label states 2 TB - which ladder? (c) How many MiB is 0.5 GiB?', steps: [
      'Take (a): the number $1{,}048{,}576 = 1{,}024 \\times 1{,}024$ is a power of two, $2^{20}$ - the binary ladder wearing old KB/GB names.',
      'So the paper is climbing binary rungs even though it spells the units the SI way.',
      'Now, (b) the drive label 2 TB is the decimal ladder by trade custom: $2 \\times 10^{12}$ bytes on the box.',
      'And, (c) $0.5$ GiB $= 0.5 \\times 1{,}024 = 512$ MiB, a clean halving of the rung.',
      'Hence (a) binary, (b) decimal, (c) 512 MiB - name the ladder first, then convert.',
    ] },

    // ================================================================
    // 3. THE MARKETING WITNESS
    // ================================================================
    { kind: 'heading', text: 'The Marketing Witness - Why a 1 TB Drive Reports Less' },
    { kind: 'para', text: 'Here is the scene every buyer meets. The box says **1 TB**. The drive is installed. The operating system - counting in binary rungs, as it always has - reports about 931 GB. The missing 69-odd gigabytes feel like theft, and the internet is full of people saying so. The truth is quieter and more interesting. The label counted $10^{12}$ bytes in the decimal ladder. The software divided those same bytes by $2^{30}$ to name them in gibibytes. The two ladders simply disagree about what a "giga" is. The bytes never changed. Only the measuring stick did. This section runs that division honestly, once, so you can re-run it for any drive on any shelf.' },
    { kind: 'derivation', title: 'The marketing witness', statement: 'A drive is sold as 1 TB. Show what the operating system reports in binary units. Then price the gap. (Our own computation; the engine pins every digit.)', steps: [
      { label: 'Write the advertised size in bytes', formula: '10^{12}\\ \\text{B}', explanation: 'The decimal label means exactly one trillion bytes. The box is honest in its own ladder.' },
      { label: 'Name the binary rung', formula: '1\\ \\text{GiB} = 2^{30} = 1{,}073{,}741{,}824\\ \\text{B}', explanation: 'The software reports gibibytes. That rung is a binary billion - about 7.4 percent larger than the decimal one.' },
      { label: 'Divide bytes by the rung', formula: '\\frac{10^{12}}{2^{30}} = 931.32\\ \\text{GiB}', explanation: 'One honest division converts the label to the software\'s units: 931.32 GiB, to two decimal places.' },
      { label: 'Price the gap', formula: '1{,}024 - 931.32 = 92.68\\ \\text{GiB}', explanation: 'Had the drive held a full binary tebibyte, it would show 1,024 GiB. The shortfall against that expectation is 92.68 GiB.' },
    ], result: 'Hence a drive sold as 1 TB holds $10^{12}/2^{30} = 931.32$ GiB, and the gap against a full tebibyte is $1{,}024 - 931.32 = 92.68$ GiB - nobody stole anything; two number systems met at a checkout.' },
    { kind: 'equation', latex: '1\\ \\text{TB} = \\frac{10^{12}}{2^{30}}\\ \\text{GiB} = 931.32\\ \\text{GiB};\\quad \\text{gap} = 1{,}024 - 931.32 = 92.68\\ \\text{GiB} \\tag{3}', note: 'The marketing witness: divide the decimal label\'s bytes by the binary rung. The same law prices any drive: a 500 GB label shows 5 x 10¹¹ / 2³⁰ = 465.66 GiB.' },
    { kind: 'para', text: 'The gap is not a flat number - it is a percentage that **grows with the rung**, because each decimal step multiplies by 1,000 while each binary step multiplies by 1,024, and the 2.4 percent head start compounds at every climb. At the kilobyte rung the two ladders differ by only 2.34 percent - 1,000 against 1,024 bytes, easy to forgive. At the megabyte rung it is 4.63 percent. At the gigabyte rung, 6.87 percent. At the terabyte rung, 9.05 percent - which is exactly why a modern terabyte drive "loses" more, proportionally, than the old 40 MB drive your parents argued about. The ladder of gaps is worth one slow look: it explains a decade of forum anger in four numbers.' },
    { kind: 'table', caption: 'The gap ladder - how far the binary rung sits above the decimal one, rung by rung. The percentage is the decimal unit\'s shortfall against the binary one, and it compounds upward.', head: ['Rung', 'Binary unit', 'Decimal unit', 'The gap'], rows: [
      ['kilo', '$2^{10} = 1{,}024$ B', '$10^{3} = 1{,}000$ B', '2.34%'],
      ['mega', '$2^{20} = 1{,}048{,}576$ B', '$10^{6} = 1{,}000{,}000$ B', '4.63%'],
      ['giga', '$2^{30} = 1{,}073{,}741{,}824$ B', '$10^{9} = 1{,}000{,}000{,}000$ B', '6.87%'],
      ['tera', '$2^{40} = 1{,}099{,}511{,}627{,}776$ B', '$10^{12} = 1{,}000{,}000{,}000{,}000$ B', '9.05%'],
    ] },
    { kind: 'formula', name: 'The marketing conversion law', latex: '\\text{reported GiB} = \\frac{\\text{bytes on the label}}{2^{30}}', note: 'Take the decimal label\'s bytes and divide by the binary rung: 1 TB shows 931.32 GiB, 500 GB shows 465.66 GiB, and 2 TB shows 1,862.65 GiB.' },
    { kind: 'callout', tone: 'insight', title: 'Note - nobody stole anything', text: 'Say it plainly: the other theory - the manufacturer skimmed 92.68 GiB off your drive - is false, and worth refusing in an examination viva. The drive holds exactly $10^{12}$ bytes, every one of them addressable - reachable when needed. Multiply our 931.32 GiB back by $2^{30}$, and the full trillion returns. What changed at the checkout was the unit, not the goods: the label spoke SI, the software spoke binary. The honest complaint is not theft. It is the industry\'s late adoption of the IEC spellings that would have ended the confusion in 1998.' },
    { kind: 'example', title: 'Illustration 4. Re-run the witness for a drive sold as 1 TB, quoting every intermediate: the bytes on the label, the binary rung, the reported gibibytes, and the gap.', steps: [
      'Take the label at its word: $1$ TB means $10^{12} = 1{,}000{,}000{,}000{,}000$ bytes.',
      'So, name the software\'s rung: $1$ GiB $= 2^{30} = 1{,}073{,}741{,}824$ B.',
      'Now, divide: $10^{12} / 1{,}073{,}741{,}824 = 931.32$ GiB, to two decimal places.',
      'And, price the gap against a full tebibyte: $1{,}024 - 931.32 = 92.68$ GiB.',
      'Check the round trip: $931.32 \\times 1{,}073{,}741{,}824 \\approx 10^{12}$ - the bytes all come home.',
      'Hence the drive reports 931.32 GiB with a 92.68 GiB gap, and no byte was stolen.',
    ] },
    { kind: 'example', title: 'Illustration 5. Re-run the witness for the student drive sold as 500 GB: what does the operating system report, and what is the shortfall against 500 GiB?', steps: [
      'Take the label: $500$ GB $= 500 \\times 10^{9} = 5 \\times 10^{11}$ bytes.',
      'So, divide by the binary rung: $5 \\times 10^{11} / 2^{30} = 465.66$ GiB.',
      'Now, the shortfall against the naive expectation of 500 GiB: $500 - 465.66 = 34.34$ GiB.',
      'And, the percentage: the giga rung gap is 6.87%, which is just this shortfall seen as a ratio.',
      'Hence the 500 GB drive reports 465.66 GiB, short by 34.34 GiB - the same honest division, smaller digits.',
    ] },
    { kind: 'para', text: 'A word about where this arithmetic is examined, because it is a genuine favourite. Banking and SSC computer-awareness papers ask the ladder itself - 1 GB is how many bytes, 1 TB is how many GB - and expect the binary reading in the old spellings: $1$ GB $= 2^{30} = 1{,}073{,}741{,}824$ bytes, and $1$ TB $= 1{,}024$ GB. School boards and Cambridge-style papers increasingly ask the honest version: why does the label differ from the report? Both asks are answered by the same two ladders. The exercise set at the end drills each in its own dialect.' },

    // ================================================================
    // 4. BACKUP - THE 3-2-1 RULE
    // ================================================================
    { kind: 'heading', text: 'Backup: The 3-2-1 Rule' },
    { kind: 'para', text: 'Arrangement keeps your digital space navigable; **backup** - keeping extra copies of your files somewhere safe - keeps it existing. A file that lives in exactly one place is a file you have decided to lose. The drive will fail eventually. The laptop will be stolen eventually. Ransomware, when it comes, encrypts everything it can reach. The discipline that answers all three at once is old, small and famous: the **3-2-1 rule**. It has three clauses, each a number, and the numbers are the whole rule - which makes it auditable, like counting spare house keys. That is why this lesson loves it.' },
    { kind: 'callout', tone: 'definition', title: 'Definition - the 3-2-1 rule', text: 'A collection of important data is said to be **3-2-1 protected** if it exists in at least **3** copies - the 1 original plus 2 backups - stored on at least **2** different kinds of storage media, with at least **1** copy kept offsite, away from the room the others live in. Symbolically: copies $\\geq 3$, media kinds $\\geq 2$, offsite $\\geq 1$ - three inequalities, one habit. In five-year-old words: make three copies of anything you love. Keep them on two different kinds of storage. Keep one copy somewhere else entirely - like a friend\'s house. Three numbers, one habit.' },
    { kind: 'figure', caption: 'The 3-2-1 triangle. The original on the laptop SSD and backup 1 on an external HDD live inside the house; backup 2 rides the cloud outside it. The rule\'s numbers sit in the badges - 3 copies, 2 media kinds (this audit runs 3), 1 offsite. The red line is the whole point: ransomware and fire reach every drive in the room, and only the copy that left the room survives them.', svg: cf73TriangleSvg() },
    { kind: 'para', text: 'Why does each number earn its place? **Three copies** - because a backup you have never tested is a hope, not a plan. With three copies, losing any one still leaves two, and the third is there to be restored onto. **Two media kinds** - because media fail in families: a faulty flash-batch, a head-crash, a file system that corrupts. Two copies on one device are one copy wearing a disguise. **One offsite** - because the disasters that take your data are usually not picky: fire, flood, theft and ransomware reach every drive in the room together. The offsite copy is the one ransomware cannot encrypt and the fire cannot touch. And it is the clause people skip - which is the clause this lesson will keep asking about.' },
    { kind: 'table', caption: 'The media census - six kinds of storage your backups can live on. The rule asks for at least 2 kinds; the census is the menu you choose them from.', head: ['Medium', 'One honest line', 'Where it usually sits'], rows: [
      ['Internal SSD/HDD', 'fast, always attached - and it IS the original, so it cannot be its own backup', 'inside the machine'],
      ['External HDD', 'cheap per gibibyte, slow-ish, the classic first backup', 'on your desk'],
      ['USB flash drive', 'pocket-sized, easy to lose, fine for small sets', 'in your bag'],
      ['Optical disc (CD/DVD/Blu-ray)', 'write-once media that ransomware cannot rewrite - CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB', 'in a drawer, or another building'],
      ['NAS (network-attached storage)', 'a small always-on file server of its own, several disks in one box', 'on the home network'],
      ['Cloud storage', 'someone else\'s machines, far away - the offsite clause\'s easiest answer', 'across the Internet'],
    ] },
    { kind: 'para', text: 'The optical rung of that census carries its own little ladder. Memorise it, because exams and shops both quote it: a **CD holds 700 MB**, a **DVD holds 4.7 GB**, and a single-layer **Blu-ray disc holds 25 GB** - decimal units, as disc labels always are. The ladder is honest arithmetic too: a DVD is about 6.71 CDs ($4{,}700/700$), and a Blu-ray is a little over five DVDs. Write-once optical discs even earn a security footnote. Ransomware can encrypt files on discs it can rewrite. But it cannot chase your data onto a finalised CD-R that is no longer in the drive.' },
    { kind: 'example', title: 'Illustration 6. Audit the arrangement. A student keeps the original photo collection on the laptop SSD, one backup on an external HDD at home, and one copy in cloud storage. Does it satisfy 3-2-1?', steps: [
      'Take the three clauses as a checklist and count, honestly.',
      'So, copies: the SSD original, the external HDD, the cloud - that is 3 copies, the 1 original plus 2 backups.',
      'Now, media kinds: flash inside the laptop, magnetic disk in the HDD, the provider\'s data-centre storage - at least 2 kinds, satisfied with room to spare.',
      'And, offsite: the cloud copy lives on someone else\'s machines, far from the room - 1 offsite, satisfied.',
      'Check the disaster: ransomware takes the laptop and (if plugged in) the HDD - the cloud copy survives.',
      'Hence 3 copies, >= 2 media kinds, 1 offsite: the rule is satisfied, and the cloud copy is the one that saves the year.',
    ] },
    { kind: 'example', title: 'Illustration 7. The optical ladder, spent. A teacher has 2.1 GB of photographs to archive on CDs (700 MB each). How many CDs, exactly? And how many CDs would one 4.7 GB DVD replace?', steps: [
      'Take the CD\'s capacity as printed: $700$ MB decimal.',
      'So, the archive: $2{,}100 / 700 = 3$ CDs, dividing exactly.',
      'Now, the DVD: $4.7$ GB $= 4{,}700$ MB, and $4{,}700 / 700 = 6.71$ CDs.',
      'And, a Blu-ray at $25$ GB would hold $25{,}000 / 700 \\approx 35.7$ CDs - the ladder is steep.',
      'Hence 3 CDs for the archive; one DVD replaces about 6.71 CDs - and one Blu-ray, thirty-five of them.',
    ] },
    { kind: 'algorithm', title: 'The monthly 3-2-1 drill', lines: [
      { code: 'plug in the external HDD and copy the changed folders', note: 'backup 1: the fast local copy, on a second medium' },
      { code: 'let the cloud sync app finish, then open its web view', note: 'backup 2: the offsite copy - watching it finish is the habit' },
      { code: 'spot-check one random file from EACH backup', note: 'an untested backup is a hope, not a plan' },
      { code: 'count: 3 copies? >= 2 media kinds? 1 offsite?', note: 'the audit takes ten seconds once the counts are habit' },
      { code: 'eject and shelf the HDD; note the date of the drill', note: 'an unplugged drive survives ransomware that arrives at night' },
    ], note: 'Five lines, once a month: this is the entire operational cost of never losing a file to a dead drive.' },
    { kind: 'callout', tone: 'insight', title: 'Note - the rule has grown honest extensions', text: 'The ransomware era added digits to the rule - and the extensions deserve naming honestly as extensions, not replacements. **3-2-1-1-0** keeps the original triple and adds one immutable copy - storage ransomware cannot rewrite, such as a finalised optical disc or a locked snapshot - plus zero restore errors, meaning every backup has actually been tested. **4-3-2** raises the counts for organisations: four copies, three media, two offsite. The family is endorsed by CISA/US-CERT guidance in the United States and echoed in NIST publications, but the 1990s-vintage 3-2-1 remains the baseline every extension stands on. Learn the triple first, and the extensions read like amendments - which is what they are.' },
    { kind: 'formula', name: 'The 3-2-1 rule', latex: '\\text{copies} \\geq 3,\\quad \\text{media kinds} \\geq 2,\\quad \\text{offsite copies} \\geq 1', note: 'Three inequalities, one habit: 3 copies = 1 original + 2 backups; 2 media kinds out of the six-kind census; 1 copy beyond the room\'s reach.' },
    { kind: 'para', text: 'Notice what the rule does NOT say. It does not say "buy a bigger drive" - a second copy on the same disk is not a backup, and the exercise set audits exactly that illusion. It does not say "sync is backup" - a sync that mirrors a deletion the moment it happens has faithfully protected your disaster. And it does not say the cloud alone is enough - the cloud is one medium, one provider, one login between you and your files. Three numbers, honestly counted, beat any single clever arrangement. The exercises will make you count them.' },

    // ================================================================
    // 5. PASSWORDS - THE ENTROPY LADDER
    // ================================================================
    { kind: 'heading', text: 'Passwords: Climbing the Entropy Ladder' },
    { kind: 'para', text: 'Backup protects your files from losing themselves; **passwords** - your secret words for logging in - protect your accounts from being taken. And the strength of a password is not a matter of taste or theatre. It is a number you can compute before you ever type the password, from just two facts: how long it is, and how many symbols you drew from. That number is **entropy**, measured in bits, and it measures the size of the haystack a password-cracker must search: every extra bit doubles the work. One small law prices every password you will ever choose.' },
    { kind: 'callout', tone: 'definition', title: 'Definition - password entropy', text: 'The **entropy** of a password of length $L$, whose characters are chosen freely and uniformly from an alphabet of $N$ symbols, is said to be $E = L \\times \\log_2 N$ **bits**. Symbolically: $E = L \\log_2 N$ - length times the logarithm of the alphabet size. Each bit doubles the search space, so entropy is exactly the count of fair coin-flips whose guessing work your password matches. In five-year-old words: every character hides one more coin-flip from the guesser. A short password hides a few flips. A long one hides a mountain of them. The formula counts the flips.' },
    { kind: 'equation', latex: 'E = L \\times \\log_2 N \\tag{4}', note: 'The entropy law: L characters over an alphabet of N symbols carry L x log2(N) bits. Lowercase English gives N = 26; the full mix a-z, A-Z, 0-9 gives N = 26 + 26 + 10 = 62.' },
    { kind: 'para', text: 'The two alphabets that matter are small enough to memorise. Lowercase English letters: $N = 26$, and $\\log_2 26 \\approx 4.7004$, so each lowercase letter buys about 4.7 bits. The **full mix** - lowercase, capitals and digits, $N = 26 + 26 + 10 = 62$ - gives $\\log_2 62 \\approx 5.9542$, so each mixed character buys about 5.95 bits. Notice the awkward truth hiding in those two logarithms. The ENTIRE benefit of capitals-and-digits is the jump from 4.7004 to 5.9542 bits per character - a mere 1.25 bits - while adding plain letters costs nothing and multiplies the length. Hold that thought; the table will make it unavoidable.' },
    { kind: 'table', caption: 'The entropy ladder, engine-pinned to two decimal places. Read the fourth and sixth rows together, and the lesson of the section is already taught.', head: ['Password shape', 'L', 'N', 'E = L x log2(N)'], rows: [
      ['8 lowercase letters', '8', '26', '37.60 bits'],
      ['8 full-mix characters', '8', '62', '47.63 bits'],
      ['12 lowercase letters', '12', '26', '56.41 bits'],
      ['12 full-mix characters', '12', '62', '71.45 bits'],
      ['16 lowercase letters', '16', '26', '75.21 bits'],
      ['20 lowercase letters', '20', '26', '94.01 bits'],
      ['16 full-mix characters', '16', '62', '95.27 bits'],
    ] },
    { kind: 'derivation', title: 'Sixteen lowercase letters, priced', statement: 'Compute the entropy of a 16-character lowercase password, showing every intermediate. (The engine pins each digit.)', steps: [
      { label: 'Count the alphabet', formula: 'N = 26', explanation: 'Lowercase English letters: twenty-six equally likely symbols per position.' },
      { label: 'Take the logarithm', formula: '\\log_2 26 = 4.7004', explanation: 'Each character therefore carries about 4.7004 bits of choice - $26 \\approx 2^{4.7004}$.' },
      { label: 'Multiply by the length', formula: 'E = 16 \\times 4.7004 = 75.21', explanation: 'Sixteen independent choices multiply the space; to two decimal places, 75.21 bits.' },
      { label: 'Compare honestly', formula: '75.21 > 47.63', explanation: 'An 8-character full-mix password carries only 47.63 bits - the long plain password wins by 27.58 bits.' },
    ], result: 'Hence $E = 16 \\times \\log_2 26 = 75.21$ bits - and this beats the 8-character full-mix password\'s 47.63 bits by 27.58 bits, each bit a doubling of the attacker\'s work.' },
    { kind: 'figure', caption: 'Length beats complexity, drawn. The entropy rows appear as bars, with the 8-full-mix level (47.63 bits) dashed across the chart. The 16-lowercase bar towers over that dashed line. The 20-lowercase bar stands level with the 16-full-mix giant. Four extra plain letters bought what capitals and digits never could.', svg: cf73EntropySvg() },
    { kind: 'callout', tone: 'theorem', title: 'Theorem - length beats complexity', text: 'For the two alphabets in service, **16 lowercase letters (75.21 bits) beat 8 full-mix characters (47.63 bits)**, and 20 lowercase letters (94.01 bits) come within 1.26 bits of 16 full-mix characters (95.27 bits). The reason is in the law: each extra character multiplies the space by $N$, while switching alphabets multiplies it by only $62/26 \\approx 2.4$ once. Symbolically: growing $L$ compounds; growing $N$ is a single step - so grow $L$.' },
    { kind: 'example', title: 'Illustration 8. Compute, to two decimal places, the entropy of (a) an 8-character lowercase password; (b) an 8-character full-mix password; (c) state the gain the mix bought.', steps: [
      'Take the law and the two logarithms: $\\log_2 26 = 4.7004$, $\\log_2 62 = 5.9542$.',
      'So, (a) $E = 8 \\times 4.7004 = 37.60$ bits.',
      'Now, (b) $E = 8 \\times 5.9542 = 47.63$ bits.',
      'And, the gain: $47.63 - 37.60 = 10.03$ bits - about a ten-thousandfold harder search.',
      'Hence 37.60 bits against 47.63 bits: the mix bought 10.03 bits, which four extra lowercase letters (adding $4 \\times 4.7 \\approx 18.8$) would outrun easily.',
    ] },
    { kind: 'example', title: 'Illustration 9. Judge, then defend with numbers: which is stronger - 16 lowercase letters, or 8 full-mix characters? And which of 20 lowercase letters or 16 full-mix characters would you back?', steps: [
      'Take the first pair to the law: $16 \\times \\log_2 26$ against $8 \\times \\log_2 62$.',
      'So, $16 \\times 4.7004 = 75.21$ bits, while $8 \\times 5.9542 = 47.63$ bits - the lowercase password wins by 27.58 bits.',
      'Now, the second pair: $20 \\times 4.7004 = 94.01$ bits against $16 \\times 5.9542 = 95.27$ bits.',
      'And, the verdict: the full-mix password edges it by only 1.26 bits - one doubling - despite four capitals-and-digits\' worth of effort.',
      'Hence back the 16-lowercase over the 8-full-mix without hesitation, and call the 20-versus-16 contest a practical tie - length is the lever that moves the number.',
    ] },
    { kind: 'para', text: 'To feel the scale these bits describe, price the search spaces directly. A 4-digit bank PIN draws from $N = 10$ with $L = 4$: the space is $10^4 = 10{,}000$ secrets, small enough to exhaust by hand on a bad afternoon. An 8-character full-mix password has $62^8 = 218{,}340{,}105{,}584{,}896$ secrets - about 2.18 x 10¹⁴, which is 21.8 billion PIN-spaces deep. Length compounds the drama. $26^{16}$ is about 4.36 x 10²² secrets, and $62^{16}$ about 4.77 x 10²⁸. The table is the entropy ladder again, seen from the attacker\'s side.' },
    { kind: 'table', caption: 'The search spaces behind the entropy rows. Each row is the alphabet raised to the length - the honest haystack an attacker must sift.', head: ['Secret', 'Space', 'In full, or by magnitude'], rows: [
      ['4-digit PIN', '$10^{4}$', '10,000'],
      ['8-char full mix', '$62^{8}$', '218,340,105,584,896 = about 2.18 x 10¹⁴'],
      ['16-char lowercase', '$26^{16}$', 'about 4.36 x 10²²'],
      ['16-char full mix', '$62^{16}$', 'about 4.77 x 10²⁸'],
    ] },
    { kind: 'para', text: 'Scale those spaces into time, and the drama completes without a single new number. A guessing rate that walks through the PIN space before tea still needs a thousand-fold longer for the six-letter password. The sixteen-character spaces - lowercase or mixed - hold out for spans no patient attacker budgets. This is why the entropy table, not the folklore, is the honest guide to choosing secrets: the folklore decorates; the table counts.' },
    { kind: 'callout', tone: 'insight', title: 'Note - what NIST SP 800-63B actually says', text: 'The modern guidance - NIST\'s Special Publication 800-63B on digital identity - is calmer than the password folklore you grew up with, and worth stating honestly. User-chosen passwords must be at least **8** characters. Systems should **allow at least 64**, so that passphrases - long, memorable strings of ordinary words, like a silly sentence you made up - work. Forced composition rules ("one capital, one digit, one symbol") and scheduled rotation without a breach are to be dropped, because they push users into predictable patterns and trivial re-spellings. Add the habits the standard encourages: no reuse across sites, screening against known-breached passwords, and a second factor. The full text of password mathematics rides the **Cryptography** book; the habit-level guidance is this paragraph.' },
    { kind: 'para', text: 'Three habits fall out of the mathematics and the guidance together. **The reuse domino**: one leak on one site opens every site sharing that password, because attackers try known credential pairs everywhere within hours - so unique passwords per site are arithmetic self-defence, not perfectionism. **The password manager** - a little helper that remembers one strong master passphrase and generates a long random password for every site. That is precisely the length-over-cleverness the theorem prescribes. **Two-factor authentication (2FA/MFA)** - something you know plus something you have, like a code from a device or a hardware key - so a stolen password alone no longer opens the door. None of the three is optional in 2026; all three are cheaper than one afternoon of account recovery.' },
    { kind: 'formula', name: 'The entropy law', latex: 'E = L \\log_2 N', note: 'Length times log-base-2 of the alphabet: 8 lowercase = 37.60 bits, 16 lowercase = 75.21, 16 full-mix = 95.27. Length compounds; the alphabet is a one-time step.' },

    // ================================================================
    // 6. ENCRYPTION AND DECRYPTION
    // ================================================================
    { kind: 'heading', text: 'Encryption and Decryption' },
    { kind: 'para', text: 'You have measured the space, backed it up, and locked its doors with passwords. One protecting idea is left - the one that guards data even when it travels, or when the drive itself is stolen: **encryption**. The concept is exactly three words big, and every examination in this subject asks it in exactly these three words. Encryption turns readable **plaintext** into scrambled **ciphertext** using a **key**. Decryption is the reverse journey: ciphertext back to plaintext, with the key. Without the key, the ciphertext is noise. With it, the original returns - like a diary only the key-holder can read. That asymmetry is the entire invention.' },
    { kind: 'callout', tone: 'definition', title: 'Definition - encryption, plaintext, ciphertext, key', text: '**Encryption** is said to be the transformation of readable **plaintext** into scrambled **ciphertext** by an algorithm together with a **key** - a secret that selects the transformation; **decryption** is the inverse transformation, recovering the plaintext from the ciphertext using the key. Symbolically: plaintext $\\xrightarrow{\\ \\text{encrypt, key}\\ }$ ciphertext $\\xrightarrow{\\ \\text{decrypt, key}\\ }$ plaintext - same key pair on the classical journey, and the ciphertext between them is unreadable noise to anyone without it. In five-year-old words: it is a diary with a lock. Snap the lock shut - that is encrypting. Open it with the little key - that is decrypting. Anyone may carry the locked diary around. Only the key-holder may read it.' },
    { kind: 'para', text: 'The picture worth keeping is the padlock. Anyone can snap a padlock shut - that is encryption, a public operation - but only the key-holder can open it. You use this daily without ceremony. The **padlock icon in the browser\'s address bar** means the connection runs HTTPS - encrypted transport: the page data travels as ciphertext that only your browser and the server can read. The cafe\'s Wi-Fi eavesdropper sees nothing but noise. And modern phones ship with **full-disk encryption**: the entire storage is ciphertext on the drive, decrypted as you use it, so a stolen phone yields its photographs to no one without the unlock. Note the division of labour honestly. HTTPS protects the road. Full-disk protects the room. Neither protects a password you type into a phishing page.' },
    { kind: 'example', title: 'Illustration 10. Name the roles: (a) the message "marks out on Friday" before any change; (b) the same message after the algorithm and key have done their work; (c) the secret that undoes the change; (d) what the browser padlock tells you; (e) what full-disk encryption protects.', steps: [
      'Take the vocabulary one role at a time.',
      'So, (a) is the **plaintext** - readable, the original.',
      'Now, (b) is the **ciphertext** - the scrambled form that travels or rests.',
      'And, (c) is the **key** - the secret selecting the transformation; with it, decryption returns the plaintext.',
      'Then, (d): the padlock says the transport is HTTPS - encrypted in transit; it vouches for the road, not the recipient\'s honesty.',
      'Hence (e): full-disk encryption protects data at rest - a stolen device holds ciphertext, useless without the unlock.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'Note - we open the door, then stop at it', text: 'How do the algorithms themselves work? That story - the mathematics of keys, the public-key idea behind HTTPS, certificate authorities, and the cryptanalysis that tests it all - is the province of the **Cryptography** book on this shelf, with the attack-side theory in **Cybersecurity**. This lesson needs only the vocabulary and the habits: name plaintext, ciphertext and key; know what the padlock does and does not promise; then let the specialists\' books take the mathematics from here.' },

    // ================================================================
    // 7. VIRUSES, THE MALWARE UMBRELLA AND THE SCANNER
    // ================================================================
    { kind: 'heading', text: 'Sick Software: the Malware Umbrella and the Scanner' },
    { kind: 'para', text: 'The threats named so far - the drive failure, the thief, the ransomware note - come from the world. The last family is software itself: **malware**, any program written to do harm. Its six-member census is the vocabulary every examination expects. The umbrella term matters. "Virus" is what everyone says, and it is only one member of the family - the way "Hoover" is one brand of vacuum. Learn the six one-liners, and identification questions answer themselves.' },
    { kind: 'callout', tone: 'definition', title: 'Definition - malware', text: '**Malware** is said to be any software deliberately written to cause harm - and its working census has **6 members**: the **virus**, which attaches to files and replicates when you run the host; the **worm**, which self-spreads over networks needing no click; the **trojan**, which masquerades as something useful until run; the **ransomware**, which encrypts your files and demands payment; the **spyware**, which watches you silently; and the **adware**, which pushes advertisements at you. Symbolically: malware = the umbrella; the six members are its spokes. In five-year-old words: malware is the sick-software family, and there are six cousins. One hides in your files. One crawls the wires alone. One wears a gift costume at your door. One locks your toys and demands pocket money. One hides and watches. One shouts adverts all day.' },
    { kind: 'table', caption: 'The malware census, one honest line each, with the tie-ins this chapter has already built. The trojan and ransomware rows carry the connections to 7.2 and to the 3-2-1 rule.', head: ['Member', 'The one-line duty', 'The remembered tie-in'], rows: [
      ['Virus', 'attaches to files, replicates when the host runs', 'the hitchhiker - needs you'],
      ['Worm', 'self-spreads over networks, no click needed', 'the traveller - needs nobody'],
      ['Trojan', 'masquerades as something useful until run', 'the 7.2 double-extension trick, invoice.pdf.exe'],
      ['Ransomware', 'encrypts your files, demands payment', 'the reason the 3-2-1 rule has an offsite clause'],
      ['Spyware', 'watches silently - keystrokes, habits, data', 'the observer - the passive footprint\'s ugly cousin'],
      ['Adware', 'pushes ads, hijacks the browsing day', 'the nuisance - rarely alone'],
    ] },
    { kind: 'figure', caption: 'The malware census in six panels: virus, worm, trojan, ransomware, spyware, adware - one line each. The trojan panel carries the invoice.pdf.exe strip from lesson 7.2. The ransomware panel names its answer: the 3-2-1 rule. The bottom strip is the scanner\'s two-part watch - signature scanning plus behaviour watching, with definitions kept updated.', svg: cf73MalwareSvg() },
    { kind: 'example', title: 'Illustration 11. Sort the six witnesses into the family: (a) a program that arrives as a game and, once run, encrypts every document with a payment demand; (b) a program that e-mails itself to every address in your contact list; (c) a keylogger quietly reporting your keystrokes; (d) a document macro that infects other documents when opened; (e) a toolbar that floods the browser with pop-ups; (f) a "free antivirus" that is itself the infection.', steps: [
      'Take each witness to the census, one line at a time.',
      'So, (a) arrives disguised (a trojan\'s delivery) but its payload encrypts and demands payment: **ransomware** - the exam answer names the payload.',
      'Now, (b) self-spreads over the network by e-mail: **worm**, no click needed by the next victim.',
      'And, (c) watches keystrokes silently: **spyware**.',
      'Then, (d) attaches to documents and replicates when the host runs: **virus** - the original member.',
      'And, (e) pushes advertisements: **adware**; while (f) masquerades as something useful until run: **trojan**.',
      'Hence the run: ransomware, worm, spyware, virus, adware, trojan - six witnesses, six members, none repeated.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'Caution - the double extension is still wearing a mask', text: 'Lesson 7.2 met the file invoice.pdf.exe. It showed how the display hides the final extension, dressing an executable as a harmless PDF. That disguise is the trojan\'s favourite suit, and no amount of storage arithmetic protects against clicking it. The habit-level defence is the one 7.2 taught (make extensions visible, read the LAST dot) plus this lesson\'s census knowledge: a file that arrives unasked, wearing a mask, is a trojan until proven otherwise. Strangers at the door work exactly this way.' },
    { kind: 'para', text: 'The **antivirus** - the standing scanner that guards your machine - is the standing answer, and its method is honestly two-part. **Signature scanning** compares files against a dictionary of known-malware byte patterns - fast and precise, but blind to anything not yet in the dictionary. That is why the definitions must be updated continuously. **Behaviour watching** monitors what running programs actually do - a document editor suddenly encrypting thousands of files is suspicious whatever its bytes say - and this half catches the new arrivals the signatures have not met. Keep both halves honest: an antivirus with stale definitions is a museum, and one that watches nothing behavioural misses the novel worm. The full threat theory - evasion, zero-days, the economics of the attacker - belongs to the **Cybersecurity** book. The census plus the two-part scanner is this lesson\'s share.' },

    // ================================================================
    // 8. YOUR DIGITAL FOOTPRINT
    // ================================================================
    { kind: 'heading', text: 'Your Digital Footprint' },
    { kind: 'para', text: 'The last item to manage is not a file or a drive - it is you. Everything you do with a connected machine leaves traces, like footprints on a sandy beach. The sum of those traces is your **digital footprint**: the record of your online life that others can find, buy or infer. The census is small and sharp. An **active footprint** is what you deliberately post - the photograph, the comment, the review. A **passive footprint** is data collected about you - browsing logs, cookies, location history - gathered as a by-product of your moving around the network. You chose the first; the second chose you. Both persist longer than your interest in them, which is the whole reason this section exists.' },
    { kind: 'callout', tone: 'definition', title: 'Definition - digital footprint', text: 'A **digital footprint** is said to be the total trail of data a person leaves through the use of digital services - of two kinds: the **active** footprint, content deliberately published by the person, and the **passive** footprint, data collected about the person as a by-product of their activity. Symbolically: footprint = active (what you post) + passive (what is logged about you) - and both halves outlive the moment that made them. In five-year-old words: some marks you make on purpose, like a sandcastle. Some marks just happen, like the trail your shoes leave behind you. The internet writes both down - and the tide washes them away far more slowly than you would like.' },
    { kind: 'para', text: 'For example, sort four everyday witnesses into the two kinds:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) the photograph you upload and caption - **active**; you published it on purpose;',
      '(ii) the cookie a shopping site leaves in your browser to remember - and profile - you - **passive**; collected, not chosen;',
      '(iii) the review you write of a hotel - **active**; deliberate publication under your name;',
      '(iv) the browsing logs your Internet provider keeps about your traffic - **passive**; the by-product you never see.',
    ] },
    { kind: 'para', text: 'The management of the footprint is a four-item census, and every item is a habit rather than a purchase. **Strong, unique passwords** - the entropy section\'s arithmetic, applied per site so one leak is one leak. **Think before posting** - the active half of the footprint is the half you control at the moment of posting and at no moment after; the internet\'s memory outlasts your regret. **Review your privacy settings** - the defaults of every service are set for the service, not for you; the half-hour audit is the cheapest privacy you will ever buy. **Log out of shared machines** - a browser left logged in on a library or lab computer hands the next user your active life. Four habits, recitable in one breath - which is exactly how examinations ask for them.' },
    { kind: 'para', text: 'One more honesty note, because this chapter cannot close without it: **cloud storage**. The cloud earns its place in the media census - it is the 3-2-1 rule\'s easiest offsite clause, and for convenience it has no rival. But say the other half plainly: your cloud files live on someone else\'s machines, under someone else\'s terms of service, reachable with your password alone (see the reuse domino) and read-able by whoever compels the provider. That is not a reason to refuse the cloud; it is a reason to give it one copy of the data, not the only copy - and to know that the deep story of how data actually crosses the network to reach it belongs to the **Computer Networks** book on this shelf.' },
    { kind: 'callout', tone: 'insight', title: 'Note - the footprint is a notebook, not a verdict', text: 'It is easy to hear "digital footprint" as an accusation. Hear it instead as a notebook of choices: some pages you wrote, and some pages were written about you. The notebook can be audited and partly amended. The active half answers to your judgement before you post. The passive half answers to the settings you audit and the services you allow. Manage both halves, and the footprint becomes what a footprint should be - evidence that you walked somewhere, not a cage you built by accident.' },

    // ================================================================
    // 9. CLOSING
    // ================================================================
    { kind: 'heading', text: 'What You Now Carry Forward' },
    { kind: 'para', text: 'Take stock, because this closes the chapter and the craft it taught. You can now arrange a digital space worth navigating - subject folders, ISO dates, padded versions. You can measure it in both honest ladders - binary KiB to TiB on rungs of $1{,}024$, decimal kB to TB on rungs of $1{,}000$ - and convert between them with one division ($1$ TB $= 931.32$ GiB, gap $92.68$ GiB; the gap ladder 2.34 to 9.05 percent). You can protect it with the 3-2-1 rule, audited clause by clause. You can lock its doors with passwords priced by $E = L \\times \\log_2 N$ and guided by NIST\'s 8-and-64. You can name encryption\'s three words - plaintext, ciphertext, key. You can classify the six-member malware census and the two-part scanner that watches it. And you can audit the footprint you leave, active and passive, with four habits. What this lesson deliberately did NOT do is walk through the doors it named. **Operating Systems** owns the file-system machinery. **Computer Networks** owns the cloud\'s transport. **Cryptography** owns the mathematics of keys. **Cybersecurity** owns the full threat theory. This lesson pinned the vocabulary to each door. The rest of your shelf walks through them.' },
    { kind: 'callout', tone: 'exam', title: 'Where this lesson is examined', text: 'Banking and SSC computer-awareness sections take this material as rapid-fire memory units and security one-liners: the storage ladder (1 GB = 1,073,741,824 bytes; 1 TB = 1,024 GB), the full forms (kibibyte, plaintext, ciphertext), the virus-versus-worm-versus-trojan distinctions, and what the HTTPS padlock means. CBSE classes IX-X, in the Computer Applications 165 syllabus\'s "basics of IT" ground, ask for the security toolkit in exactly this lesson\'s vocabulary - virus scanners, encryption tools, backup habits and safe browsing practice. Cambridge 9618-style asks extend it to judgement: recommending storage media for a scenario, or justifying a password policy with numbers. Every item in the exercise sets below marked exam-style is OUR OWN composition in the style of these papers - never a quotation from any real paper.' },
    { kind: 'terms', items: [
      { term: 'backup', def: 'an extra copy of important data, kept safe so that a dying original costs you nothing; a copy living on the very same device does not count as one.' },
      { term: '3-2-1 rule', def: 'the backup baseline: at least 3 copies of important data (1 original + 2 backups) on at least 2 different kinds of media with at least 1 copy offsite.' },
      { term: 'offsite', def: 'stored away from the room the other copies share - out of the reach of fire, theft and ransomware; the clause that saves the year.' },
      { term: 'storage unit', def: 'a named quantity of bytes: the binary family (KiB, MiB, GiB, TiB - rungs x 1,024) or the decimal family (kB, MB, GB, TB - rungs x 1,000).' },
      { term: 'kibibyte', def: 'the binary kilo: 1 KiB = 2¹⁰ = 1,024 bytes; the IEC 1998 name that frees kB to mean exactly 1,000.' },
      { term: 'mebibyte', def: 'the binary mega: 1 MiB = 2²⁰ = 1,048,576 bytes.' },
      { term: 'gibibyte', def: 'the binary giga: 1 GiB = 2³⁰ = 1,073,741,824 bytes - the unit your operating system actually reports.' },
      { term: 'tebibyte', def: 'the binary tera: 1 TiB = 2⁴⁰ = 1,099,511,627,776 bytes.' },
      { term: 'gigabyte', def: 'in the decimal ladder, 1 GB = 10⁹ = 1,000,000,000 bytes, the drive-label reading; in older books, the binary 2³⁰ reading - read the context.' },
      { term: 'entropy', def: 'the guessing work of a password in bits: E = L x log2(N) for length L over an alphabet of N symbols; every bit doubles the search.' },
      { term: 'passphrase', def: 'a long, memorable string of ordinary words - the length-first answer to the entropy law; NIST\'s 64-character allowance exists to permit it.' },
      { term: 'two-factor authentication', def: 'login that demands something you know plus something you have, so a stolen password alone no longer opens the door; also called multi-factor authentication (MFA).' },
      { term: 'encryption', def: 'the transformation of readable plaintext into scrambled ciphertext by an algorithm with a key; decryption is the inverse journey with the key.' },
      { term: 'plaintext', def: 'the readable original - the message before encryption.' },
      { term: 'ciphertext', def: 'the scrambled form - what travels and what rests when encryption is doing its work.' },
      { term: 'malware', def: 'any software written to do harm; the six-member census: virus, worm, trojan, ransomware, spyware, adware.' },
      { term: 'virus', def: 'malware that attaches to files and replicates when the host program runs - the hitchhiker that needs you.' },
      { term: 'worm', def: 'malware that self-spreads over networks with no click needed - the traveller.' },
      { term: 'trojan', def: 'malware masquerading as something useful until run - the mask, favourite suit of the double extension.' },
      { term: 'ransomware', def: 'malware that encrypts your files and demands payment - the reason the 3-2-1 rule has an offsite clause.' },
      { term: 'spyware', def: 'malware that watches silently - keystrokes, habits, data - reporting as it goes.' },
      { term: 'adware', def: 'malware that pushes advertisements at you and hijacks the browsing day - the nuisance, rarely alone.' },
      { term: 'antivirus', def: 'the standing scanner: signature scanning against a dictionary of known malware plus behaviour watching for novel moves - keep the definitions updated.' },
      { term: 'digital footprint', def: 'the trail of data your connected life leaves: the active footprint you deliberately post plus the passive footprint collected about you.' },
    ] },

    // ================================================================
    // QUIZ
    // ================================================================
    { kind: 'quiz', title: 'Check yourself before you move on', items: [
      { q: 'A drive is sold as 1 TB. In binary units, what does the operating system report (to two decimal places)?',
        options: ['1,000.00 GiB', '1,024.00 GiB', '931.32 GiB', '92.68 GiB'],
        answer: 2,
        explain: 'The honest conversion divides the label\'s bytes by the binary rung: 10¹² / 2³⁰ = 931.32 GiB. So Option C is right. Option A fails because it relabels the decimal trillion in binary clothes without dividing - 1,000 belongs to the kB family, not the GiB count. Option B fails because 1,024.00 GiB is a full tebibyte, and the drive holds 10¹² bytes, not 2⁴⁰ of them. Option D fails because 92.68 GiB is the SIZE OF THE GAP - the shortfall against a tebibyte - not the capacity itself.' },
      { q: 'In the 3-2-1 backup rule, what exactly does the 1 require?',
        options: ['One password protecting every backup', 'One scan of the backups each month', 'One copy of the data in total', 'One copy kept offsite, away from the others'],
        answer: 3,
        explain: 'The 1 is the offsite clause: at least one copy must live away from the room the others share, beyond the reach of fire, theft and ransomware - Option D. Option A fails because a password guards access, not location. No password saves a drive from a house fire. Option B fails because scanning is good hygiene, but the rule counts copies, media kinds and location - a monthly scan is not one of its three numbers. Option C fails dangerously: one copy in total means NO backup at all, since the rule demands 3 copies - the 1 original plus 2 backups.' },
      { q: 'By the entropy law E = L x log2(N), which of these passwords is the strongest?',
        options: ['16 lowercase letters', '8 full-mix characters (a-z, A-Z, 0-9)', '8 lowercase letters', '12 lowercase letters'],
        answer: 0,
        explain: 'Compute each one: 16 lowercase = 16 x 4.7004 = 75.21 bits; 8 full-mix = 8 x 5.9542 = 47.63 bits; 8 lowercase = 37.60 bits; 12 lowercase = 56.41 bits. Option A wins. Option B fails because its capitals and digits add only 10.03 bits over the 8-lowercase baseline - nowhere near the 75.21 bits on offer. Option C fails because at 37.60 bits it is the weakest of the four. Option D fails because 12 lowercase reaches only 56.41 bits - length beats complexity, and sixteen plain letters outrank every eight-character trick.' },
      { q: 'A colleague opens an attachment named invoice.pdf.exe. Hours later, every file on the machine is scrambled, and a payment demand appears. Which member of the malware census has struck?',
        options: ['Virus', 'Worm', 'Spyware', 'Adware', 'Ransomware'],
        answer: 4,
        explain: 'The payload names the culprit: files encrypted and payment demanded is ransomware - Option E. (The delivery wore a trojan\'s disguise - the lesson 7.2 double extension - but the exam answer names the payload.) Option A fails because a virus attaches to files and replicates when the host runs. It does not hold data hostage for money. Option B fails because a worm self-spreads over networks with no click needed, and this attack needed the click. Option C fails because spyware watches silently and wants to stay unnoticed. Option D fails because adware pushes advertisements, not payment demands.' },
      { q: 'In the binary ladder, 1 MiB equals how many bytes?',
        options: ['1,000,000', '1,048,576', '1,024', '1,073,741,824', '1,099,511,627,776'],
        answer: 1,
        explain: 'One mebibyte is the second binary rung: 1 MiB = 2²⁰ = 1,048,576 bytes - Option B. Option A fails because 1,000,000 is the decimal megabyte of drive-label country. Option C fails because 1,024 is a kibibyte, one rung below. Option D fails because 1,073,741,824 is a gibibyte, 2³⁰, one rung above. Option E fails because 1,099,511,627,776 is a tebibyte, 2⁴⁰, two rungs above. The ladder climbs by 1,024 a step, and the mebibyte is the second step.' },
    ] },

    // ================================================================
    // EXERCISES
    // ================================================================
    { kind: 'exercises', title: 'Exercise Set 7.3', sets: [
      {
        level: 'L1',
        questions: [
          { q: 'Convert within the binary ladder: (a) 1 KiB into bytes; (b) 1 GiB into MiB; (c) 512 KiB into bytes; (d) 2 GiB into KiB.',
            solution: [
              'Take every rung as $\\times 1{,}024$ and climb or descend as asked.',
              'So, (a) $1$ KiB $= 2^{10} = 1{,}024$ B.',
              'Now, (b) $1$ GiB $= 1{,}024$ MiB - the same factor between any two neighbouring rungs.',
              'And, (c) $512$ KiB $= 512 \\times 1{,}024 = 524{,}288$ B.',
              'Then, (d) $2$ GiB $= 2 \\times 1{,}024$ MiB $= 2{,}048 \\times 1{,}024 = 2{,}097{,}152$ KiB.',
              'Hence (a) 1,024 B; (b) 1,024 MiB; (c) 524,288 B; (d) 2,097,152 KiB - four conversions, one multiplier.',
            ],
            answer: '(a) 1,024 B; (b) 1,024 MiB; (c) 524,288 B; (d) 2,097,152 KiB' },
          { q: 'State the optical ladder - the single-layer capacities of CD, DVD and Blu-ray - then compute how many CDs are needed to hold 2.1 GB exactly.',
            solution: [
              'Take the ladder as printed on the boxes: CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB.',
              'So, work in one family: $2.1$ GB $= 2{,}100$ MB, both decimal.',
              'Now, divide: $2{,}100 / 700 = 3$, exactly.',
              'Hence CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB - and 2.1 GB needs 3 CDs.',
            ],
            answer: 'CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB; 2.1 GB needs 3 CDs' },
          { q: 'Name the six kinds of backup media in the census, one line each, and say which one is offsite by nature.',
            solution: [
              'Take the census from the media table: internal SSD/HDD, external HDD, USB flash drive, optical disc, NAS, cloud.',
              'So, line them up: the internal drive (which IS the original, never its own backup), the external HDD, the pocket flash drive, the write-once optical disc, the network-attached storage box, and the cloud.',
              'Now, the offsite question: only the cloud copy lives away from your buildings by default - an optical disc in another house also qualifies, if you carry it there.',
              'Hence the six: internal SSD/HDD, external HDD, USB flash, optical, NAS, cloud - and the cloud is offsite by nature.',
            ],
            answer: 'internal SSD/HDD, external HDD, USB flash drive, optical disc, NAS, cloud; the cloud copy is offsite by nature' },
          { q: 'Match the malware member to its one-line duty: (a) self-spreads over networks; (b) masquerades as something useful; (c) encrypts files and demands payment; (d) attaches to files and replicates when run; (e) watches you silently; (f) pushes ads at you.',
            solution: [
              'Take the census one line at a time and read the verb.',
              'So, (a) spreading with no click needed is the worm, and (b) the useful-looking mask is the trojan.',
              'Now, (c) encryption for payment is the ransomware, and (d) hitchhiking on files is the virus.',
              'And, (e) silent watching is the spyware, while (f) the advertising flood is the adware.',
              'Hence (a) worm, (b) trojan, (c) ransomware, (d) virus, (e) spyware, (f) adware.',
            ],
            answer: '(a) worm, (b) trojan, (c) ransomware, (d) virus, (e) spyware, (f) adware' },
          { q: 'Encryption terminology: name (a) the readable original of a message; (b) its scrambled form; (c) the secret that converts between them; (d) what the browser padlock tells you.',
            solution: [
              'Take the three-word vocabulary and the padlock.',
              'So, (a) the readable original is the plaintext, and (b) the scrambled form is the ciphertext.',
              'Now, (c) the secret selecting the transformation is the key - with it, decryption returns the plaintext.',
              'And, (d) the padlock says the connection runs HTTPS: encrypted transport - it vouches for the road, not for the recipient\'s honesty.',
              'Hence plaintext, ciphertext, key - and the padlock means encrypted transport.',
            ],
            answer: 'plaintext; ciphertext; key; the padlock means encrypted transport (HTTPS)' },
        ],
      },
      {
        level: 'L2',
        questions: [
          { q: 'A drive is sold as 500 GB. (a) How many GiB does the operating system report (two decimal places)? (b) What is the shortfall against 500 GiB?',
            solution: [
              'Take the label at its word: $500$ GB $= 500 \\times 10^{9} = 5 \\times 10^{11}$ bytes.',
              'So, divide by the binary rung: $5 \\times 10^{11} / 2^{30} = 465.66$ GiB.',
              'Now, the shortfall against the naive $500$ GiB: $500 - 465.66 = 34.34$ GiB.',
              'Hence the OS reports 465.66 GiB and the shortfall is 34.34 GiB - the honest division, not theft.',
            ],
            answer: '465.66 GiB reported; shortfall 34.34 GiB',
            figures: [{ caption: 'The 500 GB marketing audit: the decimal label means 5 x 10¹¹ bytes; dividing by 2³⁰ gives the 465.66 GiB the OS reports; the shortfall against 500 GiB is 34.34 GiB.', svg: cf73Audit500Svg() }] },
          { q: 'Compute the entropy, to two decimal places, of (a) a 10-character lowercase password; (b) a 20-character full-mix password (a-z, A-Z, 0-9).',
            solution: [
              'Take the law $E = L \\times \\log_2 N$ and the two logarithms: $\\log_2 26 = 4.7004$, $\\log_2 62 = 5.9542$.',
              'So, (a) $E = 10 \\times 4.7004 = 47.00$ bits.',
              'Now, (b) $E = 20 \\times 5.9542 = 119.08$ bits.',
              'Hence the 10-character lowercase password carries 47.00 bits and the 20-character full-mix password 119.08 bits.',
            ],
            answer: '47.00 bits; 119.08 bits',
            figures: [{ caption: 'The entropy board: E = 10 x log2(26) = 47.00 bits and E = 20 x log2(62) = 119.08 bits, with the linearity check - doubling the length doubles the bits.', svg: cf73EntropyBoardSvg() }] },
          { q: 'A student keeps the original photo collection on the laptop SSD, plus a copy in a folder named backup on the same SSD - and nothing else. Audit the arrangement against the 3-2-1 rule: which numbers fail, and why?',
            solution: [
              'Take the three clauses as a checklist and count honestly.',
              'So, copies: the original plus one folder copy $= 2$, not 3 - and the second copy dies with the very drive it pretends to back up.',
              'Now, media kinds: both copies live on the one SSD $= 1$ medium, not 2.',
              'And, offsite: nothing has left the machine, let alone the room - 0, not 1.',
              'Hence all three numbers fail: 2 copies on 1 medium with 0 offsite; the fix is an external HDD (the second medium) plus one cloud copy (the offsite 1).',
            ],
            answer: 'all three fail: 2 copies, 1 medium, 0 offsite',
            figures: [{ caption: 'The folder-copy illusion audited. Two copies on one SSD fail all three numbers - the verdict board crosses out 3, 2 and 1, and the fix strip adds the external HDD and the cloud copy.', svg: cf73IllusionSvg() }] },
          { q: 'Convert 4,194,304 KiB up the binary ladder into MiB and then GiB; then state what the same digits, read as kilobytes, give in decimal gigabytes.',
            solution: [
              'Take the binary ladder: each climb divides by $1{,}024$.',
              'So, $4{,}194{,}304 / 1{,}024 = 4{,}096$ MiB.',
              'Now, climb again: $4{,}096 / 1{,}024 = 4$ GiB.',
              'And, the decimal reading: $4{,}194{,}304$ kB $= 4{,}194{,}304 / 10^{6} = 4.19$ GB.',
              'Hence 4,194,304 KiB = 4,096 MiB = 4 GiB, and the decimal reading of the same digits is 4.19 GB.',
            ],
            answer: '4,096 MiB; 4 GiB; 4.19 GB',
            figures: [{ caption: 'The conversion ladder: 4,194,304 KiB divided by 1,024 twice reaches 4 GiB, while the same digits read decimally give 4.19 GB - both ladders honest, name the one you climbed.', svg: cf73ConvertSvg() }] },
          { q: 'The search-space gap. (a) How many secrets does a 4-digit PIN offer? (b) How many does an 8-character full-mix password offer? (c) How many does a 6-letter lowercase password offer? (d) How many times harder is the full-mix password than the PIN to exhaust?',
            solution: [
              'Take the spaces as alphabet-to-the-length.',
              'So, (a) the PIN: $10^{4} = 10{,}000$ secrets.',
              'Now, (b) the full mix: $62^{8} = 218{,}340{,}105{,}584{,}896$ secrets.',
              'And, (c) six lowercase letters: $26^{6} = 308{,}915{,}776$ secrets - twenty-one million PIN-spaces, yet far beneath the mix.',
              'Then, (d) the ratio: $218{,}340{,}105{,}584{,}896 / 10{,}000 \\approx 2.18 \\times 10^{10}$.',
              'Hence the PIN offers 10,000 secrets, the 6-letter lowercase password 308,915,776, and the full-mix password 218,340,105,584,896 - about 2.18 x 10¹⁰ times harder than the PIN to exhaust.',
            ],
            answer: '10,000; 218,340,105,584,896; 308,915,776; about 2.18 x 10¹⁰ times harder' },
        ],
      },
      {
        level: 'L3',
        questions: [
          { q: 'Exam-style: A drive is sold as 2 TB. (a) How many GiB does the operating system report (two decimal places)? (b) What is the shortfall against 2,048 GiB? (c) State the gap-ladder percentages this illustrates.',
            solution: [
              'Take the label: $2$ TB $= 2 \\times 10^{12}$ bytes.',
              'So, (a) divide by the binary rung: $2 \\times 10^{12} / 2^{30} = 1{,}862.65$ GiB.',
              'Now, (b) the shortfall: $2{,}048 - 1{,}862.65 = 185.35$ GiB.',
              'And, (c) the giga rung gap is 6.87% and the tera rung gap 9.05% - the ladder kB 2.34%, MB 4.63%, GB 6.87%, TB 9.05%.',
              'Hence the 2 TB drive reports 1,862.65 GiB, short by 185.35 GiB against 2,048 GiB - the gap ladder at work.',
            ],
            answer: '1,862.65 GiB reported; shortfall 185.35 GiB',
            figures: [{ caption: 'The 2 TB marketing audit: 2 x 10¹² bytes divide by 2³⁰ to 1,862.65 GiB, a shortfall of 185.35 GiB against 2,048 - and the gap ladder 2.34, 4.63, 6.87, 9.05 percent climbing beneath it.', svg: cf73Audit2TbSvg() }] },
          { q: 'Exam-style: Rank these four passwords by entropy, showing each value to two decimal places: 8 full-mix characters, 12 lowercase letters, 12 full-mix characters, 16 lowercase letters. State the headline the ranking demonstrates.',
            solution: [
              'Take each to the law with $\\log_2 26 = 4.7004$ and $\\log_2 62 = 5.9542$.',
              'So, 8 full-mix: $8 \\times 5.9542 = 47.63$ bits; 12 lowercase: $12 \\times 4.7004 = 56.41$ bits.',
              'Now, 12 full-mix: $12 \\times 5.9542 = 71.45$ bits; 16 lowercase: $16 \\times 4.7004 = 75.21$ bits.',
              'And, order them: $47.63 < 56.41 < 71.45 < 75.21$.',
              'Hence 8 full-mix 47.63 < 12 lowercase 56.41 < 12 full-mix 71.45 < 16 lowercase 75.21 bits - the headline: length beats complexity, the 16-lowercase password outranking every 12-character trick.',
            ],
            answer: '47.63 < 56.41 < 71.45 < 75.21; 16 lowercase is strongest - length beats complexity' },
          { q: 'Exam-style: Ransomware sweeps a student flat and encrypts every machine and drive in the room. The arrangement was: laptop SSD original, an external HDD backup in the same room, and a cloud copy. (a) What survives? (b) Which number in the 3-2-1 rule saved the data?',
            solution: [
              'Take the disaster\'s reach: ransomware encrypts every drive it can touch in the room - the laptop SSD and the external HDD both fall.',
              'So, (a) the cloud copy, on someone else\'s machines far away, survives untouched.',
              'Now, (b) name the saviour: the 1 in 3-2-1 - the offsite clause - is what the attack could not reach.',
              'And, note the arithmetic: 3 copies meant the disaster never met a sole survivor, but only the offsite 1 outlived it.',
              'Hence the cloud copy survives and restores everything; the offsite 1 saved the year.',
            ],
            answer: 'the cloud copy survives; the offsite 1 saved the data' },
          { q: 'Version hygiene: (a) In what order does a computer list report-v1.docx, report-v10.docx and report-v2.docx? (b) Give the zero-padded fix. (c) Explain why 2026-11-29 sorts after 2026-03-15 as strings.',
            solution: [
              'Take the naive string sort, character by character.',
              'So, (a) the listing runs report-v1, report-v10, report-v2 - the \'1\' of v10 beats the \'2\' of v2, a lie about time.',
              'Now, (b) pad the counter: report-v01, report-v02, report-v10 sorts exactly as the numbers do.',
              'And, (c) the ISO dates agree on the year, then compare month strings - \'03\' before \'11\' - so November\'s file sorts after March\'s, which is chronologically true; year precedes month precedes day, so the string sort is the calendar sort.',
              'Hence the honest order is report-v1, report-v10, report-v2; the fix is v01, v02, v10; and ISO dates sort truly because year precedes month precedes day.',
            ],
            answer: 'naive order: report-v1, report-v10, report-v2; fix: v01, v02, v10; ISO dates sort chronologically because year precedes month precedes day' },
          { q: 'The digital footprint: classify each witness as active or passive - (a) a photograph you post; (b) the cookies a site leaves on your machine; (c) a review you write; (d) the browsing logs your provider keeps - and recite the four-item privacy hygiene census.',
            solution: [
              'Take the dividing question: did you deliberately publish it (active), or was it collected about you (passive)?',
              'So, (a) you posted it - active; and (c) you wrote it - active.',
              'Now, (b) the site left them - passive; and (d) the provider kept them - passive.',
              'And, the census: strong unique passwords, think before posting, review privacy settings, log out of shared machines.',
              'Hence (a) and (c) are active, (b) and (d) are passive - and the hygiene census runs strong unique passwords, think before posting, review privacy settings, log out of shared machines.',
            ],
            answer: '(a) and (c) active; (b) and (d) passive; census: strong unique passwords, think before posting, review privacy settings, log out of shared machines' },
        ],
      },
    ] },
  ],
}

/* part-cf7R - lesson 7.R 'Unit 7 Completion Review' (the chapter-closing review).
   Harvest numbers carried VERBATIM from the three content seats (7.1-7.3);
   the review invents no numbers, it restates the chapter at bench speed
   (its two new worked instances - the 20-B RLE run and the 250 GB drive
   audit - are derived by the same pinned formulas in v-cf7R.ts).
   Helpers prefixed cf7R so the four chapter parts never collide. */

/* palette (vivid set; never blue/indigo) */
const cf7RC = {
  struct: '#2563eb', ink: '#1e293b', mid: '#64748b', teal: '#059669',
  tealInk: '#334155', conn: '#d97706', accent: '#7c3aed', warn: '#dc2626',
  panelA: '#e2e8f0', panelB: '#e2e8f0', faint: '#94a3b8', white: '#ffffff',
  paper: '#ffffff',
}
const cf7RF = 'ui-sans-serif, system-ui, sans-serif'

/* ---------- SVG fragment helpers (all geometry computed) ---------- */
function cf7REsc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
function cf7RT(x: number, y: number, s: string, size: number, fill: string, anchor: string, weight = '400'): string {
  return `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${cf7RF}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${cf7REsc(s)}</text>`
}
function cf7RBox(x: number, y: number, w: number, h: number, fill: string, stroke: string, rx = 8): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`
}
function cf7RLine(x1: number, y1: number, x2: number, y2: number, stroke: string, w = 1.5): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"/>`
}
function cf7RArrow(x1: number, y1: number, x2: number, y2: number, stroke: string): string {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const h = 7
  const p1x = x2 - h * Math.cos(a - 0.45), p1y = y2 - h * Math.sin(a - 0.45)
  const p2x = x2 - h * Math.cos(a + 0.45), p2y = y2 - h * Math.sin(a + 0.45)
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="2"/>` +
    `<polygon points="${x2},${y2} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${stroke}"/>`
}

/* ---------- FIG A (body): THE CHAPTER MAP - three lesson panels + cross-links ---------- */
function cf7RMapSvg(): string {
  const W = 960, H = 660
  const panels = [
    {
      x: 24, head: '7.1  Files, Folders, Desktop', hf: cf7RC.panelA, hs: cf7RC.conn, hi: cf7RC.accent, ns: cf7RC.conn,
      nodes: [
        ['the file abstraction:', 'bytes + metadata (name,', 'size, times, type, perms)'],
        ['folders nest into ONE', 'tree: /home/mira pins', '5 files, 6 folders'],
        ['paths: absolute from /,', 'relative from the CWD,', 'the .. walk (2 ups)'],
        ['naming: CP/M 8.3 (1974)', '-> VFAT 255 (1995) ->', 'MAX_PATH 260 today'],
        ['history: Star 1981 ->', 'Lisa 1983 -> Mac 1984', '-> Windows 1.0 1985'],
      ],
    },
    {
      x: 346, head: '7.2  Formats, the Contracts', hf: cf7RC.faint, hs: cf7RC.teal, hi: cf7RC.tealInk, ns: cf7RC.teal,
      nodes: [
        ['the extension: a label,', 'NOT a guarantee - bytes', 'are the truth'],
        ['the census: 8 families,', '37 extensions, images', 'the largest at 7'],
        ['text vs binary; lossy', 'vs lossless; ZIP is', 'LOSSLESS, always'],
        ['the witnesses: RLE 12 ->', '3 (4:1, 75%); bitmap', '6,220,800 B = 5.93 MiB'],
        ['magic numbers: PNG 89 50', '4E 47, JPEG FF D8 FF,', 'PDF 25 50 44 46, ZIP 50 4B'],
      ],
    },
    {
      x: 668, head: '7.3  Managing, Protecting', hf: cf7RC.panelB, hs: cf7RC.struct, hi: cf7RC.ink, ns: cf7RC.struct,
      nodes: [
        ['the ladder, both systems:', 'KiB x 1024 vs kB x 1000;', '1 TB shows 931.32 GiB'],
        ['the gap ladder 2.34 /', '4.63 / 6.87 / 9.05% -', 'nobody stole anything'],
        ['backup: 3-2-1 (1 original', '+ 2 backups, 2 media,', '1 offsite; 6 media kinds)'],
        ['passwords: E = L x log2 N', '- length beats complexity', '(75.21 vs 47.63 bits)'],
        ['encryption, the malware 6', '(virus, worm, trojan,', 'ransom, spy, ad), footprint'],
      ],
    },
  ]
  const HEAD_Y = 58, HEAD_H = 42, NODE_Y0 = 124, NODE_H = 60, NODE_GAP = 10, PW = 268
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Chapter map of unit 7: three lesson panels - file management with the tree and paths, file formats with the extension census and magic numbers, managing and protecting with the storage ladder and 3-2-1 backup - joined by cross-links into the completion review bar at the bottom.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${cf7RC.paper}"/>`
  s += cf7RT(W / 2, 30, 'THE CHAPTER MAP: FILES AND YOUR DIGITAL SPACE', 17, cf7RC.ink, 'middle', '700')
  s += cf7RT(W / 2, 50, 'the teaching chain: the tree (7.1) -> the contracts (7.2) -> the protection (7.3) -> the review (7.R)', 11.5, cf7RC.tealInk, 'middle')
  panels.forEach((p) => {
    s += cf7RBox(p.x, HEAD_Y, PW, HEAD_H, p.hf, p.hs)
    s += cf7RT(p.x + PW / 2, HEAD_Y + 26, p.head, 13.5, p.hi, 'middle', '700')
    p.nodes.forEach((lines, i) => {
      const ny = NODE_Y0 + i * (NODE_H + NODE_GAP)
      s += cf7RBox(p.x + 6, ny, PW - 12, NODE_H, cf7RC.white, p.ns, 6)
      lines.forEach((ln, j) => { s += cf7RT(p.x + PW / 2, ny + 21 + j * 15, ln, 11, cf7RC.ink, 'middle') })
    })
  })
  /* the cross-links between panels */
  s += cf7RArrow(294, 300, 344, 300, cf7RC.accent)
  s += cf7RT(319, 288, 'naming', 10, cf7RC.accent, 'middle', '700')
  s += cf7RArrow(294, 380, 344, 380, cf7RC.accent)
  s += cf7RT(319, 368, 'unveils', 10, cf7RC.accent, 'middle', '700')
  s += cf7RArrow(616, 300, 666, 300, cf7RC.tealInk)
  s += cf7RT(641, 288, 'PK bytes', 10, cf7RC.tealInk, 'middle', '700')
  s += cf7RArrow(616, 380, 666, 380, cf7RC.tealInk)
  s += cf7RT(641, 368, 'priced', 10, cf7RC.tealInk, 'middle', '700')
  /* the named cross-link callouts, drawn inside the gutters without overlapping panels */
  const nodeBot = NODE_Y0 + 4 * (NODE_H + NODE_GAP) + NODE_H
  panels.forEach((p) => { s += cf7RArrow(p.x + PW / 2, nodeBot + 4, p.x + PW / 2, 566, cf7RC.teal) })
  s += cf7RBox(24, 570, 912, 70, cf7RC.panelB, cf7RC.ink)
  s += cf7RT(480, 596, '7.R  UNIT 7 COMPLETION REVIEW', 14.5, cf7RC.ink, 'middle', '700')
  s += cf7RT(480, 618, 'the census re-run -> the trap board -> the key-families drill -> the bench of fifteen -> the closing map', 12, cf7RC.tealInk, 'middle')
  s += '</svg>'
  return s
}

/* ---------- FIG B (body): THE EXAM TRAP BOARD - four classic traps, one repair each ---------- */
function cf7RTrapSvg(): string {
  const W = 960, H = 620
  const traps = [
    {
      x: 20, y: 84, name: 'TRAP 1: THE 1000-VS-1024 GAP',
      t1: ['the box says 1 TB, the', 'system shows 931.32 GiB'],
      t2: ['500 GB shows 465.66;', 'the gap ladder 2.34 / 4.63', '/', '6.87 / 9.05% grows with', 'the rung'],
      fix: ['REPAIR: drive makers count', 'decimally (10¹²), software', 'counts binary (2³⁰)'],
    },
    {
      x: 500, y: 84, name: 'TRAP 2: THE HIDDEN EXTENSION',
      t1: ['Windows hides known', 'extensions by default:'],
      t2: ['invoice.pdf.exe displays', 'as invoice.pdf - a trojan', 'wearing a document costume'],
      fix: ['REPAIR: show extensions,', 'read the LAST dot, trust', 'the bytes, not the label'],
    },
    {
      x: 20, y: 356, name: 'TRAP 3: V10 BEFORE V2',
      t1: ['lexicographic sort runs', 'v1, v10, v2, v9 - the', 'character 1 < character 2'],
      t2: ['string order is not', 'number order'],
      fix: ['REPAIR: zero-pad (v09 <', 'v10) or ISO dates (10 chars,', 'sort as strings)'],
    },
    {
      x: 500, y: 356, name: 'TRAP 4: THE LOSSY-ZIP MYTH',
      t1: ['many think zipping a photo', 'loses detail, like JPEG does'],
      t2: ['ZIP is LOSSLESS - every', 'bit returns on extract;', 'only JPEG/MP3 discard'],
      fix: ['REPAIR: archives and text', 'need lossless; JPEG is for', 'photos, at a price'],
    },
  ]
  const CW = 440, CH = 250
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The exam trap board: four panels - the 1000 versus 1024 storage gap, the hidden double extension trick, the version-sort trap where v10 precedes v2, and the lossy-zip misconception - each with its repair.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${cf7RC.paper}"/>`
  s += cf7RT(W / 2, 30, 'THE EXAM TRAP BOARD: FOUR CLASSIC TRAPS, FOUR REPAIRS', 16, cf7RC.ink, 'middle', '700')
  s += cf7RT(W / 2, 52, 'every wrong option in this chapter\'s examinations grows from one of these four', 11.5, cf7RC.tealInk, 'middle')
  traps.forEach((t, i) => {
    const stroke = i % 2 === 0 ? cf7RC.warn : cf7RC.conn
    s += cf7RBox(t.x, t.y, CW, CH, cf7RC.white, stroke, 10)
    s += cf7RBox(t.x, t.y, CW, 34, cf7RC.panelA, stroke, 10)
    s += cf7RT(t.x + CW / 2, t.y + 23, t.name, 13, cf7RC.warn, 'middle', '700')
    let ty = t.y + 58
    t.t1.forEach((ln) => { s += cf7RT(t.x + 24, ty, ln, 11.5, cf7RC.ink, 'start'); ty += 16 })
    ty += 6
    t.t2.filter((ln) => ln !== '/').forEach((ln) => { s += cf7RT(t.x + 24, ty, ln, 11.5, cf7RC.ink, 'start'); ty += 16 })
    s += cf7RLine(t.x + 20, t.y + CH - 58, t.x + CW - 20, t.y + CH - 58, stroke, 1)
    s += cf7RT(t.x + 24, t.y + CH - 38, t.fix[0], 11.5, cf7RC.tealInk, 'start', '700')
    s += cf7RT(t.x + 24, t.y + CH - 20, t.fix[1] + ' ' + (t.fix[2] ?? ''), 11.5, cf7RC.tealInk, 'start')
  })
  s += '</svg>'
  return s
}

/* ---------- FIG C (body): THE NIGHT-BEFORE LADDER - the unit census as one strip ---------- */
function cf7RLadderSvg(): string {
  const W = 960, H = 560
  const rungs = [
    ['FILE', 'bytes + metadata', '7.1'],
    ['FOLDER', 'the tree, one root', '7.1'],
    ['PATH', 'absolute vs relative', '7.1'],
    ['EXTENSION', 'the label contract', '7.2'],
    ['FORMAT', '8 families, 37 exts', '7.2'],
    ['COMPRESSION', 'lossless vs lossy', '7.2'],
    ['STORAGE UNIT', '1024 vs 1000', '7.3'],
    ['BACKUP', 'the 3-2-1 rule', '7.3'],
    ['PASSWORD', 'E = L x log2 N', '7.3'],
    ['MALWARE', 'the census of six', '7.3'],
    ['FOOTPRINT', 'active vs passive', '7.3'],
  ]
  const COLS = 4, BW = 214, BH = 62, GX = 18, GY = 22, X0 = (W - (COLS * BW + (COLS - 1) * GX)) / 2, Y0 = 92
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The night-before ladder: eleven revision chips in reading order - file, folder, path, extension, format, compression, storage unit, backup, password, malware, footprint - each with its one-line fact and owning lesson.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${cf7RC.paper}"/>`
  s += cf7RT(W / 2, 30, 'THE NIGHT-BEFORE LADDER: THE WHOLE UNIT IN ONE STRIP', 16, cf7RC.ink, 'middle', '700')
  s += cf7RT(W / 2, 52, 'eleven chips, reading order left to right - if any chip is dark, its lesson is tonight\'s revision', 11.5, cf7RC.tealInk, 'middle')
  rungs.forEach((r, i) => {
    const col = i % COLS, row = Math.floor(i / COLS)
    const bx = X0 + col * (BW + GX), by = Y0 + row * (BH + GY)
    const lesson = r[2]
    const stroke = lesson === '7.1' ? cf7RC.conn : (lesson === '7.2' ? cf7RC.teal : cf7RC.struct)
    const chipFill = lesson === '7.1' ? cf7RC.panelA : (lesson === '7.2' ? cf7RC.faint : cf7RC.panelB)
    s += cf7RBox(bx, by, BW, BH, chipFill, stroke, 8)
    s += cf7RT(bx + 12, by + 24, `${i + 1}. ${r[0]}`, 13, lesson === '7.2' ? cf7RC.tealInk : (lesson === '7.1' ? cf7RC.accent : cf7RC.ink), 'start', '700')
    s += cf7RT(bx + 12, by + 44, r[1], 10.5, cf7RC.ink, 'start')
    s += cf7RT(bx + BW - 12, by + 24, r[2], 10.5, stroke, 'end', '700')
    if (col < COLS - 1 && i < rungs.length - 1) s += cf7RArrow(bx + BW + 2, by + BH / 2, bx + BW + GX - 2, by + BH / 2, stroke)
  })
  s += cf7RT(W / 2, 536, 'count the chips: 3 from 7.1 + 3 from 7.2 + 5 from 7.3 = 11 - every census of the unit, one line each', 11.5, cf7RC.tealInk, 'middle')
  s += '</svg>'
  return s
}

/* ---------- solution figure S1: the recap path-walk on the pinned tree ---------- */
function cf7RPathSvg(): string {
  const W = 760, H = 320
  const chain = [
    { t: 'start', l: '/home/.../school', sub: 'the CWD' },
    { t: '..', l: 'pop school', sub: 'up one rung' },
    { t: '..', l: 'pop Documents', sub: 'up a second rung' },
    { t: 'Music', l: 'push Music', sub: 'down into the folder' },
    { t: 'song.mp3', l: '/home/mira/Music/song.mp3', sub: 'the file, absolute' },
  ]
  const CW = 140, GAP = 10, X0 = 14, Y = 88, CH = 84
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Path walk: resolving dot dot slash Music slash song dot mp3 from /home/mira/Documents/school - pop school, pop Documents, arrive at /home/mira, push Music, reach the file.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${cf7RC.paper}"/>`
  s += cf7RT(W / 2, 28, 'THE 2-UP WALK, RE-RUN ON THE PINNED TREE', 14, cf7RC.ink, 'middle', '700')
  s += cf7RT(W / 2, 48, 'relative path ../../Music/song.mp3 from /home/mira/Documents/school', 11, cf7RC.tealInk, 'middle')
  chain.forEach((c, i) => {
    const cx = X0 + i * (CW + GAP)
    const fill = i === 0 ? cf7RC.panelA : (i === 4 ? cf7RC.faint : cf7RC.white)
    const stroke = i === 4 ? cf7RC.teal : cf7RC.conn
    s += cf7RBox(cx, Y, CW, CH, fill, stroke, 6)
    s += cf7RT(cx + CW / 2, Y + 26, c.t, 13, i === 4 ? cf7RC.tealInk : cf7RC.accent, 'middle', '700')
    s += cf7RT(cx + CW / 2, Y + 48, c.l, 9, cf7RC.ink, 'middle')
    s += cf7RT(cx + CW / 2, Y + 66, c.sub, 9, cf7RC.tealInk, 'middle')
    if (i < 4) s += cf7RArrow(cx + CW + 1, Y + CH / 2, cx + CW + GAP - 1, Y + CH / 2, cf7RC.accent)
  })
  s += cf7RT(W / 2, 224, 'check: two .. moves = two pops; /home/mira is reached BEFORE Music is pushed', 11, cf7RC.ink, 'middle')
  s += cf7RT(W / 2, 248, 'and the full circle: ../../Documents/school/data.csv from the same CWD returns to its own folder', 10.5, cf7RC.tealInk, 'middle')
  s += '</svg>'
  return s
}

/* ---------- solution figure S2: the sniff-and-classify board ---------- */
function cf7RSniffSvg(): string {
  const W = 760, H = 350
  const rows = [
    { hex: '89 50 4E 47 0D 0A 1A 0A', fmt: 'PNG', fam: 'images (7 exts)', comp: 'lossless' },
    { hex: 'FF D8 FF', fmt: 'JPEG', fam: 'images (7 exts)', comp: 'lossy' },
    { hex: '25 50 44 46', fmt: 'PDF', fam: 'documents (5 exts)', comp: 'container' },
    { hex: '50 4B 03 04', fmt: 'ZIP', fam: 'archives (5 exts)', comp: 'lossless' },
  ]
  const Y0 = 96, RH = 52
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Sniff and classify board: four byte signatures - PNG 89 50 4E 47, JPEG FF D8 FF, PDF 25 50 44 46, ZIP 50 4B 03 04 - each mapped to its format, family and compression class.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${cf7RC.paper}"/>`
  s += cf7RT(W / 2, 28, 'SNIFF BYTES -> NAME FORMAT -> CLASSIFY', 14, cf7RC.ink, 'middle', '700')
  s += cf7RT(W / 2, 48, 'the signature column is what file-type checkers and antivirus actually read', 11, cf7RC.tealInk, 'middle')
  const heads = ['the first bytes', 'the format', 'the family', 'the class']
  const xs = [24, 340, 470, 640]
  heads.forEach((h, i) => { s += cf7RT(xs[i], 78, h, 11, cf7RC.accent, 'start', '700') })
  rows.forEach((r, i) => {
    const ry = Y0 + i * RH
    s += cf7RBox(16, ry, 728, RH - 10, i % 2 === 0 ? cf7RC.white : cf7RC.faint, cf7RC.teal, 6)
    s += cf7RT(xs[0], ry + 30, r.hex, 11.5, cf7RC.ink, 'start', '600')
    s += cf7RT(xs[1] + 8, ry + 30, r.fmt, 12, cf7RC.accent, 'start', '700')
    s += cf7RT(xs[2] + 8, ry + 30, r.fam, 10.5, cf7RC.ink, 'start')
    s += cf7RT(xs[3] + 8, ry + 30, r.comp, 10.5, cf7RC.tealInk, 'start')
  })
  s += cf7RT(W / 2, 326, 'and six office extensions (.docx .xlsx .pptx .odt .ods .odp) all sniff 50 4B - ZIP packages', 11, cf7RC.ink, 'middle')
  s += '</svg>'
  return s
}

/* ---------- solution figure S3: the 3-2-1 + storage audit combined diagram ---------- */
function cf7RBackupSvg(): string {
  const W = 760, H = 360
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Backup audit diagram: three copies - laptop SSD original, external HDD backup, cloud backup offsite - checked against the 3-2-1 rule: three copies, two media kinds, one offsite; with the optical ladder CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB alongside.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${cf7RC.paper}"/>`
  s += cf7RT(W / 2, 28, 'THE 3-2-1 AUDIT: THREE COPIES, TWO MEDIA, ONE OFFSITE', 13.5, cf7RC.ink, 'middle', '700')
  /* the house outline: the in-room drives live inside it */
  s += cf7RBox(40, 60, 400, 190, cf7RC.white, cf7RC.conn, 10)
  s += cf7RT(240, 84, 'the desk (one room - fire and ransomware reach it)', 10.5, cf7RC.conn, 'middle', '700')
  /* three copy nodes */
  const nodes = [
    { x: 58, y: 106, l1: 'COPY 1 (original)', l2: 'laptop SSD', fill: cf7RC.panelA },
    { x: 252, y: 106, l1: 'COPY 2 (backup)', l2: 'external HDD', fill: cf7RC.panelA },
  ]
  nodes.forEach((n) => {
    s += cf7RBox(n.x, n.y, 150, 56, n.fill, cf7RC.conn, 6)
    s += cf7RT(n.x + 75, n.y + 24, n.l1, 11, cf7RC.accent, 'middle', '700')
    s += cf7RT(n.x + 75, n.y + 42, n.l2, 10.5, cf7RC.ink, 'middle')
  })
  s += cf7RArrow(214, 134, 246, 134, cf7RC.teal)
  s += cf7RT(230, 152, 'copy', 9.5, cf7RC.tealInk, 'middle')
  /* the offsite node outside the house */
  s += cf7RBox(500, 106, 220, 56, cf7RC.faint, cf7RC.teal, 6)
  s += cf7RT(610, 130, 'COPY 3 (backup, OFFSITE)', 11, cf7RC.tealInk, 'middle', '700')
  s += cf7RT(610, 148, 'cloud storage', 10.5, cf7RC.ink, 'middle')
  s += cf7RArrow(444, 134, 494, 134, cf7RC.teal)
  s += cf7RT(469, 152, 'copy', 9.5, cf7RC.tealInk, 'middle')
  /* the verdict bar */
  s += cf7RBox(40, 182, 400, 56, cf7RC.panelB, cf7RC.struct, 6)
  s += cf7RT(240, 204, 'media kinds used: SSD + HDD + cloud = 3 >= 2', 11, cf7RC.ink, 'middle', '700')
  s += cf7RT(240, 224, 'offsite copies: 1 - the cloud node outside the room', 11, cf7RC.ink, 'middle')
  /* the optical ladder strip */
  const optical = [
    { name: 'CD', cap: '700 MB' },
    { name: 'DVD', cap: '4.7 GB' },
    { name: 'Blu-ray', cap: '25 GB' },
  ]
  s += cf7RT(W / 2, 292, 'the optical ladder, one line each:', 11, cf7RC.accent, 'middle', '700')
  optical.forEach((o, i) => {
    const bx = 60 + i * 230
    s += cf7RBox(bx, 306, 200, 40, cf7RC.white, cf7RC.conn, 6)
    s += cf7RT(bx + 100, 323, o.name, 11.5, cf7RC.accent, 'middle', '700')
    s += cf7RT(bx + 100, 339, o.cap, 10.5, cf7RC.ink, 'middle')
    if (i < 2) s += cf7RArrow(bx + 202, 326, bx + 228, 326, cf7RC.accent)
  })
  s += '</svg>'
  return s
}

/* ---------- solution figure S4: the entropy computation board ---------- */
function cf7REntropySvg(): string {
  const W = 760, H = 330
  const rows = [
    { who: '8 lowercase', L: 8, N: 26, bits: '37.60' },
    { who: '8 full-mix', L: 8, N: 62, bits: '47.63' },
    { who: '16 lowercase', L: 16, N: 26, bits: '75.21' },
    { who: '16 full-mix', L: 16, N: 62, bits: '95.27' },
  ]
  const Y0 = 106, RH = 44
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Entropy computation board: the law E = L times log base 2 of N applied to four pinned rows - 8 lowercase 37.60 bits, 8 full-mix 47.63, 16 lowercase 75.21, 16 full-mix 95.27 - with length beating complexity highlighted.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${cf7RC.paper}"/>`
  s += cf7RT(W / 2, 28, 'THE LAW AT WORK: E = L x log2(N)', 14, cf7RC.ink, 'middle', '700')
  s += cf7RT(W / 2, 50, 'L characters over an alphabet of N symbols: multiply, do not add', 11, cf7RC.tealInk, 'middle')
  const heads = ['the password', 'L', 'N', 'E (bits)']
  const xs = [60, 300, 380, 470]
  heads.forEach((h, i) => { s += cf7RT(xs[i], 84, h, 11, cf7RC.accent, 'start', '700') })
  rows.forEach((r, i) => {
    const ry = Y0 + i * RH
    const hot = r.who === '16 lowercase'
    s += cf7RBox(30, ry, 700, RH - 8, hot ? cf7RC.panelB : (i % 2 === 0 ? cf7RC.white : cf7RC.faint), hot ? cf7RC.struct : cf7RC.teal, 6)
    s += cf7RT(xs[0], ry + 27, r.who, 11.5, cf7RC.ink, 'start', '600')
    s += cf7RT(xs[1], ry + 27, `${r.L}`, 11.5, cf7RC.ink, 'start')
    s += cf7RT(xs[2], ry + 27, `${r.N}`, 11.5, cf7RC.ink, 'start')
    s += cf7RT(xs[3], ry + 27, r.bits, 12.5, hot ? cf7RC.accent : cf7RC.tealInk, 'start', '700')
  })
  s += cf7RT(W / 2, 296, 'length beats complexity: 16 lowercase (75.21) beats 8 full-mix (47.63)', 11.5, cf7RC.accent, 'middle', '700')
  s += cf7RT(W / 2, 316, 'and 20 lowercase reaches 94.01 - one breath short of 16 full-mix at 95.27', 10.5, cf7RC.ink, 'middle')
  s += '</svg>'
  return s
}

/* ---------- solution figure S5: the version-sort trap board ---------- */
function cf7RSortSvg(): string {
  const W = 760, H = 300
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Version sort trap board: string order runs v1, v10, v2, v9 because character 1 sorts before character 2; the zero-padded repair runs v01, v02, v09, v10 in honest numeric order.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${cf7RC.paper}"/>`
  s += cf7RT(W / 2, 28, 'THE VERSION-SORT TRAP, SIDE BY SIDE', 14, cf7RC.ink, 'middle', '700')
  /* left panel: the trap */
  s += cf7RBox(24, 56, 350, 170, cf7RC.white, cf7RC.warn, 10)
  s += cf7RT(199, 82, 'STRING ORDER (the trap)', 12, cf7RC.warn, 'middle', '700')
  const trapOrder = ['v1', 'v10', 'v2', 'v9']
  trapOrder.forEach((v, i) => {
    const bx = 64 + (i % 2) * 160, by = 100 + Math.floor(i / 2) * 56
    s += cf7RBox(bx, by, 120, 40, cf7RC.panelA, cf7RC.warn, 6)
    s += cf7RT(bx + 60, by + 26, v, 15, cf7RC.warn, 'middle', '700')
  })
  s += cf7RT(199, 216, 'character 1 (0x31) < character 2 (0x32)', 10.5, cf7RC.ink, 'middle')
  /* right panel: the repair */
  s += cf7RBox(386, 56, 350, 170, cf7RC.white, cf7RC.struct, 10)
  s += cf7RT(561, 82, 'ZERO-PADDED (the repair)', 12, cf7RC.ink, 'middle', '700')
  const fixOrder = ['v01', 'v02', 'v09', 'v10']
  fixOrder.forEach((v, i) => {
    const bx = 426 + (i % 2) * 160, by = 100 + Math.floor(i / 2) * 56
    s += cf7RBox(bx, by, 120, 40, cf7RC.panelB, cf7RC.struct, 6)
    s += cf7RT(bx + 60, by + 26, v, 15, cf7RC.ink, 'middle', '700')
  })
  s += cf7RT(561, 216, 'equal widths sort as numbers do', 10.5, cf7RC.ink, 'middle')
  s += cf7RArrow(376, 141, 384, 141, cf7RC.accent)
  s += cf7RT(W / 2, 262, 'or date-stamp instead: 2026-11-09 < 2026-11-10 < 2026-11-29 - 10 characters, chronological as strings', 11, cf7RC.tealInk, 'middle')
  s += '</svg>'
  return s
}

/* ---------- solution figure S6: the RLE arithmetic board ---------- */
function cf7RRleSvg(): string {
  const W = 760, H = 330
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Run-length encoding board: twelve A's compress to the pair 12A, ratio 4 to 1, saving 75 percent; the failure case ABABABAB doubles to sixteen bytes; and a new run of twenty B's compresses to 20B, ratio 6.67 to 1, saving 85 percent.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${cf7RC.paper}"/>`
  s += cf7RT(W / 2, 28, 'RLE: THE WIN, THE FAILURE, THE NEW RUN', 14, cf7RC.ink, 'middle', '700')
  /* the win */
  s += cf7RBox(24, 56, 712, 74, cf7RC.white, cf7RC.struct, 8)
  s += cf7RT(48, 82, 'AAAAAAAAAAAA (12 bytes)', 12, cf7RC.ink, 'start', '600')
  s += cf7RArrow(320, 77, 380, 77, cf7RC.accent)
  s += cf7RT(400, 82, 'the pair 12A (3 bytes)', 12, cf7RC.ink, 'start', '600')
  s += cf7RT(48, 116, 'ratio 12 / 3 = 4:1 - saving 9 of 12 bytes = 75%', 11.5, cf7RC.tealInk, 'start', '700')
  /* the failure */
  s += cf7RBox(24, 142, 712, 74, cf7RC.white, cf7RC.warn, 8)
  s += cf7RT(48, 168, 'ABABABAB (8 bytes)', 12, cf7RC.ink, 'start', '600')
  s += cf7RArrow(320, 163, 380, 163, cf7RC.warn)
  s += cf7RT(400, 168, '1A1B1A1B1A1B1A1B (16 bytes)', 12, cf7RC.ink, 'start', '600')
  s += cf7RT(48, 202, 'no runs to name: 16 / 8 = a 2x EXPANSION - compression is a bet, not a law', 11.5, cf7RC.warn, 'start', '700')
  /* the new run */
  s += cf7RBox(24, 228, 712, 74, cf7RC.faint, cf7RC.teal, 8)
  s += cf7RT(48, 254, 'BBBBBBBBBBBBBBBBBBBB (20 bytes)', 12, cf7RC.ink, 'start', '600')
  s += cf7RArrow(360, 249, 420, 249, cf7RC.teal)
  s += cf7RT(440, 254, 'the pair 20B (3 bytes)', 12, cf7RC.ink, 'start', '600')
  s += cf7RT(48, 288, 'ratio 20 / 3 = 6.67:1 - saving 17 of 20 bytes = 85% (the review\'s new run)', 11.5, cf7RC.tealInk, 'start', '700')
  s += '</svg>'
  return s
}

export const lesson7R: Lesson = {
  id: 'cf-unit-7-completion-review',
  number: '7.R',
  title: 'Unit 7 Completion Review',
  concepts: [
    'the chapter in one map: the tree, the contracts, the protection - three lessons, one teaching chain',
    'the census re-run: the 5-file 6-folder tree, the 8-family 37-extension format census, the 6-member malware census',
    'the honest re-checks: the RLE witness 12 to 3 at 4:1, the 6,220,800-byte bitmap, the 931.32 GiB drive, the entropy rows',
    'the trap board: 1000 versus 1024, the hidden double extension, v10 before v2, the lossy-zip myth',
    'the key-families drill: hear the clue, reach for the family, quote the witness',
    'the mixed bench: fifteen exam-style questions across all three lessons',
    'the doorsteps recap: what chapter 7 deliberately left closed',
  ],
  objectives: [
    'By the end of this lesson you can draw the chapter\'s one map from memory - 7.1\'s tree and paths, 7.2\'s extension census and magic numbers, 7.3\'s storage ladder and protections.',
    'By the end of this lesson you can say the chapter\'s engine-pinned censuses cold: the 5 files and 6 folders of /home/mira, the 8 families and 37 extensions, the 6 media kinds and the 6 malware members.',
    'By the end of this lesson you can re-work the chapter\'s arithmetic witnesses with your own pencil: the RLE ratio 4:1 and its 2x failure, the 5.93 MiB bitmap, the 931.32 GiB marketing gap, and the entropy ladder 37.60 to 95.27 bits.',
    'By the end of this lesson you can spot the four classic traps on sight - 1000 versus 1024, the hidden extension, the version sort, the lossy-zip myth - and say the repair for each.',
    'By the end of this lesson you can sit the mixed bench: fifteen questions across all three lessons, at least three of them honest exam-style asks.',
  ],
  prerequisites: [
    'cf-file-management-files-folders-and-the-desktop-metaphor',
    'cf-file-formats-the-extension-contracts',
    'cf-managing-and-protecting-your-digital-space',
  ],
  sources: ['cs-cf-web-ground-ch07'],
  blocks: [
    // ---------- the opening ----------
    { kind: 'para', text: 'Three lessons ago this chapter owned nothing but a working machine and one honest question. Where do your files LIVE? What are they really? And how do you keep them yours? Lesson 7.1, \'File Management: Files, Folders and the Desktop Metaphor\', answered from the bench side. It gave you the file as a named sequence of bytes plus its metadata, folders nesting into one tree, paths absolute and relative, the desktop metaphor\'s dated ladder from Xerox Star 1981 to Windows 1.0 1985, and the naming instincts from CP/M\'s 8.3 to VFAT\'s 255 and MAX_PATH\'s 260. Lesson 7.2, \'File Formats: the Extension Contracts\', answered from the contents side. The extension is a label and not a guarantee. The census holds 8 families and 37 extensions. Text stands against binary, and lossless against lossy. The RLE witness and the raw bitmap did the arithmetic. And the magic numbers tell the truth whatever the label claims. Lesson 7.3, \'Managing and Protecting Your Digital Space\', answered from the steward side. It gave you the storage ladder in both number systems, the 3-2-1 backup rule, the entropy arithmetic of passwords, encryption\'s plaintext and ciphertext, the malware census of six, and the digital footprint you leave actively and passively. Three lessons plus this review: the chapter ships as $3 + 1 = 4$ seats. This review\'s job is the unit\'s oldest ritual. Put the whole chapter back together in ONE map you can redraw from memory - like a treasure map you can draw again with every X in place. Then USE that map on a mixed bench of fifteen questions. A chapter you cannot use was never learned. Every number below was engine-pinned before this prose was written. The review invents nothing. It restates the chapter at bench speed.' },
    { kind: 'callout', tone: 'definition', title: 'The chapter\'s ground, defined once', text: 'The chapter\'s ground is said to be this: a **file** is a named sequence of bytes the system stores as one unit, wearing **metadata** - name, size, timestamps, type, permissions; a **folder** is a container for files and folders, and nesting builds one **tree** with a single root; an **extension** is the suffix after the final dot, a promise about format the operating system and applications read - a label, never a guarantee, because the **magic number** in the first bytes is the truth a file checker reads. Size is counted in two honest systems - the binary ladder of KiB, MiB, GiB, TiB at $1024$ to a rung, and the decimal ladder of kB, MB, GB, TB at $1000$ - and protection is arithmetic too: $3$ copies on $2$ media with $1$ offsite, and password strength $E = L \\times \\log_2 N$ bits. Symbolically: the chapter catalogues $6$ folders and $5$ files in the pinned tree, $8$ format families holding $37$ extensions, $6$ backup media, $6$ malware members and $7$ entropy rows - and every file you will ever meet sits somewhere on that map. In five-year-old words: picture a tidy toy shelf. Every toy is one file, and its name tag says what it is - that tag is the metadata. Boxes inside boxes build one shelf tree. The dot-label on a box promises what is inside, but the stamp printed on the toy itself never lies - that stamp is the magic number. Big counts are honest in two ways, by 1024s and by 1000s. And keeping treasures safe is arithmetic too: three copies, two kinds of shelf, one copy kept somewhere else entirely.' },

    // ================================================================
    // 1. THE CHAPTER IN ONE TABLE
    // ================================================================
    { kind: 'heading', text: 'One Table for the Whole Chapter' },
    { kind: 'para', text: 'Revision begins with the skeleton, not the flesh. The table below squeezes the whole unit into four rows. Each row holds one lesson\'s one-line big idea. It also holds the two or three hardest facts the recap keeps quoting. Read it as a pre-flight check - like checking your school bag the night before: pencils? books? water bottle? Then cover the right columns with your palm. Read the seat column aloud. Ask yourself what you would say before you look. Whatever you cannot say is tonight\'s reading list. And the section that owns it is never more than a page away.' },
    { kind: 'table', caption: 'The chapter census table: each seat\'s ground, its counted entries, and the witnesses its recap keeps quoting. The counts come from this review\'s own engine, and the orchestrator re-checks the assembled chapter.', head: ['The seat', 'What it owns', 'Catalogued entries', 'The witnesses to quote'], rows: [
      ['7.1 File Management', 'the tree your files live in', '5 files, 6 folders, 3 pinned .. walks, 6 dated beats', '5 components after root; v10 before v2; 260'],
      ['7.2 File Formats', 'the contracts files carry', '8 families, 37 extensions, 7 magic numbers', '12 -> 3 at 4:1; 6,220,800 B = 5.93 MiB'],
      ['7.3 Managing, Protecting', 'the stewardship of digital space', '2 unit systems, 6 media kinds, 6 malware, 7 entropy rows', '1 TB = 931.32 GiB; 75.21 beats 47.63 bits'],
      ['7.R this review', 'the synthesis and the bench', '1 map, 4 traps, 12 drill pairs, 15 questions', 'the census re-run; the key-families drill'],
    ] },
    { kind: 'para', text: 'Notice how the rows hand each other the baton. The tree of 7.1 needs names that sort honestly - that is 7.1\'s naming craft and 7.3\'s workspace discipline. The extensions of 7.2 are what the desktop icons of 7.1 display. And the double-extension trick is how 7.3\'s trojan dresses for work. The compression of 7.2 exists because storage is finite. And 7.3\'s ladder prices that storage in two number systems. The map below draws these joins. Redraw it from memory, and the chapter stops being three lessons. It becomes one instrument.' },
    { kind: 'figure', caption: 'The chapter map (F1): three lesson panels - 7.1\'s tree and paths, 7.2\'s formats and signatures, 7.3\'s ladder and protections - joined by arrows. The cross-links are named in the gutters: 7.1\'s naming craft unveils 7.2\'s extension contracts, and 7.2\'s PK bytes meet 7.3\'s compressed-and-backed-up stewardship. All three feed the review bar at the bottom. Cover the panels. Can you rebuild them from the arrows alone?', svg: cf7RMapSvg() },

    // ================================================================
    // 2. THE CENSUS RE-RUN, LESSON BY LESSON
    // ================================================================
    { kind: 'heading', text: 'The Census Re-Run: One Lesson at a Time' },
    { kind: 'para', text: 'The census re-run is the review\'s spine. One section per lesson. Every entry was engine-pinned by the seat that owns it. When you can fill each table from memory, the chapter is yours. When you cannot, the table\'s left column tells you which lesson to reopen. Read them as a rehearsal, not a reference - call it like a class roll, where every name must get an answer. Cover the right-hand columns with your palm. Ask the left-hand column aloud.' },

    // ---------------- 7.1 recap ----------------
    { kind: 'heading', text: 'Lesson 7.1 Recap: Files, Folders and the Desktop Metaphor' },
    { kind: 'para', text: 'Why does the operating system bother with files at all? Because a machine that can only name raw byte ranges is a library with no shelves. The **file** is the unit the system stores, moves, copies, renames and deletes as ONE thing - a named sequence of bytes plus the **metadata** that describes it. Say the metadata census aloud as a roll call: the name, the size in bytes, the timestamps (created and modified), the type, and the permissions. Five kinds. A file with no metadata would be a rumour, not a file. The name tag is what turns a pile of toys into a tidy shelf. Folders then solve the finding problem. A **folder** (a directory) is a container for files AND other folders. That single permission to nest builds the **tree** - one root, every node with exactly one parent, names unique only within their own folder. The deep machinery of how the system actually stores all this - inodes, allocation, journaling - is \'Operating Systems\' ground on this shelf. 7.1 named it at its doorstep and deliberately did not re-teach it here.' },
    { kind: 'table', caption: 'The pinned /home/mira tree, counted again. Six folders, five files, eleven nodes in all. The school files sit at depth 5 (home, mira, Documents, school, file). The rest sit at depth 4.', head: ['The node', 'Kind', 'Its parent', 'Depth'], rows: [
      ['home', 'folder', 'the root /', '1'],
      ['mira', 'folder', 'home', '2'],
      ['Documents', 'folder', 'mira', '3'],
      ['school', 'folder', 'Documents', '4'],
      ['Pictures', 'folder', 'mira', '3'],
      ['Music', 'folder', 'mira', '3'],
      ['essay.odt, data.csv', 'files (2)', 'school', '5'],
      ['notes.txt', 'file', 'Documents', '4'],
      ['picnic.png', 'file', 'Pictures', '4'],
      ['song.mp3', 'file', 'Music', '4'],
    ] },
    { kind: 'example', title: 'Recap Illustration: count the pinned tree, then walk it.', steps: [
      'Count the folders first, top down: home, mira, Documents, school, Pictures, Music - six folders, whether you draw the tree or list it.',
      'Now, count the files: essay.odt and data.csv in school, notes.txt in Documents, picnic.png in Pictures, song.mp3 in Music - five files.',
      'Check the total the way the engine does: $6 + 5 = 11$ nodes. Every node has exactly one parent except home, whose parent is the root.',
      'Take the depth question: the deepest files are the school pair, at depth $5$ - home, mira, Documents, school, then the file. notes.txt, picnic.png and song.mp3 sit at depth $4$.',
      'Hence the absolute witness: /home/mira/Documents/school/essay.odt - five components after the root, and the fifth is the file itself.',
    ], answer: 'six folders, five files, eleven nodes; the school files deepest at depth 5; the absolute witness carries 5 components after the root.' },
    { kind: 'para', text: 'The path is how you NAME a node of that tree, and the chapter pinned both kinds. An **absolute path** starts from the root, so it starts with the slash: /home/mira/Documents/school/essay.odt, five components after the root. A **relative path** starts from the current working directory - the CWD - so it begins with a name: Documents/notes.txt from /home/mira, or school/essay.odt from /home/mira/Documents. Two special names let a relative path walk UP the tree. The single dot means here. The double dot means the parent. The chapter pinned three resolution walks, and the table below re-runs them. Each one is a push-and-pop discipline the bench below will ask you to perform cold.' },
    { kind: 'table', caption: 'The three pinned resolution walks, run again. Every .. pops one folder off the CWD; every named segment pushes one on. Walk 2 pops twice; walk 3 is the full circle that returns to its own folder.', head: ['From (the CWD)', 'The relative path', 'It lands at'], rows: [
      ['/home/mira/Documents', '../Pictures/picnic.png', '/home/mira/Pictures/picnic.png'],
      ['/home/mira/Documents/school', '../../Music/song.mp3', '/home/mira/Music/song.mp3'],
      ['/home/mira/Documents/school', '../../Documents/school/data.csv', '/home/mira/Documents/school/data.csv (itself)'],
    ] },
    { kind: 'para', text: 'Windows draws the same tree with a different pen: the drive letter and the backslash, as in C:\\Users\\mira\\Documents\\essay.odt. There the drive-plus-colon plays the role the leading slash plays on Linux. And the two families disagree about case in a way examinations love. Windows is case-INSENSITIVE: Essay.ODT and essay.odt are the same file there. Linux is case-SENSITIVE and keeps them as two distinct files. The rule to carry: the SHAPE of the path is a convention of the system. But the tree underneath is the same mathematics everywhere - one root, one parent per node, unique names within one folder.' },
    { kind: 'para', text: 'Naming has a dated history, and the review re-runs it as a ladder because examinations ask it as one. CP/M, in **1974**, ran an 8-character name plus a 3-character type on 8-inch floppies. MS-DOS inherited the convention as the FAT **8.3** limit. VFAT, with **Windows 95** in 1995, lifted names to **255** characters, with spaces and multiple dots allowed - and the LAST dot still starts the extension. Modern systems keep the 255-per-component habit. Windows caps the whole path at **MAX_PATH = 260**: one character for the drive, one for the colon, one for the backslash, 256 for the path itself, and one reserved for the NUL terminator - $1 + 1 + 1 + 256 + 1 = 260$. Nine characters are forbidden in Windows names: the slash, backslash, colon, asterisk, question mark, double quote, less-than, greater-than and the vertical bar. Linux forbids only the slash and the NUL. And the two dot-names, . and .., are reserved everywhere, because they ARE the walk-up vocabulary.' },
    { kind: 'table', caption: 'The naming ladder, climbed again: four dated rungs from the floppy era to the modern path cap, with the forbidden-character census at the foot.', head: ['The year', 'The system', 'The limit it set'], rows: [
      ['1974', 'CP/M on 8-inch floppies', '8-character name + 3-character type'],
      ['1981-1994', 'MS-DOS and the FAT file system', 'the same 8.3 limit, inherited'],
      ['1995', 'VFAT with Windows 95', '255 characters, spaces, multiple dots'],
      ['today', 'modern systems', '255 per component; Windows MAX_PATH 260'],
      ['always', 'the forbidden census', '9 characters in Windows; / and NUL in Linux'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'The version-sort trap - string order is not number order', text: 'Ask a file listing to sort v1, v2, v9 and v10. It sorts them as STRINGS, so the order comes out v1, v10, v2, v9. Why? The character \'1\' (hex 0x31) sorts before the character \'2\' (hex 0x32). The string comparison never notices that 10 is a two-digit number. Letters and numbers sort by different rules - that is the whole trap. The repairs are pinned. **Zero-pad** the counter so every version has equal width - v01, v02, v09, v10 sort honestly. Or **date-stamp** with the ISO form YYYY-MM-DD, ten characters that sort chronologically as strings: 2026-11-09 before 2026-11-10 before 2026-11-29. This trap returns in 7.3\'s workspace craft as the difference between a folder you can navigate months later and one you cannot.' },
    { kind: 'example', title: 'Recap Illustration: the sort repair - one listing, two honest orders.', steps: [
      'Take the unpadded set and sort it as the file system does, string by string: v1, v10, v2, v9. v10 stands BEFORE v2, and the listing lies about which version is newer.',
      'Now, repair by zero-padding to equal width: the same four files become v01, v02, v09, v10, and string order and number order finally agree.',
      'Then repair by date-stamping instead: 2026-11-09 < 2026-11-10 < 2026-11-29 as plain strings, because the ISO form puts the most significant part first.',
      'Check the width: every ISO date is exactly 10 characters - YYYY-MM-DD. That is why the trick works without any padding at all.',
      'Hence the workspace rule from 7.3: lowercase, hyphens, zero-padded counters, ISO dates - and never \'report-final-FINAL-v2\', the anti-pattern that hides the truth in the name.',
    ], answer: 'v1, v10, v2, v9 in string order; v01, v02, v09, v10 or 2026-11-09 < 2026-11-10 < 2026-11-29 after the repair.' },
    { kind: 'callout', tone: 'historical', title: 'The desktop metaphor, honestly dated - our own retelling', text: 'The screen-as-desktop idea has a documented commercial ladder. Xerox\'s 8010 **Star**, shipped **1981**, was the first commercial system to put the whole package together - the graphical interface, icons standing for files and folders, and the desktop metaphor itself. David Canfield Smith is credited with naming the metaphor at Xerox. Apple\'s **Lisa** followed in **1983**. The **Macintosh** came in **1984**, three years after Star. Microsoft\'s **Windows 1.0** came in **1985**, one year after the Mac. Four machines in five years taught the world to drag a document icon to a trash can. But keep the honesty the chapter insisted on. The desktop is a CONVENIENCE layered over the tree, not the truth of the system. Underneath every drag and double-click, the operating system is still resolving paths through a rooted tree, exactly as this recap has re-run it.' },
    { kind: 'callout', tone: 'insight', title: 'Why the metaphor survived', text: 'The desktop metaphor won because it let millions of people use the tree without ever learning the word \'tree\'. The icon IS a file\'s metadata made visible. The window IS a folder opened. The trash IS a delete that has not landed yet. But every convenience hides its machinery, and the hiding has a price. The user who has only ever met the metaphor cannot explain why v10 sorts before v2. They cannot say why the hidden extension is a security hole, or where the file went when the folder view closed. This chapter\'s position is the professional one: use the metaphor, but own the tree.' },

    // ---------------- 7.2 recap ----------------
    { kind: 'heading', text: 'Lesson 7.2 Recap: File Formats, the Extension Contracts' },
    { kind: 'para', text: 'The extension is the tree\'s name for what a file claims to hold: the suffix after the FINAL dot. And final is load-bearing, because VFAT allowed multiple dots and only the last one starts the contract. The chapter\'s pinned honesty is worth repeating word for word: the extension is a **label, not a guarantee**. Rename report.pdf to report.txt and ZERO content bytes change. The letters on the label change, and nothing else. What does the label buy? Convenience - the operating system and the applications read it to choose the icon and the opening program. What it cannot buy is truth. The label is like the picture on a cookie jar. It promises cookies. You only know for sure when you open the lid. The truth lives in the first bytes, and this recap reaches them below. One security honesty belongs here, because it joins 7.1\'s tree to 7.3\'s threats. Windows Explorer hides known extensions BY DEFAULT. So invoice.pdf.exe displays as invoice.pdf - a program wearing a document\'s costume. That is the double-extension trick the MITRE ATT&CK knowledge base documents as technique T1036.007. And the chapter\'s advice is simply: show your extensions.' },
    { kind: 'para', text: 'The format census is the chapter\'s biggest single table, and the review re-runs it whole because examinations draw from it constantly. Eight families, thirty-seven extensions. Documents with five (.txt, .odt, .docx, .pdf, .md). Spreadsheets with three (.ods, .xlsx, .csv). Presentations with two (.odp, .pptx). Images with seven (.png, .jpg, .jpeg, .gif, .svg, .bmp, .webp - the largest family). Audio with five (.mp3, .wav, .flac, .aac, .ogg). Video with five (.mp4, .mkv, .avi, .mov, .webm). Archives with five (.zip, .rar, .7z, .tar, .gz). And data-plus-code with five (.json, .xml, .html, .py, .js). Two honest footnotes travel with the census. First, .jpg and .jpeg are the SAME format in two spellings. Second, the LibreOffice trio .odt, .ods, .odp is the OpenDocument ground CBSE\'s IT-402 names - .odt a text document, .ods a spreadsheet, .odp a presentation, with the Microsoft counterparts .docx, .xlsx, .pptx.' },
    { kind: 'table', caption: 'The format-family census, run again: eight families, thirty-seven extensions. Count the column: 5 + 3 + 2 + 7 + 5 + 5 + 5 + 5 = 37. Images is the largest family at seven; presentations the smallest at two.', head: ['The family', 'The count', 'The members'], rows: [
      ['documents', '5', '.txt, .odt, .docx, .pdf, .md'],
      ['spreadsheets', '3', '.ods, .xlsx, .csv'],
      ['presentations', '2', '.odp, .pptx'],
      ['images (the largest)', '7', '.png, .jpg, .jpeg, .gif, .svg, .bmp, .webp'],
      ['audio', '5', '.mp3, .wav, .flac, .aac, .ogg'],
      ['video', '5', '.mp4, .mkv, .avi, .mov, .webm'],
      ['archives', '5', '.zip, .rar, .7z, .tar, .gz'],
      ['data + code', '5', '.json, .xml, .html, .py, .js'],
    ] },
    { kind: 'para', text: 'Underneath every family sits the first great dividing question: **plain text** or **binary**? Text files - .txt, .csv, .html, .json, .py - hold readable character codes line by line. A human with a plain editor can read them. Binary files - .png, .jpg, .docx, .exe, .mp3 - hold raw bytes that only their owning program understands. Open a JPEG in a text editor and you see noise. The practical honesty the chapter pinned: text survives careless round trips, binary corrupts on sloppy transfer. The old FTP ASCII-mode story - a binary file pushed through a text-mode channel arrives damaged - is the standard caution. And the second dividing question is the compression question. That is where the chapter\'s two worked witnesses live.' },
    { kind: 'para', text: '**Lossless** compression preserves every bit. PNG, GIF, FLAC and ZIP all belong here. The file re-expands to the exact original - like a promise bracelet that always comes back whole. A ZIP that lost bits would simply be corrupt. That is why archives, text and data must never travel any other way. **Lossy** compression discards detail permanently. JPEG targets the high-frequency image detail the eye barely misses. MP3 and AAC remove the barely-audible sound. The video inside .mp4 and .mkv is usually lossy. The discarded detail CANNOT be rebuilt - the process is irreversible. And re-saving a JPEG again and again degrades it further. That is the **generation loss** the chapter boxed as a caution. The two witnesses below are the review\'s arithmetic spine. Both were engine-pinned in 7.2 and re-derived here.' },
    { kind: 'derivation', title: 'The RLE witness, re-derived', statement: 'The chapter pinned run-length encoding\'s promise and its price in one stroke. AAAAAAAAAAAA - twelve bytes of one letter - compresses to the pair 12A, three bytes, a ratio of 4:1 and a saving of 75 percent. Meanwhile ABABABAB, eight bytes with no run to name, DOUBLES to sixteen bytes. The derivation rebuilds all four figures from the byte counts alone.', steps: [
      { label: 'Count the run', formula: '\\text{AAAAAAAAAAAA} = 12\\ \\text{bytes}', explanation: 'Run-length encoding replaces a RUN of one repeated symbol by a count-and-symbol pair. So the input price is the length of the run: twelve identical letters, twelve bytes.' },
      { label: 'Write the pair', formula: '12A = 3\\ \\text{bytes}', explanation: 'The pair is two digits and one letter - the characters 1, 2 and A - so the output costs three bytes, whatever the run\'s length.' },
      { label: 'Divide for the ratio', formula: '\\frac{12}{3} = 4:1', explanation: 'The compression ratio is input bytes over output bytes: twelve divided by three is four to one.' },
      { label: 'Subtract for the saving', formula: '\\frac{12 - 3}{12} = 75\\%', explanation: 'The saving is the bytes you no longer store, nine of twelve. That is exactly three quarters - seventy-five percent.' },
      { label: 'Now the honest failure', formula: '\\text{ABABABAB} \\to \\text{1A1B1A1B1A1B1A1B} = 16\\ \\text{bytes}', explanation: 'With no run to name, every letter needs its own count-and-symbol pair: eight letters become sixteen bytes, a 2x expansion. Compression is a bet on pattern, never a law.' },
    ], result: 'Twelve bytes to three is $4{:}1$, a saving of $9$ of $12$ bytes $= 75\\%$; and the same scheme on ABABABAB pays $16$ bytes for $8$ - a $2\\times$ expansion, the honest failure.' },
    { kind: 'equation', latex: '\\text{compression ratio} = \\frac{\\text{bytes in}}{\\text{bytes out}} \\qquad \\text{saving} = \\frac{\\text{bytes in} - \\text{bytes out}}{\\text{bytes in}} \\times 100\\% \\tag{1}', note: 'The two-line law behind every RLE question. The witness: 12 in, 3 out, ratio 4:1, saving 75 percent. The failure: 8 in, 16 out - an expansion, not a compression.' },
    { kind: 'example', title: 'Recap Illustration: the raw bitmap, re-priced - why formats compress at all.', steps: [
      'Take the pinned numbers: a 1920 x 1080 image at 3 bytes (RGB) per pixel - two million-odd pixels, three bytes each.',
      'Multiply: $1920 \\times 1080 \\times 3 = 6{,}220{,}800$ bytes - the honest size of one raw frame.',
      'Now, price it in the binary system: $6{,}220{,}800 / 1{,}048{,}576 = 5.93$ MiB.',
      'So, the same bytes in the decimal system: $6{,}220{,}800 / 10^6 = 6.22$ MB - one file, two honest names. The 7.3 ladder explains the difference.',
      'Hence the chapter\'s point: raw bitmaps are enormous, so every image format you meet is a compression strategy. PNG squeezes losslessly. JPEG throws detail away. The choice is a trade, not a technicality.',
    ], answer: '1920 x 1080 x 3 = 6,220,800 bytes = 5.93 MiB = 6.22 MB - one raw frame, priced three honest ways.' },
    { kind: 'para', text: 'And now the truth layer: the **magic number**, the fixed signature a well-formed file carries in its first bytes. The creating program writes it. File-type checkers and antivirus read it. And it cannot be renamed away. The label is the promise on the door; the signature is the stamp on the goods. The chapter pinned seven. PNG opens 89 50 4E 47 0D 0A 1A 0A - eight bytes, with the letters P, N, G riding inside at 50 4E 47. JPEG opens FF D8 FF. PDF opens 25 50 44 46, which reads %PDF. ZIP opens 50 4B 03 04, whose first two bytes spell PK. GIF opens 47 49 46 38, reading GIF8. A Windows EXE opens 4D 5A, reading MZ. And an MP3 carrying an ID3 tag opens 49 44 33, reading ID3. The one-sentence law: the extension can lie; the signature is what the machine reads.' },
    { kind: 'table', caption: 'The magic-number census, run again: seven signatures with their ASCII decodes. The sniff board in the bench below reads exactly this table, left column first.', head: ['The format', 'The first bytes', 'What they read as'], rows: [
      ['PNG', '89 50 4E 47 0D 0A 1A 0A', '8 bytes; P N G at 50 4E 47'],
      ['JPEG', 'FF D8 FF', '3 bytes, no letters'],
      ['PDF', '25 50 44 46', '%PDF'],
      ['ZIP', '50 4B 03 04', 'PK in the first two bytes'],
      ['GIF', '47 49 46 38', 'GIF8'],
      ['Windows EXE', '4D 5A', 'MZ'],
      ['MP3 (with ID3)', '49 44 33', 'ID3'],
    ] },
    { kind: 'callout', tone: 'insight', title: 'The office formats are ZIP packages', text: 'Six extensions of the census hide one signature. The OOXML trio .docx, .xlsx and .pptx, plus the OpenDocument trio .odt, .ods and .odp, are ALL ZIP packages of XML parts - six extensions, one sniff, 50 4B. The chapter\'s witness is the rename test: copy report.docx to report.zip and it opens in any archive tool - same bytes, two contracts. Why? The OASIS OpenDocument specification defines ODF files as ZIP packages, and the OOXML formats made the same engineering choice. This is the deepest honesty in the whole extension story: the label on the door says document, but the room is an archive.' },
    { kind: 'callout', tone: 'warn', title: 'Hidden extensions are a security hole, not a tidy view', text: 'The default that hides known extensions makes invoice.pdf.exe display as invoice.pdf. And the LAST dot is the one that counts. So the file is a program whose name ends in .exe - not a document. The repair is three moves. Turn extension display ON. Read the name to the LAST dot before opening anything unexpected. And remember the byte layer - a file checker reads the signature, and so should your suspicion. This is 7.2\'s contribution to 7.3\'s trojan: the costume only works on users who cannot see the label\'s full length.' },

    // ---------------- 7.3 recap ----------------
    { kind: 'heading', text: 'Lesson 7.3 Recap: Managing and Protecting Your Digital Space' },
    { kind: 'para', text: '7.3 opened where the first two lessons met: the workspace craft. Picture a tidy toy shelf where every box has its place - that is the goal. A folder architecture you can navigate months later - projects by subject, then by date. Consistent naming in lowercase and hyphens. Zero-padded versions v01 to v10. ISO dates that sort chronologically as strings. And the honest versioning instinct that refuses \'report-final-FINAL-v2\'. Every one of those habits is 7.1\'s tree knowledge turned into discipline. A tidy shelf today is a findable file next month. The review\'s bench will make you repair a bad filename or two before it lets you go. From there the lesson built its three pillars: the storage ladder, the backup rule, and the password law. And it closed on encryption, malware and the footprint you leave behind.' },
    { kind: 'para', text: 'The storage ladder is counted in TWO honest systems, and the whole gap story lives in that word two. Two ways to count one pile - can you see how that starts a quarrel? The binary system - what your software reports - climbs by $1024$. One kibibyte is $1$ KiB $= 1024$ B $= 2^{10}$. One mebibyte is $1{,}048{,}576$ B. One gibibyte is $1{,}073{,}741{,}824$ B. One tebibyte is $1{,}099{,}511{,}627{,}776$ B. The decimal system - what drive makers print, using the SI kilo of one thousand - climbs by $1000$: kB $= 10^3$, MB $= 10^6$, GB $= 10^9$, TB $= 10^{12}$. The IEC resolved the collision in **1998** by giving the binary family its own prefixes - kibibyte, mebibyte, gibibyte, tebibyte. Older books (and many examinations) still write KB for both, so read the context before you answer. The examination favourites travel with the ladder: $1$ GB $= 2^{30}$ bytes $= 1{,}073{,}741{,}824$ bytes, $1$ TB $= 1024$ GB, and the petabyte PB $= 1024$ TB $= 2^{50}$.' },
    { kind: 'table', caption: 'The storage ladder, climbed twice: the binary rungs step x 1024, the decimal rungs step x 1000. The third column is the honest expansion of the binary symbol. The exam favourite 1 GB = 1,048,576 KB is the ladder read diagonally.', head: ['The binary rung', 'The power', 'The honest expansion', 'The decimal twin'], rows: [
      ['1 KiB', '$2^{10}$ B', '1,024 B', '1 kB = 1,000 B'],
      ['1 MiB', '$2^{20}$ B', '1,048,576 B', '1 MB = 1,000,000 B'],
      ['1 GiB', '$2^{30}$ B', '1,073,741,824 B', '1 GB = 1,000,000,000 B'],
      ['1 TiB', '$2^{40}$ B', '1,099,511,627,776 B', '1 TB = 1,000,000,000,000 B'],
      ['1 PB', '$2^{50}$ B', '1024 TiB', '1 PB = $10^{15}$ B'],
    ] },
    { kind: 'derivation', title: 'The marketing witness, re-derived', statement: 'The chapter pinned the honest arithmetic of the box-versus-system quarrel. A drive sold as 1 TB holds 10 to the 12th bytes, which the operating system reports as 931.32 GiB - a gap of 92.68 GiB. And a 500 GB drive shows 465.66 GiB. The derivation rebuilds the figure from the two ladders. The moral is pinned: nobody stole anything. Two number systems are counting the same bytes.', steps: [
      { label: 'Read the box in its own system', formula: '1\\ \\text{TB} = 10^{12}\\ \\text{bytes}', explanation: 'The decimal tera on the box is the SI meaning: twelve zeros, a million million bytes. The drive maker counts honestly in powers of ten.' },
      { label: 'Convert to the system software uses', formula: '\\frac{10^{12}}{2^{30}} = 931.32\\ \\text{GiB}', explanation: 'The operating system reports gibibytes, so divide the decimal bytes by the binary rung $2^{30} = 1{,}073{,}741{,}824$. The quotient is $931.32$ GiB to two places.' },
      { label: 'Price the gap', formula: '1024 - 931.32 = 92.68\\ \\text{GiB}', explanation: 'Against the 1024 GiB a buyer might expect from \'one terabyte\', the missing $92.68$ GiB is the distance between the two systems at this rung - visible, explainable, and stolen by nobody.' },
      { label: 'Check the smaller drive', formula: '\\frac{500 \\times 10^{9}}{2^{30}} = 465.66\\ \\text{GiB}', explanation: 'The same division for a 500 GB drive gives 465.66 GiB. The gap scales with the size of the drive, not with its brand.' },
      { label: 'Climb the whole ladder', formula: '\\text{gap} = \\frac{\\text{binary rung} - \\text{decimal rung}}{\\text{binary rung}}', explanation: 'At kB the gap is 2.34 percent, at MB 4.63, at GB 6.87, at TB 9.05. The percentage grows with every rung, because the exponent gap grows too.' },
    ], result: 'One decimal terabyte is $10^{12} / 2^{30} = 931.32$ GiB, a gap of $92.68$ GiB; a 500 GB drive shows $465.66$ GiB; and the gap ladder reads $2.34 / 4.63 / 6.87 / 9.05$ percent - two honest systems, no theft.' },
    { kind: 'example', title: 'Recap Illustration: a fresh drive audit - the review\'s new 250 GB instance.', steps: [
      'Take the new drive: sold as 250 GB, so the box promises $250 \\times 10^{9}$ bytes in the decimal system.',
      'Now, convert to what the system will show: $250 \\times 10^{9} / 2^{30} = 232.83$ GiB.',
      'So, the gap the buyer will notice: $250 - 232.83 = 17.17$ GiB - smaller than the 1 TB drive\'s 92.68, because the gap scales with the drive.',
      'Check the ladder\'s prediction: at the GB rung the percentage gap is pinned at 6.87 percent, and $17.17 / 250$ is about 6.87 percent. The fresh audit agrees with the ladder.',
      'Hence the honest answer when a relative asks where the missing gigabytes went: nowhere. Two number systems, one drive - and now you can show the division.',
    ], answer: '250 GB = 250 x 10⁹ bytes = 232.83 GiB as the system reports it; the 17.17 GiB gap is the 6.87 percent GB-rung gap, honestly scaled.' },
    { kind: 'para', text: 'Backup is the first pillar of protection, and the chapter\'s rule is the professional baseline: **3-2-1**. At least THREE copies of important data - one original plus two backups - on TWO different kinds of media, with ONE copy kept offsite. Think of promise bracelets: you keep one, a friend keeps one, and a third lives somewhere fire cannot reach. The media census runs to six kinds: internal SSD or HDD, external HDD, USB flash, optical disc, NAS and cloud. The optical ladder is pinned by capacity: CD at 700 MB, DVD at 4.7 GB, Blu-ray at 25 GB single-layer. Why is offsite load-bearing? Ransomware and fire reach every drive in the room. So the copy that survives is the copy that was never there. The refinements exist and are named honestly - 3-2-1-1-0 adds one immutable copy and zero restore errors, and 4-3-2 is the same family grown larger. CISA/US-CERT and NIST endorse the family. The review keeps 3-2-1 as the baseline you can state in one breath.' },
    { kind: 'para', text: 'Passwords are the second pillar, and the chapter priced them with one law: $E = L \\times \\log_2 N$ bits, for a password of $L$ characters drawn from an alphabet of $N$ symbols. The pinned rows are worth re-deriving rather than memorising, because the derivation is one multiplication each. 8 lowercase letters give $8 \\times \\log_2 26 = 37.60$ bits. 8 full-mix characters over the 62-symbol alphabet (a-z, A-Z, 0-9) give $47.63$. 12 lowercase give $56.41$. 12 full-mix give $71.45$. 16 lowercase give $75.21$. 16 full-mix give $95.27$. And 20 lowercase give $94.01$ - one breath short of the 16 full-mix champion. The headline the chapter boxed in capital letters: LENGTH BEATS COMPLEXITY. Sixteen plain lowercase words out-gun eight mixed-character puzzles by $75.21$ against $47.63$. That is why the passphrase is the modern habit. Four little words you can remember beat eight symbols you must write down.' },
    { kind: 'table', caption: 'The entropy ladder, run again to two places: seven pinned rows, one law. Read the last two rows together - 20 lowercase nearly matches 16 full-mix, and both dwarf the 8-character rows.', head: ['The password', 'L', 'N', 'E in bits'], rows: [
      ['8 lowercase', '8', '26', '37.60'],
      ['8 full-mix', '8', '62', '47.63'],
      ['12 lowercase', '12', '26', '56.41'],
      ['12 full-mix', '12', '62', '71.45'],
      ['16 lowercase', '16', '26', '75.21'],
      ['20 lowercase', '20', '26', '94.01'],
      ['16 full-mix', '16', '62', '95.27'],
    ] },
    { kind: 'para', text: 'The search spaces behind those rows are worth quoting, because examinations ask for them. A 4-digit PIN covers only 10,000 possibilities - that is $10^4$, which is why phones rate-limit after a few wrong tries. $62^8$ is about $2.18 \\times 10^{14}$. $26^{16}$ is about $4.36 \\times 10^{22}$. And $62^{16}$ is about $4.77 \\times 10^{28}$. The NIST guidance the chapter carried honestly, from SP 800-63B: a MINIMUM of 8 characters for user-chosen passwords. Systems should ALLOW at least 64, so passphrases work. Forced composition rules and forced rotation without a breach are dropped. And the reuse domino - one leak opening every site that shares the password - is the reason a password manager and a second factor exist. Two-factor authentication is not a slogan. It is the second lock on the door, and it survives a stolen password.' },
    { kind: 'callout', tone: 'insight', title: 'Length beats complexity - the one-line password policy', text: 'Look at the ladder once more and read it as a policy. Adding four lowercase letters (8 to 12) buys $18.81$ bits. Swapping the whole alphabet at length 8 (26 to 62 symbols) buys only $10.03$. The cheapest strength is typed, not concocted. Four ordinary words beat a tortured 8-character puzzle, and they are easier to remember - which is the whole point of the passphrase. The professional habit: a long unique passphrase per site, held by a password manager, with 2FA on the accounts that matter.' },
    { kind: 'para', text: 'Encryption is the third pillar\'s lock - think of a locked diary: only the key opens it. The vocabulary is small, and the chapter pinned it exactly. **Encryption** turns readable **plaintext** into scrambled **ciphertext** using a **key**. **Decryption** reverses the transformation with the key - the padlock picture, where the key is not the lock. You already meet this daily. The HTTPS padlock in the browser is encrypted transport. Full-disk encryption protects a lost phone. The deep theory - key exchange, ciphers, certificates - rides the \'Cryptography\' and \'Cybersecurity\' books on this shelf. The meeting here is the user-level vocabulary. The malware umbrella closes the threat census with six members. The **virus** attaches to files and replicates when run. The **worm** self-spreads over networks. The **trojan** masquerades as something useful - which is exactly what the hidden invoice.pdf.exe costume of 7.2 was. **Ransomware** encrypts your files and demands payment, and the 3-2-1 rule is the answer that survives it. **Spyware** watches. **Adware** pushes ads. Antivirus meets them with signature scanning plus behaviour watching, and its definitions must be kept updated. A scanner that has not met yesterday\'s signature is a lock with yesterday\'s key.' },
    { kind: 'table', caption: 'The malware census, run again: six members, one line each, with the chapter\'s tie-ins. The trojan row carries 7.2\'s double-extension trick; the ransomware row carries 7.3\'s backup answer.', head: ['The member', 'Its move', 'The chapter tie-in'], rows: [
      ['virus', 'attaches to files, replicates when run', 'needs you to run the host file'],
      ['worm', 'self-spreads over networks', 'no host file needed'],
      ['trojan', 'masquerades as something useful', 'invoice.pdf.exe - the hidden extension'],
      ['ransomware', 'encrypts your files, demands payment', 'the 3-2-1 rule is the surviving answer'],
      ['spyware', 'watches you', 'the passive footprint\'s nasty sibling'],
      ['adware', 'pushes unwanted ads', 'the nuisance end of the census'],
    ] },
    { kind: 'para', text: 'And the lesson closed on the trail you leave without trying: the **digital footprint**. Its ACTIVE half is what you deliberately post. Its PASSIVE half is the data collected about you as you browse - logs, cookies, the quiet ledger of visits. Like footprints in wet cement, the trail stays after you have walked on. The privacy hygiene census is four habits: strong unique passwords (the law above), think before posting (the active half), review privacy settings (the passive half), and log out of shared machines. The cloud storage note belongs to the same ledger. It is convenient, and it serves as the offsite copy of the 3-2-1 rule. But your files then live on someone else\'s machines - a trade you should make knowingly, not accidentally.' },

    // ================================================================
    // 3. THE TRAP BOARD
    // ================================================================
    { kind: 'heading', text: 'The Four Traps on One Board' },
    { kind: 'para', text: 'Every chapter earns its review by the mistakes it prevents. Chapter 7\'s four traps account for most of the wrong options an examiner can write. The board below names them once each, with the repair bolted on: the 1000-versus-1024 gap that makes a 1 TB drive show 931.32 GiB; the hidden double extension that turns a program into a document costume; the version sort that puts v10 before v2; and the lossy-zip myth that confuses an archive with a JPEG. Read the board the night before the examination, and again in the morning. These four are the cheapest marks you will ever protect. Say each repair out loud once. Your future self in the examination hall will thank you.' },
    { kind: 'figure', caption: 'The exam trap board (F2): the four classic traps with their repairs - the 1000-versus-1024 gap (with the 931.32 GiB witness and the gap ladder 2.34/4.63/6.87/9.05 percent), the hidden double extension (invoice.pdf.exe displaying as invoice.pdf), the version-sort trap (v1, v10, v2, v9 because character 1 sorts before character 2), and the lossy-zip misconception (ZIP is lossless; JPEG is the one that discards). Cover each repair with a thumb. Can you say it out loud?', svg: cf7RTrapSvg() },
    { kind: 'para', text: 'Two of the four traps deserve one extra sentence each, because they cross lesson borders. The version-sort trap is 7.1\'s, but its repair is 7.3\'s workspace craft - the disciplined name IS the repair. That is why the naming habits earn their place in a chapter about protection. And the hidden-extension trap is 7.2\'s, but its payoff is 7.3\'s trojan census. The costume only works on a user who cannot see the full label, which makes one settings toggle a genuine security decision. Cross-border traps are the best review material there is - they force both lessons back into the mind at once.' },

    // ================================================================
    // 4. THE KEY-FAMILIES DRILL
    // ================================================================
    { kind: 'heading', text: 'The Key-Families Drill' },
    { kind: 'para', text: 'The drill below is the review\'s shortest and sharpest instrument: twelve \'if the examination says this, reach for that\' pairs, read aloud. Think of them as flashcards with a friend: clue on one side, answer on the other. Each pair names the clue an ask wears. It names the family that answers it, with the one witness that proves the reach. Cover the right-hand halves with your palm. Read the left. Say the reach before you look - hesitation on any row names the section to reopen tonight.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) \'a file renamed from .pdf to .txt still opens as a PDF\' - reach for the MAGIC NUMBERS: the first bytes, 25 50 44 46 for PDF, are what file checkers read; the extension is a label, not a guarantee;',
      '(ii) \'the drive shows fewer gigabytes than the box promised\' - reach for the TWO LADDERS: decimal 10¹² against binary 2³⁰; 1 TB = 931.32 GiB, 500 GB = 465.66 GiB, and nobody stole anything;',
      '(iii) \'v10 sorts before v2 in the listing\' - reach for LEXICOGRAPHIC ORDER: the character 1 (0x31) sorts before the character 2 (0x32); repair by zero-padding (v09 before v10) or ISO dates;',
      '(iv) \'invoice.pdf.exe arrived as an attachment\' - reach for the HIDDEN-EXTENSION TRICK: Windows hides known extensions by default, the LAST dot is the true contract, and the file is a program in costume;',
      '(v) \'how many bytes in one raw 1920 x 1080 frame\' - reach for the BITMAP WITNESS: width x height x 3 = 6,220,800 bytes = 5.93 MiB;',
      '(vi) \'compress AAAAAAAAAAAA\' - reach for RLE: the pair 12A, ratio 4:1, saving 75 percent - and remember ABABABAB doubles, because compression is a bet;',
      '(vii) \'which formats may lose data\' - reach for the LOSSY census: JPEG (high-frequency image detail), MP3 and AAC (barely-audible sound), usually the video inside .mp4 and .mkv; PNG, GIF, FLAC and ZIP never do;',
      '(viii) \'what does .docx really contain\' - reach for the OFFICE-IS-ZIP story: six extensions (.docx, .xlsx, .pptx, .odt, .ods, .odp) all sniff 50 4B, ZIP packages of XML parts;',
      '(ix) \'state the backup rule\' - reach for 3-2-1: three copies (one original plus two backups), two media kinds, one offsite - and the six-kind media census with CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB;',
      '(x) \'which password is stronger\' - reach for the ENTROPY LAW: E = L x log2 N; length beats complexity, 16 lowercase (75.21 bits) beats 8 full-mix (47.63), and NIST sets minimum 8, allow 64;',
      '(xi) \'name the malware that encrypts your files\' - reach for the CENSUS OF SIX: ransomware encrypts and demands payment (the 3-2-1 answer); the trojan masquerades, the worm self-spreads, the virus rides files, spyware watches, adware pushes;',
      '(xii) \'what trail do you leave without posting\' - reach for the FOOTPRINT\'S PASSIVE HALF: logs and cookies collected about you, against the active half you deliberately post.',
    ] },
    { kind: 'callout', tone: 'theorem', title: 'The four sorting questions', text: 'Every drill pair above fell to one of four questions, and the four never overlap. (1) WHERE DOES IT LIVE? The tree answers: one root, one parent per node, absolute paths from the slash, relative paths from the CWD with . and .. as the walk-up vocabulary. (2) WHAT DOES IT CLAIM, AND WHAT IS IT REALLY? The extension answers the claim, the magic number answers the truth, and the census of 8 families and 37 extensions files the answer. (3) HOW BIG IS IT, HONESTLY? The two ladders answer: binary KiB to TiB at 1024, decimal kB to TB at 1000, and the gap ladder 2.34 to 9.05 percent prices the difference. (4) WHAT THREATENS IT, AND WHAT SURVIVES? The protection census answers: six malware members, the 3-2-1 rule, the entropy law, and the footprint you manage. Ask the right question first, and no examination roster can confuse you - which is exactly why examinations set classifications.' },
    { kind: 'figure', caption: 'The night-before ladder (F3): the whole unit as one revision strip - file, folder, path, extension, format, compression, storage unit, backup, password, malware, footprint. Eleven chips in reading order, each with its one-line fact and its owning lesson; three chips from 7.1, three from 7.2, five from 7.3. Any chip you cannot explain from memory is tonight\'s revision.', svg: cf7RLadderSvg() },

    // ================================================================
    // 5. THE EXAM CORNER
    // ================================================================
    { kind: 'heading', text: 'Exam Corner: the Chapter as a Checklist' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner - what this chapter answers, honestly labelled', text: 'Banking and SSC computer-awareness papers, school boards and CUET-style papers, CBSE IX-X (whose IT-402 names digital documentation and the .odt/.ods/.odp trio, and whose CA-165 names the virus scanner, encryption tools and the basics of IT) and Cambridge 9618-style file-organisation asks all draw on this chapter\'s ground: memory units, file extensions, file and folder management, backup and security basics. The asks below are the stable ones, phrased in OUR OWN words in the style such papers use. Nothing here claims to quote a real paper. Each row carries the one-line solution an examiner can mark at a glance - the fastest honest marks in the hall, because every number in them was engine-pinned before this prose was written.' },
    { kind: 'table', caption: 'The chapter\'s examination checklist: eight stable asks, the seat that answers each, and the one-line solution to write. The mixed bench that follows drills them at full length.', head: ['The examination ask (our own wording)', 'The seat', 'The one-line solution'], rows: [
      ['Arrange the units: KiB, MiB, GiB, TiB - and give 1 GiB in bytes.', '7.3', 'each rung x 1024; 1 GiB = 1,073,741,824 B'],
      ['A 1 TB drive shows how much in Windows, and why?', '7.3', '931.32 GiB - the box counts 10¹², the system counts 2³⁰'],
      ['Count the folders and files in a drawn tree.', '7.1', 'the pinned /home/mira tree: 6 folders, 5 files, 11 nodes'],
      ['Resolve a relative path containing ..', '7.1', 'each .. pops one folder off the CWD: ../../Music/song.mp3 from /home/mira/Documents/school lands at /home/mira/Music/song.mp3'],
      ['Match extensions to their families (.odt, .xlsx, .png, .zip).', '7.2', 'documents, spreadsheets, images, archives - of the 8 families, 37 extensions'],
      ['Which of JPEG, PNG, MP3, ZIP are lossy?', '7.2', 'JPEG and MP3 discard; PNG and ZIP return every bit'],
      ['State the backup rule and name three media kinds.', '7.3', '3-2-1: 3 copies, 2 media, 1 offsite; CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB'],
      ['Which password is stronger, and by what law?', '7.3', 'E = L x log2 N; 16 lowercase = 75.21 bits beats 8 full-mix = 47.63'],
    ] },

    // ================================================================
    // 6. THE MIXED ILLUSTRATIONS (crossing lesson borders)
    // ================================================================
    { kind: 'heading', text: 'The Mixed Illustrations: Crossing Lesson Borders' },
    { kind: 'para', text: 'The four Illustrations below are the review\'s own. Each one crosses a lesson border on purpose, because the examination hall does too. A path walk ends in a format judgement. A backup audit needs the storage ladder. An entropy row needs the alphabet census. And a sniff-the-file exercise needs the extension table. Work each with a pencil before reading its steps. If you get stuck, peek - that is what the steps are for. The steps are written the way the hall wants them: one move per line.' },
    { kind: 'example', title: 'Mixed Illustration: the path walk that ends in a format judgement.', steps: [
      'Take the pinned CWD, /home/mira/Documents/school, and the relative path ../../Pictures/picnic.png - two ups, then a descent.',
      'Now, walk it: the first .. pops school, the second .. pops Documents, and the CWD has become /home/mira.',
      'So, push Pictures and name the file: the walk lands at /home/mira/Pictures/picnic.png - depth 4, like every non-school file in the tree.',
      'Then judge the format: .png puts it in the images family (7 extensions, the largest of the 8). And PNG is LOSSLESS - every bit returns when the file is displayed.',
      'Check the truth layer: whatever the label, a file checker would read the first bytes. 89 50 4E 47 0D 0A 1A 0A is the PNG signature with P, N, G riding inside.',
      'Hence the border crossed: 7.1\'s tree delivered the file, 7.2\'s census classified it - and one question used both lessons.',
    ], answer: 'the walk lands at /home/mira/Pictures/picnic.png; PNG, images family, lossless, signature 89 50 4E 47 0D 0A 1A 0A.' },
    { kind: 'example', title: 'Mixed Illustration: the backup audit that needs the storage ladder.', steps: [
      'Take the audit: Mira keeps her schoolwork on her laptop SSD, copies it to an external HDD on the same desk, and syncs it to a cloud account - three copies in all.',
      'Now, check the rule\'s first number: $3$ copies means $1$ original $+ 2$ backups, and the audit holds exactly that.',
      'So, check the second: the media are SSD, HDD and cloud - three different kinds, and the rule demands at least $2$.',
      'Then check the third: the cloud copy is OFFSITE - ransomware or fire in the room cannot reach it, which is the whole point of the 1.',
      'Now, price the media with 7.3\'s ladder: the optical rung holds CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB - and one DVD carries what $\\lceil 4700 / 700 \\rceil = 7$ CDs carry, one Blu-ray what $\\lceil 25000 / 4700 \\rceil = 6$ DVDs carry.',
      'Hence the honest verdict: the audit passes 3-2-1. The storage ladder priced every alternative in the same breath.',
    ], answer: '3 copies, 3 media kinds (>= 2), 1 offsite: the audit passes 3-2-1; and DVD 4.7 GB = 7 CDs, Blu-ray 25 GB = 6 DVDs by the ceiling division.' },
    { kind: 'example', title: 'Mixed Illustration: the entropy row that needs the alphabet census.', steps: [
      'Take the new candidate: a 10-character lowercase passphrase - and price it before trusting it.',
      'Now, count the alphabet: lowercase letters are $26$ symbols, so $N = 26$ and $L = 10$.',
      'So, apply the law: $E = 10 \\times \\log_2 26 = 47.00$ bits - almost exactly the 8 full-mix row\'s $47.63$, but with nothing to remember but letters.',
      'Then price the rival: a 6-digit numeric PIN has $N = 10$ and $L = 6$, so $E = 6 \\times \\log_2 10 = 19.93$ bits - a quarter of the passphrase, and inside the $10^4 = 10{,}000$-style space that rate-limiting exists to protect.',
      'Check against the pinned ladder: $47.00$ sits between the 8-full-mix $47.63$ and nothing lower of consequence, while $19.93$ sits far below even the 8-lowercase $37.60$.',
      'Hence the border crossed: 7.3\'s law needed only 7.2\'s habit - count the alphabet before you judge the string.',
    ], answer: '10 lowercase = 47.00 bits, a 6-digit PIN = 19.93 bits - the law E = L x log2 N prices both, and length with a bigger alphabet wins.' },
    { kind: 'example', title: 'Mixed Illustration: sniff the file, then classify it.', steps: [
      'Take the four mystery files by their first bytes: 89 50 4E 47 0D 0A 1A 0A; FF D8 FF; 25 50 44 46; 50 4B 03 04.',
      'Now, sniff each against the magic-number census: the first is PNG (P, N, G ride at 50 4E 47), the second JPEG, the third PDF (reads %PDF), the fourth ZIP (PK in the first two bytes).',
      'So, file them by family: PNG and JPEG are images (the 7-extension family), PDF a document, ZIP an archive.',
      'Then classify by compression: PNG is lossless, JPEG lossy (high-frequency detail the eye barely misses), PDF a container that may hold either, ZIP lossless - an archive that lost bits would be corrupt.',
      'Check the extension table for the honest labels: .png, .jpg or .jpeg, .pdf, .zip - and remember .jpg and .jpeg are one format in two spellings.',
      'Hence the full border run: bytes named the format, the census filed it, the compression question priced it - three lessons, one board.',
    ], answer: 'PNG (images, lossless), JPEG (images, lossy), PDF (documents, container), ZIP (archives, lossless) - sniffed from bytes, filed by census, priced by compression.' },

    // ================================================================
    // 7. THE DOORSTEPS AND THE FORMULA SHEET
    // ================================================================
    { kind: 'heading', text: 'The Doorsteps and the Formula Sheet' },
    { kind: 'callout', tone: 'insight', title: 'What to carry through the doors', text: 'Chapter 7 opened doors on purpose and left them ajar. **\'Operating Systems\'** owns the machinery this chapter only met as a user: the file system itself - inodes, allocation, journaling, permissions enforced rather than merely listed. **\'Cybersecurity\'** owns the full threat theory: the malware census of six got one line each here, but the attack models, the defence economics and the cryptography that turns plaintext to ciphertext live there. **\'Computer Networks\'** owns the cloud transport that carries your offsite backup - the 3-2-1 rule\'s third copy rides a network, and that network is a whole book. Carry the tree, the census and the two ladders through whichever door you take. They are prerequisites, not souvenirs.' },
    { kind: 'para', text: 'The formula harvest follows: eight revision cards, each one a number-generator the bench below draws from. If a card\'s note quotes a figure you cannot re-derive, the section that owns it is a page away. The cards are meant for the night before the examination, not the first reading.' },
    { kind: 'formula', name: 'The entropy law', latex: 'E = L \\times \\log_2 N', note: 'L characters over N symbols: 8 lowercase = 37.60 bits, 16 lowercase = 75.21, 16 full-mix = 95.27 - and length beats complexity.' },
    { kind: 'formula', name: 'The compression ratio', latex: '\\text{ratio} = \\frac{\\text{bytes in}}{\\text{bytes out}}', note: 'The RLE witness: 12 bytes to 3 = 4:1 at 75 percent; the failure ABABABAB pays 16 for 8 - a 2x expansion.' },
    { kind: 'formula', name: 'The raw bitmap', latex: '\\text{bytes} = \\text{width} \\times \\text{height} \\times \\text{bytes per pixel}', note: '1920 x 1080 x 3 = 6,220,800 bytes = 5.93 MiB = 6.22 MB - why every image format is a compression strategy.' },
    { kind: 'formula', name: 'The marketing conversion', latex: '\\text{GiB shown} = \\frac{\\text{bytes on the box}}{2^{30}}', note: '1 TB = 10¹² / 2³⁰ = 931.32 GiB (gap 92.68); 500 GB shows 465.66; the review\'s fresh 250 GB shows 232.83.' },
    { kind: 'formula', name: 'The gap percentage', latex: '\\text{gap\\%} = \\frac{\\text{binary rung} - \\text{decimal rung}}{\\text{binary rung}} \\times 100', note: 'The ladder: 2.34 percent at kB, 4.63 at MB, 6.87 at GB, 9.05 at TB - the gap grows with the rung.' },
    { kind: 'formula', name: 'The path resolution', latex: '\\text{CWD} \\xrightarrow{\\ \\dots\\ } \\text{pop} \\qquad \\text{name} \\xrightarrow{\\ \\dots\\ } \\text{push}', note: 'Each .. pops one folder; each named segment pushes one: ../../Music/song.mp3 from /home/mira/Documents/school lands at /home/mira/Music/song.mp3.' },
    { kind: 'formula', name: 'The tree census', latex: '\\text{nodes} = \\text{folders} + \\text{files}', note: 'The pinned /home/mira tree: 6 folders + 5 files = 11 nodes, school files at depth 5, everything else at 4.' },
    { kind: 'formula', name: 'The 3-2-1 rule', latex: '3 = 1 + 2 \\ \\text{copies}, \\quad 2\\ \\text{media kinds}, \\quad 1\\ \\text{offsite}', note: 'The backup baseline: 6 media kinds in the census; optical CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB; refinements 3-2-1-1-0 and 4-3-2.' },

    // ================================================================
    // 8. THE MIXED BENCH: FIFTEEN QUESTIONS
    // ================================================================
    { kind: 'heading', text: 'The Mixed Bench: Fifteen Questions Across the Chapter' },
    { kind: 'para', text: 'The bench is the review\'s proof of work: fifteen questions spanning all three lessons - tree counts, path walks, filename repairs, the format census, magic-number sniffing, RLE arithmetic, unit conversions, the marketing gap, a 3-2-1 audit, entropy rows, malware classification and a footprint reflection - graded in three sets. Take a breath first. You have met every one of these ideas before. Work them with a pencil. Every solution is written the way the examination hall wants it, one move per line. And the numbers were pinned before the questions were phrased.' },
    { kind: 'exercises', title: 'Exercises 7.R - the mixed bench across the chapter', sets: [
      { level: 'L1', questions: [
        { q: 'A fresh tree: /home/priya/ contains Projects/ (which contains app/ holding main.py, plus README.md), Photos/ (which contains trip/ holding beach.jpg, plus logo.png), and Notes.txt at the top. Count the folders, the files and the total nodes.', solution: [
          'Count the folders top down: home, priya, Projects, app, Photos, trip - six folders, whatever the order you visit them in.',
          'Now, count the files: main.py, README.md, beach.jpg, logo.png, Notes.txt - five files.',
          'Check the total: $6 + 5 = 11$ nodes - the same census the pinned /home/mira tree carries, which is why this exercise exists.',
          'Hence, the depth question for one witness: Notes.txt sits at depth 3 (home, priya, Notes.txt), and beach.jpg at depth 5 (home, priya, Photos, trip, beach.jpg).',
        ], answer: '6 folders, 5 files, 11 nodes - and beach.jpg is the deepest file at depth 5.' },
        { q: 'From /home/mira/Documents/school, resolve ../../Music/song.mp3 step by step; then say what the full-circle walk ../../Documents/school/data.csv from the same CWD resolves to.', solution: [
          'Take the CWD and the path: two dot-dot moves, then a descent through Music to the file.',
          'Now, the first .. pops school, and the second .. pops Documents - the CWD has climbed to /home/mira.',
          'So, push Music and name the file: the walk lands at /home/mira/Music/song.mp3.',
          'Then run the full circle: the same two pops reach /home/mira again, and the descent Documents, school, data.csv returns to the very folder the walk began in.',
          'Check the moral: every relative path is a push-and-pop machine - two ups, then any number of downs.',
        ], answer: '../../Music/song.mp3 lands at /home/mira/Music/song.mp3; ../../Documents/school/data.csv returns to /home/mira/Documents/school/data.csv - itself.', figures: [
          { caption: 'The 2-up walk as a chain for this solution: pop school, pop Documents, arrive at /home/mira, push Music, reach song.mp3 - with the full-circle walk noted below.', svg: cf7RPathSvg() },
        ] },
        { q: 'Classify each as absolute or relative, and resolve where possible from the CWD /home/mira: (a) Documents/notes.txt; (b) /home/mira/Music/song.mp3; (c) C:\\Users\\mira\\Documents\\essay.odt; (d) ../Pictures/picnic.png from /home/mira/Documents. Then say whether Essay.ODT and essay.odt are the same file on Windows and on Linux.', solution: [
          'Sort by the first character: (b) and (c) begin with a root marker - the slash and the drive letter - so both are ABSOLUTE. (a) and (d) begin with a name or a dot-dot, so both are RELATIVE.',
          'Now, resolve (a): from /home/mira, push Documents and name notes.txt - /home/mira/Documents/notes.txt.',
          'So, resolve (d): the .. pops Documents, leaving /home/mira; push Pictures - /home/mira/Pictures/picnic.png.',
          'Then read (c) as the Windows shape: drive letter, colon, backslash separators - the same tree drawn with a different pen.',
          'Hence the case question: on Windows, Essay.ODT and essay.odt are ONE file (case-insensitive); on Linux they are TWO distinct files (case-sensitive).',
        ], answer: '(b) and (c) absolute, (a) and (d) relative; (a) resolves to /home/mira/Documents/notes.txt, (d) to /home/mira/Pictures/picnic.png; same file on Windows, two files on Linux.' },
        { q: 'Sniff the format from the first bytes, name its family and its compression class: (a) 89 50 4E 47 0D 0A 1A 0A; (b) FF D8 FF; (c) 25 50 44 46; (d) 50 4B 03 04.', solution: [
          'Take (a): the eight-byte signature with P, N, G riding inside at 50 4E 47 - a PNG, whatever the extension claims.',
          'Now, (b): FF D8 FF is JPEG\'s three-byte opening - and JPEG is the lossy one, discarding high-frequency image detail.',
          'So, (c): 25 50 44 46 reads %PDF - a PDF document, a container that may hold text and images either way.',
          'Then (d): 50 4B 03 04 spells PK in its first two bytes - a ZIP archive, and ZIP is lossless or it would be corrupt.',
          'Check the families against the census: PNG and JPEG belong to images (7 extensions), PDF to documents (5), ZIP to archives (5).',
        ], answer: '(a) PNG, images, lossless; (b) JPEG, images, lossy; (c) PDF, documents, container; (d) ZIP, archives, lossless.', figures: [
          { caption: 'The sniff-and-classify board for this solution: four byte signatures mapped to format, family and compression class, with the office-is-ZIP footnote.', svg: cf7RSniffSvg() },
        ] },
        { q: 'A folder holds report-v1.odt, report-v2.odt, report-v9.odt and report-v10.odt. (a) In what order does a plain string sort list them? (b) Give both repairs, and say why the ISO date form needs no padding.', solution: [
          'Take the strings one character at a time: the character 1 (0x31) sorts before the character 2 (0x32), so v10 stands before v2.',
          'Now, the full string order: report-v1, report-v10, report-v2, report-v9 - the listing lies about which draft is newest.',
          'So, repair one - zero-pad to equal width: v01, v02, v09, v10, and string order agrees with number order.',
          'Then repair two - date-stamp: 2026-11-09 < 2026-11-10 < 2026-11-29 as plain strings, because the ISO form puts the year first, then month, then day.',
          'Check why dates need no padding: every ISO date is exactly 10 characters (YYYY-MM-DD), so the widths already agree.',
        ], answer: 'string order v1, v10, v2, v9; repairs: zero-pad to v01..v10, or date-stamp - and the 10-character ISO form is born width-equal.', figures: [
          { caption: 'The version-sort trap board for this solution: the string order v1, v10, v2, v9 beside the zero-padded repair v01, v02, v09, v10, with the ISO date alternative noted.', svg: cf7RSortSvg() },
        ] },
      ] },
      { level: 'L2', questions: [
        { q: 'Rebuild the format census from memory: name the eight families with their counts, total them, name the largest family, and say which two extensions are one format in two spellings.', solution: [
          'Recall the census family by family: documents 5, spreadsheets 3, presentations 2, images 7, audio 5, video 5, archives 5, data plus code 5.',
          'Now, total the column: $5 + 3 + 2 + 7 + 5 + 5 + 5 + 5 = 37$ extensions across 8 families.',
          'So, the largest family is images at seven members (.png, .jpg, .jpeg, .gif, .svg, .bmp, .webp); the smallest is presentations at two (.odp, .pptx).',
          'Then the spelling pair: .jpg and .jpeg are the SAME JPEG format twice.',
          'Check the office trio the CBSE IT-402 names: .odt a text document, .ods a spreadsheet, .odp a presentation - with .docx, .xlsx, .pptx as the Microsoft counterparts.',
        ], answer: 'documents 5, spreadsheets 3, presentations 2, images 7, audio 5, video 5, archives 5, data+code 5 - 37 in all; images largest; .jpg = .jpeg.' },
        { q: 'Run-length encode BBBBBBBBBBBBBBBBBBBB (20 bytes). Give the output, the ratio and the saving; then say what the same scheme does to ABABABAB and why.', solution: [
          'Take the run: twenty identical letters, so the pair is the two digits 2 and 0 plus the letter B - 20B, three bytes.',
          'Now, the ratio: $20 / 3 = 6.67:1$ to two places - a better bet than the pinned 12-to-3 run, because the run is longer.',
          'So, the saving: $20 - 3 = 17$ bytes kept free, and $17 / 20 = 85$ percent.',
          'Then the failure: ABABABAB has no run to name, so every letter needs its own pair - 1A1B1A1B1A1B1A1B, sixteen bytes for eight.',
          'Hence the law of the bet: compression is a wager on pattern - long runs pay, alternation charges double ($2\\times$).',
        ], answer: '20B, ratio 6.67:1, saving 17 bytes = 85 percent; ABABABAB doubles to 16 bytes - no runs, pure cost.', figures: [
          { caption: 'The RLE board for this solution: the pinned 12-to-3 win at 4:1 and 75 percent, the ABABABAB failure at 2x, and the new 20-to-3 run at 6.67:1 and 85 percent.', svg: cf7RRleSvg() },
        ] },
        { q: 'Convert, in the system named: (a) 2 GiB to bytes; (b) the same byte count to decimal GB; (c) 1 GB to KB; (d) say which system the drive box uses and which the file manager uses.', solution: [
          'Take (a) in the binary system: $2 \\times 1{,}073{,}741{,}824 = 2{,}147{,}483{,}648$ bytes.',
          'Now, (b) in the decimal system: $2{,}147{,}483{,}648 / 10^9 = 2.15$ GB - the same bytes, two honest names.',
          'So, (c): $1$ GB $= 2^{30}$ bytes $= 1{,}048{,}576$ KB - the examination favourite, read diagonally off the ladder.',
          'Then (d): the box prints decimal (SI kilo = 1000, so 1 TB = $10^{12}$ bytes); the file manager reports binary (1 KiB = 1024 B, the IEC 1998 family).',
          'Check the IEC names once more: kibibyte, mebibyte, gibibyte, tebibyte - KiB, MiB, GiB, TiB.',
        ], answer: '2 GiB = 2,147,483,648 bytes = 2.15 GB; 1 GB = 1,048,576 KB; the box counts decimal, the system reports binary.' },
        { q: 'Audit this arrangement against 3-2-1: originals on the laptop SSD; a backup on an external HDD beside it; a second backup in a cloud account. Which numbers pass, which media kinds are in play, and why is the cloud copy the one that survives a ransomware event? Name the six media kinds of the census and the three optical capacities.', solution: [
          'Take the copies: SSD original plus two backups - three copies, so the 3 passes ($3 = 1 + 2$).',
          'Now, the media: SSD, external HDD, cloud - three kinds, and the rule asks for at least two, so the 2 passes with room to spare.',
          'So, the offsite test: the cloud copy lives outside the room, so the 1 passes - and ransomware that encrypts every drive on the desk cannot reach it.',
          'Then the census from memory: internal SSD/HDD, external HDD, USB flash, optical, NAS, cloud - six kinds.',
          'Check the optical ladder: CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB single-layer. And the refinements 3-2-1-1-0 and 4-3-2 extend the same family.',
        ], answer: '3 copies, 3 media kinds (>= 2), 1 offsite - the audit passes; the cloud copy survives because it was never in the room; media census of six; CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB.', figures: [
          { caption: 'The 3-2-1 audit diagram for this solution: laptop SSD and external HDD inside the room, the cloud copy outside it, the verdict bar, and the optical ladder alongside.', svg: cf7RBackupSvg() },
        ] },
        { q: 'Classify each, one line each, and name the tie-ins: virus, worm, trojan, ransomware, spyware, adware. Which member wears the invoice.pdf.exe costume, and which member does the 3-2-1 rule answer?', solution: [
          'Take the census in order: the VIRUS attaches to files and replicates when the host runs; the WORM self-spreads over networks with no host file.',
          'Now, the TROJAN masquerades as something useful - and the hidden invoice.pdf.exe of 7.2 is exactly its costume: a program displaying as a document.',
          'So, RANSOMWARE encrypts your files and demands payment - and the 3-2-1 rule is the answer that survives it, because the offsite copy was never encrypted.',
          'Then the watchers: SPYWARE observes you; ADWARE pushes unwanted ads - the nuisance end of the umbrella.',
          'Check the defence: antivirus works by signature scanning plus behaviour watching, and its definitions must be kept updated.',
        ], answer: 'virus rides files, worm self-spreads, trojan masquerades (the invoice.pdf.exe costume), ransomware encrypts for payment (the 3-2-1 answer), spyware watches, adware advertises.' },
      ] },
      { level: 'L3', questions: [
        { q: '(Exam-style) A drive is sold as 1 TB. (a) How many bytes is that, and how many GiB does the system show? (b) What is the gap in GiB? (c) A 500 GB drive shows how much? (d) State the gap ladder across kB, MB, GB and TB, and say why the percentage grows.', solution: [
          'Take (a) in the box\'s own system: $1$ TB $= 10^{12}$ bytes.',
          'Now, convert to what the system reports: $10^{12} / 2^{30} = 931.32$ GiB.',
          'So, (b): against the 1024 GiB a buyer might expect, the gap is $1024 - 931.32 = 92.68$ GiB.',
          'Then (c): $500 \\times 10^9 / 2^{30} = 465.66$ GiB - the gap scales with the drive.',
          'Hence (d): the ladder reads 2.34, 4.63, 6.87 and 9.05 percent at kB, MB, GB and TB - the percentage grows because the exponent gap between $2^{10k}$ and $10^{3k}$ grows with the rung, and nobody stole anything.',
        ], answer: '1 TB = 10¹² bytes = 931.32 GiB; gap 92.68 GiB; 500 GB shows 465.66 GiB; the gap ladder 2.34 / 4.63 / 6.87 / 9.05 percent, growing with the rung.' },
        { q: '(Exam-style) Compute, by the law E = L x log2 N: (a) 8 characters over the full 62-symbol mix; (b) 16 lowercase letters; (c) 16 full-mix. (d) State the headline the rows prove, and the two NIST numbers.', solution: [
          'Take (a): $8 \\times \\log_2 62 = 47.63$ bits.',
          'Now, (b): $16 \\times \\log_2 26 = 75.21$ bits.',
          'So, (c): $16 \\times \\log_2 62 = 95.27$ bits - the top of the pinned ladder.',
          'Hence (d), the headline: LENGTH BEATS COMPLEXITY - the 16-lowercase row (75.21) beats the 8-full-mix row (47.63), which is why the passphrase is the modern habit.',
          'Check the standard: NIST SP 800-63B sets a minimum of 8 characters and says systems should allow at least 64, so passphrases work. The search spaces behind the rows run from $10^4 = 10{,}000$ for a 4-digit PIN to about $4.77 \\times 10^{28}$ for $62^{16}$.',
        ], answer: '47.63, 75.21 and 95.27 bits; length beats complexity (75.21 > 47.63); NIST: minimum 8, allow 64.', figures: [
          { caption: 'The entropy board for this solution: the law applied to the four decisive rows, the length-beats-complexity bar highlighted, and the 20-lowercase near-match noted.', svg: cf7REntropySvg() },
        ] },
        { q: '(Exam-style) A raw bitmap measures 1920 x 1080 at 3 bytes (RGB) per pixel. (a) Compute its size in bytes. (b) Express it in MiB and in decimal MB. (c) Say why this number explains what every image format does, and name one lossless and one lossy strategy.', solution: [
          'Take the product: $1920 \\times 1080 \\times 3 = 6{,}220{,}800$ bytes.',
          'Now, the binary price: $6{,}220{,}800 / 1{,}048{,}576 = 5.93$ MiB.',
          'So, the decimal price: $6{,}220{,}800 / 10^6 = 6.22$ MB - one file, two honest names, the 7.3 ladders reconciled.',
          'Then the why: raw bitmaps are enormous, so every image format is a compression strategy standing on this number.',
          'Hence the strategies: PNG squeezes LOSSLESSLY - every bit returns; JPEG throws the high-frequency detail the eye barely misses away, permanently, and re-saving compounds the loss (generation loss).',
        ], answer: '6,220,800 bytes = 5.93 MiB = 6.22 MB; PNG is the lossless strategy, JPEG the lossy one - both exist because the raw bitmap is enormous.' },
        { q: '(Exam-style, mixed) From /home/mira/Documents/school, resolve ../../Music/song.mp3; then judge the file you land on: its family, its compression class, and what its first bytes would be if it were an MP3 with an ID3 tag. Finally, name the one 7.2 lesson that protects you if its name were really song.mp3.exe.', solution: [
          'Walk the path first: the two dot-dots pop school and Documents, leaving /home/mira; push Music, name the file - /home/mira/Music/song.mp3.',
          'Now, judge the label: .mp3 belongs to the audio family (5 extensions: .mp3, .wav, .flac, .aac, .ogg).',
          'So, judge the class: MP3 is LOSSY - it removes the barely-audible sound, irreversibly, unlike the lossless FLAC in the same family.',
          'Then the truth layer: an MP3 carrying an ID3 tag opens 49 44 33, reading ID3 - the signature the file checker reads whatever the label says.',
          'Hence the protection: read the name to the LAST dot, because .exe after .mp3 is the hidden-extension trick - and showing extensions is the one-setting repair.',
        ], answer: 'the walk lands at /home/mira/Music/song.mp3: audio family, lossy, ID3 opening 49 44 33; and a trailing .exe would be the hidden-extension trojan costume - show extensions and read to the last dot.' },
        { q: '(Reflection) Your digital footprint has an active half and a passive half. Define each with one example, give the four-habit privacy hygiene census, and state the honest trade the cloud-storage note asks you to make knowingly.', solution: [
          'Define the halves: the ACTIVE footprint is what you deliberately post - the photo you upload; the PASSIVE footprint is the data collected about you - the browsing logs and cookies that quietly ledger your visits.',
          'Now, the census: strong unique passwords (the entropy law applied), think before posting (the active half), review privacy settings (the passive half), log out of shared machines.',
          'So, the reuse domino belongs inside the first habit: one leaked password opens every site that shares it, which is why uniqueness is not optional.',
          'Then the cloud trade: cloud storage is convenient and serves as the 3-2-1 offsite copy - but your files then live on someone else\'s machines.',
          'Hence the reflection\'s honest close: the footprint is manageable, not erasable - manage it knowingly, the way this chapter has managed every other trade.',
        ], answer: 'active = what you deliberately post, passive = what is collected about you (logs, cookies); hygiene: unique strong passwords, think before posting, review privacy settings, log out; the cloud trade: convenience and the offsite copy, at the price of someone else\'s machines.' },
      ] },
    ] },

    // ================================================================
    // 9. THE VOCABULARY HARVEST
    // ================================================================
    { kind: 'heading', text: 'The Vocabulary Harvest' },
    { kind: 'para', text: 'The chapter\'s terms, one line each - the glossary the three lessons built and this review re-shelved. Think of it as a treasure map of words, with X marking each term. Cover the right column and read the left as a roll call; any silence names the lesson to reopen.' },
    { kind: 'terms', items: [
      { term: 'file', def: 'a named sequence of bytes the system stores, moves and deletes as one unit, plus its metadata.' },
      { term: 'metadata', def: 'the data about the data: name, size in bytes, timestamps (created, modified), type, permissions.' },
      { term: 'folder (directory)', def: 'a container for files and other folders; nesting builds the tree.' },
      { term: 'tree', def: 'the shape nesting builds: one root, every node with exactly one parent, names unique within one folder.' },
      { term: 'absolute path', def: 'a path from the root, starting with the slash (or a Windows drive letter): /home/mira/Documents/school/essay.odt.' },
      { term: 'relative path', def: 'a path from the current working directory, walking up with . and .. and down by name.' },
      { term: 'current working directory', def: 'the folder a relative path starts from - the CWD every resolution walk begins at.' },
      { term: 'desktop metaphor', def: 'the screen-as-desk convenience: icons for files and folders, drag-to-trash for discard - layered over the tree, not the truth of it.' },
      { term: 'extension', def: 'the suffix after the final dot: a promise about format the OS and apps read - a label, not a guarantee.' },
      { term: 'file format', def: 'the agreed way a file\'s bytes are laid out; the chapter\'s census: 8 families, 37 extensions.' },
      { term: 'plain text', def: 'a file of readable character codes line by line (.txt, .csv, .html, .json, .py) - it survives round trips.' },
      { term: 'binary file', def: 'a file of raw bytes only its owning program understands (.png, .jpg, .docx, .exe, .mp3) - it corrupts on sloppy transfer.' },
      { term: 'lossless compression', def: 'compression that preserves every bit - PNG, GIF, FLAC, ZIP - the file re-expands to the exact original.' },
      { term: 'lossy compression', def: 'compression that discards detail permanently - JPEG drops high-frequency image detail, MP3 and AAC drop barely-audible sound; re-saving compounds it (generation loss).' },
      { term: 'run-length encoding', def: 'compression by naming runs: 12 A\'s become the pair 12A (4:1, 75 percent) - and ABABABAB doubles, because it is a bet on pattern.' },
      { term: 'magic number', def: 'the fixed signature in a file\'s first bytes - PNG 89 50 4E 47 0D 0A 1A 0A, ZIP 50 4B 03 04 - what file checkers and antivirus actually read.' },
      { term: 'storage unit ladder', def: 'the two honest systems: binary KiB, MiB, GiB, TiB at 1024 a rung; decimal kB, MB, GB, TB at 1000 - IEC 1998 named them apart.' },
      { term: '3-2-1 rule', def: 'the backup baseline: at least 3 copies (1 original + 2 backups) on 2 media kinds with 1 offsite.' },
      { term: 'offsite copy', def: 'the backup that survives ransomware and fire because it was never in the room - the 1 of 3-2-1.' },
      { term: 'entropy', def: 'password strength in bits: E = L x log2 N over L characters and N symbols - length beats complexity.' },
      { term: 'passphrase', def: 'a long, memorable password of ordinary words - the modern habit the entropy ladder proves right (NIST: allow at least 64).' },
      { term: 'two-factor authentication', def: 'the second lock: something you know plus something you have - it survives a stolen password.' },
      { term: 'encryption', def: 'turning readable plaintext into scrambled ciphertext with a key; decryption reverses it with the key.' },
      { term: 'malware', def: 'the umbrella of six: virus, worm, trojan, ransomware, spyware, adware.' },
      { term: 'ransomware', def: 'the malware that encrypts your files and demands payment - the 3-2-1 rule is the answer that survives it.' },
      { term: 'digital footprint', def: 'the trail you leave: active (what you deliberately post) and passive (what is collected about you).' },
    ] },

    // ================================================================
    // 10. CHECK YOURSELF
    // ================================================================
    { kind: 'heading', text: 'Check Yourself' },
    { kind: 'quiz', items: [
      { q: 'How many FOLDERS does the chapter\'s pinned /home/mira tree contain?', options: ['5', '6', '3', '11'], answer: 1, explain: 'The tree has six folders - home, mira, Documents, school, Pictures, Music. Say the census as a pair: 6 folders, 5 files. Option 0 quotes the FILE count (essay.odt, data.csv, notes.txt, picnic.png, song.mp3). Option 3 counts only the folders DIRECTLY under mira (Documents, Pictures, Music), forgetting home, mira itself and school. Option 4 adds the two censuses to get the 11 total nodes - the tree\'s size, not its folder count. Depth tells the same story: the school files sit at depth 5, and every component of that path is a folder except the last.' },
      { q: 'AAAAAAAAAAAA (12 bytes) run-length encodes to the pair 12A (3 bytes). What is the compression ratio?', options: ['4:1', '3:1', '2:1', '12:1'], answer: 0, explain: 'The ratio is bytes in over bytes out: $12/3 = 4{:}1$, a saving of $9$ of $12$ bytes $= 75\\%$ - the pinned witness, and the honest half of the story. Option 1 miscounts the output as 4 bytes (perhaps pricing the pair as two digits, one letter and a separator that RLE never writes). Option 2 quotes the FAILURE case\'s expansion factor - ABABABAB pays 16 bytes for 8, a 2x expansion, which is a loss, not a ratio. Option 4 divides by the single letter A as if the count marker cost nothing. And the deeper lesson travels with the answer: compression is a bet on pattern, never a law.' },
      { q: 'A file named report.txt begins with the bytes 89 50 4E 47 0D 0A 1A 0A. What is it really?', options: ['a plain text file, because the .txt extension says so', 'a JPEG image wearing a text label', 'a ZIP archive, since text files are secretly archives', 'a PNG image - the signature outranks the extension'], answer: 3, explain: 'Those eight bytes are PNG\'s magic number, with the letters P, N, G riding inside at 50 4E 47. The file is a PNG whatever its label claims, because the extension is a label, not a guarantee, and renaming changes zero content bytes. Option 0 trusts the label over the bytes - exactly backwards. Option 1 names JPEG\'s true signature, which is FF D8 FF, not these bytes. Option 2 names ZIP\'s signature 50 4B 03 04 (PK) - the one that six OFFICE extensions sniff, not this file. This is the question the whole magic-number table exists to answer.' },
      { q: 'By the chapter\'s entropy law E = L x log2(N), which password is the STRONGEST?', options: ['8 characters, full 62-symbol mix (47.63 bits)', '12 characters, lowercase only (56.41 bits)', '12 characters, full mix (71.45 bits)', '16 characters, lowercase only (75.21 bits)', '16 characters, full mix (95.27 bits)'], answer: 4, explain: 'Sixteen characters over the 62-symbol alphabet give $16 \\times \\log_2 62 = 95.27$ bits - the top row of the pinned ladder. Option 0 gives $47.63$; option 1 gives $56.41$; option 2 gives $71.45$; option 3 gives $75.21$. Every option is a real row, which is why the ladder must be known, not guessed. Note the two lessons inside the answer. Length beats complexity - the 16-lowercase row beats the 8-full-mix row by 27.58 bits. Yet at EQUAL length the mix still wins. And even 20 lowercase only reaches 94.01, one breath short of the champion.' },
      { q: 'In the 3-2-1 backup rule, what does the 1 require?', options: ['one copy of the data in total', 'one kind of storage medium only', 'one copy kept offsite', 'one password protecting every archive'], answer: 2, explain: 'The rule reads: at least 3 copies of important data - one original plus two backups - on 2 different kinds of media, with 1 copy kept offsite, beyond the reach of the ransomware and fire that take every drive in the room. Option 0 confuses the 1 with the 3 (three copies, not one). Option 1 confuses it with the 2 (two media KINDS - the census runs to six, from internal SSD to cloud). Option 3 invents a rule the chapter never states - and one password for every archive is the reuse domino, the opposite of hygiene. The refinements 3-2-1-1-0 and 4-3-2 grow the family, but the baseline is 3-2-1.' },
    ] },
    { kind: 'para', text: 'The chapter closes here. Three lessons ago you owned a machine. Now you own its digital space - the tree your files live in, the contracts they carry, the ladder that prices them in two honest systems, and the protections that keep them yours. That means three copies on two media with one offsite. A passphrase priced in bits. A second factor on the door. And a footprint you manage knowingly. Take the tree, the census and the ladders through whichever door opens next: \'Operating Systems\' for the machinery under the tree, \'Cybersecurity\' for the full threat theory, \'Computer Networks\' for the cloud that carries your offsite copy. The review\'s last word is the chapter\'s first principle. A file is bytes plus a name, and both halves deserve your understanding - the name you keep honest, the bytes you keep backed up. Three lessons, one map, fifteen questions - you sat them all. Well done.' },
  ],
}

export const chapter7: Chapter = {
  number: 7,
  slug: 'files-and-your-digital-space',
  title: 'Files and Your Digital Space',
  summary: 'Chapter 7 is about your own corner of the computer. First the **file**: a named box of bytes, with folders as drawers and the desktop as a friendly picture. Then the honest contracts: the extension at the end of a name, and how files shrink (some perfectly, some by letting go). Then the craft of keeping your space tidy and safe: good names, the 3-2-1 backup rule, strong passwords, encryption. The deep file-system machinery is handed off to the Operating Systems and Databases books.',
  status: 'complete',
  lessons: [
    lesson71, lesson72, lesson73, lesson7R,
  ],
  plannedLessons: [],
}
