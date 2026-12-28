import type { Lesson } from '../../src/data/library/types'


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

