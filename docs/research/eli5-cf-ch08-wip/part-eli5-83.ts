import type { Lesson } from '../../src/data/library/types'


/**
 * part-cf83.ts — CS RUN 15 seat cf83 (the book-completing LESSON).
 *
 * Lesson 8.3 'The Whole-Machine Map and the Shelf Doorstep' of
 * Computer Fundamentals chapter 8 'The Synthesis and the Doorstep'.
 * Seven chapters ago the reader met a machine they could only switch on;
 * this lesson puts the WHOLE machine back together in one map they can
 * redraw from memory — THE WHOLE-MACHINE MAP, a vertical 8-stop stack,
 * one stop per chapter, every stop carrying a witness number re-derived
 * at the bench (I-P-O-S; the I-O census with the QWERTY rows 10+9+7=26;
 * one hex digit = 4 bits and ASCII's 128 codes; the plot census 12 plots
 * and the 24+8=32 power pins; system vs application under the manager
 * layer; the byte-vs-bit rate witness 4 x 8 = 32 Mbps; the 5-file
 * 6-folder tree, the 8 families holding 37 extensions, the magic numbers
 * 89 50 4E 47 / FF D8 FF / 25 50 44 46, the 1024 rung 2^10..2^40, the
 * 3-2-1 rule, the six-member malware census and the entropy law
 * E = L log2 N with its six rows). Then the VERTICAL SLICE: one photo
 * followed from camera card to cloud, 4000 x 3000 = 12 megapixels,
 * 36,000,000 raw bytes, JPEG-stored at 4 MiB = 4,194,304 bytes =
 * 33,554,432 bits = 1.05 seconds on a 32 Mbps line — all eight stops,
 * one artefact. Then THE SHELF DOORSTEP: the corridor of 9 named doors
 * each labelled with its feeding chapter, the maths-shelf door
 * Arithmetic and Number Systems, the registry order with Digital Logic
 * Design next, the three honest reader paths (registry default,
 * interest-led fuel, exam-led checkpoint), the 44-book CS shelf and the
 * 8-chapter / 38-lesson census 4+4+9+5+4+4+4+4 — and the book-complete
 * ritual: the map redrawn in five sentences.
 *
 * The carried-witness law of this seat: this lesson INVENTS nothing; it
 * re-derives the book at bench speed. Every number printed here is
 * pinned green by v-cf83.ts (79 engine checks ran GREEN before this
 * prose was written; the pin block closes the ring). All figures are
 * self-contained computed SVGs in the house palette; every geometry
 * constant is derived, never eyeballed. Study-never-reproduce: every
 * roster, witness, figure, Illustration, quiz item and exercise is
 * OUR OWN.
 */

/* palette (vivid set; never blue/indigo) — SPEC_CORE */
const c83 = {
  struct: '#2563eb', ink: '#1e293b', mid: '#64748b', teal: '#059669',
  tealInk: '#334155', conn: '#d97706', accent: '#7c3aed', warn: '#dc2626',
  panelA: '#e2e8f0', panelB: '#e2e8f0', faint: '#94a3b8', white: '#ffffff',
  paper: '#ffffff',
}
const f83 = 'ui-sans-serif, system-ui, sans-serif'

/* text helper — one canonical attribute order (x, y, weight, size,
   fill, anchor) so the engine's clip audit can parse every label */
function cf83T(x: number, y: number, size: number, fill: string, anchor: 'start' | 'middle' | 'end', txt: string, bold = false): string {
  return `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}"${bold ? ' font-weight="bold"' : ''} font-size="${size}" fill="${fill}" text-anchor="${anchor}">${txt}</text>`
}

/* small numbered badge — the stop counter used across the figures */
const cf83Badge = (bx: number, by: number, n: number, r = 12): string =>
  `<circle cx="${bx}" cy="${by}" r="${r}" fill="${c83.teal}" stroke="${c83.tealInk}" stroke-width="1.5"/>` +
  cf83T(bx, by + r * 0.32, 10.5, c83.white, 'middle', String(n), true)

/* horizontal arrow with a computed triangular head */
function cf83ArrowH(x1: number, x2: number, y: number, color: string): string {
  const dir = x2 >= x1 ? 1 : -1
  const hx = x2 - dir * 9
  return `<line x1="${x1}" y1="${y}" x2="${hx}" y2="${y}" stroke="${color}" stroke-width="2"/>` +
    `<polygon points="${x2},${y} ${hx},${y - 5} ${hx},${y + 5}" fill="${color}"/>`
}

/* vertical arrow with a computed triangular head */
function cf83ArrowV(x: number, y1: number, y2: number, color: string): string {
  const dir = y2 >= y1 ? 1 : -1
  const hy = y2 - dir * 9
  return `<line x1="${x}" y1="${y1}" x2="${x}" y2="${hy}" stroke="${color}" stroke-width="2"/>` +
    `<polygon points="${x},${y2} ${x - 5},${hy} ${x + 5},${hy}" fill="${color}"/>`
}

/* rounded panel — the standard box of every figure in this lesson */
function cf83Panel(x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.5, rx = 8): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

/* ================================================================== */
/* BODY FIGURE A — THE WHOLE-MACHINE MAP: the chapter's flagship.      */
/* A vertical 8-stop stack, one row per chapter, each row carrying     */
/* its numbered badge, its stop name, its chapter title and the        */
/* witness pair (what to recite + the pinned number). Generous pitch   */
/* so no label can collide; every coordinate computed from constants.  */
/* ================================================================== */
const cf83MapSvg = (): string => {
  const W = 780
  const rows: Array<[string, string, string, string]> = [
    ['STOP 1 - THE CYCLE', 'Ch.1 The Computing Machine', 'I-P-O-S', 'input, process, output, storage'],
    ['STOP 2 - THE DEVICES', 'Ch.2 Interacting with Your Computer', 'the I-O census', 'QWERTY letters 10 + 9 + 7 = 26'],
    ['STOP 3 - THE BITS', 'Ch.3 Data Representation: a First Meeting', 'one hex digit = 4 bits', 'ASCII 7-bit = 128 codes'],
    ['STOP 4 - THE BOX', 'Ch.4 Inside the Box', 'the plot census', '12 plots; 24 + 8 = 32 power pins'],
    ['STOP 5 - THE SOFTWARE', 'Ch.5 Software Families', 'system vs application', 'the OS is the manager layer'],
    ['STOP 6 - THE NETWORK', 'Ch.6 Connecting Computers', 'the byte-vs-bit rate', '1 byte = 8 bits; 4 x 8 = 32 Mbps'],
    ['STOP 7 - THE FILES', 'Ch.7 Files and Your Digital Space', '8 families, 37 extensions', '5 files + 6 folders; 3-2-1; 6 malware'],
    ['STOP 8 - THE STEWARD', 'Ch.8 The Synthesis and the Doorstep', 'the steward', 'the user completes the machine'],
  ]
  const y0 = 58
  const pitch = 56
  const rowH = 46
  const lastBottom = y0 + (rows.length - 1) * pitch + rowH
  const stripY = lastBottom + 10
  const H = stripY + 32 + 12
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f83}" role="img" aria-label="The whole-machine map: a vertical stack of eight stops, one row per chapter of the book. Stop 1 the cycle, chapter 1 The Computing Machine, witness I-P-O-S for input, process, output, storage. Stop 2 the devices, chapter 2 Interacting with Your Computer, the input-output census with QWERTY letters 10 plus 9 plus 7 equals 26. Stop 3 the bits, chapter 3 Data Representation, one hex digit equals 4 bits and ASCII 7-bit equals 128 codes. Stop 4 the box, chapter 4 Inside the Box, the plot census of 12 plots and 24 plus 8 equals 32 power pins. Stop 5 the software, chapter 5 Software Families, system versus application under the manager layer. Stop 6 the network, chapter 6 Connecting Computers, one byte equals 8 bits and 4 times 8 equals 32 Mbps. Stop 7 the files, chapter 7 Files and Your Digital Space, 8 families holding 37 extensions, 5 files plus 6 folders, 3-2-1 and 6 malware. Stop 8 the steward, chapter 8, the user completes the machine. A census strip closes: 8 stops, 8 chapters, 1 machine, every witness re-derived at the bench.">`)
  s.push(cf83T(W / 2, 24, 12.5, c83.teal, 'middle', 'THE WHOLE-MACHINE MAP - EIGHT STOPS, ONE MACHINE', true))
  s.push(cf83T(W / 2, 42, 9.5, c83.tealInk, 'middle', 'one stop per chapter; every witness a number you can re-derive from zero'))
  /* the spine: one corridor joining all eight badges */
  s.push(`<line x1="44" y1="${y0 + 23}" x2="44" y2="${y0 + (rows.length - 1) * pitch + 23}" stroke="${c83.teal}" stroke-width="2"/>`)
  rows.forEach((r, i) => {
    const top = y0 + i * pitch
    const fill = i % 2 === 0 ? c83.panelA : c83.panelB
    s.push(cf83Panel(16, top, W - 32, rowH, fill, c83.teal, 1.5, 8))
    s.push(cf83Badge(44, top + 23, i + 1))
    s.push(cf83T(66, top + 19, 11, c83.ink, 'start', r[0], true))
    s.push(cf83T(66, top + 36, 9.5, c83.tealInk, 'start', r[1]))
    s.push(cf83T(W - 28, top + 19, 10.5, c83.conn, 'end', r[2], true))
    s.push(cf83T(W - 28, top + 36, 9, c83.tealInk, 'end', r[3]))
  })
  s.push(cf83Panel(16, stripY, W - 32, 32, c83.white, c83.tealInk, 1, 16))
  s.push(cf83T(W / 2, stripY + 20, 9.5, c83.ink, 'middle', 'THE CENSUS: 8 stops = 8 chapters = 1 machine; every witness re-derived at the bench', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE B — THE DOORSTEP CORRIDOR: 9 doors in a computed 3x3    */
/* grid, each labelled with its name and its feeding chapter(s); the   */
/* registry ribbon sits on the Digital Logic Design door; the maths-   */
/* shelf door rides its own annex strip below the grid.                */
/* ================================================================== */
const cf83CorridorSvg = (): string => {
  const W = 780
  const doors: Array<{ name: string[]; fed: string; extra?: string; next?: boolean }> = [
    { name: ['Digital Logic Design'], fed: 'fed by ch.3: the bits and bases', next: true },
    { name: ['Computer Organization', 'and Architecture'], fed: 'fed by ch.4: the box' },
    { name: ['Assembly and', 'Microprocessors'], fed: 'fed by ch.4: processor + registers' },
    { name: ['Operating Systems'], fed: 'fed by ch.5 + ch.7: manager + files' },
    { name: ['Database Management', 'Systems'], fed: 'fed by ch.7: the data files' },
    { name: ['Computer Networks'], fed: 'fed by ch.6: the network idea' },
    { name: ['Cybersecurity'], fed: 'fed by ch.7 + 8.1: protection' },
    { name: ['Cryptography'], fed: 'fed by 8.1: keys and ciphertexts' },
    { name: ['The AI family'], fed: 'fed by 8.2: the honest register', extra: '6 books: AI, ML, DL, NLP, CV, GenAI' },
  ]
  const gx = 16
  const gy = 66
  const cellW = 240
  const cellH = 118
  const gapX = 14
  const gapY = 14
  const gridBottom = gy + 2 * (cellH + gapY) + cellH
  const annexY = gridBottom + 12
  const H = annexY + 46 + 10
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f83}" role="img" aria-label="The shelf doorstep corridor: nine doors arranged in a three by three grid, each labelled with its name and its feeding chapter. Digital Logic Design, fed by chapter 3, carries the ribbon marking it as the next book in the registry order. Computer Organization and Architecture, fed by chapter 4. Assembly and Microprocessors, fed by chapter 4. Operating Systems, fed by chapters 5 and 7. Database Management Systems, fed by chapter 7. Computer Networks, fed by chapter 6. Cybersecurity, fed by chapter 7 and lesson 8.1. Cryptography, fed by lesson 8.1. The AI family, fed by lesson 8.2, holding six books: artificial intelligence, machine learning, deep learning, natural language processing, computer vision, and generative AI with LLMs. An annex strip names the maths-shelf door, Arithmetic and Number Systems, fed by chapter 3, and counts 9 doors with 11 feed arrows, or 12 counting the maths shelf.">`)
  s.push(cf83T(W / 2, 24, 12.5, c83.teal, 'middle', 'THE SHELF DOORSTEP - NINE DOORS, EACH WITH ITS FEEDING CHAPTER', true))
  s.push(cf83T(W / 2, 44, 9.5, c83.tealInk, 'middle', 'the corridor the shelf has been naming all along; the ribbon marks the registry\'s next book'))
  doors.forEach((d, i) => {
    const col = i % 3
    const row = Math.floor(i / 3)
    const x = gx + col * (cellW + gapX)
    const y = gy + row * (cellH + gapY)
    const fill = d.next ? c83.panelB : c83.white
    s.push(cf83Panel(x, y, cellW, cellH, fill, d.next ? c83.conn : c83.teal, d.next ? 2 : 1.5, 6))
    /* the door's knob: a small circle at the right edge, the one detail
       that makes a panel read as a door */
    s.push(`<circle cx="${x + cellW - 20}" cy="${y + cellH / 2 + (d.name.length === 2 ? 4 : 10)}" r="3.5" fill="${c83.conn}"/>`)
    const nx = x + cellW / 2
    if (d.next) {
      s.push(cf83Panel(x + 12, y + 8, cellW - 24, 18, c83.conn, c83.accent, 1, 9))
      s.push(cf83T(nx, y + 21, 9, c83.white, 'middle', 'NEXT IN THE REGISTRY ORDER', true))
    }
    const ty = d.next ? y + 42 : y + 34
    d.name.forEach((ln, k) => {
      s.push(cf83T(nx, ty + k * 14, 10.5, c83.ink, 'middle', ln, true))
    })
    s.push(cf83T(nx, y + cellH - 30, 9, c83.conn, 'middle', d.fed))
    if (d.extra) s.push(cf83T(nx, y + cellH - 14, 9, c83.tealInk, 'middle', d.extra))
  })
  s.push(cf83Panel(16, annexY, W - 32, 46, c83.panelA, c83.tealInk, 1, 10))
  s.push(cf83T(W / 2, annexY + 19, 9.5, c83.ink, 'middle', 'THE MATHS-SHELF DOOR: Arithmetic and Number Systems - fed by ch.3, the base-conversion theory the first meeting borrowed', true))
  s.push(cf83T(W / 2, annexY + 36, 9, c83.tealInk, 'middle', 'the census: 9 doors, 11 feed arrows in the corridor (+1 to the maths shelf = 12)'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* BODY FIGURE C — THE VERTICAL SLICE: one photo's journey as a snake  */
/* path visiting all 8 stops in order. Top row left-to-right (stops    */
/* 1-4), one computed drop, bottom row right-to-left (stops 5-8); one  */
/* waypoint card per stop with the event, the pinned number and the    */
/* chapters the leg belongs to.                                        */
/* ================================================================== */
const cf83SliceSvg = (): string => {
  const W = 780
  const cardW = 150
  const cardH = 104
  const centersX = [100, 288, 476, 664]
  const topY = 104
  const botY = 308
  const legs: Array<{ t: string; ev: string[]; num: string; ref: string }> = [
    { t: 'THE CARD', ev: ['shutter press;', 'the sensor census'], num: '4000 x 3000 = 12 MP', ref: 'ch.2 + ch.7' },
    { t: 'THE CONTRACT', ev: ['the extension .jpg', 'meets its magic'], num: 'head: FF D8 FF', ref: 'ch.7' },
    { t: 'THE BITS', ev: ['the raw bitmap', 'priced in bytes'], num: '36,000,000 bytes', ref: 'ch.3' },
    { t: 'THE APP', ev: ['an editor opens it;', 'the OS manages'], num: '4 MiB into RAM', ref: 'ch.5 + ch.4' },
    { t: 'THE LINE', ev: ['the upload rides', '32 Mbps'], num: '1.05 s for 2²⁵ bits', ref: 'ch.6' },
    { t: 'THE COPIES', ev: ['offsite backup', 'by the rule'], num: '3-2-1 holds', ref: 'ch.7' },
    { t: 'THE SHARE', ev: ['link checked,', 'screen locked'], num: 'the steward acts', ref: 'ch.8' },
    { t: 'THE FRAME', ev: ['stored results', 're-enter as input'], num: 'I-P-O-S closes', ref: 'ch.1' },
  ]
  const H = botY + cardH / 2 + 44
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f83}" role="img" aria-label="The vertical slice: one photograph's journey through all eight stops of the whole-machine map, drawn as a snake path of eight waypoint cards. The card: the shutter press and sensor census, 4000 by 3000 equals 12 megapixels, chapters 2 and 7. The contract: the extension dot jpg meets its magic head FF D8 FF, chapter 7. The bits: the raw bitmap priced at 36,000,000 bytes, chapter 3. The app: an editor opens it, the operating system manages, 4 mebibytes into memory, chapters 5 and 4. The line: the upload rides a 32 Mbps link, 1.05 seconds for 2 to the 25 bits, chapter 6. The copies: offsite backup by the 3-2-1 rule, chapter 7. The share: link checked and screen locked, the steward acts, chapter 8. The frame: stored results re-enter as input, the I-P-O-S cycle closes, chapter 1. One photo, all eight stops, the map made concrete.">`)
  s.push(cf83T(W / 2, 24, 12.5, c83.teal, 'middle', 'THE VERTICAL SLICE - ONE PHOTO, ALL EIGHT STOPS', true))
  s.push(cf83T(W / 2, 44, 9.5, c83.tealInk, 'middle', 'a file on the card becomes a share in the cloud; every leg names the chapter that owns it'))
  /* the connecting arrows first, so cards sit on top */
  for (let i = 0; i < 3; i++) {
    s.push(cf83ArrowH(centersX[i] + cardW / 2 + 4, centersX[i + 1] - cardW / 2 - 4, topY, c83.conn))
  }
  s.push(cf83ArrowV(centersX[3], topY + cardH / 2 + 4, botY - cardH / 2 - 4, c83.conn))
  for (let i = 3; i > 0; i--) {
    s.push(cf83ArrowH(centersX[i] - cardW / 2 - 4, centersX[i - 1] + cardW / 2 + 4, botY, c83.conn))
  }
  legs.forEach((leg, i) => {
    const isTop = i < 4
    const cx = isTop ? centersX[i] : centersX[7 - i]
    const cy = isTop ? topY : botY
    const x = cx - cardW / 2
    const y = cy - cardH / 2
    s.push(cf83Panel(x, y, cardW, cardH, i === 7 ? c83.panelB : c83.white, c83.teal, 1.5, 8))
    s.push(cf83Badge(x + 20, y + 20, i + 1, 10.5))
    s.push(cf83T(x + 36, y + 24, 9.5, c83.ink, 'start', leg.t, true))
    s.push(cf83T(cx, y + 46, 9, c83.ink, 'middle', leg.ev[0]))
    s.push(cf83T(cx, y + 59, 9, c83.ink, 'middle', leg.ev[1]))
    s.push(cf83T(cx, y + 79, 10, c83.conn, 'middle', leg.num, true))
    s.push(cf83T(cx, y + 94, 9, c83.tealInk, 'middle', leg.ref))
  })
  s.push(cf83T(W / 2, botY + cardH / 2 + 28, 9.5, c83.teal, 'middle', 'ONE ARTEFACT, EIGHT CHAPTERS - THE MAP MADE CONCRETE AT BENCH SPEED', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 1 - THE WITNESS GRID: the carried census as a       */
/* table-figure, two columns of four stop cells, every witness number  */
/* printed beside its stop (feeds the L1 placement exercise).          */
/* ================================================================== */
const cf83WitnessGridSvg = (): string => {
  const W = 760
  const cells: Array<[string, string]> = [
    ['STOP 1 - THE CYCLE', 'witness: I-P-O-S - input, process, output, storage'],
    ['STOP 2 - THE DEVICES', 'witness: the I-O census - QWERTY 10 + 9 + 7 = 26'],
    ['STOP 3 - THE BITS', 'witness: hex digit = 4 bits; ASCII = 128 codes'],
    ['STOP 4 - THE BOX', 'witness: 12 plots; 24 + 8 = 32 power pins'],
    ['STOP 5 - THE SOFTWARE', 'witness: system vs application; the manager'],
    ['STOP 6 - THE NETWORK', 'witness: 4 x 8 = 32 Mbps; 6-rung tier ladder'],
    ['STOP 7 - THE FILES', 'witness: 5 files + 6 folders; 37 extensions'],
    ['STOP 8 - THE STEWARD', 'witness: 8.1 habits + 8.2 register - the user'],
  ]
  const cellW = 356
  const cellH = 62
  const gx = 16
  const gy = 66
  const gapX = 12
  const gapY = 14
  const gridBottom = gy + 3 * (cellH + gapY) + cellH
  const stripY = gridBottom + 12
  const H = stripY + 32 + 10
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f83}" role="img" aria-label="The witness grid: eight stop cells in two columns, each printing the carried witness of its chapter. Stop 1 the cycle carries I-P-O-S. Stop 2 the devices carries the input-output census with QWERTY rows 10 plus 9 plus 7 equals 26 letters. Stop 3 the bits carries one hex digit equals 4 bits and ASCII 128 codes. Stop 4 the box carries 12 plots and 24 plus 8 equals 32 power pins. Stop 5 the software carries system versus application under the manager. Stop 6 the network carries 4 times 8 equals 32 Mbps and the six-rung tier ladder. Stop 7 the files carries 5 files plus 6 folders and 37 extensions. Stop 8 the steward carries the habits of 8.1 and the register of 8.2.">`)
  s.push(cf83T(W / 2, 24, 12, c83.teal, 'middle', 'THE WITNESS GRID - EVERY NUMBER WITH ITS HOME STOP', true))
  s.push(cf83T(W / 2, 44, 9.5, c83.tealInk, 'middle', 'place the fact, then re-derive it - the grid is the map compressed to its census'))
  cells.forEach((cell, i) => {
    const col = i % 2
    const row = Math.floor(i / 2)
    const x = gx + col * (cellW + gapX)
    const y = gy + row * (cellH + gapY)
    s.push(cf83Panel(x, y, cellW, cellH, i % 2 === 0 ? c83.panelA : c83.panelB, c83.teal, 1.5, 6))
    s.push(cf83Badge(x + 22, y + 31, i + 1, 11))
    s.push(cf83T(x + 42, y + 27, 10, c83.ink, 'start', cell[0], true))
    s.push(cf83T(x + 42, y + 46, 9, c83.tealInk, 'start', cell[1]))
  })
  s.push(cf83Panel(16, stripY, W - 32, 32, c83.white, c83.tealInk, 1, 16))
  s.push(cf83T(W / 2, stripY + 20, 9.5, c83.ink, 'middle', 'the bench rule: a fact without its stop is a floating fact - pin it, then re-derive it', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 2 - THE I-P-O-S ROUND TRIP for a named action       */
/* (saving an essay): four stations on one closed loop, the storage    */
/* station feeding the next input (feeds the L1 round-trip exercise).  */
/* ================================================================== */
const cf83IposSvg = (): string => {
  const W = 760
  const boxW = 160
  const boxH = 82
  const xs = [24, 212, 400, 588]
  const y = 92
  const retY = 226
  const H = 268
  const s: string[] = []
  const stations: Array<[string, string, string]> = [
    ['INPUT', 'the Ctrl+S keystroke', 'ch.2 owns the device'],
    ['PROCESS', 'the app asks the OS to write', 'ch.5 and ch.4 own it'],
    ['OUTPUT', 'bytes stream to the SSD', 'ch.4 owns the channel'],
    ['STORAGE', 'the essay sits in the tree', 'ch.7 owns the file'],
  ]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f83}" role="img" aria-label="The I-P-O-S round trip for saving an essay: four stations on one closed loop. Input: the Ctrl+S keystroke arrives, chapter 2 owns the device. Process: the application asks the operating system to write, chapters 5 and 4 own the machinery. Output: bytes stream to the SSD, chapter 4 owns the channel. Storage: the essay sits in the tree, chapter 7 owns the file. A return arrow carries storage back to input, because the stored file re-enters as tomorrow's input when you reopen it.">`)
  s.push(cf83T(W / 2, 24, 12, c83.teal, 'middle', 'THE I-P-O-S ROUND TRIP - SAVING AN ESSAY', true))
  s.push(cf83T(W / 2, 44, 9.5, c83.tealInk, 'middle', 'one ordinary action, four stations, four chapters of this book doing the work'))
  for (let i = 0; i < 3; i++) {
    s.push(cf83ArrowH(xs[i] + boxW + 4, xs[i + 1] - 4, y + boxH / 2, c83.conn))
  }
  s.push(`<line x1="${xs[3] + boxW / 2}" y1="${y + boxH + 4}" x2="${xs[3] + boxW / 2}" y2="${retY}" stroke="${c83.conn}" stroke-width="2"/>`)
  s.push(`<line x1="${xs[3] + boxW / 2}" y1="${retY}" x2="${xs[0] + boxW / 2}" y2="${retY}" stroke="${c83.conn}" stroke-width="2"/>`)
  s.push(cf83ArrowV(xs[0] + boxW / 2, retY, y + boxH + 6, c83.conn))
  stations.forEach((st, i) => {
    const x = xs[i]
    const cx = x + boxW / 2
    s.push(cf83Panel(x, y, boxW, boxH, i === 3 ? c83.panelB : c83.white, c83.teal, 1.5, 8))
    s.push(cf83T(cx, y + 24, 11, c83.ink, 'middle', st[0], true))
    s.push(cf83T(cx, y + 44, 9, c83.ink, 'middle', st[1]))
    s.push(cf83T(cx, y + 60, 9, c83.tealInk, 'middle', st[2]))
  })
  s.push(cf83T(W / 2, retY - 8, 9, c83.accent, 'middle', 'STORAGE FEEDS THE NEXT INPUT - the stored essay is tomorrow\'s reopened file'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 3 - THE 1024 RUNG: four bars on a computed log      */
/* scale, each labelled with its power, its byte count and its gap     */
/* to the decimal neighbour (feeds the L2 rung exercise).              */
/* ================================================================== */
const cf83LadderSvg = (): string => {
  const W = 760
  const rungs = [
    { name: 'the KiB rung', pow: '2¹⁰', val: '1,024 bytes', gap: '2.34% above the decimal kB', bytes: 1024 },
    { name: 'the MiB rung', pow: '2²⁰', val: '1,048,576 bytes', gap: '4.63% above the decimal MB', bytes: 1048576 },
    { name: 'the GiB rung', pow: '2³⁰', val: '1,073,741,824 bytes', gap: '6.87% above the decimal GB', bytes: 1073741824 },
    { name: 'the TiB rung', pow: '2⁴⁰', val: '1,099,511,627,776 bytes', gap: '9.05% above the decimal TB', bytes: 1099511627776 },
  ]
  const logs = rungs.map((r) => Math.log10(r.bytes))
  const minLog = Math.min(...logs)
  const maxLog = Math.max(...logs)
  const barX = 168
  const barSpan = 320
  const H = 330
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f83}" role="img" aria-label="The 1024 rung drawn as four bars on a logarithmic scale: the KiB rung at 2 to the 10, 1,024 bytes, 2.34 per cent above the decimal kilobyte; the MiB rung at 2 to the 20, 1,048,576 bytes, 4.63 per cent above the decimal megabyte; the GiB rung at 2 to the 30, 1,073,741,824 bytes, 6.87 per cent above the decimal gigabyte; the TiB rung at 2 to the 40, 1,099,511,627,776 bytes, 9.05 per cent above the decimal terabyte. The gap widens on every rung because the binary ladder multiplies by 1024 while the decimal names multiply by 1000.">`)
  s.push(cf83T(W / 2, 24, 12, c83.teal, 'middle', 'THE 1024 RUNG - THE BINARY LADDER AGAINST THE DECIMAL NAMES', true))
  s.push(cf83T(W / 2, 44, 9.5, c83.tealInk, 'middle', 'bar length tracks log10 of the byte count; every rung multiplies by 1024, not 1000'))
  rungs.forEach((r, i) => {
    const top = 72 + i * 54
    const bw = 80 + ((logs[i] - minLog) / (maxLog - minLog)) * barSpan
    s.push(cf83T(150, top + 14, 10, c83.ink, 'end', r.name, true))
    s.push(cf83T(150, top + 28, 9, c83.tealInk, 'end', r.pow))
    s.push(`<rect x="${barX}" y="${top}" width="${bw.toFixed(1)}" height="32" rx="4" fill="${c83.panelB}" stroke="${i === 3 ? c83.accent : c83.teal}" stroke-width="2"/>`)
    s.push(cf83T(barX + bw + 12, top + 14, 10, c83.ink, 'start', r.val, true))
    s.push(cf83T(barX + bw + 12, top + 28, 9, c83.conn, 'start', r.gap))
  })
  s.push(cf83Panel(16, 292, W - 32, 30, c83.white, c83.tealInk, 1, 15))
  s.push(cf83T(W / 2, 311, 9.5, c83.ink, 'middle', 'the gap widens every rung: 2.34, 4.63, 6.87, 9.05 per cent - the decimal names lie more as they climb', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 4 - THE DOOR-CHOICE FLOW: three named curiosities   */
/* on the left, computed arrows to their doors on the right            */
/* (feeds the L2 curiosity-mapping exercise).                          */
/* ================================================================== */
const cf83DoorFlowSvg = (): string => {
  const W = 760
  const rows = [
    { q: '"I want to build the gates that add two bits"', door: 'Digital Logic Design', fed: 'fed by ch.3: the bits and bases' },
    { q: '"how does the OS pick the program for .odt?"', door: 'Operating Systems', fed: 'fed by ch.5 + ch.7: manager + files' },
    { q: '"where does my uploaded photo travel?"', door: 'Computer Networks', fed: 'fed by ch.6: the network idea' },
  ]
  const cardX = 16
  const cardW = 316
  const chipX = 470
  const chipW = 274
  const y0 = 70
  const pitch = 84
  const stripY = y0 + 2 * pitch + 62 + 12
  const H = stripY + 32 + 10
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f83}" role="img" aria-label="The door-choice flow: three named curiosities on the left, each with a computed arrow to the door it feeds on the right. Wanting to build the gates that add two bits leads to Digital Logic Design, fed by chapter 3. Asking how the operating system picks the program for an odt file leads to Operating Systems, fed by chapters 5 and 7. Asking where an uploaded photo travels leads to Computer Networks, fed by chapter 6.">`)
  s.push(cf83T(W / 2, 24, 12, c83.teal, 'middle', 'THE DOOR-CHOICE FLOW - FROM A NAMED CURIOSITY TO ITS DOOR', true))
  s.push(cf83T(W / 2, 44, 9.5, c83.tealInk, 'middle', 'name the stop that made you curious; the corridor has a door waiting for it'))
  rows.forEach((r, i) => {
    const y = y0 + i * pitch
    s.push(cf83Panel(cardX, y, cardW, 62, c83.panelA, c83.teal, 1.5, 8))
    s.push(cf83T(cardX + 14, y + 26, 9.5, c83.ink, 'start', 'the curiosity', true))
    s.push(cf83T(cardX + 14, y + 46, 9, c83.tealInk, 'start', r.q))
    s.push(cf83ArrowH(cardX + cardW + 4, chipX - 4, y + 31, c83.conn))
    s.push(cf83Panel(chipX, y + 9, chipW, 44, c83.white, c83.conn, 2, 8))
    s.push(cf83T(chipX + chipW / 2, y + 27, 10, c83.ink, 'middle', r.door, true))
    s.push(cf83T(chipX + chipW / 2, y + 44, 9, c83.tealInk, 'middle', r.fed))
  })
  s.push(cf83Panel(16, stripY, W - 32, 32, c83.panelB, c83.conn, 1.5, 15))
  s.push(cf83T(W / 2, stripY + 20, 9.5, c83.ink, 'middle', 'the honest test: name the chapter that fed the curiosity first - the door is its feeding chapter\'s neighbour', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 5 - THE CHAPTER-TO-DOOR WIRING: 8 chapter chips on  */
/* the left, 9 door chips on the right, 11 computed feed arrows        */
/* between them (feeds the L3 wiring exercise).                       */
/* ================================================================== */
const cf83WiringSvg = (): string => {
  const W = 780
  const chapters = ['ch.1 the cycle', 'ch.2 the devices', 'ch.3 the bits', 'ch.4 the box', 'ch.5 the software', 'ch.6 the network', 'ch.7 the files', 'ch.8 the steward']
  const doors: Array<{ name: string[] }> = [
    { name: ['Digital Logic Design'] },
    { name: ['Computer Organization', 'and Architecture'] },
    { name: ['Assembly and', 'Microprocessors'] },
    { name: ['Operating Systems'] },
    { name: ['Database Management', 'Systems'] },
    { name: ['Computer Networks'] },
    { name: ['Cybersecurity'] },
    { name: ['Cryptography'] },
    { name: ['The AI family'] },
  ]
  /* feed arrows as [chapterIndex, doorIndex] pairs - 11 in the corridor */
  const feeds: Array<[number, number]> = [
    [2, 0], [3, 1], [3, 2], [4, 3], [5, 5], [6, 3], [6, 4], [6, 6], [7, 6], [7, 7], [7, 8],
  ]
  const chX = 16
  const chW = 170
  const chH = 28
  const chPitch = 44
  const dX = 570
  const dW = 194
  const dH = 34
  const dPitch = 40
  const stripY = 56 + 8 * dPitch + dH + 8
  const H = stripY + 34 + 10
  const s: string[] = []
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f83}" role="img" aria-label="The chapter-to-door wiring diagram: eight chapter chips on the left wired to nine door chips on the right by eleven computed feed arrows. Chapter 3 feeds Digital Logic Design. Chapter 4 feeds Computer Organization and Architecture and Assembly and Microprocessors. Chapter 5 and chapter 7 feed Operating Systems. Chapter 7 also feeds Database Management Systems and Cybersecurity. Chapter 6 feeds Computer Networks. Chapter 8 feeds Cybersecurity, Cryptography and the AI family. Chapters 1 and 2 stand as the frame every door rests on. A strip notes that chapter 7 is the busiest feeder with three doors, and that the maths shelf takes one more arrow from chapter 3.">`)
  s.push(cf83T(W / 2, 24, 12, c83.teal, 'middle', 'THE CHAPTER-TO-DOOR WIRING - ELEVEN FEED ARROWS', true))
  s.push(cf83T(W / 2, 42, 9.5, c83.tealInk, 'middle', 'each arrow is a feeding chapter pointing at the door it equips you for'))
  for (const [ci, di] of feeds) {
    const y1 = 56 + ci * chPitch + chH / 2
    const y2 = 56 + di * dPitch + dH / 2
    s.push(`<line x1="${chX + chW + 2}" y1="${y1}" x2="${dX - 2}" y2="${y2}" stroke="${c83.teal}" stroke-width="1.5"/>`)
  }
  chapters.forEach((c, i) => {
    const y = 56 + i * chPitch
    s.push(cf83Panel(chX, y, chW, chH, i === 6 ? c83.panelB : c83.panelA, c83.tealInk, 1.5, 6))
    s.push(cf83T(chX + 12, y + 18.5, 9, c83.ink, 'start', c, true))
  })
  doors.forEach((d, i) => {
    const y = 56 + i * dPitch
    s.push(cf83Panel(dX, y, dW, dH, c83.white, c83.conn, 1.5, 6))
    if (d.name.length === 1) {
      s.push(cf83T(dX + dW / 2, y + 21.5, 9.5, c83.ink, 'middle', d.name[0], true))
    } else {
      s.push(cf83T(dX + dW / 2, y + 15, 9.5, c83.ink, 'middle', d.name[0], true))
      s.push(cf83T(dX + dW / 2, y + 28, 9.5, c83.ink, 'middle', d.name[1], true))
    }
  })
  s.push(cf83Panel(16, stripY, W - 32, 34, c83.white, c83.tealInk, 1, 16))
  s.push(cf83T(W / 2, stripY + 15, 9.5, c83.ink, 'middle', 'the census: 11 feed arrows; ch.7 feeds 3 doors (OS, DBMS, Cybersecurity); ch.3 and ch.4 feed 2 each', true))
  s.push(cf83T(W / 2, stripY + 28, 9, c83.tealInk, 'middle', 'the maths shelf takes one more arrow from ch.3 (12 in all); ch.1 and ch.2 are the frame every door stands on'))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* SOLUTION FIGURE 6 - THE SONG SLICE: the vertical slice completed    */
/* for a different artefact - a 180-second track - as four numbered    */
/* cards with the pinned arithmetic (feeds the L3 song exercise).      */
/* ================================================================== */
const cf83SongSvg = (): string => {
  const W = 760
  const cardW = 170
  const cardH = 100
  const xs = [16, 202, 388, 574]
  const y = 66
  const stripY = y + cardH + 14
  const H = stripY + 32 + 10
  const s: string[] = []
  const cards: Array<[string, string, string, string]> = [
    ['THE RAW RATE', '44,100 x 2 x 2', '= 176,400 B/s', 'ch.3 owns the arithmetic'],
    ['THE TRACK', '176,400 x 180', '= 31,752,000 B', '30.28 MiB raw'],
    ['THE MP3', '128 kbps = 16,000 B/s', '= 2,880,000 B', '2.75 MiB, about 11 to 1'],
    ['THE LINE', '23,040,000 bits', 'at 32 Mbps', '0.72 s to upload'],
  ]
  s.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="${f83}" role="img" aria-label="The song slice: the vertical slice completed for a different artefact, a 180-second music track, as four numbered cards. The raw rate: 44,100 samples per second times 2 bytes times 2 channels equals 176,400 bytes a second. The track: 176,400 times 180 equals 31,752,000 bytes, or 30.28 mebibytes raw. The MP3: 128 kilobits per second equals 16,000 bytes a second, so 2,880,000 bytes, 2.75 mebibytes, about 11 to 1. The line: 23,040,000 bits at 32 Mbps takes 0.72 seconds to upload.">`)
  s.push(cf83T(W / 2, 24, 12, c83.teal, 'middle', 'THE SONG SLICE - THE MAP RUN ON A SECOND ARTEFACT', true))
  s.push(cf83T(W / 2, 44, 9.5, c83.tealInk, 'middle', 'the same eight stops the photo visited, one different file at the bench'))
  for (let i = 0; i < 3; i++) {
    s.push(cf83ArrowH(xs[i] + cardW + 4, xs[i + 1] - 4, y + cardH / 2, c83.conn))
  }
  cards.forEach((c, i) => {
    const x = xs[i]
    const cx = x + cardW / 2
    s.push(cf83Panel(x, y, cardW, cardH, i === 3 ? c83.panelB : c83.white, c83.teal, 1.5, 8))
    s.push(cf83Badge(x + 20, y + 20, i + 1, 10.5))
    s.push(cf83T(x + 38, y + 24, 9.5, c83.ink, 'start', c[0], true))
    s.push(cf83T(cx, y + 48, 9.5, c83.ink, 'middle', c[1]))
    s.push(cf83T(cx, y + 66, 10, c83.conn, 'middle', c[2], true))
    s.push(cf83T(cx, y + 86, 9, c83.tealInk, 'middle', c[3]))
  })
  s.push(cf83Panel(16, stripY, W - 32, 32, c83.white, c83.tealInk, 1, 16))
  s.push(cf83T(W / 2, stripY + 20, 9.5, c83.ink, 'middle', 'the lossy step is honest: the discarded detail never returns - the same lesson the photo taught', true))
  s.push('</svg>')
  return s.join('')
}

/* ================================================================== */
/* THE LESSON                                                           */
/* ================================================================== */

export const lesson83: Lesson = {
  id: 'cf-the-whole-machine-map-and-the-shelf-doorstep',
  number: '8.3',
  title: 'The Whole-Machine Map and the Shelf Doorstep',
  concepts: [
    'the whole-machine map: eight stops, one per chapter, redrawn from memory',
    'the carried-witness law: every number restated and re-derived at the bench',
    'the vertical slice: one photo followed through all eight stops',
    'the shelf doorstep: nine doors, each labelled with its feeding chapter',
    'the reader\'s three honest paths: registry order, interest-led, exam-led',
    'the 1024 rung and the binary ladder it anchors',
    'the entropy law as the steward\'s arithmetic',
    'the book-complete ritual: every layer named, with a number attached',
  ],
  objectives: [
    'By the end of this lesson you can draw THE WHOLE-MACHINE MAP again from memory - eight stops, one per chapter, and every stop carrying its witness. You can say I-P-O-S at the cycle, the input-output census with the QWERTY rows $10 + 9 + 7 = 26$ at the devices, one hex digit as 4 bits and ASCII\'s 128 codes at the bits, the plot census of 12 and the $24 + 8 = 32$ power pins at the box, system versus application at the software, the $4 \\times 8 = 32$ Mbps rate witness at the network, the 5-file 6-folder tree with 8 families holding 37 extensions and the 3-2-1 rule at the files - and you can name the steward who completes the machine.',
    'By the end of this lesson you can re-derive the book\'s carried witnesses at bench speed - that means fast, with the book closed. You can run the byte arithmetic, climb the 1024 rung from $2^{10}$ to $2^{40}$ with its widening gap ladder, recite the six entropy rows of $E = L \\log_2 N$, and call the magic-number census and the format census - and you can say, for any number this book taught, which chapter owns it and how the derivation runs.',
    'By the end of this lesson you can follow the vertical slice for one photograph, all the way from camera card to cloud - 12 megapixels as $4000 \\times 3000$ photosites, 36,000,000 raw bytes, 34.33 MiB on the binary ladder, 4 MiB stored as 4,194,304 bytes, 33,554,432 bits on the line, 1.05 seconds at 32 Mbps - and run the same eight-leg journey on a different artefact, such as a song file.',
    'By the end of this lesson you can read the shelf doorstep - the corridor of doors at the end of the shelf. You can name all nine CS doors with their feeding chapters, place the maths-shelf door Arithmetic and Number Systems beside them, say why the registry order names Digital Logic Design as the next book, and choose honestly among the three reader paths.',
    'By the end of this lesson you can perform the book-complete ritual - the little closing ceremony of the whole book. At any moment you can name every layer of the machine you are touching, in order, with a number attached to each - and you can close with the map redrawn in five sentences.',
  ],
  prerequisites: ['cf-security-basics-for-every-user', 'cf-the-computer-in-society-an-honest-look'],
  sources: ['cs-cf-web-ground-ch08'],
  blocks: [
    // ================================================================
    // 1. THE MACHINE YOU NOW OWN
    // ================================================================
    { kind: 'heading', text: 'The Machine You Now Own' },
    { kind: 'para', text: 'Seven chapters ago you met a machine you could only switch on. It had a keyboard you typed on. It had a screen that answered. And it had a mystery inside the case - one we agreed to open slowly. Chapter by chapter, the mystery gave way. First you met the cycle that every computer runs, the devices that shake hands with you, and the bits that carry everything. Then came the box that holds the working parts, the software that commands them, and the network that joins them. And finally the files that outlive them all. This chapter added the steward who keeps the whole thing honest. Now this lesson puts the WHOLE machine back together. Picture a treasure map of your whole house, with every room drawn and every hiding place marked. That is what we will draw for the machine: one map you can redraw from memory, any time, with no peeking. Then we open the corridor of doors the shelf has been naming all along.' },
    { kind: 'para', text: 'The lesson makes three moves, and each move is a test of everything before it. First move: THE WHOLE-MACHINE MAP. Eight stops, one per chapter. Each stop carries a **witness** - our word for a number or a law you can rebuild from zero, not merely recite. Second move: the **vertical slice** - one cut straight down through the whole machine. We take one ordinary photograph and follow it from camera card to cloud, visiting all eight stops in order. The map stops being a picture and becomes a journey you have really taken - a photo travelling through every room of the house. Third move: THE SHELF DOORSTEP - the corridor of nine named doors, each labelled with the chapter that feeds it. And then the honest question every finishing reader asks: which door next, and why?' },
    { kind: 'para', text: 'One word about method, because this lesson is mostly method. Unit reviews gather. This lesson *re-derives* - it builds every number again. The difference matters. Gathering means listing what was said. Re-deriving means rebuilding each number from its law, right in front of you. You count the alphabet. You multiply the pixels. You divide the bits by the rate. Then the number is never just a memory - it is a consequence; it had to come out that way. Throughout this lesson, every restated number from chapters 1 to 7 is re-derived at the **bench** - our name for the working table where you sit, book closed, and rebuild numbers fast. At speed, the way you would rebuild it in an examination hall or at a help desk. That is the discipline the map is drawn in. It is the discipline we ask you to keep as you walk through the doors.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — witness', text: 'A *witness* is said to be a number, census or law that a chapter of this book established and that you can re-derive from its first principles without looking it up - the QWERTY rows summing $10 + 9 + 7 = 26$ letters, or ASCII\'s seven bits yielding $2^7 = 128$ codes. In five-year-old words: a witness is a number you can grow back from a seed. You do not just remember "26 letters". You count the three rows, and the 26 falls out all by itself. In symbols: witness = statement + derivation, and the derivation is the part that makes it yours. A number you can only recite is heavy baggage. A number you can rebuild is a witness. The map that follows carries one witness per stop. And the bench rule is that you should be able to produce each of them, on demand, from nothing.' },
    { kind: 'callout', tone: 'insight', title: 'Why we rebuild the book instead of just summarising it', text: 'A summary squashes a book so you can revise it faster. A **synthesis** - all the pieces put back together into one working thing - rebuilds the book so you can *use* it as one machine. And using it as one machine is the only honest proof that you learned it. Try this test. Follow one photograph from its sensor to its offsite backup. At every leg, name the chapter that owns the machinery doing the work. Can you do that? Then the eight chapters stop being eight folders of facts. They become one working whole. That is why this lesson refuses to teach new ground. Its whole job is to make the old ground hold weight - all at once, under one artefact.' },

    // ================================================================
    // 2. THE WHOLE-MACHINE MAP
    // ================================================================
    { kind: 'heading', text: 'The Whole-Machine Map: Eight Stops, One Machine' },
    { kind: 'para', text: 'Here is the map. You should be able to redraw it on the back of an envelope. Eight stops run down the page, one per chapter, in the order you met them. Each stop has a name. Each has the chapter that owns it. And each has a carried witness - the number or law that stands for everything the chapter taught. Now read it twice. Top to bottom is the order you *learned* the machine. Bottom to top is the order the machine *answers to you*: the steward\'s habits guard the files, the files ride the network, the software commands the box - and the bits, always the bits, sit underneath everything.' },
    { kind: 'figure', caption: 'THE WHOLE-MACHINE MAP - the chapter\'s flagship picture. A vertical stack of eight stops, one row per chapter, every row carrying its numbered badge, its stop name, its chapter title and its witness pair. The census strip at the foot states the discipline: 8 stops = 8 chapters = 1 machine, every witness re-derived at the bench.', svg: cf83MapSvg() },
    { kind: 'table', caption: 'The whole-machine map as a table. Play the little game: read a row, cover the witness column with your hand, and say the witness out loud before you uncover it. That cover-and-recite pass, run at speed, is the whole revision method of this lesson.', head: ['Stop', 'Chapter that owns it', 'The carried witness'], rows: [
      ['1 - the cycle', 'ch.1 The Computing Machine', 'I-P-O-S: input, process, output, storage - the loop every chapter refined'],
      ['2 - the devices', 'ch.2 Interacting with Your Computer', 'the input-output census; the QWERTY rows $10 + 9 + 7 = 26$ letters'],
      ['3 - the bits', 'ch.3 Data Representation: a First Meeting', 'one hex digit $= 4$ bits, two hex digits $= 1$ byte; ASCII 7-bit $= 128$ codes'],
      ['4 - the box', 'ch.4 Inside the Box', 'the plot census of 12; the $24 + 8 = 32$ power pins; $4 \\times 288 = 1{,}152$ DIMM pins'],
      ['5 - the software', 'ch.5 Software Families', 'system versus application; the OS as the manager layer'],
      ['6 - the network', 'ch.6 Connecting Computers', 'the byte-versus-bit rate: $4 \\times 8 = 32$ Mbps; the 6-rung tier ladder'],
      ['7 - the files', 'ch.7 Files and Your Digital Space', 'the 5-file 6-folder tree; 8 families holding 37 extensions; 3-2-1; the malware census of 6; $E = L \\log_2 N$'],
      ['8 - the steward', 'ch.8 The Synthesis and the Doorstep', 'the security habits of 8.1 and the honest register of 8.2 - the user completes the machine'],
    ] },
    { kind: 'example', title: 'Illustration 1. Say the map out loud: name the eight stops in order, each with its chapter and the witness you would rebuild first.', steps: [
      'Take the stops in order, book closed, one breath per stop: the cycle, the devices, the bits, the box, the software, the network, the files, the steward.',
      'So, stop 1 is chapter 1\'s information processing cycle - I-P-O-S. The witness to rebuild first is the loop itself: input, process, output, storage.',
      'Now, stops 2 to 7 each carry a number: the QWERTY census $10 + 9 + 7 = 26$, the hex-digit fit of 4 bits, the plot census of 12, the manager layer, the rate witness $4 \\times 8 = 32$, and the 5-plus-6 tree with its 37 extensions.',
      'And, stop 8 is the chapter you are reading right now: the habits of 8.1 and the register of 8.2, held together by one sentence - the user completes the machine.',
      'Hence the map says itself in one breath: cycle, devices, bits, box, software, network, files, steward - eight stops, eight chapters, one machine, each stop carrying a witness you can rebuild.',
    ], answer: 'cycle, devices, bits, box, software, network, files, steward - each with its chapter and one witness you can rebuild' },
    { kind: 'para', text: 'Now we walk the stops one at a time. At each stop we do exactly one thing: re-derive the witness. This is not rereading. It is the bench work of the next section, done in miniature, eight times over.' },

    /* ---------------- STOP 1 ---------------- */
    { kind: 'para', text: '**Stop 1 - the cycle (chapter 1, The Computing Machine).** Think of a kitchen. Flour goes in. Mixing and baking happen. Warm bread comes out. And the recipe book stores the trick, so you can bake again tomorrow. The first chapter said a computer runs the same four steps - the frame everything else hung on: the **information processing cycle**, I-P-O-S for short. A computer takes **input** - the things you give it. It **processes** them - it does the work. It produces **output** - the answer you see. And - the stage that makes it a machine rather than a calculator - it **stores** results, so they can re-enter as input later. Every chapter of this book was one more stop on that loop. Input was chapter 2\'s ground. Processing was chapter 4\'s box and chapter 5\'s software. Output returned to chapter 2\'s screens and printers. Storage became chapter 7\'s files and, offsite, chapter 6\'s cloud. The witness at this stop is the four-stage loop itself. And the re-derivation is a question you can ask of any action you take: which part is the input, where does the processing happen, what is the output, and where does it get stored?' },
    { kind: 'para', text: 'Notice what the loop says about this very lesson. You are reading on a machine. It is inputting these words through its screen and keyboard. It is processing your scrolling in a browser. It is outputting light from a panel. And it is storing your progress in the library\'s files. The cycle is not a baby simplification from the opening chapter, to be outgrown later. It is the honest description of what is happening right now. That is why the map puts it at the top and lets every other stop hang from it.' },

    /* ---------------- STOP 2 ---------------- */
    { kind: 'para', text: '**Stop 2 - the devices (chapter 2, Interacting with Your Computer).** The second chapter took the two ends of the cycle - input and output - and counted them. A **census** is a careful count of who is there. The input side: the keyboards, mice, touchscreens, microphones, scanners and cameras that feed the machine. The output side: the monitors, printers and speakers that answer it. The same census taught the first usability instincts: a good screen forgives, tells you what happened, and never makes you memorise. And it named the assistive devices too, honestly: screen readers for eyes that cannot see a panel, switch access for hands that cannot hold a mouse, eye trackers that turn a gaze into a pointer. The usability instincts and the assistive census are one lesson taught twice: the machine adapts to the human, not the other way round.' },
    { kind: 'example', title: 'Illustration 2. The QWERTY count: rebuild the letter count of the keyboard under your fingers, and say why a census counts as a witness.', steps: [
      'Take the three letter rows of a QWERTY keyboard and count each one: the top row Q to P, the middle row A to L, the bottom row Z to M.',
      'So, the counts are 10, 9 and 7 - and the sum is $10 + 9 + 7 = 26$ letters.',
      'Now, check the claim against the alphabet you already own: the English alphabet has exactly 26 letters, and the keyboard must carry each one exactly once.',
      'Hence the census holds: $10 + 9 + 7 = 26$, once each. And it is a witness because you can rebuild it on any keyboard in front of you, from nothing but counting.',
    ], answer: 'rows of 10, 9 and 7 letters, summing to 26 - the whole alphabet, once each' },
    { kind: 'para', text: 'The QWERTY census is the smallest witness in the book. It is the best one to practise on, because the re-derivation is literally at your fingertips. Run it now. Count the top row. Count the middle. Count the bottom. Confirm the 26. That is the bench method in three seconds: statement, derivation, check. And every larger witness in this lesson is the same method with bigger numbers.' },

    /* ---------------- STOP 3 ---------------- */
    { kind: 'para', text: '**Stop 3 - the bits (chapter 3, Data Representation: a First Meeting).** The third chapter opened the box\'s deepest secret. Everything - text, images, sound, this lesson itself - is patterns of two symbols. Picture a row of tiny light switches, each one on or off. That is all the machine has. Its witnesses are the conversion ladders. One **hexadecimal** digit - a hex digit, one of sixteen possible symbols - carries exactly 4 bits, because the hex alphabet has $2^4 = 16$ symbols and four bits name exactly 16 patterns. Two hex digits make one **byte**: $16^2 = 256 = 2^8$ patterns, the full byte. **ASCII**, the first great code, used 7 bits per character, so its census is $2^7 = 128$ codes. **Unicode** then did what the chapter\'s title promised: it named every character, in every script, by giving each a code point of its own. And when the same bits had to shrink, the chapter taught the fork every user meets. **Lossless compression** packs the same information smaller and unpacks it identical - a sponge you squeeze and let go. **Lossy compression** throws away what the eye or ear will not miss - and never gives it back, like a haircut. Meet the fork knowing that.' },
    { kind: 'derivation', title: 'Why one hex digit is exactly four bits', statement: 'Chapter 3 claimed the hex fit. Rebuild the claim from the size of the hexadecimal alphabet.', steps: [
      { label: 'Count the alphabet', formula: '16 = 2 \\times 2 \\times 2 \\times 2', explanation: 'Hexadecimal uses the digits 0 to 9 and the letters A to F. That is sixteen symbols in all. And sixteen factors as two multiplied by itself four times.' },
      { label: 'Take logarithms base two', formula: '\\log_2 16 = 4', explanation: 'Four bits tell apart exactly sixteen patterns - every symbol of the alphabet gets its own private pattern of switches.' },
      { label: 'Pair the digits against the byte', formula: '16^2 = 256 = 2^8', explanation: 'So two hex digits name 256 patterns. That is exactly a byte\'s worth - the fit that memory addresses and colour codes rely on.' },
    ], result: 'One hex digit carries $4$ bits, and two hex digits - $16^2 = 256 = 2^8$ patterns - are exactly one byte: $\\text{hex digit} \\to 4$ bits, $\\text{hex pair} \\to 1$ byte.' },
    { kind: 'example', title: 'Illustration 3. The bits ladder in one move: take the colour code 2D - say how many bits and patterns it names, and how many codes 7-bit ASCII owns.', steps: [
      'Take the code 2D: two hexadecimal digits, so it names one byte.',
      'So, each digit carries $\\log_2 16 = 4$ bits, and the pair carries $4 + 4 = 8$ bits - one byte, $2^8 = 256$ patterns.',
      'Now, the ASCII side of the ladder: 7 bits per character give $2^7 = 128$ codes - the census chapter 3 fixed.',
      'Hence 2D names 8 bits and 256 patterns - one byte - while ASCII\'s 7-bit code owns 128 codes. Unicode then stepped past both by naming every character outright.',
    ], answer: '2D is one byte: 8 bits, 256 patterns; ASCII owns 2⁷ = 128 codes' },

    /* ---------------- STOP 4 ---------------- */
    { kind: 'para', text: '**Stop 4 - the box (chapter 4, Inside the Box).** The fourth chapter opened the case and drew the board. Picture a tiny city. The **motherboard** is the city plan - the big board everything plugs into. The **processor** is its busiest citizen, running the fetch-decode-execute beat under the command of the clock. The **memory hierarchy** is the ladder of waiting rooms - registers, then cache, then RAM, then the drives - each rung bigger and slower than the one above it. The **buses** are the roads between them, and the **ports** are the city gates. The chapter\'s witnesses were drawn on one board. A plot census of 12: one socket, four DIMM slots, three PCIe slots, one chipset, one firmware chip, one coin cell, one VRM block. And a power census of $24 + 8 = 32$ pins - the 24-pin ATX main feed plus the 8-pin CPU feed, a 3:1 split. Deeper in the hierarchy sat the cloth census. **SRAM** spends six transistors on one bit. **DRAM** spends one transistor and one capacitor. That is why cache is small and fast, while RAM is large and slower.' },
    { kind: 'example', title: 'Illustration 4. The box census at the bench: rebuild the plot census, the power census and the DIMM pin count as one arithmetic run.', steps: [
      'Take the plot census first: $1 + 4 + 3 + 1 + 1 + 1 + 1 = 12$ plots, across 7 plot families - socket, DIMM slots, PCIe slots, chipset, firmware, coin cell, VRM.',
      'So, the power census: the 24-pin ATX main feed plus the 8-pin CPU feed gives $24 + 8 = 32$ power pins - and the split is exactly 3:1, because $24 = 3 \\times 8$.',
      'Now, the DIMM census: 4 slots at 288 pins each give $4 \\times 288 = 1{,}152$ memory pins on the board.',
      'And, the cloth census behind the hierarchy: SRAM\'s 6 transistors a bit cost $6 \\times 8 = 48$ parts a byte, against DRAM\'s transistor-plus-capacitor at $(1 + 1) \\times 8 = 16$ parts a byte - three times the parts for the same byte.',
      'Hence the box carries 12 plots, 32 power pins and 1,152 DIMM pins - and the memory ladder\'s speed is bought with SRAM\'s 48-parts-a-byte price.',
    ], answer: '12 plots across 7 families; 24 + 8 = 32 power pins; 4 x 288 = 1,152 DIMM pins' },

    /* ---------------- STOP 5 ---------------- */
    { kind: 'para', text: '**Stop 5 - the software (chapter 5, Software Families).** The fifth chapter sorted the programs into two families, and the map still turns on them. **System software** manages the machine - the **operating system** above all. Think of a teacher keeping the whole classroom fair: she schedules the processor among programs, shares the memory among them, owns the file system\'s machinery, and stands between every application and the hardware. **Application software** does your work inside the machine the system manages - the writing, the drawing, the games. The chapter closed with licensing taught honestly: proprietary, open-source and freemium, as they actually are. And it left one economy witness that survives to this lesson.' },
    { kind: 'example', title: 'Illustration 5. The licence economy: four single programs at 1,000 each, against one office suite at 2,400 - work out the saving and its percentage.', steps: [
      'Take the singles: 4 programs at 1,000 each cost $4 \\times 1{,}000 = 4{,}000$.',
      'So, the suite alternative: the bundled office suite costs 2,400 for the same four tools.',
      'Now, the saving: $4{,}000 - 2{,}400 = 1{,}600$, and as a percentage of the singles, $1{,}600 / 4{,}000 = 0.4 = 40$ per cent.',
      'Hence the suite saves 1,600 - 40 per cent. And the honest caveat rides along with the number: the arithmetic only counts money, never fit. A suite is a bargain exactly when you would use its parts.',
    ], answer: 'the suite saves 1,600 of 4,000 - 40 per cent, money only, never fit' },

    /* ---------------- STOP 6 ---------------- */
    { kind: 'para', text: '**Stop 6 - the network (chapter 6, Connecting Computers).** Two friends can pass notes only if they agree on the rules first - who speaks, when, and in what shape. The sixth chapter started right there: two machines agreeing on a **protocol** - a shared set of rules. Then it built the internet as a network of networks, in six honest rungs: your device, the modem, the local ISP, the regional network, the national network, and the backbone - all speaking one protocol family, **TCP/IP**. On that ladder it taught the browsing vocabulary: the **URL**, the address; the **browser**, the window; the **search engine**, the helper that finds pages. And it fixed the rate witness this map carries. Networks sell themselves in **bits** per second, while files are measured in **bytes** - and one byte is 8 bits. So a plan that moves 4 MB per second is a $4 \\times 8 = 32$ Mbps plan. The ISP\'s favourite direction of quotation is exposed too: a 100 Mbps plan moves at most $100/8 = 12.5$ MB/s. Six rungs, one protocol family, and the one conversion every user must do without being told.' },
    { kind: 'para', text: 'Hold the rate witness a moment longer, because it is the easiest one to say out loud. The seller quotes bits because the number is eight times bigger. The file system reports bytes because that is what it stores. And the user who cannot convert between them is at the mercy of whichever number is louder. $4 \\times 8 = 32$ and $100/8 = 12.5$ are the two directions of one law. By the end of this lesson you will have used both - the first in the map, the second in the vertical slice\'s honest upload arithmetic.' },

    /* ---------------- STOP 7 ---------------- */
    { kind: 'para', text: '**Stop 7 - the files (chapter 7, Files and Your Digital Space).** The seventh chapter is the busiest stop on the map. Why? Because files are where the machine keeps its promises. Think of a family tree drawn on paper: grandparents at the top, children below, each child with exactly one parent. Computer folders work the same way. Its witnesses: the pinned tree /home/mira with 5 files in 6 folders - 11 nodes, 10 edges, one root, and every other node with exactly one parent. The format census of 8 families holding 37 extensions, from documents and spreadsheets through images, audio, video, archives and data. The **magic numbers** that make a file\'s bytes confess what they are - PNG\'s 89 50 4E 47, JPEG\'s FF D8 FF, PDF\'s 25 50 44 46. The 1024 rung, $2^{10} = 1024$, climbing to $2^{40}$, on which every honest file size is priced. The 3-2-1 backup rule - 3 copies, 2 media, 1 offsite. The malware census of 6 - virus, worm, trojan, ransomware, spyware, adware. And the entropy law $E = L \\log_2 N$ that prices a password in bits. Six witnesses at one stop. Every one of them is re-derived in the bench section below.' },

    /* ---------------- STOP 8 ---------------- */
    { kind: 'para', text: '**Stop 8 - the steward (chapter 8, The Synthesis and the Doorstep).** The last stop is you. Lesson 8.1 taught the security habits: the long unique passwords, the two-factor demand, the prompt updates, the 3-2-1 answer to ransomware. Lesson 8.2 kept the honest register of the computer in society: the work it displaces and creates, the divide it widens and narrows, the footprint you leave whether you chose to or not. Together they close the map\'s circuit. And the sentence this lesson pins at the bottom of the figure is the chapter\'s thesis: **the user completes the machine**. A machine with no steward is a shop-window display model. A steward who cannot name the machine\'s layers is at its mercy. The map you are drawing exists so that you are neither.' },
    { kind: 'callout', tone: 'theorem', title: 'Theorem — the carried-witness law', text: 'Every number restated in this lesson is a *carried witness*: it was established by a shipped chapter of this book, and it is re-derived in the verifying engine of this seat before it is printed here. This lesson invents nothing. Where a number appears below - a census, a ratio, a rate, a rung of the binary ladder - you may treat it as the book\'s own, restated at bench speed; and where you doubt it, the derivation beside it is the court of appeal. In five-year-old words: no number here is new or made up. Every one was already taught somewhere in this book - and every one is checked again before it is printed. Formally: restated number $\\Rightarrow$ pinned chapter $\\wedge$ re-derivation present - the two halves a witness needs to travel.' },

    // ================================================================
    // 3. THE BENCH RITUAL
    // ================================================================
    { kind: 'heading', text: 'The Bench Ritual: Re-deriving the Whole Book' },
    { kind: 'para', text: 'Every unit review in this book ended with a little ceremony - a **ritual**: take the witnesses of the chapter and re-derive them, one by one, at speed. That is the 7.R ritual, run at the end of every unit since the first. This lesson promotes the ritual to a whole-book lesson, because at the end of the book it has to run on the *whole* book. The bench is where you sit when you do it: closed book, blank page, and a clock you do not fear. The ritual has a fixed shape. It is worth writing down as a procedure once, here. Then you can run it on any number this book ever taught you - and on many numbers it did not.' },
    { kind: 'algorithm', title: 'THE BENCH RE-DERIVATION (run it on any number this book taught)', lines: [
      { code: 'NAME the number and the chapter that taught it', note: 'a witness without a home stop is a floating fact - pin it to its chapter first, before anything else.' },
      { code: 'RESTATE the number in one sentence, closed book', note: 'if the sentence will not come, the number is baggage, not a witness - note it and keep going.' },
      { code: 'RE-DERIVE it from zero: the law, the arithmetic, the units', note: 'count the alphabet, multiply the pixels, divide the bits by the rate - the number must fall out all by itself.' },
      { code: 'CHECK the units: bytes against bits, MiB against MB', note: 'most wrong answers in computing are right numbers wearing the wrong units.' },
      { code: 'IF the derivation disagrees, the derivation wins', note: 're-learn the fact, not the derivation - this is the engine\'s law, and it is yours too.' },
      { code: 'PLACE the witness back on the map at its stop', note: 'the map is the index of your witnesses - a re-derived number earns its row.' },
      { code: 'REPEAT at bench speed until the map redraws itself', note: 'speed is the examination condition and the help-desk condition alike.' },
    ], note: 'Seven lines, one habit: name, restate, re-derive, check, concede, place, repeat - the same loop the engine of this lesson runs on every number it prints.' },
    { kind: 'para', text: 'The rest of this section runs the ritual on stop 7\'s six witnesses - the busiest stop, and the one an examiner or a help desk is most likely to probe. Play each table the bench way: cover the right-hand column with your hand, re-derive, then uncover.' },

    { kind: 'para', text: '**First witness: the 1024 rung.** File sizes are priced on a binary ladder - a ladder of steps, each one 1024 times bigger than the last. $2^{10} = 1024$, and each further rung multiplies by 1024 again. The decimal names - kilo, mega, giga, tera - were borrowed to *approximate* these rungs. The borrowing is honest only when you know the gap. Re-derive the gap for the first rung yourself: $1024 - 1000 = 24$ spare patterns, and $24/1024 = 2.34$ per cent. The gap widens at every rung, because the binary ladder multiplies by 1024 while the decimal names multiply by 1000 - the spare 2.4 per cent compounds.' },
    { kind: 'equation', latex: '2^{10} = 1024, \\qquad 2^{20} = 1{,}048{,}576, \\qquad 2^{30} = 1{,}073{,}741{,}824, \\qquad 2^{40} = 1{,}099{,}511{,}627{,}776 \\tag{1}', note: 'The binary ladder, which the decimal names only approximate. Each rung is the last one multiplied by 1024, not 1000.' },
    { kind: 'table', caption: 'The 1024 rung with its widening gap ladder. Cover the last two columns with your hand, re-derive, uncover - the percentage is always (binary minus decimal) over binary.', head: ['Rung', 'Binary truth', 'Decimal name', 'The gap'], rows: [
      ['$2^{10}$', '1,024 bytes (the KiB)', 'the kB, 1,000', '2.34 per cent'],
      ['$2^{20}$', '1,048,576 bytes (the MiB)', 'the MB, $10^6$', '4.63 per cent'],
      ['$2^{30}$', '1,073,741,824 bytes (the GiB)', 'the GB, $10^9$', '6.87 per cent'],
      ['$2^{40}$', '1,099,511,627,776 bytes (the TiB)', 'the TB, $10^{12}$', '9.05 per cent'],
    ] },
    { kind: 'example', title: 'Illustration 6. Climb the rung: rebuild the four rungs of the binary ladder and the gap each one opens over its decimal name.', steps: [
      'Take the first rung: $2^{10} = 1024$, and the gap over the decimal kB is $(1024 - 1000)/1024 = 24/1024 = 2.34$ per cent.',
      'So, the second: $2^{20} = 1024^2 = 1{,}048{,}576$, and $(1{,}048{,}576 - 1{,}000{,}000)/1{,}048{,}576 = 4.63$ per cent over the MB.',
      'Now, the third: $2^{30} = 1{,}073{,}741{,}824$, standing 6.87 per cent over the decimal GB.',
      'And, the fourth: $2^{40} = 1{,}099{,}511{,}627{,}776$, standing 9.05 per cent over the TB - the gap widens on every rung because 1024 out-multiplies 1000.',
      'Hence the ladder reads 1,024 / 1,048,576 / 1,073,741,824 / 1,099,511,627,776 bytes, with gaps 2.34, 4.63, 6.87 and 9.05 per cent - which is why a "500 GB" drive holds 500,000,000,000 bytes and the system reports about 466 GiB.',
    ], answer: '1,024 / 1,048,576 / 1,073,741,824 / 1,099,511,627,776 bytes; gaps 2.34, 4.63, 6.87, 9.05 per cent' },
    { kind: 'derivation', title: 'The gap between the two ladders', statement: 'Show that the percentage gap between the binary and decimal ladders widens all the way up, and compute it for the first rung.', steps: [
      { label: 'Write the gap as a fraction', formula: '\\frac{2^{10} - 10^3}{2^{10}} = \\frac{24}{1024}', explanation: 'The honest gap is measured against the binary truth, not the decimal guess - the binary ladder is what the machine really counts.' },
      { label: 'Convert to a percentage', formula: '\\frac{24}{1024} = 0.0234 = 2.34\\%', explanation: 'The first rung is close: twenty-four spare patterns in every thousand and twenty-four.' },
      { label: 'Generalise to the k-th rung', formula: '\\frac{2^{10k} - 10^{3k}}{2^{10k}} = 1 - \\left(\\tfrac{1000}{1024}\\right)^{k}', explanation: 'Each rung multiplies the ratio 1000/1024 by itself once more, so the shortfall compounds - it can only grow.' },
    ], result: 'The gap is $1 - (1000/1024)^{k}$ at rung $k$: it widens monotonically, from 2.34 per cent at the KiB to 9.05 per cent at the TiB.' },
    { kind: 'formula', name: 'The 1024 rung', latex: '2^{10} = 1024', note: 'Each further rung multiplies by 1024: MiB $= 1024^2$, GiB $= 1024^3$, TiB $= 1024^4$. Price file sizes on this ladder first, then translate to the decimal names with the gap in mind.' },
    { kind: 'formula', name: 'The byte-bit conversion', latex: '\\text{bytes} \\times 8 = \\text{bits}', note: 'The megabyte trap: sellers quote bits per second because that number is eight times bigger. 4 MB/s is 32 Mbps; a 100 Mbps plan is at best 12.5 MB/s.' },

    { kind: 'para', text: '**Second witness: the format census.** Chapter 7 counted the extension contracts - the three- or four-letter promises at the end of every file name - in eight families: documents, spreadsheets, presentations, images, audio, video, archives, and data and code. Together they hold 37 extensions. The census carries one honesty footnote, and you must never drop it: .jpg and .jpeg are two spellings of one format. So the 37 extensions name 36 distinct formats. Run the ritual on the census: list the eight families, count each one\'s members, and sum. The total must land on 37, or a member has escaped.' },
    { kind: 'table', caption: 'The format census of chapter 7: eight families, 37 extensions, one honesty footnote. Images is the biggest family; five families tie at five members each.', head: ['Family', 'Members', 'The family\'s work'], rows: [
      ['documents', '5', 'the page and its prose - .txt, .odt, .docx and kin'],
      ['spreadsheets', '3', 'the grid and its sums'],
      ['presentations', '2', 'the slide and its talk'],
      ['images', '7', 'the picture - the largest family in the census'],
      ['audio', '5', 'the sound wave, sampled'],
      ['video', '5', 'the moving frame'],
      ['archives', '5', 'the bundle, zipped for travel'],
      ['data and code', '5', 'the machine\'s own reading - .csv, .json, source and kin'],
    ] },
    { kind: 'para', text: 'Check the sum: $5 + 3 + 2 + 7 + 5 + 5 + 5 + 5 = 37$ extensions across 8 families. The largest family is images at 7. The smallest is presentations at 2. And five families tie at five members each. The census is a witness because you can audit it on your own machine. Open any folder of ordinary files. Every extension you see should find its family row here.' },
    { kind: 'para', text: '**Third witness: the magic numbers.** The extension is a file\'s *label* - its name badge. The leading bytes are its *signature* - its fingerprint. A well-formed file begins with a fixed pattern written by the creating program itself. And the machine that matters - the antivirus, the upload filter, the file manager drawing its honest preview - reads the signature first and treats the label as just a claim. Three signatures carry the map:' },
    { kind: 'table', caption: 'The magic-number census. Read the head bytes aloud in hex; then read them as characters where they let you - the readings teach more than the bare numbers.', head: ['Format', 'Leading bytes (hex)', 'How to read the witness'], rows: [
      ['PNG', '89 50 4E 47', 'byte 137, then the letters P, N, G - the head byte stands deliberately beyond ASCII\'s 128-code ceiling'],
      ['JPEG', 'FF D8 FF', 'three bytes, all above the ASCII boundary - no letters, pure signature'],
      ['PDF', '25 50 44 46', 'the four printable characters % P D F, in order'],
      ['ZIP', '50 4B', 'the letters P K - the head the office formats share when they travel zipped'],
    ] },
    { kind: 'para', text: 'The PNG row rewards a second look, because it joins two chapters of this book into one sentence. Byte 137 is bigger than 127. So it cannot be an ASCII character at all - chapter 3\'s census, used as a detector. And the three bytes after it spell P, N, G in ASCII: the format signing its own name. That is the two-identity law of chapter 7, made visible. A file renamed photo.txt still begins 89 50 4E 47. The machine that reads the head is not fooled by the tail of the name.' },
    { kind: 'para', text: '**Fourth witness: the tree.** Picture a family tree drawn on paper: grandparents at the top, children below, each child with exactly one parent. That is how your files are organised. The pinned /home/mira tree holds 5 files in 6 folders - home, mira, Documents, school, Pictures and Music - giving 11 nodes and, by the one-parent law, 10 edges. Re-derive the edge count instead of recalling it: every node except the root has exactly one parent, so edges = nodes - 1 = 10. The two school files, essay.odt and data.csv, sit at depth 5. notes.txt, picnic.png and song.mp3 sit at depth 4. The tree laws - one root, one parent each, unique sibling names - are the file system\'s whole constitution. They are the ground the Operating Systems door on the doorstep inherits.' },
    { kind: 'para', text: '**Fifth witness: 3-2-1 and the malware census.** The backup rule counts: 3 copies of the data - the original plus two more - on 2 different kinds of media, with 1 copy kept offsite. Think: one on the laptop, one on the little external drive, one at a friend\'s house. The malware census counts 6: virus, worm, trojan, ransomware, spyware, adware - each named by how it arrives and what it wants. Both censuses were carried into chapter 8: the rule as ransomware\'s answer, the census as the threat list the steward reads. Re-derive neither by memory alone. *Count* your own copies tonight. Name the six aloud. A census you cannot run on your own machine is only a rumour.' },
    { kind: 'para', text: '**Sixth witness: the entropy law.** How many guesses does a password cost a burglar? That price is measured in bits, and its name is **entropy**. A password of $L$ characters drawn from an alphabet of $N$ symbols carries $E = L \\log_2 N$ bits of entropy - the steward\'s arithmetic, carried from chapter 7 through lesson 8.1. The two logarithms to own: $\\log_2 26 = 4.7004$ for lowercase letters, $\\log_2 62 = 5.9542$ for the full mix of letters and digits. With those two numbers in your pocket, every row of the table below is one multiplication.' },
    { kind: 'equation', latex: 'E = L \\log_2 N \\tag{2}', note: 'The entropy law: L characters from an alphabet of N equally likely symbols. Lowercase letters give 4.7004 bits each; the full mix gives 5.9542.' },
    { kind: 'table', caption: 'The entropy rows, restated from chapter 7 and lesson 8.1. Cover the last column with your hand, compute $L \\times \\log_2 N$, uncover. The verdict sits in the last two rows.', head: ['The password', 'The arithmetic', 'Entropy'], rows: [
      ['8 lowercase', '$8 \\times 4.7004$', '37.60 bits'],
      ['8 full-mix', '$8 \\times 5.9542$', '47.63 bits'],
      ['12 lowercase', '$12 \\times 4.7004$', '56.41 bits'],
      ['16 lowercase', '$16 \\times 4.7004$', '75.21 bits'],
      ['16 full-mix', '$16 \\times 5.9542$', '95.27 bits'],
      ['20 lowercase', '$20 \\times 4.7004$', '94.01 bits'],
    ] },
    { kind: 'example', title: 'Illustration 7. The entropy bench: work out 16 lowercase against 8 full-mix from the two logarithms, and state the verdict with numbers.', steps: [
      'Take the law: $E = L \\log_2 N$, with $\\log_2 26 = 4.7004$ and $\\log_2 62 = 5.9542$.',
      'So, 16 lowercase: $E = 16 \\times 4.7004 = 75.21$ bits.',
      'Now, 8 full-mix: $E = 8 \\times 5.9542 = 47.63$ bits.',
      'And, the comparison: 75.21 beats 47.63 by 27.58 bits - doubling the length beat doubling the alphabet\'s richness, and the length was not even doubled.',
      'Hence LENGTH BEATS COMPLEXITY: 16 lowercase at 75.21 bits beats 8 full-mix at 47.63 bits - and 20 lowercase (94.01) stands within 1.26 bits of 16 full-mix (95.27).',
    ], answer: '16 lowercase = 75.21 bits beats 8 full-mix = 47.63 bits - length beats complexity' },
    { kind: 'formula', name: 'The entropy law', latex: 'E = L \\times \\log_2 N', note: 'L characters from N equally likely symbols. Own the two logarithms - 26 gives 4.7004, 62 gives 5.9542 - and every entropy row is just one multiplication.' },
    { kind: 'callout', tone: 'warn', title: 'Caution — the megabyte trap, twice over', text: 'Two confusions travel with this section, and both are exam favourites. First, MB against Mb: the big letter is a byte, the small letter is a bit, and the ratio is 8 - so 4 MB/s is 32 Mbps, never 4 Mbps. Second, MiB against MB: the binary ladder runs 1,024 bytes to the KiB while the decimal name says 1,000 - a gap of 2.34 per cent at the first rung, 9.05 per cent by the TiB. Quote the unit with the number, every time. A bare number in computing is a sentence with the verb removed.' },

    // ================================================================
    // 4. THE VERTICAL SLICE
    // ================================================================
    { kind: 'heading', text: 'The Vertical Slice: One Photo Visits All Eight Stops' },
    { kind: 'para', text: 'A map is a promise. A journey is the proof. So take one artefact - a single ordinary photograph - and follow it from the camera card to the cloud. It is like a photo travelling through every room of your house: the hall, the kitchen, the study, all the way to the attic. At every leg we name the chapter that owns the machinery at work. This is the vertical slice. *Vertical* because it cuts straight down through all eight stops of the map at once. And *ours* because we compose the journey ourselves, from the book\'s own witnesses, at bench speed. By the end you should be able to run the same slice on any file you own.' },
    { kind: 'figure', caption: 'THE VERTICAL SLICE - one photo\'s journey through all eight stops, drawn as a snake path of eight waypoint cards. The card: the shutter press. The contract: the extension meeting its magic number. The bits: the raw bitmap priced. The app: the editor the OS manages. The line: the upload. The copies: the 3-2-1 audit. The share: the steward acts. The frame: I-P-O-S closes. Every leg names the chapter that owns it.', svg: cf83SliceSvg() },
    { kind: 'list', marker: 'roman', items: [
      '(i) The card - the shutter press writes a file onto removable storage: chapter 2\'s input device at the front, chapter 7\'s file appearing at the back.',
      '(ii) The contract - the file lands as .jpg, and its first bytes read FF D8 FF: the extension\'s claim checked against the signature. That is chapter 7\'s two-identity law.',
      '(iii) The bits - the sensor census and the size arithmetic: 4000 x 3000 photosites, 24-bit colour, megapixels priced as bytes - all of it chapter 3\'s ground.',
      '(iv) The app - an editor opens the file because the OS hands it over, and the memory it fills climbs the hierarchy - chapters 5 and 4 together.',
      '(v) The line - the upload rides the network at a rate quoted in bits per second, through the six-rung tier ladder - chapter 6\'s ground.',
      '(vi) The copies - the offsite backup is placed by the 3-2-1 discipline - chapter 7\'s rule, run by chapter 8\'s steward.',
      '(vii) The share - a link is checked before it is sent, and the screen is locked when you stand up - lesson 8.1\'s habits, doing their quiet work.',
      '(viii) The frame - the stored photo re-enters as tomorrow\'s input: the cycle of chapter 1, closed by the act of sharing it.',
    ] },
    { kind: 'para', text: 'Now run the arithmetic of the middle legs - that is where the numbers live. Begin at the sensor, because everything downstream is priced there. A 12-megapixel camera - ordinary, mid-range, honest - carries a sensor of $4000 \\times 3000 = 12{,}000{,}000$ photosites. A **photosite** is one tiny light-measuring dot on the sensor. At 24-bit colour, each photosite\'s reading costs 3 bytes - one byte per channel, red, green and blue. So the raw bitmap this camera produces weighs $12{,}000{,}000 \\times 3 = 36{,}000{,}000$ bytes. Priced on the binary ladder of the last section, that is $36{,}000{,}000 / 1{,}048{,}576 = 34.33$ MiB. Hold that number. Thirty-four mebibytes. For one photograph. Before any compression has touched it.' },
    { kind: 'example', title: 'Illustration 8. The raw photo at the bench: from 12 megapixels to 34.33 MiB, in three moves.', steps: [
      'Take the sensor: $4000 \\times 3000 = 12{,}000{,}000$ photosites - 12 megapixels, by the definition that counts them.',
      'So, the colour: 24 bits per photosite is $24/8 = 3$ bytes - one per channel.',
      'Now, the raw weight: $12{,}000{,}000 \\times 3 = 36{,}000{,}000$ bytes.',
      'And, on the binary ladder: $36{,}000{,}000 / 1{,}048{,}576 = 34.33$ MiB.',
      'Hence one 12-megapixel photograph costs 36,000,000 raw bytes - 34.33 MiB - before compression, which is why nobody stores raw bitmaps by the thousand.',
    ], answer: '4000 x 3000 = 12 megapixels; x 3 bytes = 36,000,000 bytes = 34.33 MiB raw' },
    { kind: 'para', text: 'Nobody, in fact, stores the raw ones at all. The camera applies JPEG compression the instant the shutter closes. The photo that lands on the card weighs 4 MiB - $4 \\times 1{,}048{,}576 = 4{,}194{,}304$ bytes, exactly $2^{22}$. The compression ratio is therefore $36{,}000{,}000 / 4{,}194{,}304 = 8.58$ to 1. And the word for what bought that saving is *lossy*: the detail JPEG judged your eye would not miss was thrown away at the shutter, and it never comes back. Every later copy - the editor\'s working file, the upload, the backup - carries forward the 4 MiB, not the 34.33 MiB. The raw sensor reading existed for a moment and was let go. That is chapter 3\'s compression fork, paid for in the field.' },
    { kind: 'example', title: 'Illustration 9. The stored photo and the line: from 4 MiB on the card to seconds on a 32 Mbps upload.', steps: [
      'Take the stored weight: 4 MiB $= 4 \\times 1{,}048{,}576 = 4{,}194{,}304$ bytes - exactly $2^{22}$.',
      'So, the compression it cost: $36{,}000{,}000 / 4{,}194{,}304 = 8.58$ to 1, lossy - the discarded detail never returns.',
      'Now, the line\'s units: the plan is sold as 32 Mbps - bits per second - so convert the file: $4{,}194{,}304 \\times 8 = 33{,}554{,}432$ bits, exactly $2^{25}$.',
      'And, the time on the line: $33{,}554{,}432 / 32{,}000{,}000 = 1.05$ seconds at the theoretical best.',
      'Hence the upload takes 1.05 seconds - and the simple form runs the same arithmetic in the head: 4 MB $\\times 8 = 32$ Mb, so about one second on a 32 Mbps line.',
    ], answer: '4 MiB = 4,194,304 bytes = 33,554,432 bits; 1.05 seconds at 32 Mbps (simple form: 4 x 8 = 32, about a second)' },
    { kind: 'derivation', title: 'The upload time of the pinned photograph', statement: 'Derive, from the stored size and the sold rate, how long the photo takes to upload - first exactly, then as the head-form you can run in your mind.', steps: [
      { label: 'State the stored size', formula: 'S = 4{,}194{,}304 \\text{ bytes}', explanation: 'Four mebibytes, as JPEG left it - the weight every later leg carries.' },
      { label: 'Convert to the line\'s units', formula: '8S = 33{,}554{,}432 \\text{ bits}', explanation: 'The rate is sold in bits per second, so the cargo must be priced in bits - one byte is 8 bits, chapter 6\'s law.' },
      { label: 'Divide cargo by rate', formula: '\\frac{33{,}554{,}432}{32{,}000{,}000} = 1.05 \\text{ s}', explanation: 'Thirty-two megabits each second, so the seconds are the bits divided by the rate - and real lines add overhead, so 1.05 is the floor, not the promise.' },
      { label: 'Run the simple form', formula: '4 \\times 8 = 32', explanation: 'Four megabytes become thirty-two megabits - one second\'s worth on a 32 Mbps line, the estimate you can carry in your head.' },
    ], result: 'The photo uploads in $1.05$ seconds at best - and the head-form says: $4 \\times 8 = 32$, so one second, near enough, per 4 MB on a 32 Mbps line.' },
    { kind: 'equation', latex: '\\frac{33{,}554{,}432 \\ \\text{bits}}{32{,}000{,}000 \\ \\text{bits per second}} = 1.05 \\ \\text{seconds} \\tag{3}', note: 'The slice\'s upload line: cargo in bits over rate in bits per second. The simple head-form is 4 x 8 = 32 - one second per 4 MB on a 32 Mbps line.' },
    { kind: 'formula', name: 'The upload time', latex: 't = \\frac{8S}{R}', note: 'S bytes over a line of R bits per second: convert the cargo with 8, then divide. Try it in the head-form first - 4 MB on 32 Mbps is about a second.' },
    { kind: 'para', text: 'Two legs of the slice remain, and both belong to the steward. First, the offsite copy. The photo now exists on the laptop\'s SSD, on the external drive, and in the cloud - 3 copies, on 3 different kinds of media where the rule asks for 2, with 1 copy offsite. That is 3-2-1 passed with a medium to spare. And the audit took one sentence, because the census was already in your head. Second, the share. You send a link, having checked it points where you think it points - lesson 8.1\'s out-of-band instinct. And you lock the screen when you stand up. The photo\'s journey ends inside someone else\'s machine, where it becomes their input. The cycle closes. The slice is complete. The map, followed once, is yours.' },
    { kind: 'para', text: 'Notice what the slice did *not* need. No new facts. No new formulas. No chapter you have not met. It needed only one thing: that the eight stops hold together in one mind, all at once, applied to one artefact. That is the difference between knowing a book and having learned it. And it is why the slice - not the table - is the examination you should set yourself before walking to the doorstep.' },
    { kind: 'callout', tone: 'insight', title: 'The slice works on any file - run it on anything', text: 'The vertical slice is not a photograph\'s special trick. It belongs to every file. A song, a spreadsheet, a program update - every artefact in your digital life makes the same eight-leg journey. And at each leg, a chapter of this book owns the machinery. When you can run the slice unprompted on the next file you touch - name the input device, the format contract, the size arithmetic, the managing OS, the line\'s rate, the backup count, the sharing habit, the closing cycle - the map has become a reflex. The exercises close this lesson by asking you to run it on a song.' },

    // ================================================================
    // 5. THE SHELF DOORSTEP
    // ================================================================
    { kind: 'heading', text: 'The Shelf Doorstep: A Corridor of Nine Doors' },
    { kind: 'para', text: 'Every lesson in this book that stopped at a border named the book that owned the ground beyond it. Collect those names, and a corridor appears. Picture a long hallway in your house - a corridor of doors, nine of them, each with a label on it. Each label names its feeding chapter: the chapter whose ground equips you to walk through that door. This section opens the corridor. It teaches no new computer science. It teaches the *layout of the next few years* - which is knowledge of a different, and equally honest, kind.' },
    { kind: 'figure', caption: 'THE SHELF DOORSTEP - the corridor of nine doors in a computed grid, each labelled with its name and its feeding chapter. The ribbon marks Digital Logic Design as the registry\'s next book. The annex strip names the maths-shelf door and counts the corridor: 9 doors, 11 feed arrows, 12 with the maths shelf.', svg: cf83CorridorSvg() },
    { kind: 'table', caption: 'The doorstep census: nine doors, each with its feeding chapter - the ground of this book that stands you at its door. Chapter 7 is the busiest feeder; the maths shelf takes one more arrow from chapter 3.', head: ['The door', 'Fed by'], rows: [
      ['Digital Logic Design', 'ch.3 - the bits and the bases'],
      ['Computer Organization and Architecture', 'ch.4 - the box'],
      ['Assembly and Microprocessors', 'ch.4 - the processor and its registers'],
      ['Operating Systems', 'ch.5 - the manager layer; ch.7 - the files'],
      ['Database Management Systems', 'ch.7 - the data files'],
      ['Computer Networks', 'ch.6 - the whole ladder'],
      ['Cybersecurity', 'ch.7 - the protection census; lesson 8.1 - the habits'],
      ['Cryptography', 'lesson 8.1 - the key-and-ciphertext meeting'],
      ['The AI family', 'lesson 8.2 - the honest register'],
    ] },
    { kind: 'para', text: 'Walk the corridor in order. At each door, say what this book left on its threshold. **Digital Logic Design** takes chapter 3\'s bits and bases and builds with them: the gates that compute, the adders assembled from gates, the circuits that make arithmetic physical. **Computer Organization and Architecture** takes chapter 4\'s box and asks how the parts are *organised* - the datapaths, the control, the trade-offs a designer makes. **Assembly and Microprocessors** takes the processor and its registers from the same chapter and teaches the language the chip actually speaks, instruction by instruction. These three are the hardware spine of the shelf. And this book is their common front garden - the forecourt they all stand on.' },
    { kind: 'para', text: '**Operating Systems** takes the manager layer of chapter 5 and the file system of chapter 7, and opens both to their full depth. Scheduling in earnest. Memory management in earnest. And the file-system machinery - journals, permissions, allocation - that this book only pointed at. The lesson you are reading has leaned on that door again and again. It leans once more: the tree laws you re-derived at the bench are the OS book\'s opening ground. **Database Management Systems** takes chapter 7\'s data files and teaches what happens when data outgrows files: the table, the query, the transaction. **Computer Networks** takes chapter 6 whole - the protocols in full, the routing that carries a packet, the cloud transport your offsite backup rides. That is ground this book named every time an upload crossed it.' },
    { kind: 'para', text: '**Cybersecurity** takes chapter 7\'s protection census and lesson 8.1\'s habits into full threat theory: attacker models, defence economics, the taxonomy of intrusions. This book taught you to *act* securely. That book teaches why the acts work. **Cryptography** takes lesson 8.1\'s meeting with keys and ciphertexts and builds the mathematics of that meeting - the ciphers, the hashes, the protocols that let strangers trust a wire. And **the AI family** takes lesson 8.2\'s honest register - the optimism and the duty in equal measure - into the machines that learn. First Artificial Intelligence, then Machine Learning, Deep Learning, Natural Language Processing, Computer Vision, and Generative AI and LLMs. Six books in that family. And 8.2\'s register - what these systems are, what they promise, what they owe - is the passport every one of them will demand.' },
    { kind: 'para', text: 'One door stands outside the corridor, because it stands on another shelf. Chapter 3 borrowed the theory of positional number systems - the base-conversion ladders, the arithmetic of bases. And every borrow named its creditor: the maths-shelf book **Arithmetic and Number Systems** owns that theory. This book taught conversions as a working tool. That book teaches the number theory underneath. And the reader who loves the 1024 rung for its own sake will feel that door pull.' },
    { kind: 'example', title: 'Illustration 10. The door census: count the corridor - the doors, the feed arrows, the busiest feeder, and the AI family\'s books.', steps: [
      'Take the doors one by one and count the feeding arrows each one carries: 1, 1, 1, 2, 1, 1, 2, 1, 1.',
      'So, the sum: the corridor carries $1 + 1 + 1 + 2 + 1 + 1 + 2 + 1 + 1 = 11$ feed arrows, and the maths shelf takes one more from ch.3 - 12 in all.',
      'Now, the busiest feeder: ch.7 feeds 3 doors - Operating Systems, Database Management Systems, and Cybersecurity - because files touch everything.',
      'And, the family count: the AI family holds 6 books - Artificial Intelligence, Machine Learning, Deep Learning, Natural Language Processing, Computer Vision, Generative AI and LLMs.',
      'Hence the census reads 9 doors, 11 feed arrows (12 with the maths shelf), ch.7 the busiest feeder at 3 doors, and a 6-book AI family waiting at the corridor\'s end.',
    ], answer: '9 doors; 11 feed arrows (12 with maths); ch.7 feeds 3 doors; the AI family holds 6 books' },
    { kind: 'callout', tone: 'historical', title: 'A note on the registry — our own corridor', text: 'The corridor you have just walked is not a map of computer science as the universities drew it. It is a map of *this library\'s* computer-science shelf, which holds 44 planned books, with this one first. The **registry** - our own ordering list, and we say so openly - orders the shelf so that the hardware spine comes before the software arc: Digital Logic Design, then Computer Organization and Architecture, then Assembly, before Operating Systems and the rest. Other curricula order the same ground differently. Honest ones say why they chose as they did. We chose the registry order because a steward who knows what the bits are standing on reads every later book with better questions. When this chapter closes, the registry names the next book: Digital Logic Design.' },
    { kind: 'callout', tone: 'insight', title: 'Why a doorstep at the end of a book', text: 'A book that ends without naming its borders trains readers to think the borders are the book\'s failure. They are not. They are the book\'s *design*. Computer Fundamentals set out to make the whole machine nameable by a beginner. It stops exactly where the naming is complete - at nine doors, each needing a book of its own. Standing on the doorstep is not being turned away. It is being told, precisely, what you are now ready to begin. The corridor is the graduation certificate.' },

    // ================================================================
    // 6. THE READER'S THREE HONEST PATHS
    // ================================================================
    { kind: 'heading', text: 'Your Three Honest Paths' },
    { kind: 'para', text: 'Nine doors, one reader - so which door first? The honest answer: there are three defensible orders through the corridor, and every real learner walks a blend of all three. Name them. Weigh them. Choose on purpose, not by drifting.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) The registry order - follow the shelf as the library laid it out: Digital Logic Design next, then the rest of the hardware spine, then the software arc. This is the default, and the one this book recommends.',
      '(ii) The interest-led path - start at the door your own curiosity keeps tugging you towards, whichever stop of the map lit it up. This is the fuel; no course survives without it.',
      '(iii) The exam-led path - order the ground by what your examinations demand, and bank the syllabus first. This is the checkpoint: honest, unglamorous, and needed now and then.',
    ] },
    { kind: 'table', caption: 'The three paths, side by side. Our recommendation stands: (i) as the default, (ii) as the fuel, (iii) as the checkpoint - in that order of authority.', head: ['The path', 'Its claim', 'Its honest risk', 'Our word'], rows: [
      ['the registry order', 'each book stands on the last; the hardware spine before the software arc', 'discipline needed when a topic does not thrill you', 'the default'],
      ['the interest-led path', 'curiosity is the strongest engine a learner has', 'gaps, if interest alone decides the sequence', 'the fuel'],
      ['the exam-led path', 'examinations are real and their syllabi are public', 'learning to the test, and stopping there', 'the checkpoint'],
    ] },
    { kind: 'para', text: 'Weigh the three honestly. The registry order is the default because it is the only one with no structural gaps. Digital Logic Design\'s gates feed Computer Organization\'s datapaths. Those feed Assembly\'s instructions. And the Operating Systems book schedules them all - each book reads best standing on the last one\'s shoulders. The interest-led path is the fuel, because no reader finishes a shelf on discipline alone. Did one stop of the map set you alight - the entropy law, say, or the network ladder? Then walk that door early, and let the momentum pay for the rest. The exam-led path is the checkpoint, not the route. Examinations reward exactly the ground this book covered. So use their syllabi to audit yourself, not to choose your education.' },
    { kind: 'para', text: 'One honesty the exam-led path deserves in full. School boards, banking papers and SSC computer-awareness papers draw most directly from THIS book - the fundamentals of computers, whole. Not from the nine doors. From the eight stops. The census questions, the conversion questions, the abbreviations, the full forms, the "which of the following" - they all live in ground you have already covered. That is why this lesson\'s exercises are built as mixed revision across all eight stops. The doorstep books take you beyond the examinations. This book is what the examinations examine. Say it plainly. Plan accordingly. And do not let the tail wag the dog.' },
    { kind: 'callout', tone: 'exam', title: 'Examinations this lesson feeds (honestly labelled)', text: 'Banking and SSC computer-awareness papers ask fundamentals-of-computers questions as end-of-book mixed asks: the information processing cycle, the byte-bit conversion, the ASCII census, the storage ladder, the 3-2-1 rule, full forms and abbreviations. Our own wording, exam-style, never a claimed past paper. CBSE classes IX-X IT fundamentals ask the same ground at school depth: devices, software families, the network vocabulary, safe habits. Cambridge 9618-style synthesis asks are the closest in spirit to this lesson\'s method - "explain, from first principles, why..." - and the bench ritual is exactly the training for them. Revise with the cover-and-recite tables above. Every number they test is a witness you can re-derive.' },

    // ================================================================
    // 7. THE BOOK-COMPLETE RITUAL
    // ================================================================
    { kind: 'heading', text: 'The Book-Complete Ritual' },
    { kind: 'para', text: 'Count what you are holding. This book, Computer Fundamentals, runs 8 chapters holding 38 written lessons. Chapters 1 and 2 have 4 lessons each. Chapter 3 has 9. Chapter 4 has 5. And chapters 5, 6, 7 and 8 have 4 each. So $4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38$, with this lesson among the last three body lessons, and the unit review still to close the chapter. The book completes with this chapter. On the shelf it belongs to - the computer-science shelf\'s 44 planned books - it is the first: the forecourt every other book assumes. That is not a small thing to have finished. It is the whole machine, named.' },
    { kind: 'para', text: 'So perform the ritual. Look at the machine in front of you - the one you will touch next, phone or laptop or terminal. Name every layer of it, in order, with a number attached to each. You press a key: 26 letters on three rows of 10, 9 and 7. The keystroke becomes bits: one byte is 8 bits, one hex digit is 4 bits, and ASCII would have named it from 128 codes. The processor runs it on a board carrying 12 plots, fed by $24 + 8 = 32$ power pins, through a memory hierarchy where SRAM spends 6 transistors on a single bit. An operating system - the manager layer - decided which program deserved the response. The file you opened lives in a tree with one root and one parent per node. Its format is one of 8 families among 37 extensions. Its bytes began with a magic number, and its size is priced on the rung $2^{10} = 1024$. If it travelled, it rode a 6-rung ladder at so many bits per second - and $4 \\times 8 = 32$ tells you what the seller\'s number means. Behind it stand 3 copies on 2 media with 1 offsite, against a malware census of 6. And every step of that naming was *your* stewardship: the user completes the machine. Eight chapters ago you could switch it on. Now you can name it - number by number, layer by layer.' },
    { kind: 'para', text: 'Then close the book with the map redrawn - five sentences, no more, the whole machine in one breath. Here is ours. Write yours where you can see it:' },
    { kind: 'list', items: [
      'The machine runs a cycle - input, process, output, storage - and every chapter of this book was one more stop on that loop.',
      'You reach it through devices - a census of inputs and outputs, 26 letters on three rows - and it answers in bits: 4 to a hex digit, 8 to a byte, 128 codes in ASCII\'s seven.',
      'Inside the box, a processor on a 12-plot board climbs a memory hierarchy under a manager layer - the operating system - that schedules everything and owns the files.',
      'The files live in trees, sign their names in magic numbers, price their sizes on the 1024 rung, and travel a 6-rung network at 4 x 8 = 32 Mbps to a cloud copy that completes the 3-2-1 rule.',
      'And over the whole machine stands the steward - habits against a malware census of 6, entropy E = L log2 N for the passwords, and the honest register of what the machine does to the society around it - because the user completes the machine.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'Caution — the map is not the machine', text: 'The whole-machine map is a practice tool, not a trophy. Skills fade quietly. The re-derivation that runs at bench speed today stumbles in a month and fails in a season. The repair is the ritual itself: run the bench re-derivation on a handful of witnesses each week, and run one full vertical slice on one real file each month. A map you redraw regularly stays true. A map you framed and hung on the wall stops describing the territory the day the territory moves. The doorstep is for walking through. And the ritual is what keeps you standing once you have.' },
    { kind: 'callout', tone: 'insight', title: 'What you can do now that you could not eight chapters ago', text: 'Eight chapters ago you could name the machine\'s parts only from an advertisement - the gigahertz, the gigabytes, the brand. Now you can name them from the inside: the cycle they serve, the census they belong to, the ladder they are priced on, the laws they answer to. Each with a number attached, and a derivation behind the number. That difference - advertised knowledge against owned knowledge - is the entire product of this book. It is the only credential the nine doors will actually ask to see. Walk through any of them, and the first question is always the same: show me you know what you are standing on. You do.' },

    // ================================================================
    // 8. TERMS
    // ================================================================
    { kind: 'heading', text: 'Terms of This Lesson' },
    { kind: 'terms', items: [
      { term: 'information processing cycle', def: 'The four-stage loop chapter 1 fixed and every later chapter made finer: input, process, output, storage. Stored results re-enter as the next input - that is what makes the cycle a loop.' },
      { term: 'memory hierarchy', def: 'The ladder of storage chapter 4 opened: registers, cache, RAM, drives, offsite. Each rung is cheaper per byte and slower than the rung above it, so the machine keeps what it uses most on the highest rung it can afford.' },
      { term: 'operating system', def: 'The manager layer of chapter 5: the system software that schedules the processor, shares out the memory, owns the file system\'s machinery, and stands between every application and the hardware.' },
      { term: 'file system', def: 'The tree discipline of chapter 7: one root, every other node with exactly one parent, unique sibling names. Folders and files are the nodes, paths are their addresses, and edges = nodes - 1.' },
      { term: 'magic number', def: 'The leading bytes a format writes into every well-formed file - PNG 89 50 4E 47, JPEG FF D8 FF, PDF 25 50 44 46. It is the signature the machine trusts over the extension\'s claim.' },
      { term: 'digital divide', def: 'The gap between those with ready access to computing and the network, and those without. It is the honest register of 8.2, and the reason the assistive census and the usability instincts of chapter 2 are public questions, not luxuries.' },
      { term: 'doorstep', def: 'The named next book a lesson points to when its ground stops: the shelf\'s corridor of 9 CS doors plus the maths-shelf door, each labelled with its feeding chapter. It is the layout of what you are ready to begin.' },
    ] },

    // ================================================================
    // 9. QUIZ
    // ================================================================
    { kind: 'heading', text: 'Check Yourself' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'Which order names the four stages of the information processing cycle as chapter 1 fixed them?',
        options: [
          'Storage, process, input, output',
          'Output, input, process, storage',
          'Input, process, output, storage',
          'Process, input, output, storage',
          'Input, output, storage, process',
        ],
        answer: 2,
        explain: 'Option C is right: chapter 1 fixed the loop as input, process, output, storage - I-P-O-S. Stored results re-enter as the next input, and that is what makes it a cycle. Option A fails because storage cannot open the loop - nothing has been made yet to store. Option B fails because output cannot come first - there is nothing yet to show. Option D fails because processing has nothing to process until input has arrived. Option E fails because output cannot come before process - the order is I-P-O-S, and the map pins it at stop 1.' },
      { q: 'A mobile plan is advertised at 4 MB/s. Using the byte-versus-bit law of chapter 6, what is that same rate in bits per second?',
        options: [
          '4 Mbps',
          '32 Mbps',
          '8 Mbps',
          '0.5 Mbps',
          '64 Mbps',
        ],
        answer: 1,
        explain: 'Option B is right: one byte is 8 bits, so 4 MB per second is 4 x 8 = 32 Mbps - the rate witness carried at stop 6 of the whole-machine map. Option A fails because it changes the letter but not the number; the conversion multiplies by 8, not by 1. Option C fails because 8 is the number of bits in one byte - the conversion factor itself, not the converted rate. Option D fails because it divides by 8 instead of multiplying, running the law backwards. Option E fails because 64 would be the rate of an 8 MB/s plan, double the one on sale.' },
      { q: 'What exactly did chapter 7\'s format census count?',
        options: [
          '8 format families holding 37 extensions',
          '6 format families holding 30 extensions',
          '9 format families holding 44 extensions',
          '8 format families holding 36 extensions',
          '10 format families holding 40 extensions',
        ],
        answer: 0,
        explain: 'Option A is right: chapter 7 counted 8 families - documents, spreadsheets, presentations, images, audio, video, archives, and data and code - holding 37 extensions between them. Option B fails on both numbers: the census holds two more families and seven more extensions than that. Option C fails because 44 is the CS shelf\'s planned-book count, not a format count - and no 9-family census was taught. Option D fails because it puts the honesty footnote\'s 36 distinct formats in the extension count\'s place - 37 extensions name 36 formats, but the census itself holds 37 extensions. Option E fails on both numbers again; no such census exists in this book.' },
      { q: 'A file\'s leading bytes read 25 50 44 46. Which format\'s magic number have you just met?',
        options: [
          'PNG',
          'JPEG',
          'ZIP',
          'MP3',
          'PDF',
        ],
        answer: 4,
        explain: 'Option E is right: 25 50 44 46 spells the four printable characters % P D F - the signature every well-formed PDF begins with. Option A fails because PNG\'s magic is 89 50 4E 47, which signs the name P N G after a head byte standing beyond ASCII. Option B fails because JPEG\'s magic is FF D8 FF - three bytes, all above the ASCII boundary, spelling nothing. Option C fails because a ZIP begins 50 4B, the letters P K - two bytes, not four. Option D fails because this book met no MP3 magic number, and the four bytes given belong to the PDF in any case.' },
      { q: 'The registry order names the next book on the CS shelf after this one. Which door does it open first?',
        options: [
          'Computer Networks',
          'Operating Systems',
          'Cybersecurity',
          'Digital Logic Design',
          'Cryptography',
        ],
        answer: 3,
        explain: 'Option D is right: the registry lays the hardware spine before the software arc, and Digital Logic Design - fed by chapter 3\'s bits and bases - is the first door beyond this book. Option A fails because Computer Networks, fed by chapter 6, stands further down the corridor. Option B fails because Operating Systems follows the hardware spine, fed by chapters 5 and 7. Option C fails because Cybersecurity builds on chapter 7\'s protection census and lesson 8.1\'s habits, later in the order. Option E fails because Cryptography follows the key-and-ciphertext meeting of 8.1, not the bits of chapter 3.' },
    ] },

    // ================================================================
    // 10. EXERCISES
    // ================================================================
    { kind: 'heading', text: 'Exercises' },
    { kind: 'exercises', title: 'Exercises', sets: [
      {
        level: 'L1',
        questions: [
          { q: 'Give each named fact its home stop on the whole-machine map: (a) the QWERTY rows 10 + 9 + 7; (b) one hex digit = 4 bits; (c) the 24 + 8 power-pin census; (d) the 4 x 8 = 32 Mbps rate witness; (e) the 3-2-1 rule; (f) the sentence "the user completes the machine".', solution: [
            'Take each fact and ask which chapter established it - that chapter is the stop it lives at.',
            'So, (a) is chapter 2\'s keyboard census - stop 2; (b) is chapter 3\'s hex fit - stop 3; (c) is chapter 4\'s drawn board - stop 4.',
            'Now, (d) is chapter 6\'s rate law - stop 6; (e) is chapter 7\'s backup rule - stop 7.',
            'And, (f) is this chapter\'s own thesis - stop 8, the steward.',
            'Hence (a) belongs to stop 2, (b) to stop 3, (c) to stop 4, (d) to stop 6, (e) to stop 7 and (f) to stop 8 - chapters 2, 3, 4, 6, 7 and 8, one home per witness.',
          ], answer: 'stops 2, 3, 4, 6, 7 and 8 - chapters 2, 3, 4, 6, 7 and 8', figures: [
            { caption: 'The witness grid for the placement exercise: eight stop cells, each carrying the chapter\'s name and its witness line - place the fact first, then re-derive it before trusting the placement.', svg: cf83WitnessGridSvg() },
          ] },
          { q: 'Run the cover-and-recite pass on the map table: how many stops does the whole-machine map hold, how many chapters is that, and what must every stop\'s witness have in common?', solution: [
            'Take the map as drawn: one stop per chapter, and the book holds eight chapters.',
            'So, the census: 8 stops for 8 chapters - the cycle, the devices, the bits, the box, the software, the network, the files, the steward.',
            'Now, the common thread: every witness is a number or law you can re-derive from zero - count it, multiply it, or derive it from its law.',
            'Hence the census is 8 stops for 8 chapters, and the thread is re-derivability - every witness is a number or law you can rebuild from nothing.',
          ], answer: '8 stops, one per chapter, 8 chapters - and every witness is a number or law you can re-derive from zero' },
          { q: 'Name the four stages of the information processing cycle for the action "you press Ctrl+S and the essay is saved to Documents", and say which chapter owns each stage\'s machinery.', solution: [
            'Take the action apart at the cycle\'s four stations.',
            'So, input: the Ctrl+S keystroke arrives through the keyboard - chapter 2\'s device ground.',
            'Now, process: the word processor asks the operating system to write the file, and the OS manages the request - chapter 5\'s manager layer, on chapter 4\'s machinery.',
            'And, output: the bytes stream out to the drive - chapter 4\'s buses and ports; storage: the essay lands in the tree as a file - chapter 7\'s ground.',
            'Hence input is the keystroke (ch.2), process is the write request the OS manages (ch.5 on ch.4\'s machinery), output is the bytes reaching the drive (ch.4), and storage is the essay filed in the tree (ch.7) - and tomorrow\'s reopening makes it input again.',
          ], answer: 'input the keystroke (ch.2); process the write request under the OS (ch.5 on ch.4); output the bytes to the drive (ch.4); storage the file in the tree (ch.7)', figures: [
            { caption: 'The I-P-O-S round trip for saving an essay: four stations on one closed loop, each marked with the chapter that owns its machinery - and the return arrow showing storage feeding the next input.', svg: cf83IposSvg() },
          ] },
          { q: 'Match each door of the corridor to its feeding chapter or lesson: Operating Systems, Database Management Systems, Cybersecurity, Cryptography, the AI family.', solution: [
            'Take the doors one at a time and ask which ground of this book stands at each threshold.',
            'So, Operating Systems is fed by the manager layer of ch.5 and the files of ch.7; Database Management Systems is fed by ch.7\'s data files.',
            'Now, Cybersecurity is fed by ch.7\'s protection census and lesson 8.1\'s habits; Cryptography is fed by 8.1\'s key-and-ciphertext meeting.',
            'And, the AI family is fed by lesson 8.2\'s honest register.',
            'Hence Operating Systems is fed by ch.5 + ch.7, Database Management Systems by ch.7, Cybersecurity by ch.7 + lesson 8.1, Cryptography by lesson 8.1, and the AI family by lesson 8.2.',
          ], answer: 'Operating Systems: ch.5 + ch.7; Database Management Systems: ch.7; Cybersecurity: ch.7 + 8.1; Cryptography: 8.1; the AI family: 8.2' },
          { q: 'Chapter 7 counted 8 families holding 37 extensions, yet the honesty footnote says the census names 36 distinct formats. Make the two numbers agree.', solution: [
            'Take the two numbers as stated: 37 extensions in the census, 36 distinct formats in the footnote.',
            'So, look for the duplicate: .jpg and .jpeg are two spellings of the one JPEG format - the camera\'s three-letter limit and the wider world\'s four-letter name, naming the very same thing.',
            'Now, the reconciliation: 37 extensions minus the one duplicated format gives $37 - 1 = 36$ distinct formats.',
            'Hence the census holds: 8 families, 37 extensions, 36 distinct formats - the difference is the one format wearing two spellings.',
          ], answer: '37 extensions name 36 formats, because .jpg and .jpeg are two spellings of one format' },
        ],
      },
      {
        level: 'L2',
        questions: [
          { q: 'Byte arithmetic at the bench: (a) turn a 4 MB/s plan into megabits per second; (b) turn a 100 Mbps plan into megabytes per second; (c) say which direction of quotation the seller prefers, and why.', solution: [
            'Take the law first: one byte is 8 bits, so bytes per second become bits per second by multiplying by 8.',
            'So, (a): $4 \\times 8 = 32$ - the plan is a 32 Mbps plan, the rate witness of stop 6.',
            'Now, (b): the conversion runs the other way, dividing: $100/8 = 12.5$ MB/s at the theoretical best.',
            'And, (c): the seller quotes bits per second because the number is eight times bigger - 32 sounds faster than 4, and 100 sounds faster than 12.5.',
            'Hence the plan is 32 Mbps, the 100 Mbps plan is at best 12.5 MB/s, and the seller quotes bits because the bigger number sells.',
          ], answer: '(a) 32 Mbps; (b) 12.5 MB/s; (c) sellers quote bits - the number is eight times bigger' },
          { q: 'Climb the 1024 rung: write the four rungs of the binary ladder in bytes, and work out the gap each one opens over its decimal name.', solution: [
            'Take the ladder one rung at a time, multiplying by 1024 - not 1000 - at each step.',
            'So, rung one: $2^{10} = 1{,}024$ bytes, standing $(1024 - 1000)/1024 = 2.34$ per cent over the decimal kB.',
            'Now, rung two: $2^{20} = 1{,}048{,}576$ bytes, 4.63 per cent over the MB; rung three: $2^{30} = 1{,}073{,}741{,}824$ bytes, 6.87 per cent over the GB.',
            'And, rung four: $2^{40} = 1{,}099{,}511{,}627{,}776$ bytes, 9.05 per cent over the TB - the gap widens because 1024 out-multiplies 1000 on every rung.',
            'Hence the rungs read 1,024 / 1,048,576 / 1,073,741,824 / 1,099,511,627,776 bytes, and the gaps run 2.34, 4.63, 6.87 and 9.05 per cent - widening on every rung.',
          ], answer: '1,024 / 1,048,576 / 1,073,741,824 / 1,099,511,627,776 bytes; gaps 2.34, 4.63, 6.87 and 9.05 per cent', figures: [
            { caption: 'The 1024 rung as four bars on a logarithmic scale, each labelled with its power, its byte count and its gap over the decimal name - the widening gap is the decimal ladder\'s compounding white lie.', svg: cf83LadderSvg() },
          ] },
          { q: 'The entropy bench: using log2 26 = 4.7004 and log2 62 = 5.9542, work out the entropy of (a) 8 lowercase, (b) 8 full-mix, (c) 12 lowercase, (d) 16 lowercase, (e) 16 full-mix, (f) 20 lowercase characters - then state the verdict with numbers.', solution: [
            'Take the law: $E = L \\log_2 N$, one multiplication per row.',
            'So, the 8-character rows: $8 \\times 4.7004 = 37.60$ bits lowercase, $8 \\times 5.9542 = 47.63$ bits full-mix.',
            'Now, the longer rows: $12 \\times 4.7004 = 56.41$, $16 \\times 4.7004 = 75.21$, $16 \\times 5.9542 = 95.27$, and $20 \\times 4.7004 = 94.01$ bits.',
            'And, the verdict: doubling length (8 to 16) added 37.61 bits to the lowercase row, while doubling the alphabet\'s richness at 8 characters added only 10.03.',
            'Hence the rows read 37.60, 47.63, 56.41, 75.21, 95.27 and 94.01 bits, and the verdict follows: 16 lowercase at 75.21 beats 8 full-mix at 47.63 - length beats complexity.',
          ], answer: '37.60, 47.63, 56.41, 75.21, 95.27 and 94.01 bits; 16 lowercase (75.21) beats 8 full-mix (47.63) - length beats complexity' },
          { q: 'The magic-number census: a folder holds photo.png, holiday.jpg, report.pdf and songs.zip. Write the leading bytes each file should carry if it is well formed, and say what the first byte of the PNG proves about ASCII.', solution: [
            'Take each file to its signature - the fixed head its format writes.',
            'So, photo.png begins 89 50 4E 47, holiday.jpg begins FF D8 FF, and report.pdf begins 25 50 44 46 - the characters % P D F.',
            'Now, songs.zip begins 50 4B - the letters P K, the head the zipped office formats share.',
            'And, the PNG\'s first byte: 89 in hexadecimal is 137 in decimal, and 137 is greater than 127 - beyond the ceiling of ASCII\'s 7-bit, 128-code census.',
            'Hence photo.png opens 89 50 4E 47, holiday.jpg FF D8 FF, report.pdf 25 50 44 46 and songs.zip 50 4B - and the PNG head byte 137 stands beyond ASCII\'s 128-code ceiling, so no renaming can hide what the file is.',
          ], answer: 'photo.png: 89 50 4E 47; holiday.jpg: FF D8 FF; report.pdf: 25 50 44 46; songs.zip: 50 4B - and PNG\'s first byte, 137, stands beyond ASCII\'s 128-code ceiling' },
          { q: 'Map each curiosity to its door, naming the feeding chapter first: (a) "I want to build the gates that add two bits"; (b) "how does the OS decide which program opens an .odt?"; (c) "where does my uploaded photo actually travel?"; (d) "how would a scrambler keep my notes secret?".', solution: [
            'Take each curiosity back to the stop of the map that lit it - the feeding chapter names the door.',
            'So, (a) burns to build with bits - chapter 3\'s ground, and the door is Digital Logic Design.',
            'Now, (b) asks who chooses the program for an extension - chapters 5 and 7\'s ground, and the door is Operating Systems.',
            'And, (c) follows the upload - chapter 6\'s ground, the door is Computer Networks; (d) wants the machinery of secrets - lesson 8.1\'s meeting, and the door is Cryptography.',
            'Hence (a) Digital Logic Design, (b) Operating Systems, (c) Computer Networks and (d) Cryptography - each door found by naming the feeding chapter first.',
          ], answer: '(a) Digital Logic Design; (b) Operating Systems; (c) Computer Networks; (d) Cryptography', figures: [
            { caption: 'The door-choice flow for the four curiosities: each curiosity card on the left, a computed arrow to the door its feeding chapter equips - name the chapter first, and the door is never a guess.', svg: cf83DoorFlowSvg() },
          ] },
        ],
      },
      {
        level: 'L3',
        questions: [
          { q: 'Draw or describe the chapter-to-door wiring of the corridor: which chapters feed which doors, how many feed arrows does the corridor carry in all, and which chapter is the busiest feeder?', solution: [
            'Take the doors in corridor order and list their feeders: DLD is fed by ch.3; COA and Assembly by ch.4; Operating Systems by ch.5 and ch.7.',
            'So, continue the listing: Database Management Systems by ch.7; Computer Networks by ch.6; Cybersecurity by ch.7 and 8.1\'s ground; Cryptography and the AI family by 8.1 and 8.2 - the lessons of ch.8.',
            'Now, count the arrows: $1 + 1 + 1 + 2 + 1 + 1 + 2 + 1 + 1 = 11$ feed arrows in the corridor, and the maths shelf takes one more from ch.3.',
            'And, the busiest feeder: ch.7 feeds three doors - Operating Systems, Database Management Systems and Cybersecurity - because files touch everything.',
            'Hence the corridor carries 11 feed arrows, and ch.7 is the busiest feeder with 3 doors - Operating Systems, Database Management Systems and Cybersecurity.',
          ], answer: '11 feed arrows; ch.7 is the busiest feeder, with 3 doors (Operating Systems, Database Management Systems, Cybersecurity)', figures: [
            { caption: 'The chapter-to-door wiring: eight chapter chips wired to nine door chips by eleven computed feed arrows - chapter 7\'s three arrows make it the corridor\'s busiest feeder, and the maths shelf takes one more from chapter 3.', svg: cf83WiringSvg() },
          ] },
          { q: 'Spot the intruder - honestly labelled: four of these five statements were carried by this book; one is a plausible fact this book never taught. (a) one hex digit carries 4 bits; (b) $2^{10} = 1024$; (c) the smallest machine instructions occupy a single byte; (d) the pinned tree holds 5 files in 6 folders; (e) the malware census counts 6. Name the intruder and say where its home is.', solution: [
            'Take each statement to its chapter: (a) is chapter 3\'s hex fit, taught and re-derived at the bench this lesson.',
            'So, (b) is the 1024 rung - chapter 3\'s ladder, priced again in chapter 7; (d) is the pinned /home/mira tree of chapter 7; (e) is the malware census of chapter 7, carried into 8.1.',
            'Now, (c): instruction sizes - the lengths of the processor\'s own commands - were never taught in this book; chapter 4 named the processor and its registers, but never measured an instruction.',
            'And, the honesty: (c) is true in the world, and it is exactly the kind of fact a finishing reader half-believes the book said - but its home is a doorstep door.',
            'Hence the intruder is (c) - true, plausible, and never taught here; its home is the Assembly and Microprocessors door, where instruction encoding is the opening ground.',
          ], answer: '(c) is the intruder - true in the world, never taught in this book; its home is the Assembly and Microprocessors door' },
          { q: 'Complete the vertical slice for a different artefact - a song: a 180-second track at CD quality (44,100 samples a second, 2 bytes a sample, 2 channels) is compressed to MP3 at 128 kbps and uploaded on the 32 Mbps line. Compute the raw rate, the raw size, the MP3 size, the compression ratio and the upload time.', solution: [
            'Take the raw rate first: $44{,}100 \\times 2 \\times 2 = 176{,}400$ bytes a second - samples, bytes a sample, channels.',
            'So, the 180-second track raw: $176{,}400 \\times 180 = 31{,}752{,}000$ bytes, which is $31{,}752{,}000 / 1{,}048{,}576 = 30.28$ MiB on the binary ladder.',
            'Now, the MP3: 128 kbps is $128{,}000/8 = 16{,}000$ bytes a second, so 180 seconds cost $16{,}000 \\times 180 = 2{,}880{,}000$ bytes - 2.75 MiB, a ratio of about 11 to 1, lossy.',
            'And, the upload: $2{,}880{,}000 \\times 8 = 23{,}040{,}000$ bits, which at 32 Mbps takes $23{,}040{,}000 / 32{,}000{,}000 = 0.72$ seconds.',
            'Hence the song slice reads 176,400 bytes a second, 31,752,000 raw bytes, 2,880,000 bytes as MP3 (2.75 MiB), about 11 to 1, and 0.72 seconds on the 32 Mbps line - the same eight stops the photo visited.',
          ], answer: 'raw rate 176,400 B/s; raw size 31,752,000 bytes; MP3 2,880,000 bytes (2.75 MiB); ratio about 11 to 1; upload 0.72 s', figures: [
            { caption: 'The song slice: the vertical slice run on a second artefact - the raw rate, the 180-second track, the MP3 at 128 kbps and the upload line, each card carrying the arithmetic of its leg.', svg: cf83SongSvg() },
          ] },
          { q: 'Exam-style, our own wording (banking computer-awareness pattern, end-of-book mixed revision): (a) state the information processing cycle; (b) how many bits in one byte; (c) what is the ASCII census; (d) state the 3-2-1 backup rule; (e) name the registry\'s next CS book after this one.', solution: [
            'Take the five asks one at a time, each from its stop of the map.',
            'So, (a) the cycle of chapter 1: input, process, output, storage - I-P-O-S, with stored results re-entering as input.',
            'Now, (b) one byte is 8 bits - the conversion behind every rate and size question; (c) ASCII\'s 7 bits give $2^7 = 128$ codes.',
            'And, (d) the rule of chapter 7: 3 copies of the data, on 2 media, with 1 offsite; (e) the registry names Digital Logic Design as the next book.',
            'Hence the answers run: input, process, output, storage; one byte is 8 bits; ASCII owns 128 codes; 3 copies on 2 media with 1 offsite; and Digital Logic Design stands next in the registry order.',
          ], answer: 'input, process, output, storage; 8 bits; 128 codes; 3 copies, 2 media, 1 offsite; Digital Logic Design' },
          { q: 'Order the reader\'s three honest paths, defend the ordering, and say what each path is called in this lesson\'s register.', solution: [
            'Take the three paths as the lesson named them: the registry order, the interest-led path, the exam-led path.',
            'So, the registry order comes first - the default, because it is the only ordering with no structural gaps: the hardware spine stands under the software arc.',
            'Now, the interest-led path is the fuel: no reader finishes a shelf on discipline alone, and curiosity earned at a stop of the map should be spent at its door.',
            'And, the exam-led path is the checkpoint, not the route: examinations reward this book\'s ground, so use their syllabi to audit yourself, never to choose your education.',
            'Hence the order stands: the registry order as the default, the interest-led path as the fuel, and the exam-led path as the checkpoint - in that order of authority.',
          ], answer: '(i) the registry order - the default; (ii) the interest-led path - the fuel; (iii) the exam-led path - the checkpoint' },
        ],
      },
    ] },
  ],
}

