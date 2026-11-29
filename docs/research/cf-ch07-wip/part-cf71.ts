import type { Lesson } from '../../../src/data/library/types'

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
  struct: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488',
  tealInk: '#0f766e', conn: '#d97706', accent: '#ea580c', warn: '#dc2626',
  panelA: '#ffedd5', panelB: '#fef3c7', faint: '#5eead4', white: '#ffffff',
  paper: '#fffdf5',
}
const f71 = 'ui-sans-serif, system-ui, sans-serif'

/* text helper — one canonical attribute order (x, y, weight, size,
   fill, anchor) so the engine's clip audit can parse every label */
function cf71T(x: number, y: number, size: number, fill: string, anchor: 'start' | 'middle' | 'end', txt: string, bold = false): string {
  return `<text x="${x}" y="${y}"${bold ? ' font-weight="bold"' : ''} font-size="${size}" fill="${fill}" text-anchor="${anchor}">${txt}</text>`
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
    s.push(`<line x1="${e[0]}" y1="${e[1]}" x2="${e[2]}" y2="${e[3]}" stroke="${e[4] ? c71.accent : c71.conn}" stroke-width="${e[4] ? 2.5 : 1.8}"/>`)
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
  s.push(`<rect x="36" y="64" width="310" height="186" rx="10" fill="${c71.white}" stroke="${c71.struct}" stroke-width="2.5"/>`)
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
  s.push(`<line x1="150" y1="215" x2="150" y2="184" stroke="${c71.accent}" stroke-width="2.5"/>`)
  s.push(`<polygon points="144,186 156,186 150,178" fill="${c71.accent}"/>`)
  s.push(cf71T(162, 202, 9.5, c71.accent, 'start', '.. pops school'))
  s.push(`<line x1="150" y1="145" x2="150" y2="114" stroke="${c71.accent}" stroke-width="2.5"/>`)
  s.push(`<polygon points="144,116 156,116 150,108" fill="${c71.accent}"/>`)
  s.push(cf71T(162, 132, 9.5, c71.accent, 'start', '.. pops Documents'))
  s.push(`<line x1="235" y1="92" x2="377" y2="92" stroke="${c71.accent}" stroke-width="2.5"/>`)
  s.push(`<polygon points="378,86 378,98 386,92" fill="${c71.accent}"/>`)
  s.push(cf71T(307, 82, 9.5, c71.accent, 'middle', 'push Music'))
  s.push(`<line x1="470" y1="109" x2="470" y2="206" stroke="${c71.accent}" stroke-width="2.5"/>`)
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
      s.push(`<line x1="${x1 + 2}" y1="${by + 20}" x2="${x1 + 14}" y2="${by + 20}" stroke="${c71.accent}" stroke-width="2.2"/>`)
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
    'By the end of this lesson you can define a file as a named sequence of bytes stored as one unit, list its six metadata fields - name, size in bytes, created and modified timestamps, type, permissions - and say which part of a file the metadata is not.',
    'By the end of this lesson you can draw any folder structure as a tree and run the census on the pinned /home/mira tree: 6 folders (home, mira, Documents, school, Pictures, Music), 5 files, 11 nodes, 10 edges, with the school files sitting at depth 5.',
    'By the end of this lesson you can retell the history of the desktop metaphor honestly - Xerox 8010 Star 1981, Apple Lisa 1983, Macintosh 1984, Windows 1.0 1985, with David Canfield Smith credited with naming it - and state why the metaphor is a convenience layered over the tree rather than the truth of the system.',
    'By the end of this lesson you can resolve any path against a current working directory using the stack machine: each .. pops one name, each ordinary name pushes, . changes nothing - so ../Pictures/picnic.png from /home/mira/Documents lands on /home/mira/Pictures/picnic.png, and ../../Music/song.mp3 from the school folder lands on /home/mira/Music/song.mp3 after exactly 2 ups.',
    'By the end of this lesson you can judge filenames like a craft: the 8.3 ceiling of 12 characters, the 255-character name rung, the MAX_PATH 260 = 3 + 256 + 1 decomposition, the 9 forbidden Windows characters against Linux\'s 2, and the case verdicts - Essay.ODT equals essay.odt on Windows but not on Linux.',
    'By the end of this lesson you can catch and repair the version-sort trap - lexicographic order puts v10 before v2 because the character 1 (0x31) sorts before 2 (0x32) - using zero-padding (v09 before v10) or ISO dates (2026-11-09 sorting before 2026-11-10), and name the good habits: no spaces, hyphens or underscores, padded numbers, date-stamped names.',
  ],
  prerequisites: ['cf-unit-6-completion-review'],
  sources: ['cs-cf-web-ground-ch07'],
  blocks: [
    // ================================================================
    // 1. WHY FILES AT ALL
    // ================================================================
    { kind: 'heading', text: 'Why Files At All' },
    { kind: 'para', text: 'Chapters 1 to 6 built you a machine and taught it to talk: the box and its brain, the software families, the operating system running the show, and then the wires and the air that join machine to machine. Through all of that, one quiet assumption did the carrying. Every photograph you sent, every document you opened, every song you streamed arrived as a **file** - a named thing, with an address, that some system stored for you and handed back on request. This chapter finally opens the box of boxes: what a file actually is, how folders organise them into a tree, how paths name a place in that tree, and how the picture on your screen - the desktop with its icons and its trash can - relates to the machinery underneath. Lesson 7.1 is the user-level meeting with your digital space; the chapter then walks on to what you do inside it.' },
    { kind: 'para', text: 'Start with the ordinary experience, because the whole subject is the systematisation of it. You save an essay and find it again next week. You keep school work and photographs in separate places, so neither buries the other. You rename a file so its name tells you what it is. You copy a file to a pen drive, move a file between folders, and drop one into the trash when it is no longer wanted. Move, copy, rename, delete, organise: five verbs, and behind them two nouns - files and folders. The nouns are the subject of this lesson, and the verbs return in the next one, where you will meet them again as the file manager\'s commands.' },
    { kind: 'para', text: 'One piece of honesty before we begin, and it sets the method for the whole chapter. This lesson teaches the **user-level** vocabulary of files: what a file is from the outside, how the tree is shaped, how paths resolve, how names should behave. The deep machinery underneath - how the system actually allocates disk blocks to a file, what an inode is, how journaling survives a crash, how permissions get enforced - belongs to another door on this shelf: the **Operating Systems** book owns that ground, and we will name the doorstep when we reach it. What you learn here is the meeting layer every user, every programmer and every examination meets first. Learn it as a driver learns a car: thoroughly, honestly, and without pretending to be the engine.' },

    // ================================================================
    // 2. THE FILE
    // ================================================================
    { kind: 'heading', text: 'The File: A Named Sequence of Bytes' },
    { kind: 'para', text: 'Strip away the icons and the applications and ask what the system is actually keeping for you, and the answer is strikingly small. An essay, a photograph, a song, a spreadsheet - each reduces to a **sequence of bytes**, stored by the system as one unit, reached by a name. That is the whole idea, and it deserves a formal statement.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — file', text: 'A **file** is said to be a named sequence of bytes that the system stores as a single unit. Every file carries, alongside its bytes, a small record of **metadata**: the name, the size in bytes, the timestamps (created and modified), the type, and the permissions. Symbolically: file = bytes (the cargo) + metadata (the label on the box), and it is the file - not a fragment of it - that the system moves, copies, renames and deletes as one thing.' },
    { kind: 'para', text: 'Two halves of that definition pull in different directions, and both matter. The **bytes** are the cargo: the actual characters of the essay, the actual samples of the song, the actual pixel values of the photograph. Nothing else in the definition cares what those bytes mean - the file system stores them faithfully and blindly. The **metadata** is the label on the box: the name you call the file by, its size measured in bytes, the moment it was created and the moment it was last modified, the type the name\'s extension declares, and the permissions that say who may read or change it. Six fields, and not one of them is the cargo.' },
    { kind: 'table', caption: 'The six-field metadata census every file carries. Read it as the label on the box; the bytes inside stay untouched by every field.', head: ['Field', 'What it records', 'A value you might see'], rows: [
      ['name', 'what you call the file, extension included', 'essay.odt'],
      ['size', 'the length of the byte sequence', '4,194,304 bytes'],
      ['created', 'the timestamp of first existence', '2026-11-09'],
      ['modified', 'the timestamp of the last change', '2026-11-29'],
      ['type', 'the kind of content the extension declares', 'ODT document'],
      ['permissions', 'who may read, write or execute it', 'read + write'],
    ] },
    { kind: 'para', text: 'The metadata is not decoration; it is what the system answers with when you ask ordinary questions. Ask *how big is this song?* and the system reads the size field - no need to touch a single byte of the music. Ask *what did I change most recently?* and it sorts by the modified timestamp. Ask *may I open this?* and it consults the permissions. A file browser can list a thousand files in a blink precisely because the answers live in the labels, not in the cargo. And when a file is copied, it is both halves that travel: the bytes, and a fresh label - typically with a new created timestamp and a new location recorded for it.' },
    { kind: 'example', title: 'Illustration 1. The metadata card: a music file shows size 4,194,304 bytes, created 2026-11-09, modified 2026-11-29 - name all six metadata fields and say which one the system did NOT have to read the song to answer.', steps: [
      'Take the census in order: name, size, created, modified, type, permissions.',
      'So, the name is song.mp3 - the label you and the system call it by.',
      'Now, the size reads $4{,}194{,}304$ bytes, which is $4 \\times 1{,}048{,}576 = 4$ MiB - the length of the byte sequence.',
      'And, the timestamps: created 2026-11-09, modified 2026-11-29 - twenty days of life.',
      'Next, the type is MP3 audio, declared by the extension; the permissions read: read + write.',
      'Hence all six are answered from the label alone - not one required reading a byte of the song itself.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'Note — the file is the unit of custody', text: 'Notice what the definition makes portable. Because the system stores the sequence as one unit, the file is the unit it can hand around: the attachment in a mail, the item in a download list, the thing a pen drive carries. Programs may open files and work on fragments of them, but custody - moving, copying, renaming, deleting - always happens to the whole file. Keep this in mind and the file manager of the next lesson will feel like bookkeeping rather than magic.' },
    { kind: 'para', text: 'A note on **types**, because the metadata field called type deserves one caution. Conventionally the type rides at the tail of the name after a dot: .odt for a document, .png for an image, .mp3 for audio, .csv for tabular data. But the extension is a promise made by naming convention, not a guarantee made by physics - rename song.mp3 to song.txt and the bytes do not change one whit. Modern systems inspect the bytes themselves when they must know, and lesson 7.2 takes up the full census of file types. For this lesson the extension is simply the fifth field of the metadata, a useful habit of naming rather than a law of nature.' },
    // ================================================================
    // 3. FOLDERS AND THE TREE
    // ================================================================
    { kind: 'heading', text: 'Folders and the Tree' },
    { kind: 'para', text: 'Files would be a stamp collection without an album: a thousand named things and no order among them. The **folder** is the album, and its power comes from one recursive permission - a folder may contain not only files but other folders. Nest a folder inside a folder inside a folder and the structure that grows is a **tree**, and that single shape is how every system you will ever use organises storage: Windows, macOS, Linux, Android, the cloud drives, all of them.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — folder (directory)', text: 'A **folder** (also called a **directory**) is said to be a container that holds files and other folders. Because folders nest inside folders, the whole storage structure forms a **tree**: it has exactly one **root**, every node except the root has exactly one **parent** folder, and inside any one folder no two children share a name. Symbolically: storage = a tree with one root, many depths, unique sibling names - and a **path** is simply the list of folders from the root down to any node.' },
    { kind: 'para', text: 'The three clauses of that definition each earn their place. *One root*: somewhere at the very bottom of everything there is a single top-level folder - written / (a lone slash) on Linux and macOS, a drive letter like C: on Windows - and everything else lives inside it or inside one of its descendants. *One parent each*: a folder may live inside exactly one parent folder, never two; that is what makes the shape a tree rather than a tangled web, and it is why there is always exactly one way down from the root to any file. *Unique sibling names*: inside one folder, names must not collide - you cannot hold two different files both called essay.odt inside the same school folder - but the same name may happily appear in different folders, which is why every machine on earth can have its own Documents.' },
    { kind: 'callout', tone: 'theorem', title: 'Theorem — the tree laws', text: 'For any storage tree: (i) there is exactly one root, and every other node has exactly one parent; (ii) therefore the number of edges is exactly the number of nodes minus one; (iii) the **depth** of a node - the count of folders from the root down to it - is well defined, and a path spelling those folders in order names the node unambiguously. Hence: nodes = folders + files, edges = nodes - 1, and no two siblings share a name.' },
    { kind: 'para', text: 'Now meet the tree this lesson will carry through every figure, Illustration and exercise - pinned once, used everywhere. Mira is a student with a home area called, naturally enough, her home folder, and inside it she keeps three folders: Documents, Pictures and Music. Documents holds her school folder, and the school folder holds two files; Documents also holds a loose note; Pictures holds one photograph; Music holds one song. Drawn honestly:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) /home/mira/Documents/school/essay.odt - the essay, deepest of all;',
      '(ii) /home/mira/Documents/school/data.csv - its data file, beside it;',
      '(iii) /home/mira/Documents/notes.txt - a loose note one level up;',
      '(iv) /home/mira/Pictures/picnic.png - the photograph;',
      '(v) /home/mira/Music/song.mp3 - the song.',
    ] },
    { kind: 'figure', caption: 'The pinned tree: six folders (home, mira, Documents, school, Pictures, Music) and five files (essay.odt, data.csv, notes.txt, picnic.png, song.mp3) - 11 nodes joined by 10 edges, exactly one root, every node one parent. The orange edges trace the witness path the lesson keeps returning to: /home/mira/Documents/school/essay.odt, five components after the root.', svg: cf71TreeSvg() },
    { kind: 'para', text: 'Run the census on the figure, because counting is how you make a structure yours. Folders: home, mira, Documents, school, Pictures, Music - **6 folders**. Files: essay.odt, data.csv, notes.txt, picnic.png, song.mp3 - **5 files**. Total nodes: $6 + 5 = 11$, and by the tree laws exactly $11 - 1 = 10$ edges. Depths: home sits at depth 1, mira at 2, the three content folders at 3, school at 4; of the files, notes.txt, picnic.png and song.mp3 sit at depth 4, while the two school files - essay.odt and data.csv - sit at **depth 5**, the deepest points of the tree. Say the witness path out loud and the depth counts itself: home, mira, Documents, school, essay.odt - five names, five levels.' },
    { kind: 'example', title: 'Illustration 2. The census: count the folders, the files, the nodes and the edges of the pinned /home/mira tree, then verify the edge count against the one-parent law.', steps: [
      'Take the folders first: home, mira, Documents, school, Pictures, Music - so $6$ folders.',
      'Now, the files: essay.odt, data.csv, notes.txt, picnic.png, song.mp3 - so $5$ files.',
      'And, the nodes: $6 + 5 = 11$ in all.',
      'Check the edges by the tree law: every node except the root has exactly one parent, so edges $= 11 - 1 = 10$.',
      'Hence the census reads: 6 folders, 5 files, 11 nodes, 10 edges - and counting the edges one by one in the figure confirms the law.',
    ] },
    { kind: 'derivation', title: 'The tree census, derived', statement: 'Count the pinned /home/mira tree from its two rosters and the one-parent law, and check the depths against the witness path.', steps: [
      { label: 'Count the folders', formula: '6', explanation: 'home, mira, Documents, school, Pictures, Music - each a container, each drawn amber in the figure.' },
      { label: 'Count the files', formula: '5', explanation: 'essay.odt, data.csv, notes.txt, picnic.png, song.mp3 - the byte sequences themselves.' },
      { label: 'Add the nodes', formula: '6 + 5 = 11', explanation: 'folders and files together are the nodes of the tree.' },
      { label: 'Apply the one-parent law', formula: '11 - 1 = 10', explanation: 'every node except the root contributes exactly one edge to its parent, so the edge count is nodes minus one.' },
      { label: 'Verify the deepest depth', formula: '\\text{depth}(\\text{essay.odt}) = 5', explanation: 'home, mira, Documents, school, then the file itself - five levels down from the root.' },
    ], result: 'The pinned tree carries $11$ nodes and $10$ edges, with depths running from 1 to 5 - and the school files deepest of all.' },
    { kind: 'example', title: 'Illustration 3. The depth count: at what depth do essay.odt and notes.txt sit, and what is the depth of the school folder itself?', steps: [
      'Take essay.odt and walk down from the root: home (1), mira (2), Documents (3), school (4), essay.odt (5).',
      'So, the essay sits at depth 5 - the count of names below the root, file included.',
      'Now, notes.txt: home (1), mira (2), Documents (3), notes.txt (4) - depth 4, one level shallower.',
      'And, the school folder itself: home (1), mira (2), Documents (3), school (4) - depth 4, same level as notes.txt.',
      'Hence the file depths span 4 to 5, and the deepest folders sit at 4 - the tree is five levels tall in all.',
    ] },
    { kind: 'equation', latex: '\\text{depth}(p) = \\#\\{\\text{components of } p \\text{ after the root}\\} = 5 \\text{ for } \\texttt{/home/mira/Documents/school/essay.odt} \\tag{1}', note: 'The depth of a node is the number of path components below the root. The witness path has five - home, mira, Documents, school, essay.odt - and the same path written out is 37 characters long, slashes included.' },
    { kind: 'callout', tone: 'insight', title: 'Note — unique names, repeated freely', text: 'The sibling-name rule is local, not global, and that locality is a feature. Mira\'s tree may hold notes.txt inside Documents while a thousand other folders on the same disk hold their own notes.txt; no collision occurs because they never share a parent. Only inside one folder does a name have to be unique - which is also why renaming a file inside its own folder needs care, and why the same name at different depths is not a contradiction but the norm.' },
    { kind: 'para', text: 'One vocabulary note before the metaphor arrives, because two words for one idea trip examinations. **Folder** and **directory** are synonyms: the first is the desktop-metaphor word (a picture of a paper folder), the second is the older system word (a listing of names - the directory - that the system keeps for each container). Graphical interfaces say folder; commands and textbooks often say directory; the examination world uses both interchangeably, and so shall we. A **subfolder** or **subdirectory** is simply a folder inside another; the folder containing it is its **parent**, and two folders sharing a parent are **siblings** - Mira\'s Documents, Pictures and Music are the three siblings of her tree.' },

    // ================================================================
    // 4. THE DESKTOP METAPHOR
    // ================================================================
    { kind: 'heading', text: 'The Desktop Metaphor, Honestly Historicized' },
    { kind: 'para', text: 'Where did the picture on your screen come from - the one with its little document icons, its folder icons, its trash can in the corner? It did not fall from the sky, and it is older than most of its users. The picture is a **metaphor**: the screen as a desk top, files as papers on it, folders as file folders, deletion as dropping a paper into a waste-paper basket. Like every good metaphor it works by promising that the unfamiliar (a storage tree of numbered bytes) will behave like the familiar (an office desk). And like every metaphor it is a convenience layered over a different truth - the truth you have already met, for the machine keeps a tree.' },
    { kind: 'callout', tone: 'historical', title: 'History — the metaphor gets a commercial ship date', text: 'Our own retelling of the record. The desktop metaphor was born at Xerox\'s research outpost, where David Canfield Smith is credited with naming it: his 1970s doctoral work argued that a computer screen could model a physical desk, papers and folders included. The **Xerox 8010 Star** shipped in **1981** as the first commercial system built around the GUI - windows, icons, menus, the desktop metaphor - and it priced like furniture, selling to offices rather than homes. **Apple Lisa** followed in **1983** (a 2-year gap), the **Macintosh** in **1984** (1 year later again) carrying the metaphor to the mass market, and **Windows 1.0** in **1985** (1 more year) brought it to the IBM-compatible world. Note the two gaps worth quoting: Star to Mac is 3 years, Mac to Windows 1.0 is 1 year - the idea spread fast once it shipped. Anecdotes about who saw what at Xerox and what was borrowed are labours of legend; the dates and the ship order are the verifiable spine, and they are the ones this lesson pins.' },
    { kind: 'figure', caption: 'The desktop metaphor map: a screen offering two document icons, a folder icon and a trash can, each mapped by an arrow to its tree reality - icons are files, the folder icon is a directory, the trash can is the delete command. The Xerox 8010 Star (1981) was the first commercial system to ship this picture; the machine underneath never stopped keeping a tree.', svg: cf71DeskSvg() },
    { kind: 'para', text: 'Read the figure as a translation table and you hold the whole metaphor. The document icon on the desktop *is* a file - the same named byte sequence, wearing a picture. The folder icon *is* a directory - double-click it and the system walks one level down the tree and shows you that node\'s children. The trash can *is* a command - drag an icon onto it and you have issued a delete, or at least the first stage of one. Nothing new is created by the picture; it only makes the tree wearable. That is the honest reading, and it is worth saying plainly: **the metaphor is a convenience layered over the tree, not the truth of the system**. The desk is theatre; the tree is what is actually there.' },
    { kind: 'para', text: 'Where does the metaphor honestly mislead? In three spots worth naming now. First, the desktop itself is a folder - a special one the system shows you first, not a separate world; files on the desktop live in the tree like everything else. Second, the trash can suggests a place, and for a while deleted files do linger in a holding folder - but emptying it does not shred the bytes, it releases them; **Cybersecurity**, the book on this shelf that owns threat and recovery theory, keeps the full story of what deletion really leaves behind. Third, icons suggest that a file lives *on* the screen, when the screen is only ever a viewing window onto storage elsewhere - these days as often a cloud drive as the machine in front of you, a transport story owned by **Computer Networks**.' },
    { kind: 'example', title: 'Illustration 4. Reading the desktop on the tree: Mira drags picnic.png from her Pictures folder onto her desktop, then drops an old draft into the trash - translate both actions into tree language.', steps: [
      'Take the photograph first: dragging an icon changes only where the tree shows the file.',
      'So, picnic.png moves from the Pictures folder into the special desktop folder - one node, one new parent, still the same bytes of cargo.',
      'Now, the draft: dropping its icon on the trash issues the delete - strictly, a move into a holding folder from which the system may release the bytes.',
      'And, the screen never held either file - it only drew icons standing for files whose bytes live in storage.',
      'Hence both gestures are tree operations wearing desk clothing: a reparenting, and a staged deletion.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'Note — metaphors are for hands, trees are for minds', text: 'Use the metaphor for speed and the tree for truth. The desk picture tells your hand where to drag; the tree tells your head where things are, what a path means, and why the same name can exist twice. Every skill later in this chapter - searching, sorting, resolving paths - is a tree skill, and the students who struggle with file management are almost always trying to reason with the metaphor where only the tree will answer.' },
    // ================================================================
    // 5. PATHS: ABSOLUTE AND RELATIVE
    // ================================================================
    { kind: 'heading', text: 'Paths: Absolute and Relative' },
    { kind: 'para', text: 'A tree with unnamed places is a map without street names. The **path** is the naming system, and it could hardly be simpler: to name a node, list the folders you pass through from a starting point down to it, separated by slashes. The only real question is the starting point, and there are exactly two answers on offer - the root, or wherever you happen to be standing. Those two answers give the two kinds of path, and the difference between them is the single most useful idea in this lesson.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — absolute and relative paths', text: 'An **absolute path** is said to be a path that begins at the root of the tree: it starts with the slash character / and spells every folder from the root down to the node, so it names the node the same way no matter where you stand. A **relative path** is said to be a path that begins at the **current working directory** (CWD) - the folder you are working in right now - and spells only the remaining steps. Symbolically: absolute = / + components from the root; relative = components from the CWD, with . meaning right here and .. meaning the parent, one level up.' },
    { kind: 'para', text: 'Run both kinds on the witness file before formalising anything. The absolute path of Mira\'s essay is /home/mira/Documents/school/essay.odt - start at the root slash, then home, then mira, then Documents, then school, then the file: **5 components after the root**, and 37 characters written out. A relative path for the same file depends on where you stand: standing in /home/mira you would write Documents/notes.txt to reach the loose note (2 components), and standing in /home/mira/Documents you would write school/essay.odt (2 components again). Same tree, same file, shorter directions - because the start is understood.' },
    { kind: 'para', text: 'Why do systems offer both? Because each is honest about a different need. The absolute path is a **full address** - the postal address of the file, valid from anywhere, essential when you must name a file unambiguously: in a configuration file, in a program, in an examination answer. The relative path is **directions from where you stand** - shorter, and quietly smarter: if Mira renamed her whole Documents folder to Schoolwork, every relative path inside it would keep working unchanged, while absolute paths written down elsewhere would all break. Programmers lean relative for exactly this reason; archivists lean absolute. You will lean on both.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — the current working directory and the two dots', text: 'The **current working directory** (CWD) is said to be the folder a program or session treats as *here* - the anchor for every relative path it uses. Two special names live inside every folder: **.** (a single dot) names the folder itself, and **..** (dot-dot) names its parent, one level up. Symbolically: from any folder F, the path . stays at F, and each .. pops exactly one folder name off the stack of the path down to F.' },
    { kind: 'para', text: 'The two dots are where path arithmetic becomes a skill, so take them slowly. Standing in /home/mira/Documents, the name of your location ends in Documents, so .. means: drop that last name - you are at /home/mira. Standing one level deeper, in /home/mira/Documents/school, one .. takes you to /home/mira/Documents and a second .. takes you to /home/mira. Each .. pops exactly one name, and the order is always the same: walk up one rung per dot-dot, then walk down by any names that follow. This is a **stack** - a pile of folder names - and resolving a relative path is pushing and popping that pile. Say it as a procedure:' },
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
    { kind: 'para', text: 'Now run the machine on the three pinned walks - the ones this lesson, its figures and its examinations keep returning to. Walk one, the single pop: from /home/mira/Documents, resolve ../Pictures/picnic.png. Walk two, the double pop: from /home/mira/Documents/school, resolve ../../Music/song.mp3. Walk three, the full circle: from /home/mira/Documents/school, resolve ../../Documents/school/data.csv. The figure draws the second of these, the deepest; read it as the machine\'s trace made visible.' },
    { kind: 'figure', caption: 'The dot-dot walk: resolving ../../Music/song.mp3 from /home/mira/Documents/school as a numbered staircase - pop school, pop Documents (2 ups in all), landing at /home/mira, then push Music and descend to the file. Every relative path resolves by exactly this push-and-pop arithmetic.', svg: cf71WalkSvg() },
    { kind: 'example', title: 'Illustration 5. One file, two addresses: write the location of essay.odt (a) as an absolute path, (b) as a relative path from /home/mira, (c) as a relative path from /home/mira/Documents.', steps: [
      'Take the absolute form first: start at the root and spell every folder - /home/mira/Documents/school/essay.odt, 5 components after the root.',
      'So, (b) from /home/mira the walk is Documents, school, essay.odt: the relative path Documents/school/essay.odt.',
      'Now, (c) from /home/mira/Documents the first component is already behind you: school/essay.odt.',
      'Check the saving: 5 components shrink to 3, then to 2 - each step up the tree shortens the directions by one name.',
      'Hence the same file answers to three honest addresses, and the choice among them is a choice of where you stand.',
    ] },
    { kind: 'example', title: 'Illustration 6. The single pop: from /home/mira/Documents, resolve ../Pictures/picnic.png step by step.', steps: [
      'Take the CWD stack: home, mira, Documents - three names below the root.',
      'So, the .. pops the last name: Documents leaves, and the stack reads home, mira - you stand at /home/mira.',
      'Now, Pictures pushes onto the stack: home, mira, Pictures - the folder /home/mira/Pictures.',
      'And, the final component is a file name: picnic.png completes the walk.',
      'Hence ../Pictures/picnic.png from /home/mira/Documents is /home/mira/Pictures/picnic.png - one pop, one push, one leaf.',
    ] },
    { kind: 'example', title: 'Illustration 7. The double pop: from /home/mira/Documents/school, resolve ../../Music/song.mp3 step by step.', steps: [
      'Take the CWD stack: home, mira, Documents, school.',
      'So, the first .. pops school - the stack reads home, mira, Documents.',
      'Now, the second .. pops Documents - the stack reads home, mira, and you stand at /home/mira.',
      'And, Music pushes down, then the file name lands: song.mp3.',
      'Hence ../../Music/song.mp3 from /home/mira/Documents/school is /home/mira/Music/song.mp3 - exactly 2 ups, then one push, then the leaf.',
    ] },
    { kind: 'example', title: 'Illustration 8. The full circle: from /home/mira/Documents/school, resolve ../../Documents/school/data.csv and say what the walk proves.', steps: [
      'Take the CWD stack again: home, mira, Documents, school.',
      'So, two pops remove school and then Documents, landing at /home/mira.',
      'Now, push Documents, then school - the stack is home, mira, Documents, school again.',
      'And, the file data.csv completes a walk that ends where it started.',
      'Hence the resolution is /home/mira/Documents/school/data.csv - the CWD itself - proving that ..-walks are ordinary arithmetic: climb two, descend two, arrive home.',
    ] },
    { kind: 'derivation', title: 'Resolving the double pop, derived', statement: 'Start from the CWD stack [home, mira, Documents, school] and resolve ../../Music/song.mp3 component by component.', steps: [
      { label: 'Start from the CWD', formula: '[\\text{home}, \\text{mira}, \\text{Documents}, \\text{school}]', explanation: 'the stack holds one name per folder, from the root down to where you stand.' },
      { label: 'First dot-dot pops school', formula: '[\\text{home}, \\text{mira}, \\text{Documents}]', explanation: 'dot-dot means parent: the deepest name leaves the stack first.' },
      { label: 'Second dot-dot pops Documents', formula: '[\\text{home}, \\text{mira}]', explanation: 'the second pop lands at /home/mira - two ups in all.' },
      { label: 'Music pushes down', formula: '[\\text{home}, \\text{mira}, \\text{Music}]', explanation: 'an ordinary name enters the folder it names.' },
      { label: 'The leaf names the file', formula: '[\\ldots, \\text{song.mp3}]', explanation: 'the last component is a file, so the walk stops at it.' },
    ], result: 'The resolved path is /home/mira/Music/song.mp3 - two pops, one push, one leaf.' },
    { kind: 'para', text: 'A caution worth its own box: the dots are counted, not felt. Two dot-dots mean exactly two pops, wherever they appear - the system does not guess that you *meant* the folder next door. And a dot-dot never wraps: popping past the root is an error, reported plainly, because there is nothing above the root to pop into. Students who treat .. as *roughly up a bit* rather than *exactly one name* are the students whose files end up one folder away from where they intended.' },
    { kind: 'table', caption: 'The two path families against the questions that divide them. The first character of a path settles its family every time.', head: ['Question', 'Absolute path', 'Relative path'], rows: [
      ['where does it start?', 'the root of the tree', 'the current working directory'],
      ['how does it begin?', 'a leading slash / (or a drive letter on Windows)', 'a name, a dot, or a dot-dot'],
      ['is it valid from anywhere?', 'yes - a full address', 'only from its CWD'],
      ['pinned witness', '/home/mira/Documents/school/essay.odt (5 components)', 'school/essay.odt from /home/mira/Documents (2 components)'],
      ['who leans on it?', 'configurations, programs, examinations', 'everyday work, portable projects'],
    ] },
    { kind: 'para', text: 'And what of Windows, whose paths look like another dialect? The shape is the same tree with a different costume: a **drive letter** (C:) names the root of each disk, and the separator between components is the **backslash** instead of the slash. Mira\'s essay on a Windows machine would live at the address C:\\Users\\mira\\Documents\\essay.odt - drive letter, colon, backslash, then the same component-by-component descent, 5 components in all. Nothing conceptual changes: absolute still means rooted (now at a drive), relative still means from-here, and . and .. still mean the same two things. Only the punctuation differs - a dialect, not a different language.' },
    { kind: 'callout', tone: 'warn', title: 'Caution — the case verdict differs by system', text: 'On Windows, name-matching is **case-insensitive**: Essay.ODT and essay.odt are the same name, and saving the second over a folder holding the first rewrites the one file. On Linux, names are **case-sensitive**: Essay.ODT and essay.odt are two distinct files, and a folder can hold both at once. The same keystrokes, two different verdicts - so know your system before you rely on case to organise. A habit that travels safely between both worlds: let case decorate, never discriminate - school-reports.txt and SchoolReports.txt should not be two different files on purpose.' },
    { kind: 'para', text: 'That caution closes the path section with the one habit it teaches: **precision about where you stand**. Every path question - absolute or relative, Linux or Windows - reduces to two moves: name your starting point, then walk the components one at a time, popping on each dot-dot. The exercises hammer exactly this, and the examination world loves it because a path is either right or wrong with nothing in between - which makes it the rare computer-science question that marks itself.' },
    // ================================================================
    // 6. NAMING INSTINCTS
    // ================================================================
    { kind: 'heading', text: 'Naming Instincts' },
    { kind: 'para', text: 'You now have files, a tree and paths; what remains is the craft that binds them - **naming**. A filename is the one part of the metadata you write yourself, every day, forever; and like every daily habit it quietly decides whether your digital life runs smooth or snags. The rules of legal naming have a history worth knowing, because the history explains the rules\' odd shapes - and the examinations ask the numbers.' },
    { kind: 'para', text: 'The story begins in **1974**, with CP/M running on 8-inch floppy disks. Its designers gave every file an **8-character name and a 3-character type** - the famous **8.3** convention - chosen to fit the disk\'s modest directory records. MS-DOS inherited the convention whole when it adopted the FAT file system, and for two decades the ceiling held: 8 characters before the dot, 3 after, **12 characters in all** if you count the dot - SCHEDULE.TXT hits it exactly, and REPORTS.TXT (11 characters) slips under with a character to spare. The price was a generation of cryptic names: REPORT1.TXT, REPORT2.TXT, names that said nothing and sorted worse.' },
    { kind: 'figure', caption: 'The name-length ladder, bars drawn to one honest scale: CP/M in 1974 allowed 8 characters before the dot and 3 after (12 in all) on 8-inch floppies; VFAT, arriving with Windows 95, lifted names to 255 characters with spaces and multiple dots; and the Windows whole-path ceiling MAX_PATH stands at 260 = 3 + 256 + 1. Each rung of the ladder is a decade of naming history.', svg: cf71LadderSvg() },
    { kind: 'para', text: 'The ladder\'s next rung came with **Windows 95**, whose VFAT extension to FAT finally lifted filenames to **255 characters** - and along the way legalised spaces and multiple dots, so school-reports.txt could at last be school reports, version two final.txt if its author insisted. Modern systems keep the 255-character figure as the practical **per-component** ceiling: each name in a path may run to 255 characters. Windows then adds one further bound on the **whole path**: the famous **MAX_PATH = 260**, an array-sized limit inherited from the earliest Windows APIs, and its arithmetic is worth doing once.' },
    { kind: 'equation', latex: '\\text{MAX\\_PATH} = \\underbrace{3}_{\\text{drive} + \\text{colon} + \\text{backslash}} + \\underbrace{256}_{\\text{path characters}} + \\underbrace{1}_{\\text{NUL terminator}} = 260 \\tag{2}', note: 'The Windows classic path ceiling: three characters buy the drive head such as C:, 256 characters spell the rest of the path, and one final slot holds the NUL byte that terminates C strings. Longer paths exist on modern Windows only by explicit opt-in - the 260 figure remains the one examinations quote.' },
    { kind: 'para', text: 'Then there are the characters no rung of the ladder ever allowed. Windows forbids exactly **9** characters from filenames: the slash /, the backslash \\, the colon :, the asterisk *, the question mark ?, the double quote ", the angle brackets < and >, and the vertical bar |. Each ban has a reason - those characters already mean something in paths, wildcards or shell syntax - and the set is small enough to memorise as two pairs of brackets, three punctuation marks and four more. Linux is sparser: it forbids exactly **2**, the slash / (the separator, as on Windows) and the NUL byte (which no filename may contain at all). Every system also reserves the two dot-names: . and .. are the here and the parent, never available as ordinary filenames.' },
    { kind: 'table', caption: 'The naming laws by system - the numbers the examinations ask. Note what each column bans and the year each ceiling arrived.', head: ['System / era', 'Name ceiling', 'Forbidden characters', 'Notes'], rows: [
      ['CP/M, 1974 (8-inch floppies)', '8 + 3 = 12 with the dot', 'the 8.3 shape itself', 'MS-DOS inherited it through FAT'],
      ['MS-DOS with FAT', '8.3, 12 characters', 'the 8.3 shape itself', 'two decades of REPORT1.TXT'],
      ['VFAT, Windows 95', '255 characters', 'spaces and dots now legal', 'multiple dots allowed; last one starts the extension'],
      ['Windows, modern', '255 per component', '9 forbidden: / \\ : * ? " < > |', 'whole path capped by MAX_PATH 260'],
      ['Linux, modern', '255 per component', '2 forbidden: / and NUL', 'case-sensitive; . and .. reserved everywhere'],
    ] },
    { kind: 'para', text: 'Legal, though, is only the floor - the interesting question is what makes a name **good**, and the craft answers with four instincts. First, **no spaces** (or quote them whenever they appear): spaces split names wherever a command line or script tries to read them unquoted, which is why my report.txt becomes two arguments and one error. Second, prefer **hyphens or underscores** to every other separator: school-reports.txt and school_reports.txt travel safely through every tool ever written. Third, **zero-pad version numbers** - v09, not v9 - for a reason the next section demonstrates painfully. Fourth, **date-stamp with ISO dates**, YYYY-MM-DD, exactly 10 characters, the one date shape whose string order is its chronological order. Lesson 7.3 builds the whole search-and-sort toolkit on these instincts; here you bank them.' },
    { kind: 'callout', tone: 'warn', title: 'Caution — the space is the most expensive character in computing', text: 'A filename with an unquoted space is a fault line: drag it to a command line and it splits in two; feed it to a script and it becomes two arguments; sort a list of such names and the order surprises. The professional habit is simple - hyphens or underscores in names, spaces reserved for prose. If a space is genuinely wanted, quote the whole name whenever you type it, every time, without exception.' },

    // ================================================================
    // 7. THE VERSION-SORT TRAP
    // ================================================================
    { kind: 'heading', text: 'The Version-Sort Trap' },
    { kind: 'para', text: 'Here is the trap that motivates two of the four instincts, and it catches professionals weekly. Mira keeps four drafts of a report in one folder: v1, v2, v9 and v10. She asks her file manager to sort the folder by name, and the list reads: **v1, v10, v2, v9** - v10 sitting smugly *before* v2, ten listed as if it were two. Nothing is broken; the sort is perfectly honest. It is sorting **strings**, not numbers, and in string order the comparison runs character by character.' },
    { kind: 'callout', tone: 'warn', title: 'Caution — v10 sorts before v2, honestly', text: 'Lexicographic (string) order compares character by character, and the characters compared for v10 against v2 are the leading v (equal) and then the digit characters: the **1** of 10 against the **2** of 2. The character 1 has code **0x31** and the character 2 has code **0x32**, and $0x31 < 0x32$ - so **v10 sorts before v2**. The sort is not wrong; it was never sorting numbers. The same arithmetic is what makes 10-11-2026 sort before 9-11-2026 when day-stamps go unpadded - the trap is not about versions at all, but about any unpadded number riding in a name.' },
    { kind: 'equation', latex: '\\texttt{v10} < \\texttt{v2} \\iff \\texttt{1} < \\texttt{2} \\iff 0\\text{x}31 < 0\\text{x}32 \\tag{3}', note: 'The trap reduced to one comparison: after the shared v, the strings are compared digit-character by digit-character, and the character codes decide - 1 before 2, always, regardless of the numbers the strings happen to spell.' },
    { kind: 'example', title: 'Illustration 9. The trap and the repair: a folder holds v1, v2, v9 and v10 - give the honest lexicographic order, then repair it twice, once by zero-padding and once by date-stamping.', steps: [
      'Take the four names and sort them as strings, character by character.',
      'So, the honest string order is v1, v10, v2, v9 - v10 before v2 because the character 1 (0x31) sorts before the character 2 (0x32).',
      'Now, repair one: zero-pad to the widest number, giving v01, v02, v09, v10 - and these sort correctly, v09 before v10.',
      'And, repair two: date-stamp instead - 2026-11-09 sorts before 2026-11-10, which sorts before 2026-11-29, because ISO dates order chronologically as strings.',
      'Hence the trap dies twice over: pad the numbers, or stamp the dates - and the string sort becomes the order you meant.',
    ] },
    { kind: 'para', text: 'Notice what the repairs really do: they move the significance to where string comparison looks first. Zero-padding puts the ones digit of a fixed-width number into every position that matters, so character order *is* numeric order. The ISO date does the same for time - year first, then month, then day, most significant first, each field fixed-width - which is why **YYYY-MM-DD** (10 characters) is the only date format whose alphabetical order is its chronological order. Either repair costs three seconds at naming time and saves the sort forever; that is the whole craft of the fourth and third instincts.' },
    { kind: 'example', title: 'Illustration 10. Repair the roster: rename my report?.txt, version<2>.doc, sales|q3.csv and photo:picnic.png into legal, portable Windows names, and say which law each broke.', steps: [
      'Take the first: my report?.txt breaks two laws - a space, and the forbidden question mark ?.',
      'So, repair it as my-report.txt: hyphen for the space, ? deleted.',
      'Now, version<2>.doc breaks the angle-bracket law < >: repair as version-2.doc.',
      'And, sales|q3.csv breaks the vertical-bar law |: repair as sales-q3.csv; photo:picnic.txt frees the colon : for the drive-letter head alone.',
      'Hence the repaired roster - my-report.txt, version-2.doc, sales-q3.csv, photo-picnic.txt - breaks none of the 9 forbidden characters, carries no spaces, and travels across systems.',
    ] },
    { kind: 'formula', name: 'The depth law', latex: '\\text{depth} = \\#\\{\\text{components after the root}\\}', note: 'The witness /home/mira/Documents/school/essay.odt has 5 components after the root - home, mira, Documents, school, essay.odt - so the essay sits at depth 5.' },
    { kind: 'formula', name: 'The dot-dot law', latex: '\\text{each } \\texttt{..} \\text{ pops exactly one name off the stack}', note: 'Two dot-dots from /home/mira/Documents/school land at /home/mira; the full circle ../../Documents/school/data.csv returns to its own start.' },
    { kind: 'formula', name: 'The ISO date shape', latex: '\\text{YYYY-MM-DD}', note: 'Exactly 10 characters, most significant field first: 2026-11-09 sorts before 2026-11-10 as plain strings - the date whose alphabetical order is its chronological order.' },

    // ================================================================
    // 8. THE DOORSTEP
    // ================================================================
    { kind: 'heading', text: 'The Doorstep: Where the Machinery Lives' },
    { kind: 'para', text: 'Say it once, plainly, because the chapter promised to keep its doors marked. Everything in this lesson - files, folders, paths, names - is the **user-level** vocabulary of a deep machine room, and that room belongs to the **Operating Systems** book on this shelf. There you will meet the inode that carries a file\'s record on a Linux disk, the allocation structures that decide which blocks a file\'s bytes occupy, the journal that lets a file system survive a power cut mid-write, and the permission machinery that turns the metadata\'s read + write line into enforced fact. This lesson has deliberately stood at the door: you asked *what is a file*, not *how is a file stored*, and the answer to the second is a book, not a paragraph.' },
    { kind: 'para', text: 'Two further doors pass close by this ground, and it is worth knowing which owns what. **Cybersecurity** owns what deletion and permission really mean - what the trash leaves behind, what recovered bytes reveal, why metadata itself can leak. **Computer Networks** owns the cloud layer: when your Documents folder syncs to a drive on another continent, the tree you learned today is the one being carried, but the carrying is transport, and transport is that book\'s ground. The meeting layer you now hold - the file abstraction, the tree, the path arithmetic, the naming craft - is the layer every one of those deeper books assumes on page one. Own it, and every doorstep on this shelf opens onto familiar ground.' },

    // ================================================================
    // 9. CLOSING
    // ================================================================
    { kind: 'heading', text: 'What This Lesson Carries Forward' },
    { kind: 'para', text: 'Take stock, because the chapter builds on every plank laid here. You can define a file as a named sequence of bytes stored as one unit, and read its six-field metadata - name, size, created, modified, type, permissions - knowing none of it is the cargo. You can draw any storage as a tree and run the census on the pinned /home/mira tree: 6 folders, 5 files, 11 nodes, 10 edges, the school files deepest at depth 5. You can retell the desktop metaphor honestly - Xerox 8010 Star 1981, Lisa 1983, Macintosh 1984, Windows 1.0 1985 - and say why the desk is a convenience layered over the tree. You can resolve paths with the stack machine - ../Pictures/picnic.png with its single pop, ../../Music/song.mp3 with its two, the full circle home. You can judge names: the 8.3 ceiling of 12, the 255-character rung, MAX_PATH 260 = 3 + 256 + 1, the 9 forbidden characters on Windows, the 2 on Linux, the case verdicts. And you can catch the version-sort trap - v10 before v2, because 0x31 sorts before 0x32 - and kill it with zero-padding or ISO dates. What comes next walks *inside* this space: lesson 7.2 opens the census of file types, and 7.3 hands you the search-and-sort toolkit that these naming instincts were built for.' },
    { kind: 'callout', tone: 'exam', title: 'Where this lesson is examined', text: 'Banking and SSC computer-awareness sections ask this material as identification and one-line law: define a file and a folder, name the file-management functions (create, open, save, rename, move, copy, delete), distinguish absolute and relative paths, state which characters a Windows filename forbids, and match GUI landmarks to their meanings - icon, window, trash. CBSE classes IX-X list file and folder management among their practical skills: creating folders, renaming, moving and copying files, and using the file manager - the census and the walks here are the theory under those practicals. Cambridge 9618 expects candidates to reason about file types and organisation - naming conventions, folder structures, and why they matter for retrieval - which is exactly the v10-before-v2 trap and the ISO repair. Every item in this lesson\'s exercise sets marked exam-style is OUR OWN composition in the style of these papers - never a quotation from any real paper.' },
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
      { term: 'file manager', def: 'the program that shows the tree and issues its verbs - move, copy, rename, delete - windows, icons and all.' },
      { term: '8.3 naming', def: 'the CP/M and MS-DOS convention: 8 characters before the dot, 3 after, 12 in all with the dot.' },
      { term: 'case sensitivity', def: 'whether names match by exact characters (Linux - Essay.ODT and essay.odt are two files) or folded case (Windows - one file).' },
    ] },
    // ================================================================
    // QUIZ
    // ================================================================
    { kind: 'quiz', title: 'Check yourself before you move on', items: [
      { q: 'Which of the following is NOT part of the metadata a system keeps about a file?',
        options: ['The file\'s name', 'The file\'s size in bytes', 'The date it was last modified', 'Its permissions', 'The actual bytes of the song it stores'],
        answer: 4,
        explain: 'Metadata is the label on the box - name, size, timestamps, type, permissions - while the cargo, the file\'s actual byte sequence, is the file itself, not data about it. Option A fails because the name is the first metadata field. Option B fails because the size in bytes is the second field. Option C fails because the modified timestamp is one of the two timestamps the census counts. Option D fails because permissions are the sixth field, saying who may read or change the file. Option E is the answer: the bytes of the song are the cargo the label describes - reading them is the one thing no metadata question requires.' },
      { q: 'Your current working directory is /home/mira/Documents. Where does ../Pictures/picnic.png lead?',
        options: ['/home/Pictures/picnic.png', '/home/mira/Pictures/picnic.png', '/home/mira/Documents/Pictures/picnic.png', '/home/mira/Documents/school/picnic.png'],
        answer: 1,
        explain: 'The single dot-dot pops exactly one name - Documents - off the stack, landing at /home/mira; Pictures then pushes down and picnic.png completes the walk: /home/mira/Pictures/picnic.png, Option B. Option A fails because it pops two names, as if the path were ../../Pictures/picnic.png - one dot-dot, one pop, always. Option C fails because it never pops at all: that is where Pictures/picnic.png (no leading dots) would lead. Option D fails because it pushes school down instead of popping Documents up - a walk deeper into the same folder, the opposite of what .. does.' },
      { q: 'Which system first shipped the GUI with icons and the desktop metaphor as a commercial product, and in which year?',
        options: ['The Xerox 8010 Star, 1981', 'The Apple Lisa, 1983', 'The Macintosh, 1984', 'Windows 1.0, 1985'],
        answer: 0,
        explain: 'The Xerox 8010 Star, 1981 - Option A - was the first commercial system built around the GUI, icons and the desktop metaphor, with David Canfield Smith credited with naming the metaphor at Xerox. Option B fails because Lisa shipped in 1983, a 2-year gap after the Star - an early follower, not the first. Option C fails because the Macintosh shipped in 1984, 3 years after the Star, carrying the metaphor to the mass market. Option D fails because Windows 1.0 shipped in 1985, 4 years after the Star and 1 year after the Mac - the last of the four to arrive.' },
      { q: 'A folder holds the files v1, v2, v9 and v10. An honest lexicographic (string) sort lists them in which order?',
        options: ['v1, v2, v9, v10', 'v1, v2, v10, v9', 'v10, v1, v2, v9', 'v1, v10, v2, v9'],
        answer: 3,
        explain: 'String order compares character by character: after the shared v, the character 1 (code 0x31) sorts before the character 2 (0x32), so v10 precedes v2 - the honest order is v1, v10, v2, v9, Option D. Option A fails because it is the numeric order, and a string sort never sees numbers - only characters. Option B fails because it merely tucks v10 after v9, still assuming numeric sense somewhere; nothing in string comparison puts 2 before 10. Option C fails because it promotes v10 to the very front: v1 and v10 both begin v1, and the shorter string v1 sorts first when one is a prefix of the other.' },
      { q: 'Which of these characters is FORBIDDEN in a Windows filename?',
        options: ['@', '-', '*', '#'],
        answer: 2,
        explain: 'Windows forbids exactly 9 characters - / \\ : * ? " < > | - and the asterisk is one of them, Option C, because it is the wildcard character every search already owns. Option A fails because @ is a perfectly legal, if decorative, filename character. Option B fails because the hyphen is not merely legal but recommended - the professional separator of choice in place of the space. Option D fails because # is legal too; it is reserved for meanings in other contexts (shell comments, URLs), not in Windows filenames.' },
    ] },

    // ================================================================
    // EXERCISES
    // ================================================================
    { kind: 'exercises', title: 'Exercise Set 7.1', sets: [
      {
        level: 'L1',
        questions: [
          { q: 'A fresh tree: /home/arjun contains the folder Projects, which contains the folder alpha (holding notes.txt and budget.ods) and the file launch.md; the folder Reports, holding annual.pdf; and the file photos.zip directly inside arjun. Count the folders and the files.',
            solution: [
              'Take the folders one by one: home, arjun, Projects, alpha, Reports.',
              'So, that is $5$ folders - each a container node of the tree.',
              'Now, the files: notes.txt, budget.ods, launch.md, annual.pdf, photos.zip.',
              'And, that is $5$ files - the byte sequences the folders keep.',
              'Hence the fresh tree holds 5 folders and 5 files - 10 nodes, 9 edges in all.',
            ],
            answer: '5 folders (home, arjun, Projects, alpha, Reports) and 5 files (notes.txt, budget.ods, launch.md, annual.pdf, photos.zip)' },
          { q: 'Classify each path as absolute or relative: (a) /home/mira/Music/song.mp3; (b) Music/song.mp3, written while standing in /home/mira; (c) ../Pictures/picnic.png; (d) /home/arjun/Reports/annual.pdf.',
            solution: [
              'Take the dividing question to each: does it begin at the root or at the CWD?',
              'So, (a) begins with the slash - rooted, absolute; (d) likewise: absolute.',
              'Now, (b) begins with an ordinary name, anchored where you stand: relative.',
              'And, (c) begins with a dot-dot - a walk from the CWD: relative.',
              'Hence (a) and (d) are absolute; (b) and (c) are relative.',
            ],
            answer: '(a) absolute; (b) relative; (c) relative; (d) absolute',
            figures: [{ caption: 'The classification panel: the left column holds paths anchored at the root (leading slash or drive letter); the right column holds paths anchored at the current working directory.', svg: cf71AbsRelSvg() }] },
          { q: 'Name the six fields of metadata a system keeps about a file, and state which one of them changes when the file is renamed.',
            solution: [
              'Take the census in order: name, size, created, modified, type, permissions.',
              'So, the six fields are the label on the box - none of them the cargo.',
              'Now, a rename touches exactly one field: the name.',
              'And, the bytes, the size, the timestamps of content change, the type and the permissions all stand untouched.',
              'Hence the census is name, size in bytes, created, modified, type, permissions - and a rename rewrites only the name.',
            ],
            answer: 'name, size in bytes, created timestamp, modified timestamp, type, permissions; a rename changes the name alone' },
          { q: 'From /home/mira/Documents, resolve ./school/data.csv to its absolute form, and say what the lone dot contributed.',
            solution: [
              'Take the CWD stack: home, mira, Documents.',
              'So, the lone dot means right here - it contributes nothing, changing no name on the stack.',
              'Now, school pushes down, then the file: data.csv.',
              'And, joining with the root slash gives the absolute form.',
              'Hence ./school/data.csv is /home/mira/Documents/school/data.csv - the dot was pure ceremony.',
            ],
            answer: '/home/mira/Documents/school/data.csv; the dot changes nothing' },
          { q: 'A folder holds report-v1, report-v2, report-v9 and report-v10. Give the order an honest lexicographic (string) sort produces, and the order you meant.',
            solution: [
              'Take the names as strings and compare character by character.',
              'So, after the shared report-v, the character 1 (0x31) sorts before the character 2 (0x32) - which lifts v10 above v2.',
              'Now, the honest string order: report-v1, report-v10, report-v2, report-v9.',
              'And, the order you meant is numeric: report-v1, report-v2, report-v9, report-v10.',
              'Hence the honest string order is report-v1, report-v10, report-v2, report-v9 - the trap, caught red-handed.',
            ],
            answer: 'string order: report-v1, report-v10, report-v2, report-v9; the intended numeric order is report-v1, report-v2, report-v9, report-v10',
            figures: [{ caption: 'The version-sort trap board: on the left the honest string order with v10 before v2 (the character 1, 0x31, sorts before 2, 0x32); on the right the zero-pad repair v01, v02, v09, v10, with the ISO date repair noted beneath.', svg: cf71SortSvg() }] },
          { q: 'Write the relative path school/essay.odt (used from /home/mira/Documents) as an absolute path, and count the components after the root.',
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
          { q: 'From /home/mira/Documents, resolve ../Pictures/picnic.png step by step, counting the pops and the pushes.',
            solution: [
              'Take the CWD stack: home, mira, Documents.',
              'So, the dot-dot pops Documents - one pop - and the stack reads home, mira: you stand at /home/mira.',
              'Now, Pictures pushes onto the stack: home, mira, Pictures.',
              'And, the file picnic.png completes the walk as the leaf.',
              'Hence ../Pictures/picnic.png resolves to /home/mira/Pictures/picnic.png - 1 pop, 1 push, 1 leaf.',
            ],
            answer: '/home/mira/Pictures/picnic.png (1 pop, 1 push)' },
          { q: 'From /home/mira/Documents/school, resolve ../../Documents/school/data.csv and say what the walk proves about dot-dot arithmetic.',
            solution: [
              'Take the CWD stack: home, mira, Documents, school.',
              'So, the first dot-dot pops school; the second pops Documents - two pops, landing at /home/mira.',
              'Now, push Documents, then school: the stack is home, mira, Documents, school again.',
              'And, the file data.csv completes a walk that ends exactly where it began.',
              'Hence the resolution is /home/mira/Documents/school/data.csv - the CWD itself: climb two, descend two, arrive home (2 ups balanced by 2 downs).',
            ],
            answer: '/home/mira/Documents/school/data.csv - the walk returns to its own start (2 ups, then 2 downs)' },
          { q: 'Repair these filenames into legal, portable Windows names, naming the law each one broke: my report?.txt, version<2>.doc, sales|q3.csv, photo:picnic.png.',
            solution: [
              'Take the forbidden census first: / \\ : * ? " < > | - nine characters Windows will not accept.',
              'So, my report?.txt breaks two laws - a space and the question mark: repair as my-report.txt.',
              'Now, version<2>.doc breaks the angle brackets: repair as version-2.doc.',
              'And, sales|q3.csv breaks the vertical bar, photo:picnic.png the colon: repair as sales-q3.csv and photo-picnic.png.',
              'Hence the clean roster - my-report.txt, version-2.doc, sales-q3.csv, photo-picnic.png - breaks none of the 9 forbidden characters and carries no spaces.',
            ],
            answer: 'my-report.txt, version-2.doc, sales-q3.csv, photo-picnic.png (breaking the space and ? laws, the < > law, the | law, the : law)' },
          { q: 'Three files are stamped 9-11-2026, 10-11-2026 and 29-11-2026 in D-M-YYYY style. (a) Show that string sort mis-orders them. (b) Repair with ISO dates. (c) Also repair the pair v9, v10 with zero-padding.',
            solution: [
              'Take the stamps as strings: the character 1 sorts before 9, so 10-11-2026 sorts before 9-11-2026.',
              'So, (a) the string order is 10-11-2026, 29-11-2026, 9-11-2026 - not the chronological order at all.',
              'Now, (b) the ISO repair - YYYY-MM-DD, 10 characters: 2026-11-09, 2026-11-10, 2026-11-29.',
              'And, (c) zero-pad the versions: v09 and v10, and v09 now sorts before v10.',
              'Hence v09 sorts before v10, and the ISO stamps read 2026-11-09, 2026-11-10, 2026-11-29 in honest string order.',
            ],
            answer: 'v09 before v10; ISO stamps 2026-11-09, 2026-11-10, 2026-11-29 (string order becomes chronological order)' },
          { q: 'A Windows folder already holds Essay.ODT. Mira saves a new file into the same folder as essay.odt. (a) How many files does the folder hold on Windows? (b) The same experiment on Linux?',
            solution: [
              'Take the Windows verdict first: name-matching there is case-insensitive.',
              'So, Essay.ODT and essay.odt fold to the same name - the save rewrites the one existing file.',
              'Now, the Linux verdict: names match by exact characters, case included.',
              'And, the two names differ in every letter\'s case - so both files coexist as distinct nodes.',
              'Hence Windows keeps 1 file where Linux keeps 2 - the same keystrokes, two different verdicts.',
            ],
            answer: 'Windows: 1 file (the name folds); Linux: 2 distinct files',
            figures: [{ caption: 'The case-sensitivity compare: on Windows the pair Essay.ODT and essay.odt folds to one name and one file; on Linux the same pair are two distinct files.', svg: cf71CaseSvg() }] },
        ],
      },
      {
        level: 'L3',
        questions: [
          { q: 'Exam-style: From /home/arjun/Projects/alpha, resolve ../../Reports/annual.pdf step by step - count the ups, name every stack state, and give the absolute result.',
            solution: [
              'Take the CWD stack: home, arjun, Projects, alpha.',
              'So, the first dot-dot pops alpha - the stack reads home, arjun, Projects.',
              'Now, the second dot-dot pops Projects - the stack reads home, arjun, and you stand at /home/arjun: 2 ups in all.',
              'And, Reports pushes down, then the leaf annual.pdf completes the walk.',
              'Hence the absolute result is /home/arjun/Reports/annual.pdf - reached with exactly 2 ups.',
            ],
            answer: '/home/arjun/Reports/annual.pdf (2 ups: pop alpha, pop Projects, push Reports)',
            figures: [{ caption: 'The fresh walk board: the stack [home, arjun, Projects, alpha] pops twice to reach /home/arjun, then Reports pushes down and annual.pdf completes the absolute path.', svg: cf71FreshWalkSvg() }] },
          { q: 'Exam-style: (a) Show the arithmetic behind the Windows MAX_PATH ceiling of 260. (b) State the 8.3 character ceiling and the year it was born. (c) Name the extension that lifted names to 255 characters, and the Windows version that introduced it.',
            solution: [
              'Take (a) the classic Windows path buffer: 3 characters for the drive head (drive + colon + backslash), 256 for the path itself, 1 for the NUL terminator.',
              'So, $3 + 256 + 1 = 260$ - the MAX_PATH ceiling examinations quote.',
              'Now, (b) the 8.3 convention of CP/M, born 1974 on 8-inch floppies: $8 + 1 + 3 = 12$ characters in all with the dot.',
              'And, (c) VFAT, arriving with Windows 95, lifted filenames to 255 characters - spaces and multiple dots included.',
              'Hence MAX_PATH 260 = 3 + 256 + 1, the 8.3 ceiling is 12 characters (CP/M, 1974), and VFAT in Windows 95 lifted names to 255.',
            ],
            answer: 'MAX_PATH 260 = 3 + 256 + 1; the 8.3 ceiling is 12 characters (CP/M, 1974); VFAT in Windows 95 lifted names to 255' },
          { q: 'Exam-style: audit the pinned /home/mira tree completely - count the folders, files, nodes and edges; give the depth of essay.odt and the component count of its absolute path; then resolve ../../Music/song.mp3 from /home/mira/Documents/school.',
            solution: [
              'Take the census: folders home, mira, Documents, school, Pictures, Music - $6$; files essay.odt, data.csv, notes.txt, picnic.png, song.mp3 - $5$.',
              'So, nodes $6 + 5 = 11$, and by the one-parent law edges $= 11 - 1 = 10$.',
              'Now, the essay: home, mira, Documents, school, essay.odt - depth 5, and 5 components after the root.',
              'And, the walk: two pops (school, then Documents) land at /home/mira; Music pushes, song.mp3 completes.',
              'Hence the audit reads: 6 folders, 5 files, 11 nodes, 10 edges; the essay at depth 5 with 5 components; the song at /home/mira/Music/song.mp3.',
            ],
            answer: '6 folders, 5 files, 11 nodes, 10 edges; essay.odt at depth 5 via 5 components; ../../Music/song.mp3 resolves to /home/mira/Music/song.mp3' },
          { q: 'Exam-style: The metadata card of a music file reads: name song.mp3, size 4,194,304 bytes, created 2026-11-09, modified 2026-11-29, type MP3 audio, permissions read + write. (a) Express the size in MiB. (b) Name the remaining five fields. (c) Say which field a copy of the file would typically refresh.',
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


