import type { Lesson } from '../../src/data/library/types'

/* part-cf8R - lesson 8.R 'Unit 8 Completion Review' (the book-closing review).
   Harvest numbers carried VERBATIM from the three content seats (8.1-8.3)
   and from the seven chapters behind them; the review invents no numbers,
   it restates the chapter - and the whole book - at bench speed (every value
   below was re-derived in v-cf8R.ts before this prose was written).
   Helpers prefixed cf8R so the four chapter parts never collide. */

/* palette (vivid set; never blue/indigo) */
const c8R = {
  struct: '#2563eb', ink: '#1e293b', mid: '#64748b', teal: '#059669',
  tealInk: '#334155', conn: '#d97706', accent: '#7c3aed', warn: '#dc2626',
  panelA: '#e2e8f0', panelB: '#e2e8f0', faint: '#94a3b8', white: '#ffffff',
  paper: '#ffffff',
}
const f8R = 'ui-sans-serif, system-ui, sans-serif'

/* ---------- SVG fragment helpers (all geometry computed) ---------- */
function cf8REsc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
function cf8RT(x: number, y: number, s: string, size: number, fill: string, anchor: string, weight = '400'): string {
  return `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f8R}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${cf8REsc(s)}</text>`
}
function cf8RBox(x: number, y: number, w: number, h: number, fill: string, stroke: string, rx = 8): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`
}
function cf8RLine(x1: number, y1: number, x2: number, y2: number, stroke: string, w = 1.5): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"/>`
}
function cf8RArrow(x1: number, y1: number, x2: number, y2: number, stroke: string): string {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const h = 7
  const p1x = x2 - h * Math.cos(a - 0.45), p1y = y2 - h * Math.sin(a - 0.45)
  const p2x = x2 - h * Math.cos(a + 0.45), p2y = y2 - h * Math.sin(a + 0.45)
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="2"/>` +
    `<polygon points="${x2},${y2} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${stroke}"/>`
}

/* ---------- FIG A (body): THE CHAPTER IN ONE MAP - four quadrants ---------- */
function cf8RMapSvg(): string {
  const W = 960, H = 680
  const quads = [
    {
      x: 24, y: 72, head: '8.1  Security Basics for Every User', hf: c8R.panelA, hs: c8R.conn, hi: c8R.accent,
      lines: [
        'the arrival vectors: phishing is social',
        'engineering as a trustworthy-looking message;',
        'APWG 2024: 3,763,576 attacks in four quarters;',
        'Q2 2025: 1,130,393, up 13% on Q1 2025',
        'the censuses: 5 red flags, 3 factor kinds,',
        '4 defence rings, 5 safe habits',
        'the attack-time ladder: 500 s / 30.3 h /',
        '109 s / 691 years / 755 million years;',
        'the ~66-bit bar; 3-2-1 the ransomware answer',
      ],
      chip: 'CENSUS: 5 flags - 3 factors - 4 rings - 5 habits - 5 ladder rungs',
    },
    {
      x: 492, y: 72, head: '8.2  The Computer in Society', hf: c8R.faint, hs: c8R.teal, hi: c8R.tealInk,
      lines: [
        'the divide 2025: 6B online, 2.2B offline;',
        '2024: 5.5B online (68%), 2.6B offline',
        'the gaps: 93 vs 27 = 66 points; 84 vs 4 =',
        '80 points; ~8x the mobile data; 5G at 55%',
        'work by 2030: 170M created, 92M displaced,',
        'net +78M; churn 22%; ratio ~1.85',
        'AI ladder 1950 / 1956 / 1966 / 1997 / 2017 /',
        '2022; four limits named honestly',
        'e-waste: 62 Mt, 22.3% = 13.8 Mt, 82 Mt by 2030',
      ],
      chip: 'CENSUS: 4 registers, 6 milestones, 4 AI limits, 62 Mt',
    },
    {
      x: 24, y: 366, head: '8.3  The Whole-Machine Map', hf: c8R.panelB, hs: c8R.struct, hi: c8R.ink,
      lines: [
        'the 8-stop map: one stop per chapter,',
        'I-P-O-S the spine at the top',
        'the vertical slice: one photo through all',
        'eight stops, camera card to cloud',
        'the 9-door corridor plus the maths door;',
        'the shelf holds 44 planned books',
        'three honest paths: registry order,',
        'interest-led, exam-led',
      ],
      chip: 'CENSUS: 8 stops - 9 doors + maths door - 3 paths - 44 books',
    },
    {
      x: 492, y: 366, head: '8.R  Unit 8 Completion Review', hf: c8R.panelB, hs: c8R.ink, hi: c8R.ink,
      lines: [
        'the census re-run at bench speed:',
        'chapter map -> key families ->',
        'the book retrospective: 8 chapters,',
        '38 lessons = 4+4+9+5+4+4+4+4',
        'the mixed bench of fifteen questions',
        'across 8.1 / 8.2 / 8.3, graded L1-L4',
        'the whole-book exam corner, honestly',
        'labelled; the terms bank of ten',
      ],
      chip: 'CENSUS: 5 families - 15 bench questions - 10 terms - 8 chapters',
    },
  ]
  const QW = 444, QH = 270, HEAD_H = 32, LINE_H = 17
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Chapter map of unit 8 as four quadrants: 8.1 security basics with the APWG register, the red-flag and factor censuses and the attack-time ladder; 8.2 the computer in society with the divide rows, the jobs triangle, the AI milestone ladder and the e-waste register; 8.3 the whole-machine map with its eight stops, the nine doors and the three reader paths; and 8.R this completion review with the book census and the mixed bench of fifteen questions.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${c8R.paper}"/>`
  s += cf8RT(W / 2, 30, 'THE CHAPTER IN ONE MAP: THE SYNTHESIS AND THE DOORSTEP', 17, c8R.ink, 'middle', '700')
  s += cf8RT(W / 2, 52, 'four quadrants - 8.1 the steward, 8.2 the honest register, 8.3 the map and the doors, 8.R this review', 11.5, c8R.tealInk, 'middle')
  quads.forEach((q) => {
    s += cf8RBox(q.x, q.y, QW, QH, c8R.white, q.hs, 10)
    s += `<path d="M ${q.x} ${q.y + 10} q 10 -10 20 -10 h ${QW - 40} q 10 0 20 10 v 22 h -${QW} z" fill="${q.hf}" stroke="none"/>`
    s += cf8RT(q.x + QW / 2, q.y + 22, q.head, 13, q.hi, 'middle', '700')
    q.lines.forEach((ln, i) => {
      s += cf8RT(q.x + QW / 2, q.y + 58 + i * LINE_H, ln, 11, c8R.ink, 'middle')
    })
    s += cf8RBox(q.x + 12, q.y + QH - 42, QW - 24, 28, q.hf, q.hs, 6)
    s += cf8RT(q.x + QW / 2, q.y + QH - 23, q.chip, 10, q.hi, 'middle', '700')
  })
  /* the teaching-chain arrows through the gutters */
  s += cf8RArrow(470, 207, 490, 207, c8R.accent)
  s += cf8RArrow(246, 344, 246, 364, c8R.accent)
  s += cf8RArrow(714, 344, 714, 364, c8R.tealInk)
  s += cf8RArrow(470, 501, 490, 501, c8R.struct)
  s += '</svg>'
  return s
}

/* ---------- FIG B (body, THE CLOSING FIGURE): THE BOOK IN ONE MAP ---------- */
function cf8RBookSvg(): string {
  const W = 960, H = 772
  const chapters: { n: number; title: string; lessons: number; wit: string }[] = [
    { n: 1, title: 'The Computing Machine', lessons: 4, wit: 'the I-P-O-S cycle - input, process, output, storage; the loop every later chapter walked' },
    { n: 2, title: 'Interacting with Your Computer', lessons: 4, wit: 'the I/O census - the devices, the usability instincts, the assistive ones the same census names' },
    { n: 3, title: 'Data Representation: a First Meeting', lessons: 9, wit: 'hex digit = 4 bits, two = one byte; ASCII 7-bit = 128 codes; the base-conversion ladders' },
    { n: 4, title: 'Inside the Box', lessons: 5, wit: 'the box census - motherboard, processor, the memory hierarchy, buses, ports, the clock' },
    { n: 5, title: 'Software Families', lessons: 4, wit: 'system vs application; the OS as the manager layer; licensing honestly' },
    { n: 6, title: 'Connecting Computers', lessons: 4, wit: 'the internet as a network of networks; the byte-vs-bit witness: 4 x 8 = 32 Mbps' },
    { n: 7, title: 'Files and Your Digital Space', lessons: 4, wit: '8 format families, 37 extensions; the 5+6 tree; the 1024 rung; 3-2-1; malware 6; entropy' },
    { n: 8, title: 'The Synthesis and the Doorstep', lessons: 4, wit: 'the steward: the habits of 8.1 + the honest register of 8.2; the 8-stop map + the 9 doors' },
  ]
  const Y0 = 106, RH = 64, GAP = 10
  let running = 0
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The book in one map: the eight chapters of this book as a ladder of eight rungs, from The Computing Machine to The Synthesis and the Doorstep, each rung carrying its chapter number, its verbatim title, its lesson count of four or nine or five, and its one carried witness, with the I-P-O-S spine above and the closing census strip below reading four plus four plus nine plus five plus four plus four plus four plus four equals thirty-eight written lessons.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${c8R.paper}"/>`
  s += cf8RT(W / 2, 30, 'THE BOOK IN ONE MAP: EIGHT CHAPTERS, THIRTY-EIGHT LESSONS', 16, c8R.ink, 'middle', '700')
  s += cf8RT(W / 2, 52, 'one rung per chapter, one carried witness per rung - the ladder this book climbed, closed by this review', 11, c8R.tealInk, 'middle')
  s += cf8RBox(24, 66, 912, 28, c8R.faint, c8R.teal, 6)
  s += cf8RT(480, 85, 'THE SPINE: I-P-O-S - INPUT, PROCESS, OUTPUT, STORAGE - EVERY CHAPTER WALKED THE LOOP ONCE MORE', 11.5, c8R.tealInk, 'middle', '700')
  chapters.forEach((ch, i) => {
    const ry = Y0 + i * (RH + GAP)
    running += ch.lessons
    const stroke = i === 7 ? c8R.ink : (i % 2 === 0 ? c8R.conn : c8R.teal)
    const fill = i === 7 ? c8R.panelB : c8R.white
    s += cf8RBox(24, ry, 912, RH, fill, stroke, 8)
    s += cf8RBox(34, ry + 10, 58, 44, i === 7 ? c8R.ink : stroke, i === 7 ? c8R.ink : stroke, 6)
    s += cf8RT(63, ry + 37, `CH ${ch.n}`, 12.5, c8R.white, 'middle', '700')
    s += cf8RT(106, ry + 27, ch.title, 13, c8R.ink, 'start', '700')
    s += cf8RT(106, ry + 50, ch.wit, 10.5, c8R.tealInk, 'start')
    s += cf8RBox(816, ry + 9, 108, 22, c8R.panelA, c8R.conn, 5)
    s += cf8RT(870, ry + 24, `+${ch.lessons} lessons`, 10.5, c8R.accent, 'middle', '700')
    s += cf8RT(870, ry + 50, `running total ${running}`, 9.5, c8R.ink, 'middle')
  })
  s += cf8RBox(24, 700, 912, 58, c8R.panelB, c8R.ink, 8)
  s += cf8RT(480, 722, '4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38 WRITTEN LESSONS - THE FIRST BOOK OF THE CS SHELF CLOSES', 12.5, c8R.ink, 'middle', '700')
  s += cf8RT(480, 744, 'the shelf keeps 44 planned books - the next door in registry order is Digital Logic Design', 10.5, c8R.tealInk, 'middle')
  s += '</svg>'
  return s
}

/* ---------- FIG C (body): THE FIVE KEY FAMILIES - a strip map ---------- */
function cf8RFamSvg(): string {
  const W = 960, H = 430
  const fams = [
    {
      head: 'THE SECURITY FAMILY', hf: c8R.panelA, hs: c8R.conn, hi: c8R.accent,
      lines: ['5 red flags,', '3 factor kinds,', '4 defence rings', 'the attack-time', 'ladder, 5 rungs', 'the ~66-bit bar', 'APWG 3,763,576', 'attacks in 2024', 'Q2 2025: +13%', '3-2-1 backup'],
    },
    {
      head: 'THE SOCIETY FAMILY', hf: c8R.faint, hs: c8R.teal, hi: c8R.tealInk,
      lines: ['4 registers:', 'divide, work,', 'AI, e-waste', '6B / 2.2B in 2025', '93 vs 27 = 66 pts', '84 vs 4 = 80 pts', '170 / 92 / net 78', 'churn 22%, 1.85', '62 Mt, 7.8 kg', '82 Mt by 2030'],
    },
    {
      head: 'THE HONESTY FAMILY', hf: c8R.white, hs: c8R.warn, hi: c8R.warn,
      lines: ['4 AI limits:', 'hallucination,', 'training-data', 'cutoff, bias,', 'no guaranteed', 'understanding', 'estimate-labelling:', 'the 100M users', 'figure is a UBS', 'estimate; rates', 'are illustrative'],
    },
    {
      head: 'THE SYNTHESIS FAMILY', hf: c8R.panelB, hs: c8R.struct, hi: c8R.ink,
      lines: ['8 stops, one per', 'chapter', 'I-P-O-S the spine', '9 CS doors +', 'the maths door', '44 shelf books', '3 reader paths', 'one photo = all', 'eight stops'],
    },
    {
      head: 'THE CARRIED FAMILY', hf: c8R.white, hs: c8R.ink, hi: c8R.ink,
      lines: ['8 bits = a byte', 'the 1024 rung', '8 families /', '37 extensions', 'the 5+6 tree', '3-2-1', 'malware census 6', 'entropy rows', 'magic numbers'],
    },
  ]
  const PW = 176, PH = 268, GAPX = 14, X0 = 12, PY = 76, LINE_H = 16.5
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The five key families of the chapter as a strip of five panels: the security family with five red flags, three factor kinds and four defence rings; the society family with its four registers; the honesty family with the four AI limits and estimate-labelling; the synthesis family with the eight stops, nine doors and forty-four shelf books; and the carried family with the witnesses the map re-derives from earlier chapters.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${c8R.paper}"/>`
  s += cf8RT(W / 2, 30, 'THE FIVE KEY FAMILIES OF THE CHAPTER', 16, c8R.ink, 'middle', '700')
  s += cf8RT(W / 2, 52, 'hear the clue, reach for the family, quote the witness - the drill the bench will run', 11, c8R.tealInk, 'middle')
  fams.forEach((fam, i) => {
    const px = X0 + i * (PW + GAPX)
    s += cf8RBox(px, PY, PW, PH, c8R.white, fam.hs, 10)
    s += cf8RBox(px + 6, PY + 8, PW - 12, 26, fam.hf, fam.hs, 6)
    s += cf8RT(px + PW / 2, PY + 26, fam.head, 11, fam.hi, 'middle', '700')
    fam.lines.forEach((ln, j) => {
      s += cf8RT(px + PW / 2, PY + 54 + j * LINE_H, ln, 10.5, c8R.ink, 'middle')
    })
  })
  s += cf8RBox(12, 364, 936, 50, c8R.panelB, c8R.ink, 8)
  s += cf8RT(480, 385, 'the drill: a bench clue names its family - a number without its family is a rumour, not a fact', 11, c8R.ink, 'middle', '700')
  s += cf8RT(480, 404, 'five families, five censuses - the bench of section eight quotes them all', 10, c8R.tealInk, 'middle')
  s += '</svg>'
  return s
}

/* ---------- solution figure S1: the ~66-bit bar against the entropy rows ---------- */
function cf8RBarSvg(): string {
  const W = 760, H = 348
  const X0 = 100, X1 = 720, B0 = 40, B1 = 100
  const X = (bits: number): number => X0 + ((bits - B0) / (B1 - B0)) * (X1 - X0)
  const rows = [
    { label: '8 full-mix', bits: 47.63, res: 'falls' },
    { label: '12 lowercase', bits: 56.41, res: 'falls' },
    { label: '12 full-mix', bits: 71.45, res: 'clears' },
    { label: '16 lowercase', bits: 75.21, res: 'clears' },
    { label: '20 lowercase', bits: 94.01, res: 'clears' },
    { label: '16 full-mix', bits: 95.27, res: 'clears' },
  ]
  const Y0 = 100, RH = 36
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The sixty-six-bit bar drawn against the six pinned entropy rows: 47.63 and 56.41 bits fall below the bar an offline year of guessing cannot cross, while 71.45, 75.21, 94.01 and 95.27 bits clear it, each row drawn as a bar on a scale from 40 to 100 bits.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${c8R.paper}"/>`
  s += cf8RT(W / 2, 28, 'THE 66-BIT BAR AGAINST THE ENTROPY ROWS', 14, c8R.ink, 'middle', '700')
  s += cf8RT(W / 2, 50, 'an attacker at 10¹² guesses per second, running a full year, expects half of a 2⁶⁶ space', 10.5, c8R.tealInk, 'middle')
  /* the bar itself */
  const barX = X(66)
  s += cf8RLine(barX, 84, barX, 318, c8R.warn, 2)
  s += cf8RT(barX, 78, 'the ~66-bit bar', 10.5, c8R.warn, 'middle', '700')
  rows.forEach((r, i) => {
    const ry = Y0 + i * RH
    const bx = X(r.bits)
    s += cf8RT(16, ry + 22, r.label, 10.5, c8R.ink, 'start')
    s += cf8RBox(X0, ry + 8, bx - X0, 14, r.res === 'falls' ? c8R.panelA : c8R.struct, r.res === 'falls' ? c8R.warn : c8R.struct, 3)
    const vtxt = `${r.bits.toFixed(2)} ${r.res}`
    const vw = vtxt.length * 10 * 0.62
    const vx = Math.min(bx + 6, W - 10 - vw)
    s += cf8RT(vx, ry + 34, vtxt, 10, r.res === 'falls' ? c8R.warn : c8R.tealInk, 'start', '700')
  })
  /* the bits axis */
  s += cf8RLine(X0, 322, X1, 322, c8R.ink, 1)
  for (let b = 40; b <= 100; b += 10) {
    const tx = X(b)
    s += cf8RLine(tx, 322, tx, 328, c8R.ink, 1)
    s += cf8RT(tx, 340, b === 100 ? '100 bits' : `${b}`, 9.5, c8R.ink, 'middle')
  }
  s += '</svg>'
  return s
}

/* ---------- solution figure S2: the book-census verification strip ---------- */
function cf8RCensusSvg(): string {
  const W = 760, H = 290
  const counts = [4, 4, 9, 5, 4, 4, 4, 4]
  const BW = 80, GAPX = 8, X0 = 32, BY = 84, BH = 76
  let running = 0
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The book census verified brick by brick: eight blocks labelled chapter one to chapter eight carrying the lesson counts four, four, nine, five, four, four, four and four, with the running totals four, eight, seventeen, twenty-two, twenty-six, thirty, thirty-four and thirty-eight underneath, closing at thirty-eight written lessons.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${c8R.paper}"/>`
  s += cf8RT(W / 2, 28, 'THE BOOK CENSUS, VERIFIED BRICK BY BRICK', 14, c8R.ink, 'middle', '700')
  s += cf8RT(W / 2, 50, 'eight chapters, running totals underneath - the drumbeat ends at thirty-eight', 10.5, c8R.tealInk, 'middle')
  counts.forEach((n, i) => {
    running += n
    const bx = X0 + i * (BW + GAPX)
    const hot = n !== 4
    s += cf8RBox(bx, BY, BW, BH, hot ? c8R.panelA : c8R.white, hot ? c8R.conn : c8R.teal, 8)
    s += cf8RT(bx + BW / 2, BY + 22, `CH ${i + 1}`, 10.5, hot ? c8R.accent : c8R.tealInk, 'middle', '700')
    s += cf8RT(bx + BW / 2, BY + 52, `${n}`, 17, hot ? c8R.accent : c8R.ink, 'middle', '700')
    s += cf8RT(bx + BW / 2, 180, `total ${running}`, 9.5, c8R.ink, 'middle')
    if (i < counts.length - 1) s += cf8RArrow(bx + BW + 1, 122, bx + BW + GAPX - 1, 122, c8R.accent)
  })
  s += cf8RT(W / 2, 222, '4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38 WRITTEN LESSONS', 12.5, c8R.ink, 'middle', '700')
  s += cf8RT(W / 2, 250, 'chapter 3 breaks the run with nine lessons and chapter 4 with five - every other chapter shipped four', 10.5, c8R.tealInk, 'middle')
  s += cf8RT(W / 2, 272, 'and this chapter ships as 3 lessons + 1 review = 4 seats', 10, c8R.ink, 'middle')
  s += '</svg>'
  return s
}

/* ---------- solution figure S3: the mixed-chapter journey board ---------- */
function cf8RJourneySvg(): string {
  const W = 760, H = 330
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The photo priced at two stops of the whole-machine map: at the bits stop, twelve megapixels at three bytes per pixel give thirty-six million bytes, which is thirty-six decimal megabytes or thirty-four point three three mebibytes; at the network stop, the rate witness of four times eight equals thirty-two megabits per second is four megabytes per second, so the upload takes nine seconds.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${c8R.paper}"/>`
  s += cf8RT(W / 2, 28, 'THE PHOTO PRICED AT TWO STOPS', 14, c8R.ink, 'middle', '700')
  s += cf8RT(W / 2, 50, 'one artefact, two chapters, one arithmetic - the vertical slice made numeric', 10.5, c8R.tealInk, 'middle')
  /* the bits panel */
  s += cf8RBox(24, 76, 340, 170, c8R.white, c8R.teal, 10)
  s += cf8RBox(24, 76, 340, 30, c8R.faint, c8R.teal, 10)
  s += cf8RT(194, 97, 'STOP 3 - THE BITS (CH 3)', 12, c8R.tealInk, 'middle', '700')
  const bitsLines = ['12 megapixels x 3 bytes', 'per pixel (RGB)', '= 36,000,000 bytes', '= 36 MB (decimal)', '= 34.33 MiB (binary)']
  bitsLines.forEach((ln, i) => { s += cf8RT(44, 130 + i * 20, ln, 11, c8R.ink, 'start') })
  /* the network panel */
  s += cf8RBox(396, 76, 340, 170, c8R.white, c8R.conn, 10)
  s += cf8RBox(396, 76, 340, 30, c8R.panelA, c8R.conn, 10)
  s += cf8RT(566, 97, 'STOP 6 - THE NETWORK (CH 6)', 12, c8R.accent, 'middle', '700')
  const netLines = ['the rate witness:', '4 x 8 = 32 Mbps', '= 4 MB per second', '36 MB at 4 MB/s', '= 9 seconds of upload']
  netLines.forEach((ln, i) => { s += cf8RT(416, 130 + i * 20, ln, 11, c8R.ink, 'start') })
  s += cf8RArrow(366, 161, 392, 161, c8R.accent)
  s += cf8RBox(24, 262, 712, 46, c8R.panelB, c8R.ink, 8)
  s += cf8RT(380, 283, 'the photo crosses all eight stops before it sleeps in the cloud - the 3-2-1 offsite copy is chapter 7 ground', 10.5, c8R.ink, 'middle', '700')
  s += cf8RT(380, 301, 'the format and magic number it carries are chapter 7; the input device that caught it is chapter 2', 10, c8R.tealInk, 'middle')
  s += '</svg>'
  return s
}

/* ---------- solution figure S4: the attack-time ladder re-drawn (log scale) ---------- */
function cf8RLadderSvg(): string {
  const W = 760, H = 380
  const LX0 = 240, LX1 = 730, LOG0 = 1, LOG1 = 17
  const X = (secs: number): number => LX0 + ((Math.log10(secs) - LOG0) / (LOG1 - LOG0)) * (LX1 - LX0)
  const clampCx = (v: number, txt: string, fs: number): number => {
    const len = txt.length * fs * 0.62
    return Math.max(8 + len / 2, Math.min(v, W - 10 - len / 2))
  }
  const rungs = [
    { label: '4-digit PIN', secs: 500, time: '500 s = 8.3 min', rate: '10/s' },
    { label: '8-char full-mix', secs: 109170, time: '30.3 hours', rate: '10⁹/s' },
    { label: '8-char full-mix', secs: 109.17, time: '109 s', rate: '10¹²/s' },
    { label: '16 lowercase', secs: 2.1804e10, time: '691 years', rate: '10¹²/s' },
    { label: '16 full-mix', secs: 2.3836e16, time: '755 million years', rate: '10¹²/s' },
  ]
  const Y0 = 100, RH = 48
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The attack-time ladder re-drawn to scale: five rungs placed by log ten of their seconds - the four-digit pin at five hundred seconds, the eight-character full mix at thirty point three hours at a billion guesses per second and one hundred and nine seconds at a trillion, sixteen lowercase at six hundred and ninety-one years, and sixteen full mix at seven hundred and fifty-five million years.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${c8R.paper}"/>`
  s += cf8RT(W / 2, 28, 'THE ATTACK-TIME LADDER, RE-DRAWN TO SCALE', 14, c8R.ink, 'middle', '700')
  s += cf8RT(W / 2, 50, 'each rung placed by log10 of its seconds, at its pinned rate - expected time is half the space', 10.5, c8R.tealInk, 'middle')
  rungs.forEach((r, i) => {
    const cy = Y0 + i * RH + 24
    s += cf8RLine(LX0, cy, LX1, cy, c8R.faint, 1)
    s += cf8RT(16, cy + 4, r.label, 10.5, c8R.ink, 'start')
    const dx = X(r.secs)
    s += `<circle cx="${dx.toFixed(1)}" cy="${cy}" r="6" fill="${c8R.accent}" stroke="${c8R.warn}" stroke-width="1.5"/>`
    s += cf8RT(clampCx(dx, r.time, 10.5), cy - 14, r.time, 10.5, c8R.warn, 'middle', '700')
    s += cf8RT(clampCx(dx, r.rate, 9.5), cy + 22, r.rate, 9.5, c8R.tealInk, 'middle')
  })
  /* the log axis */
  const supDigits = (v: number | string): string => String(v).replace(/[0-9]/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])
  s += cf8RLine(LX0, 344, LX1, 344, c8R.ink, 1)
  for (let L = 1; L <= 16; L += 3) {
    const tx = LX0 + ((L - LOG0) / (LOG1 - LOG0)) * (LX1 - LX0)
    s += cf8RLine(tx, 344, tx, 350, c8R.ink, 1)
    s += cf8RT(tx, 362, `10${supDigits(L)} s`, 9.5, c8R.ink, 'middle')
  }
  s += '</svg>'
  return s
}

/* ---------- solution figure S5: the e-waste register re-derived ---------- */
function cf8REWasteSvg(): string {
  const W = 760, H = 300
  const BX0 = 40, BX1 = 720, GEN = 62, COLL = 13.8
  const wColl = (COLL / GEN) * (BX1 - BX0)
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The sixty-two megatonne e-waste register re-derived: the full bar is the sixty-two megatonnes generated in 2022, split into thirteen point eight megatonnes formally collected at twenty-two point three percent and forty-eight point two megatonnes uncollected, with three chips for the thirty-four point one megatonne 2010 baseline, the 2022 record and the eighty-two megatonne 2030 projection.">`
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${c8R.paper}"/>`
  s += cf8RT(W / 2, 28, 'THE 62-MT REGISTER, RE-DERIVED', 14, c8R.ink, 'middle', '700')
  s += cf8RT(W / 2, 50, '22.3% of 62 Mt collected, 77.7% uncollected - and the register closes: 13.8 + 48.2 = 62', 10.5, c8R.tealInk, 'middle')
  /* the split bar */
  s += cf8RBox(BX0, 84, wColl, 44, c8R.teal, c8R.tealInk, 4)
  s += cf8RT(BX0 + wColl / 2, 111, '13.8 Mt (22.3%)', 10.5, c8R.white, 'middle', '700')
  s += cf8RBox(BX0 + wColl, 84, (BX1 - BX0) - wColl, 44, c8R.panelA, c8R.warn, 4)
  s += cf8RT(BX0 + wColl + ((BX1 - BX0) - wColl) / 2, 111, '48.2 Mt uncollected (77.7%)', 10.5, c8R.warn, 'middle', '700')
  s += cf8RLine(BX0 + wColl, 78, BX0 + wColl, 134, c8R.warn, 2)
  s += cf8RT(W / 2, 150, '62 Mt over roughly 8 billion people = the pinned 7.8 kg per person per year', 9.5, c8R.ink, 'middle')
  /* the three register chips */
  const chips = [
    { x: 28, l1: '2010 BASELINE', l2: '~34.1 Mt', l3: 'behind the +82% growth' },
    { x: 270, l1: '2022 THE RECORD', l2: '62 Mt', l3: '7.8 kg per person' },
    { x: 512, l1: '2030 PROJECTION', l2: '82 Mt', l3: 'up 32% on 2022' },
  ]
  chips.forEach((c) => {
    s += cf8RBox(c.x, 168, 220, 72, c8R.white, c8R.teal, 8)
    s += cf8RT(c.x + 110, 190, c.l1, 11, c8R.tealInk, 'middle', '700')
    s += cf8RT(c.x + 110, 214, c.l2, 15, c8R.ink, 'middle', '700')
    s += cf8RT(c.x + 110, 234, c.l3, 10, c8R.tealInk, 'middle')
  })
  s += cf8RT(W / 2, 276, 'documented recycling rises five times slower than generation - the response ladder: reduce > reuse > recycle', 9.5, c8R.ink, 'middle', '700')
  s += '</svg>'
  return s
}

export const lesson8R: Lesson = {
  id: 'cf-unit-8-completion-review',
  number: '8.R',
  title: 'Unit 8 Completion Review',
  concepts: [
    'the chapter in one map: the steward (8.1), the honest register (8.2), the synthesis (8.3) - three lessons plus this closing review',
    'the census re-run: the APWG register, the attack-time ladder, the divide rows, the WEF triangle, the e-waste register',
    'the key families: security, society, honesty, synthesis, carried - hear the clue, reach for the family, quote the witness',
    'the book-complete retrospective: 8 chapters, 38 written lessons, one carried witness per chapter',
    'the 8-stop whole-machine map with I-P-O-S as its spine, and the 9-door shelf doorstep',
    'the mixed bench: fifteen questions across 8.1, 8.2 and 8.3, graded L1 to L4',
    'the whole-book exam corner, honestly labelled, and the terms bank of ten',
  ],
  objectives: [
    'By the end of this lesson you can draw the chapter\'s one map from memory - 8.1\'s censuses and ladder, 8.2\'s registers, 8.3\'s stops and doors - and say what each quadrant owns.',
    'By the end of this lesson you can say the chapter\'s engine-pinned numbers cold: the APWG year, the five ladder rungs, the divide rows, the WEF triangle and the e-waste register.',
    'By the end of this lesson you can work out the chapter\'s arithmetic again on demand: an attack-time cell, a divide gap, an e-waste share, and the ~66-bit bar.',
    'By the end of this lesson you can place any fact from the book at its stop on the whole-machine map and name the shelf door it feeds.',
    'By the end of this lesson you can say the book census like a drumbeat - 8 chapters, 38 lessons, one carried witness each - and close the book honestly.',
    'By the end of this lesson you can sit the mixed bench: fifteen questions across the chapter and the book, at least three of them honest exam-style asks.',
  ],
  prerequisites: [
    'cf-security-basics-for-every-user',
    'cf-the-computer-in-society-an-honest-look',
    'cf-the-whole-machine-map-and-the-shelf-doorstep',
  ],
  sources: ['cs-cf-web-ground-ch08'],
  blocks: [
    // ---------- the opening ----------
    { kind: 'para', text: 'Packing-away time. It is the end of the day, the toys are all over the floor, and this chapter has to tidy them into boxes before bed. Three lessons ago this chapter owned nothing but a finished machine and one honest question: now that you can use the thing, how do you keep it yours - safe to switch on, honest to judge, and honestly placed on the shelf it came from? Lesson 8.1, \'Security Basics for Every User\', answered from the user\'s side of the war. It showed how attacks actually arrive - **phishing** as social engineering delivered through a trustworthy-looking message - and the habits that blunt almost all of them. The APWG register priced the arrival traffic at 3,763,576 attacks across 2024, and 1,130,393 in Q2 2025 alone. Lesson 8.2, \'The Computer in Society: an Honest Look\', answered from the bill side: who is included and who is not (the divide), what work becomes (the WEF triangle), what AI actually is and is not (the milestone ladder and its four limits), and what the machine leaves behind when it dies (the 62 Mt e-waste register). Lesson 8.3, \'The Whole-Machine Map and the Shelf Doorstep\', answered from the synthesis side: the 8-stop map that puts the whole book on one page, the vertical slice that walks one photo through all eight stops, and the corridor of 9 doors this book has been naming all along. Three lessons plus this review: the chapter ships as $3 + 1 = 4$ seats. And because this chapter closes the CS shelf\'s first book, this review runs the completion ritual twice over - chapter first, then the whole book. So here is the plan. Put the chapter back together in ONE map. Then the BOOK back together in ONE census. Then sit the mixed bench of fifteen questions. Every number below was engine-pinned before this prose was written. The review invents nothing. It restates at bench speed.' },
    { kind: 'callout', tone: 'definition', title: 'The chapter\'s ground, defined once', text: 'The chapter\'s ground is said to be this: a **phishing** message is social engineering delivered as a trustworthy-looking message - an attack on the human, not the machine; **two-factor authentication** pairs a password with a factor from a second kind, the kinds being knowledge (something you know), possession (something you have) and inherence (something you are). The **digital divide** is the gap in access to computing and, just as much, the gap in the quality of access - speed, reliability, affordability and skills - which the ITU frame calls **meaningful connectivity**. **E-waste** is discarded electrical and electronic equipment, and its register is priced in megatonnes. The **whole-machine map** is the 8-stop stack of this book, one stop per chapter, with the information processing cycle - **I-P-O-S**, input, process, output, storage - as its spine; and the **doorstep** census names the shelf doors this book feeds, nine of them on the CS shelf plus the maths door chapter 3 borrowed from. In five-year-old words: these are the chapter\'s big words, each said once and each kept. A phishing message is a trick note dressed as a trusted one. Two-factor means a second key of a different kind. The divide is who gets a good connection and who does not. E-waste is the machine\'s rubbish when it dies. The map is the whole book as one picture, and the doorstep is the corridor of next books it points at. Symbolically: the chapter catalogues 5 red flags, 3 factor kinds, 4 defence rings, 4 societal registers, 4 AI limits, 8 stops and 9 doors - and every number you will meet on the bench sits somewhere on that list.' },
    { kind: 'para', text: 'For example - little scenes now, so the definitions do not float free of the ground they name:' },
    { kind: 'list', marker: 'roman', items: [
      'a message claims to be your bank. It greets you as Dear Customer. It urges action within hours. It points at a link on a lookalike domain. That is phishing wearing all five red flags at once;',
      'a passcode from an app on your phone is a possession factor. Pair it with your password and you have two-factor authentication done properly - two kinds, not the same kind twice;',
      'a household with a connection too slow for a video call counts as connected, yet is still inside the digital divide. That is why the honest question moved from connection to meaningful connectivity;',
      'the dead keyboard in your storeroom becomes e-waste the day you discard it. It joins a register the world measured at 62 Mt in a single year.',
    ] },

    // ================================================================
    // 1. THE CHAPTER IN ONE TABLE
    // ================================================================
    { kind: 'heading', text: 'The Whole Chapter in One Table' },
    { kind: 'para', text: 'Revision is like tidying your room: start with the big shapes, not the tiny corners. The table below squeezes the whole unit into four rows. Each row gives a seat\'s one-line big idea, the censuses it counted, and the witnesses its recap keeps quoting. Read it as a pre-flight check. It is also a memory game: cover, guess, then peek. Cover the right-hand columns with your palm. Read the seat column aloud. Ask yourself what you would say before you look. Whatever you cannot say is tonight\'s reading list - and the lesson that owns it is never more than a page away.' },
    { kind: 'table', caption: 'The chapter census table: each seat\'s ground, the entries it counted, and the witnesses to quote on the bench. The counts come from this review\'s own engine; the orchestrator re-checks the assembled chapter.', head: ['The seat', 'What it owns', 'The counted entries', 'The witnesses to quote'], rows: [
      ['8.1 Security Basics', 'the user\'s side of the war', '5 red flags, 3 factor kinds, 4 defence rings, 5 safe habits, 5 ladder rungs', 'APWG 3,763,576; 691 years; the ~66-bit bar'],
      ['8.2 The Computer in Society', 'the honest bill of the machine age', '4 registers (divide, work, AI, e-waste), 6 milestones, 4 AI limits', '66 and 80 points; 170 / 92 / 78; 22.3% = 13.8 Mt'],
      ['8.3 The Whole-Machine Map', 'the synthesis and the doorstep', '8 stops, 9 doors + the maths door, 3 reader paths, 44 shelf books', 'I-P-O-S; the vertical slice; 32 Mbps'],
      ['8.R this review', 'the chapter and the book at bench speed', '5 key families, 15 bench questions, 10 terms, 8 chapters', '4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38'],
    ] },
    { kind: 'para', text: 'Notice how the rows hand each other the baton. The red flags of 8.1 are the new face of the trojan costume chapter 7 met in the hidden extension. The honest register of 8.2 is the society-side bill of the machine chapters 1 to 6 built. And the 8-stop map of 8.3 is the frame that makes both readable as ONE machine with ONE user. The review bar at the foot of the map is where all three are re-priced together - and then the whole book behind them. Redraw the map below from memory, and the chapter stops being three lessons. It becomes one instrument.' },
    { kind: 'figure', caption: 'The chapter map (F1): four quadrants - 8.1 with its security censuses and the attack-time ladder; 8.2 with the divide rows, the jobs triangle, the milestone ladder and the e-waste register; 8.3 with the 8-stop map, its 9 doors and three paths; and 8.R this review with the book census and the bench. Each quadrant carries its own census chip. Cover the quadrants with your hand and rebuild them from the arrows alone.', svg: cf8RMapSvg() },

    // ================================================================
    // 2. THE CENSUS RE-Run, LESSON BY LESSON
    // ================================================================
    { kind: 'heading', text: 'The Census Re-Run, One Lesson at a Time' },
    { kind: 'para', text: 'The census re-run is the review\'s spine. This time it runs twice: once for the chapter, once for the book. Below there is one section per lesson, and every entry was engine-pinned by the seat that owns it. When you can fill each table from memory, the chapter is yours. When you cannot, the left-hand column tells you which lesson to reopen. Read them as a rehearsal, not a reference. A rehearsal is said out loud, standing up, like the school play. Cover the right-hand columns with your palm. Ask the left-hand column aloud.' },

    // ---------------- 8.1 recap ----------------
    { kind: 'heading', text: 'Lesson 8.1 Again: Security Basics for Every User' },
    { kind: 'para', text: 'Why does the user\'s side of the war matter at all? Because almost no attack begins by breaking the machine. It begins by persuading the human operating it. **Social engineering** is hacking the human, not the machine, and **phishing** is its delivery vehicle: a message crafted to look trustworthy while it conns you into clicking, revealing or paying. The chapter priced the traffic honestly, from the Anti-Phishing Working Group\'s own register: 963,994 attacks in Q1 2024, 877,536 in Q2, 932,923 in Q3 and 989,123 in Q4 - every quarter of 2024 below one million - and then 1,130,393 in Q2 2025, up 13% on Q1 2025\'s 1,003,924, with the quarterly count now standing past the million line. Say the year as one number and it stays with you: 3,763,576 phishing attacks across 2024. The full threat theory - the economics of defence, the attacker taxonomies, the incident-response craft - is \'Cybersecurity\' ground on this shelf, named at 8.1\'s doorstep and deliberately not re-taught here.' },
    { kind: 'table', caption: 'The APWG register, said again quarter by quarter. The 2024 sum is the year the chapter quotes; the 2025 quarters show the crossing of the million line. Read the right column aloud as a roll call.', head: ['The quarter', 'Attacks observed', 'The honest read'], rows: [
      ['Q1 2024', '963,994', 'below the million line'],
      ['Q2 2024', '877,536', 'the year\'s quietest quarter'],
      ['Q3 2024', '932,923', 'still below a million'],
      ['Q4 2024', '989,123', 'the year\'s largest quarter, still below a million'],
      ['the 2024 sum', '3,763,576', 'the year this review quotes'],
      ['Q1 2025', '1,003,924', 'past the million line at last'],
      ['Q2 2025', '1,130,393', 'up 13% on Q1 2025'],
    ] },
    { kind: 'example', title: 'Recap Illustration: adding up the APWG year.', steps: [
      'Take the four 2024 quarters just as the engine does: $963{,}994$, $877{,}536$, $932{,}923$ and $989{,}123$.',
      'Now, add them in pairs: $963{,}994 + 877{,}536 = 1{,}841{,}530$, and $932{,}923 + 989{,}123 = 1{,}922{,}046$.',
      'So, add the pairs for the year: $1{,}841{,}530 + 1{,}922{,}046 = 3{,}763{,}576$ - the register the chapter quotes.',
      'Check the shape: every 2024 quarter sat below one million, with Q4 the largest at 989,123. The 2025 quarters pushed past the line, Q2 standing at 1,130,393 - up 13% on Q1\'s 1,003,924.',
      'Hence the bench line: nearly four million phishing attacks in one year. That is about one every eight and a half seconds, on average. All of them aimed at humans.',
    ], answer: '3,763,576 attacks across 2024; Q4 the largest quarter at 989,123; Q2 2025 at 1,130,393, up 13% on Q1 2025.' },
    { kind: 'para', text: 'The defence begins with recognition, and the chapter\'s red-flag census numbers five. A **sender mismatch**: the From line names a different organisation than the logo. **Urgency pressure**: act within hours or else. A **generic greeting**: Dear Customer, where your real bank knows your name. An **unexpected link or attachment**: the invoice you never ordered. And the **lookalike domain**: the address one glyph away from the real one. That last flag has a witness worth re-drawing with your own eye. In most sans-serif typefaces the letter pair r-n is near-identical to the single letter m. Swap one for the other and **modern** becomes **modem** - a domain you would swear you knew becomes one you have never met. The same costume trick reappeared from chapter 7: a file named invoice.pdf.exe displays as invoice.pdf when extensions are hidden. That is the hidden-extension trojan the MITRE catalogue files under technique T1036.007. One setting - show file extensions - and the costume fails.' },
    { kind: 'para', text: 'Passwords then arrived as carried ground, restated and extended. Chapter 7 priced password strength by the entropy law, and the review re-runs the rows cold. 8 lowercase letters give 37.60 bits. 8 characters over the full 62-symbol mix give 47.63 bits. 12 lowercase gives 56.41 bits. 12 full-mix gives 71.45 bits. 16 lowercase gives 75.21 bits. 20 lowercase gives 94.01 bits. And 16 full-mix tops the ladder at 95.27 bits. The verdict the rows prove is the chapter\'s headline: LENGTH BEATS COMPLEXITY. Sixteen humble lowercase letters (75.21 bits) out-price 8 heavily-mixed characters (47.63 bits) by a wide margin. NIST SP 800-63B agrees in policy: a minimum of 8 characters; systems should allow at least 64 so passphrases work; and forced rotation without reason is retired. The modern habit follows: one strong master password for a password manager, and a unique password per site. Why unique? Because reuse is a domino. One leaked password then opens every door that shares it.' },
    { kind: 'equation', latex: 'E = L \\log_2 N \\tag{8.R.1}', note: 'the entropy law, carried from chapter 7 and re-priced in chapter 8: L characters picked from an alphabet of N symbols.' },
    { kind: 'formula', name: 'the entropy law', latex: 'E = L \\log_2 N', note: 'password strength in bits; the pinned rows run 37.60 (8 lowercase) to 95.27 (16 full-mix).' },
    { kind: 'formula', name: 'the expected attack time', latex: 'T = \\frac{N_{\\text{space}}}{2r}', note: 'expected time is half the search space over the guessing rate r - the honest rule behind every rung of the ladder.' },
    { kind: 'para', text: 'The extension chapter 8 added to the law was time itself: the attack-time ladder, which prices each password class in seconds, hours or years at honestly-labelled illustrative rates. Read it as five rungs. Guess first, then read: which lasts longer - 8 mixed characters or 16 plain letters? The rungs answer: the letters, by years. A 4-digit PIN owns a space of just $10^4 = 10{,}000$, and half of it at 10 guesses per second is 500 s - about 8.3 minutes. An 8-character full-mix password owns $62^8 = 218{,}340{,}105{,}584{,}896$ possibilities. Half of that at a billion guesses per second is 109,170 seconds, which is 30.3 hours; at a trillion guesses per second it is 109 seconds flat. Sixteen lowercase letters own about $4.36 \\times 10^{22}$ possibilities, and half of that at a trillion per second is 691 years of 365.25 days. Sixteen full-mix characters own about $4.77 \\times 10^{28}$, and half of that at the same trillion-per-second rate is 755 million years. Two honesty notes travel with every rung. ONLINE attacks are rate-limited by the server - throttling is the defender\'s friend. An OFFLINE attack on a stolen hash file runs at hardware speed. That is why the ladder shows both rates.' },
    { kind: 'table', caption: 'The attack-time ladder, climbed once more. Illustrative rates, honestly labelled; expected time is half the space. The final row is the bar the whole ladder argues for.', head: ['The target', 'The space', 'The rate', 'The expected time'], rows: [
      ['4-digit PIN', '10⁴ = 10,000', '10 guesses/s', '500 s = 8.3 minutes'],
      ['8-char full-mix', '62⁸ = 218,340,105,584,896', '10⁹/s', '30.3 hours'],
      ['8-char full-mix, again', '62⁸ = 218,340,105,584,896', '10¹²/s', '109 seconds'],
      ['16 lowercase', '26¹⁶, about 4.36 x 10²²', '10¹²/s', '691 years'],
      ['16 full-mix', '62¹⁶, about 4.77 x 10²⁸', '10¹²/s', '755 million years'],
      ['the bar itself', '2 x 10¹² x 31,557,600, about 2⁶⁶', 'a full year at 10¹²/s', 'the ~66-bit bar'],
    ] },
    { kind: 'example', title: 'Recap Illustration: two ladder cells, worked out from the space.', steps: [
      'Take the PIN cell first: the space is $10^4 = 10{,}000$, and expectation halves it, so $5{,}000$ guesses at $10$ per second is $500$ s.',
      'Now, convert the feel of it: $500 / 60 = 8.3$ minutes - shorter than a tea break, which is why a PIN alone is never a password.',
      'So, the 8-character cell: the space is $62^8 = 218{,}340{,}105{,}584{,}896$; halve it and divide by $10^9$ to get $109{,}170$ seconds.',
      'Then, the hours: $109{,}170 / 3600 = 30.3$ - a day and a bit at a billion guesses per second, and just $109$ seconds at a trillion.',
      'Hence the ladder\'s lesson: the same password lives in two worlds - throttled online, naked offline - and length is the only rung that buys years.',
    ], answer: 'the PIN falls in 500 s = 8.3 minutes; the 8-char full-mix in 109,170 s = 30.3 hours at 10⁹/s, or 109 s at 10¹²/s.' },
    { kind: 'derivation', title: 'The sixty-six-bit bar, re-derived', statement: 'Chapter 8 argued that a password priced at about 66 bits defeats an offline attacker running at a trillion guesses per second for a full year. The claim is pure arithmetic. The review re-derives it here, step by step.', steps: [
      { label: 'Count the year in seconds', formula: '365.25 \\times 86{,}400 = 31{,}557{,}600', explanation: 'A year of 365.25 days is 31,557,600 seconds. That is the astronomical convention the ladder uses, so every rung agrees with every other.' },
      { label: 'Count the guesses in a year', formula: '10^{12} \\times 31{,}557{,}600 \\approx 3.16 \\times 10^{19}', explanation: 'At one trillion guesses per second, a full year of attacking covers about $3.16 \\times 10^{19}$ possibilities.' },
      { label: 'Double for the expectation', formula: '2 \\times 10^{12} \\times 31{,}557{,}600 \\approx 6.31 \\times 10^{19}', explanation: 'Expected time is half the space, so the space an attacker expects to use up in a year is twice the guess count - about $6.31 \\times 10^{19}$.' },
      { label: 'Take the logarithm', formula: '\\log_2 6.31 \\times 10^{19} \\approx 65.8', explanation: 'Priced in bits, that space sits at about $65.8$ bits, which the chapter pins honestly as the ~66-bit bar.' },
    ], result: 'an attacker at $10^{12}$ guesses per second running a full year expects to exhaust a space of about $2^{66}$ - so a password priced at $66$ bits or better, such as the $75.21$-bit sixteen-lowercase row, holds the line.' },
    { kind: 'para', text: 'The second lock on the door is **two-factor authentication**, and its census numbers three kinds of factor: knowledge (something you know), possession (something you have) and inherence (something you are). The design law matters more than the labels. A second factor helps only when it comes from a DIFFERENT kind than the first. That is why a mother\'s-maiden-name prompt pairs so badly with a password - two knowledge factors are one factor wearing a hat. The economics explain the adoption: a stolen password fails when the second factor is absent, so the phishing economics break at scale. Honesty again: SMS codes are a possession factor riding the weakest common channel, and SIM-swap is the named risk. App-based codes and hardware keys are the stronger habits.' },
    { kind: 'para', text: 'Patching and backup close the census. A patch closes a KNOWN hole. The window between disclosure and your update is the exposure - an unpatched machine is a door with a known key already circulating. Backup is the ransomware answer, restated from chapter 7: the 3-2-1 rule - at least 3 copies on 2 media kinds with 1 offsite. The offline copy is the one the malware cannot reach. Say the difference the chapter asked for: backup is resilience, not prevention. The attack may still happen, but it no longer deletes your decade. And the safe-habits census of five rides everywhere with you: lock your screen; think before you click; treat public Wi-Fi as shared paper (avoid sensitive logins or ride the site\'s encrypted transport); log out when done; and verify the sender out-of-band before acting on any surprise.' },
    { kind: 'example', title: 'Recap Illustration: judge one message against the five flags.', steps: [
      'Take the message as it arrives. It claims to be from a payments service you use. It opens Dear Customer. It warns that your account will close in 24 hours. And it carries a link whose domain reads secure-payrnent-verify - with the r-n pair doing m\'s work.',
      'Now, run the census: generic greeting (no name where a name should be) - flag; urgency pressure (24 hours) - flag; unexpected link - flag; lookalike domain (payrnent for payment) - flag.',
      'So, check the sender line for the fifth: the From address belongs to a different domain than every link inside - sender mismatch, and the census reads five of five.',
      'Then, the verdict: this is phishing wearing the full costume. The safe-habit answer is to verify out-of-band - open the service\'s app directly, never the link.',
      'Hence the drill\'s speed: five flags, one pass, about ten seconds - the whole point of a census is that you do not have to deliberate.',
    ], answer: 'all five flags present - generic greeting, urgency, unexpected link, lookalike domain (the r-n homoglyph), sender mismatch; verify out-of-band and do not click.' },
    { kind: 'callout', tone: 'warn', title: 'The honesty census, said again', text: 'Three labels in this chapter must never be quietly dropped. The attack-time ladder\'s rates are ILLUSTRATIVE - honest teaching rates, not measurements of any one attacker. The ~100 million ChatGPT users within two months is a UBS ESTIMATE, widely reported as such, and 8.2 labels it an estimate. And \'expected\' time always means half the search space - an average, not a promise. A number without its label is exactly the rumour this book has been teaching you not to quote. Keep the label with the number, always.' },

    // ---------------- 8.2 recap ----------------
    { kind: 'heading', text: 'Lesson 8.2 Again: The Computer in Society' },
    { kind: 'para', text: 'The machine changed society, and the second lesson looked at the bill honestly. Its first register was the **digital divide**, and the review re-runs the rows from the ITU\'s Facts and Figures register. In 2025 about 6 billion people are online - roughly three-quarters of the world - while 2.2 billion remain offline. Picture the world as one big classroom: about three-quarters of the hands are up, and the 2.2 billion offline are the hands still down. A year earlier, in 2024, the count read 5.5 billion online (68%) and 2.6 billion offline. The gaps inside those rows are the examination favourites. 2024 internet use ran 93% in high-income countries against 27% in low-income ones - a 66-point gap. 2025 5G access ran 84% against 4% - an 80-point gap, wider than the connection gap, because the frontier moved. And the usage multiple completes the shape: a typical high-income user generates about 8x the mobile data of a low-income user, while 5G itself now covers 55% of the world population. Say the shape the chapter asked for. The divide is no longer only about CONNECTION. It is about speed, reliability, affordability and skills - exactly what the ITU frame calls meaningful connectivity.' },
    { kind: 'table', caption: 'The divide rows, said again. Read each row as a sentence - who is in, who is out, and the gap that matters. Percentage-point gaps are subtraction, nothing more.', head: ['The register', 'The connected side', 'The other side', 'The read'], rows: [
      ['2025 internet use', 'about 6 billion online (~three-quarters)', '2.2 billion offline', '5G covers 55% of the world'],
      ['2024 internet use', '5.5 billion online (68%)', '2.6 billion offline', '93% vs 27% by income: a 66-point gap'],
      ['2025 5G access', '84% in high-income countries', '4% in low-income countries', 'an 80-point gap'],
      ['the data multiple', 'a typical high-income user', 'a typical low-income user', 'about 8x the mobile data'],
    ] },
    { kind: 'callout', tone: 'insight', title: 'Why the divide changed shape', text: 'When almost three-quarters of the world is online, counting connections stops being the honest question. A connection that cannot carry a video call, or costs a day\'s wage, or arrives without the skills to use it, is a connection on paper only. That is why the ITU\'s own frame moved to meaningful connectivity. And it is why this book treats the divide as a quality gap with a connection history, not a connection gap alone.' },
    { kind: 'para', text: 'The second register was work, priced by the WEF Future of Jobs Report 2025 - published in the first week of January 2025 from surveys of over 1,000 employers. By 2030 the report expects 170 million jobs created (14% of today\'s employment) and 92 million displaced (8%), for a net gain of 78 million. Churn touches 22% of today\'s jobs, and the creation-to-displacement ratio is about 1.85. Now the skill side of the same register. Nearly 40% of core skills will change by 2030. 63% of employers cite the skills gap as the top barrier to transformation. 77% plan upskilling. 41% expect AI-driven workforce reduction. And 86% expect AI and information-processing technologies to transform their business. Big Data Specialists, Fintech Engineers, AI/ML Specialists and Software Developers grow fastest; cashiers and administrative assistants decline - and graphic designers newly joined the declining list. The honest headline, said plainly: the jobs MOVE more than they vanish. The individual risk is real; the aggregate is growth.' },
    { kind: 'equation', latex: '\\text{net} = \\text{created} - \\text{displaced} = 170 - 92 = 78 \\text{ million} \\tag{8.R.2}', note: 'the WEF triangle by 2030, in millions of jobs; the churn is 14% + 8% = 22%.' },
    { kind: 'equation', latex: '0.223 \\times 62 = 13.8 \\text{ Mt}, \\quad 0.777 \\times 62 = 48.2 \\text{ Mt} \\tag{8.R.3}', note: 'the e-waste split of 2022: 13.8 + 48.2 = 62, the register closes.' },
    { kind: 'para', text: 'The third register named AI honestly, on the doorstep of this shelf\'s AI family. The milestone ladder runs six rungs. **1950**: Turing\'s paper \'Computing Machinery and Intelligence\' and the imitation game. **1956**: the Dartmouth workshop that coins the very term artificial intelligence (six years on). **1966**: ELIZA, the first chatbot illusion. **1997**: Deep Blue beating Kasparov (thirty-one years on). **June 2017**: the paper \'Attention Is All You Need\' - eight authors at Google - naming the Transformer architecture (twenty years on). And **30 November 2022**: the launch of ChatGPT (five years on), which reached roughly 100 million users within two months by the UBS estimate - an estimate, the chapter insists, widely reported and labelled as such. From 2022 to 2026 is four years of the public LLM era. And what an LLM actually does, stated plainly with no mysticism: it predicts the next **token**, a sub-word unit. Fluency from statistics, nothing more claimed.' },
    { kind: 'table', caption: 'The AI milestone ladder, climbed once more: six rungs, our own retelling, dates pinned. The gaps are the arithmetic examinations ask for.', head: ['The year', 'The milestone', 'The gap behind it'], rows: [
      ['1950', 'Turing, \'Computing Machinery and Intelligence\' - the imitation game', 'the opening rung'],
      ['1956', 'the Dartmouth workshop coins \'artificial intelligence\'', '6 years from 1950'],
      ['1966', 'ELIZA, the first chatbot illusion', '10 years from 1956'],
      ['1997', 'Deep Blue beats Kasparov', '31 years from 1966'],
      ['June 2017', '\'Attention Is All You Need\' - eight authors at Google, the Transformer', '20 years from 1997'],
      ['30 November 2022', 'ChatGPT launches; ~100 million users in two months (a UBS estimate, labelled)', '5 years from 2017'],
    ] },
    { kind: 'callout', tone: 'historical', title: 'Two dates that bracket an era', text: 'Our own retelling of the bracket: on 30 November 2022 a research preview went public, and within two months - by one bank\'s estimate, honestly labelled - roughly a hundred million people had tried it. From that November to the year this book closes, 2026, is four years in which the phrase \'the model\' entered ordinary conversation. The chapter\'s discipline is to date the era without mystifying it. The mathematics predates the launch by decades (1950, 1956, 1966, 1997, 2017). The launch was an engineering arrival, not a scientific singularity. Name the dates. Quote the estimate as an estimate. The history stays honest.' },
    { kind: 'para', text: 'Around that ladder the lesson built its honesty census, OUR OWN four limits, and the bench will ask you to spot them on sight. **Hallucination**: fluent but false - a citation that does not exist, delivered without hesitation. **Training-data cutoff**: the world moved on after training, and the model\'s knowledge stops at the boundary. **Bias inherited from data**: skewed history in, skewed ranking out, the hiring-tool case being the named example. **No guaranteed understanding**: prediction is not truth, and confidence in the prose is not evidence in the world. The four travel together as a checklist. When a claim about AI sounds too good or too bad, one of these four is usually the missing label.' },
    { kind: 'para', text: 'The fourth register was the waste the machine leaves behind - the broken toys at the end of the day. The Global E-waste Monitor 2024 (UNITAR and ITU together) counted a record 62 Mt of e-waste generated in 2022 - 7.8 kg for every person on the planet, per year - of which only 22.3% was formally collected and recycled: 13.8 Mt, leaving 77.7% = 48.2 Mt uncollected. Say it as a pie: under a quarter was saved, over three-quarters was not. Generation is up 82% from 2010, which pins the 2010 baseline at about 34.1 Mt. On the current track the register reaches 82 Mt by 2030, a 32% rise on 2022; and documented recycling rises five times slower than generation. The register carries both halves honestly. E-waste holds metals worth recovering and toxins worth containing. And the response ladder is pinned in order - reduce, then reuse, then recycle - because what is never made never needs hauling.' },
    { kind: 'table', caption: 'The e-waste register, worked out line by line. Every value below is one multiplication or division on 62.', head: ['The register entry', 'The value', 'How it is derived'], rows: [
      ['generation, 2022', '62 Mt', 'the record the monitor counted'],
      ['per capita', '7.8 kg per person per year', '62 Mt over roughly 8 billion people'],
      ['formally collected and recycled', '13.8 Mt', '22.3% of 62 Mt'],
      ['uncollected', '48.2 Mt', '77.7% of 62 Mt; and 13.8 + 48.2 = 62'],
      ['the 2010 baseline', 'about 34.1 Mt', '62 / 1.82, behind the 82% growth'],
      ['the 2030 projection', '82 Mt', 'a 32% rise on 62 Mt'],
      ['the recycling gap', 'five times slower', 'documented recycling vs generation'],
    ] },
    { kind: 'example', title: 'Recap Illustration: the e-waste register, worked out again.', steps: [
      'Take the collected share: $0.223 \\times 62 = 13.8$ Mt - the formally recycled mass.',
      'Now, the complement: $0.777 \\times 62 = 48.2$ Mt uncollected, and the register closes: $13.8 + 48.2 = 62$.',
      'So, the baseline: growth of $82\\%$ since 2010 means $62 / 1.82 \\approx 34.1$ Mt back then.',
      'Then, the projection: $82$ Mt by 2030 is $(82 - 62) / 62 \\approx 32\\%$ up on 2022.',
      'Hence the honest line: under a quarter collected, five-times-slower recycling, and the 3-R ladder - reduce, reuse, recycle - as the response in order.',
    ], answer: '13.8 Mt collected against 48.2 Mt uncollected of the 62 Mt register; about 34.1 Mt in 2010; 82 Mt projected by 2030, +32%.' },
    { kind: 'derivation', title: 'The register\'s arithmetic, closed', statement: 'The e-waste register is four sums on one number. Closing it is the review\'s way of proving the census is arithmetic, not atmosphere.', steps: [
      { label: 'Split the generation', formula: '0.223 \\times 62 = 13.8', explanation: 'The formally collected share of the 62 Mt record is 13.8 Mt.' },
      { label: 'Take the complement', formula: '62 - 13.8 = 48.2', explanation: 'The uncollected share is the remainder, 48.2 Mt - and adding the two halves returns 62, so the register is consistent.' },
      { label: 'Walk the growth backwards', formula: '62 / 1.82 \\approx 34.1', explanation: 'An 82% rise from 2010 to 2022 implies a 2010 baseline of about 34.1 Mt.' },
      { label: 'Walk the projection forwards', formula: '62 \\times 1.32 \\approx 82', explanation: 'A 32% rise on 62 Mt lands the 2030 projection at 82 Mt - the register\'s forward arm.' },
    ], result: 'the register closes: $13.8 + 48.2 = 62$ Mt, the 2010 baseline sits near $34.1$ Mt, and the 2030 arm points at $82$ Mt - with recycling documented to rise five times slower than generation.' },
    { kind: 'para', text: 'The lesson closed on citizenship. Netiquette - the etiquette of net surfing and social media - is NCERT Class XI \'Societal Impacts\' ground, and the chapter folded in chapter 7\'s footprint recap. The active footprint is what you deliberately post. The passive footprint is what is collected about you. Data-protection instincts manage both. Accessibility belongs to the same register: the I/O census of chapter 2 that names your devices also names the assistive ones - screen readers, switches - so the divide includes ability, and design answers it. Say the three-finger summary of the whole lesson. Who is included (the divide). What the machine does to work and truth (the registers). And what it leaves behind (the waste) - an honest bill, line by line.' },
    { kind: 'formula', name: 'the divide gap in points', latex: 'G = P_{\\text{high}} - P_{\\text{low}}', note: 'percentage-point subtraction: 93 - 27 = 66 points; 84 - 4 = 80 points.' },
    { kind: 'formula', name: 'the net-jobs triangle', latex: '\\text{net} = \\text{created} - \\text{displaced}', note: 'by 2030: 170 - 92 = +78 million; churn 22%; ratio about 1.85.' },
    { kind: 'formula', name: 'the recycled mass', latex: 'M_{\\text{recycled}} = f \\times M_{\\text{generated}}', note: 'the share times the generation: 22.3% of 62 Mt = 13.8 Mt.' },

    // ---------------- 8.3 recap ----------------
    { kind: 'heading', text: 'Lesson 8.3 Again: The Whole-Machine Map and the Shelf Doorstep' },
    { kind: 'para', text: 'Seven chapters ago you met a machine you could only switch on. The third lesson put the WHOLE machine back together in one map you can redraw from memory - a map of everywhere you have been. The **whole-machine map** is the 8-stop stack, one stop per chapter, with the information processing cycle - **I-P-O-S**: input, process, output, storage - as its spine at the top. Every chapter of this book was one more stop on that loop. And every number the book pinned lives at exactly one stop. The review re-runs the map as a table because the bench will ask you to place facts at their stops cold. Cover the right-hand column and recite.' },
    { kind: 'table', caption: 'The 8-stop whole-machine map, drawn as a table: one stop per chapter, one carried witness per stop. This is the book on one page.', head: ['The stop', 'The chapter that owns it', 'The carried witness'], rows: [
      ['STOP 1 - the cycle', 'ch.1 The Computing Machine', 'I-P-O-S: input, process, output, storage'],
      ['STOP 2 - the devices', 'ch.2 Interacting with Your Computer', 'the I/O census; usability instincts; assistive devices'],
      ['STOP 3 - the bits', 'ch.3 Data Representation: a First Meeting', 'hex digit = 4 bits, two = one byte; ASCII 7-bit = 128 codes'],
      ['STOP 4 - the box', 'ch.4 Inside the Box', 'motherboard, processor, the memory hierarchy, buses, ports, the clock'],
      ['STOP 5 - the software', 'ch.5 Software Families', 'system vs application; the OS as the manager layer'],
      ['STOP 6 - the network', 'ch.6 Connecting Computers', 'the internet as a network of networks; 4 x 8 = 32 Mbps'],
      ['STOP 7 - the files', 'ch.7 Files and Your Digital Space', '8 families, 37 extensions; the 5+6 tree; the 1024 rung; 3-2-1; malware 6; entropy'],
      ['STOP 8 - the steward', 'ch.8 The Synthesis and the Doorstep', 'the habits of 8.1 + the honest register of 8.2'],
    ] },
    { kind: 'callout', tone: 'theorem', title: 'The one-stop law', text: 'Every fact in this book lives at exactly one stop of the whole-machine map, and every stop feeds at least one door of the shelf. Symbolically: 8 stops, 38 lessons, 9 doors plus the maths door - a place for every pinned number, and a next book for every curiosity. The law is what makes the map a map and not a mood board. When you can name a fact\'s stop, you own the fact. When you can name its door, you own the road onwards.' },
    { kind: 'para', text: 'The map then became concrete as the **vertical slice**: ONE photo followed from camera card to cloud. It arrives as input on a removable-storage device (chapter 2\'s ground, chapter 7\'s files). Its format and magic number are read at the extension contract (chapter 7, where PNG\'s 89 50 4E 47, JPEG\'s FF D8 FF and PDF\'s 25 50 44 46 live). Its megapixels are bits and its size is base arithmetic (chapter 3). It is opened by an application the operating system manages (chapter 5) in memory the box supplies (chapter 4). It travels at a rate in bits per second (chapter 6, where the byte-vs-bit witness 4 x 8 = 32 Mbps lives). It is shelved by the 3-2-1 discipline (chapter 7 again). And it is shared by a user who checked the link and locked the screen (chapter 8). One artefact, all eight stops - the map made walkable.' },
    { kind: 'para', text: 'And then the lesson opened the corridor: the **doorstep**, 9 named doors on the CS shelf, each labelled with the chapters that feed it. Digital Logic Design is fed by chapter 3\'s bits and bases - and it is the registry\'s next book. Computer Organization and Architecture is fed by chapter 4\'s box. Assembly and Microprocessors by chapter 4\'s processor and registers. Operating Systems by chapter 5\'s manager layer and chapter 7\'s files - it owns the file-system machinery this book kept naming and not teaching. Database Management Systems by chapter 7\'s data files. Computer Networks by chapter 6 - it owns the cloud transport the 3-2-1 offsite copy rides. Cybersecurity by chapter 7\'s protection census and 8.1 - it owns the full threat theory. Cryptography by 8.1\'s key-and-ciphertext meeting. And the AI family - Artificial Intelligence, then Machine Learning, Deep Learning, NLP, Computer Vision, Generative AI and LLMs - by 8.2\'s honest register. One maths-shelf door was named with them: Arithmetic and Number Systems owns the base-conversion theory chapter 3 only borrowed. The CS shelf itself holds 44 planned books. This book is the first of them.' },
    { kind: 'table', caption: 'The doorstep corridor, hung again: nine CS doors plus the maths door, each with its feeding chapters. The registry-order arrow runs through Digital Logic Design.', head: ['The door', 'Fed by'], rows: [
      ['Digital Logic Design', 'chapter 3\'s bits and bases - the registry\'s next book'],
      ['Computer Organization and Architecture', 'chapter 4\'s box'],
      ['Assembly and Microprocessors', 'chapter 4\'s processor and registers'],
      ['Operating Systems', 'chapter 5\'s manager layer + chapter 7\'s files'],
      ['Database Management Systems', 'chapter 7\'s data files'],
      ['Computer Networks', 'chapter 6'],
      ['Cybersecurity', 'chapter 7\'s protection census + 8.1'],
      ['Cryptography', '8.1\'s key-and-ciphertext meeting'],
      ['the AI family', '8.2\'s honest register (AI, ML, deep learning, NLP, computer vision, generative AI, LLMs)'],
      ['the maths door: Arithmetic and Number Systems', 'chapter 3\'s base-conversion theory, on the maths shelf'],
    ] },
    { kind: 'para', text: 'The reader\'s three honest paths close the lesson. The registry order walks the shelf as the library plans it - Digital Logic Design next, the hardware spine before the software arc - and it is the recommended default. The interest-led path follows curiosity: name which door each stop made you wonder about, and walk there; it is the fuel. The exam-led path is the checkpoint, and it is honest ground: school boards and banking or SSC computer-awareness papers draw most directly from THIS book - the fundamentals arc you just closed - so the exam-led reader revisits this book\'s stops, not the shelf\'s depths. Recommend the first as the default, the second as the fuel, the third as the checkpoint. All three start from the same doorstep. And the doorstep is now behind you.' },
    { kind: 'example', title: 'Recap Illustration: put each fact at its stop.', steps: [
      'Take the five facts as the bench deals them: a hex digit is 4 bits; the rate witness 4 x 8 = 32 Mbps; ASCII\'s 128 codes; the OS as the manager layer; the I-P-O-S cycle itself.',
      'Now, sort by stop: the hex digit and the ASCII codes are number-and-code ground - STOP 3, the bits.',
      'So, the rate witness is transfer ground - STOP 6, the network - and the manager layer is the software seat, STOP 5.',
      'Then, the cycle is the spine itself: STOP 1, where the book began, I-P-O-S at the top of the map.',
      'Hence the placements: STOP 3, STOP 3, STOP 6, STOP 5, STOP 1 - five facts, five stops, one law (every fact has exactly one).',
    ], answer: 'hex digit and ASCII codes at STOP 3 the bits; 32 Mbps at STOP 6 the network; the manager layer at STOP 5 the software; the cycle at STOP 1.' },
    { kind: 'formula', name: 'the book census', latex: '4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38', note: 'lessons per chapter, chapters 1 to 8 in order; the drumbeat this review closes on.' },
    { kind: 'formula', name: 'the per-capita e-waste line', latex: '\\frac{62 \\text{ Mt}}{\\sim 8 \\text{ billion}} \\approx 7.8 \\text{ kg}', note: 'the register\'s per-person price, per year.' },

    // ================================================================
    // 4. THE KEY-FAMILIES CENSUS
    // ================================================================
    { kind: 'heading', text: 'The Five Key Families' },
    { kind: 'para', text: 'A chapter is learned when its facts stop being a list and become a filing system - every toy in its own box. Chapter 8\'s facts sort into five families, and the bench deals its clues by family: hear the clue, reach for the family, quote the witness. Which box holds a megatonne? The society box. Which box holds a red flag? The security box. The security family owns the user\'s side of the war - 8.1\'s ground. The society family owns the honest bill - 8.2\'s four registers. The honesty family owns the labels that keep every bill true - the four AI limits and the estimate-labelling discipline. The synthesis family owns the map and the doors - 8.3\'s frame. And the carried family owns the witnesses this chapter re-derived instead of re-teaching: the bits, rungs, trees and censuses the earlier chapters pinned. The table below is the filing system on one page. The figure after it draws the same five families as a strip you can redraw from memory.' },
    { kind: 'table', caption: 'The key-families census: five families, one row each, with the censuses they carry and the witnesses the bench quotes. This is the chapter squeezed into its own table of contents.', head: ['The family', 'What it owns', 'The census it carries', 'The witnesses to quote'], rows: [
      ['the security family', 'the user\'s side of the war (8.1)', '5 red flags, 3 factor kinds, 4 defence rings, 5 safe habits, 5 ladder rungs', 'APWG 3,763,576 and 1,130,393; 691 years; the ~66-bit bar; 3-2-1'],
      ['the society family', 'the honest bill of the machine age (8.2)', '4 registers - divide, work, AI, e-waste; 6 milestones; the divide rows', '66 and 80 points; 170 / 92 / net 78 at 22% and 1.85; 62 Mt and 13.8 Mt'],
      ['the honesty family', 'the labels that keep the bill true', '4 AI limits + estimate-labelling + illustrative rates', 'hallucination; the training-data cutoff; the UBS estimate; the labelled rates'],
      ['the synthesis family', 'the map and the doors (8.3)', '8 stops, 9 CS doors + the maths door, 3 reader paths, 44 shelf books', 'I-P-O-S; the vertical slice; one photo, all eight stops'],
      ['the carried family', 'the witnesses the map re-derives', '8 bits and the byte; the 1024 rung; 8 families / 37 extensions; the 5+6 tree; 3-2-1; malware 6; the entropy rows', 'hex digit = 4 bits; ASCII 128; 32 Mbps; the magic numbers'],
    ] },
    { kind: 'para', text: 'Notice what the families buy you on the bench. An examiner\'s clue almost always names its family before it names its answer. A phishing count or a homoglyph domain is security ground. A percentage-point gap or a megatonne is society ground. The words \'estimate\', \'illustrative\' or \'fluent but false\' are honesty ground. \'Which stop\' and \'which door\' are synthesis ground. And any number you first met in an earlier chapter - the 1024 rung, the entropy rows, the magic numbers - is carried ground, quoted rather than re-derived. The drill is one pass, about ten seconds, and the example below runs it cold. When a clue fits no family, that itself is the finding: either you have met a fact this book never pinned, or you are reading a rumour.' },
    { kind: 'figure', caption: 'The five key families (F2): a strip map of the chapter. The security family (5 red flags, 3 factor kinds, 4 defence rings, the attack-time ladder). The society family (4 registers from the divide to the e-waste register). The honesty family (the 4 AI limits and estimate-labelling). The synthesis family (8 stops, 9 doors, 3 reader paths, 44 shelf books). And the carried family (8 bits, the 1024 rung, 8 families / 37 extensions, 3-2-1, malware 6, the entropy rows). Cover any panel with a thumb and recite its census from memory.', svg: cf8RFamSvg() },
    { kind: 'example', title: 'Recap Illustration: hear the clue, pick the family.', steps: [
      'Take the five clues as the bench deals them: a phishing count of 1,130,393 for one quarter; a divide row reading 93 versus 27; a model that cites a paper which does not exist; the question \'which stop owns the 32 Mbps witness\'; and a file named invoice.pdf.exe.',
      'Now, sort the first pair: the phishing count belongs to the security family (the APWG register, Q2 2025, up 13%), and the hidden double extension belongs there too - the trojan costume chapter 7 met and 8.1 re-armed with the show-extensions setting.',
      'So, sort the middle: 93 versus 27 is a divide row - the society family, a 66-point gap by income in 2024 - and the invented citation is a hallucination claim, which is honesty family ground.',
      'Then, sort the last pair: \'which stop owns 32 Mbps\' is a synthesis question (STOP 6, the network, chapter 6\'s byte-witness), and any witness re-derived from an earlier chapter - the 1024 rung, the entropy rows - is carried family ground by definition.',
      'Hence the drill\'s speed: five clues, five families, one pass - 1,130,393 security, 93-27 society, the citation honesty, 32 Mbps synthesis, invoice.pdf.exe security again.',
    ], answer: '1,130,393 and invoice.pdf.exe - security; 93 vs 27 - society; the invented citation - honesty (hallucination); 32 Mbps - synthesis; re-derived witnesses - carried.' },

    // ================================================================
    // 5. EXAM CORNER: THE WHOLE BOOK, HONESTLY LABELLED
    // ================================================================
    { kind: 'heading', text: 'Exam Corner: the Whole Book, Told Honestly' },
    { kind: 'para', text: 'Every unit review of this book has carried an exam corner. Every one has been honest about what it is: a map of where the ground is actually examined, written in our own words, quoting no real paper. This corner is wider than the usual one because its subject is wider - not just chapter 8 but the whole fundamentals arc you have now closed. Read it as a checklist of registers, not as a prediction of any question. Then use the stop map to revisit, not the shelf\'s depths.' },
    { kind: 'callout', tone: 'exam', title: 'Where this book\'s ground is actually examined', text: 'Banking and SSC computer-awareness papers draw on the full fundamentals arc this book just closed - hardware, the software families, networking basics, security habits and the societal impacts. And their favourite questions are exactly this book\'s carried witnesses: the two unit systems and the 1024 rung, the I-P-O-S cycle, the OS as the manager layer, the parts of the box, the 3-2-1 rule, and the census thinking this chapter added. School boards sit on the same ground. The CBSE IX-X IT curriculum names computer fundamentals, safety and societal issues explicitly. The NCERT \'Societal Impacts\' register - netiquette, the digital divide, e-waste and the AI questions - is chapter 8.2\'s direct territory. At the senior-secondary level, Cambridge 9618-style papers ask about the impact of computing on society and work in exactly this register: name the register, quote the number with its label, and read the trend honestly. All wording here is our own; we claim to quote no real paper. And every number this review has re-quoted carries the label its seat pinned - the UBS estimate stays an estimate, and the illustrative rates stay illustrative.' },
    { kind: 'para', text: 'The exam-led reader\'s revision list is therefore the book\'s own spine, not a new syllabus. Re-say the I-P-O-S cycle and the 8-stop map (they frame every other answer). Re-run the two number systems, because the 1024 rung and the 931.32 GiB witness are the most examined arithmetic in computer awareness. Re-quote the software and networking censuses. And re-run this chapter\'s three registers cold - the divide rows, the WEF triangle, the e-waste register - because societal-impacts questions are quote-shaped: they ask for the number and its honest label together. The mixed bench below is built in exactly that shape, and its last two questions ask you to close the census itself.' },

    // ================================================================
    // 6. THE BOOK, CLOSED: A RETROSPECTIVE
    // ================================================================
    { kind: 'heading', text: 'The Book, Closed: a Look Back' },
    { kind: 'para', text: 'This seat is unique on the shelf: the CS shelf\'s first book closes here, so the completion ritual runs twice - once for the chapter, as every review does, and once for the book. Think of a graduation cap. You are wearing it now. Seven chapters and thirty-seven lessons ago, the book opened with a promise: the machine from zero, explained so that a reader who could only switch a computer on would end up owning it - able to say what it is, what it is made of, what it counts with, what runs it, how it talks to other machines, where your work lives, and how you keep both the machine and yourself honest. Chapter by chapter, the promise was kept in order. \'The Computing Machine\' named the cycle every later chapter walked. \'Interacting with Your Computer\' named the devices and the usability instincts. \'Data Representation: a First Meeting\' went deepest - nine lessons - because bits, bases and codes carry everything else. \'Inside the Box\' opened the hardware. \'Software Families\' named the manager layer. \'Connecting Computers\' joined the machines. \'Files and Your Digital Space\' gave your work a home and a defence. And \'The Synthesis and the Doorstep\' - this chapter - put it all back together and pointed at the shelf.' },
    { kind: 'para', text: 'Say the census as a drumbeat, because that is how the engine pinned it and how the bench will ask it: 8 chapters, 38 written lessons - chapter 1 four, chapter 2 four, chapter 3 nine, chapter 4 five, chapter 5 four, chapter 6 four, chapter 7 four, chapter 8 four, so the column reads $4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38$. Chapter 3 is the high rung at nine lessons. Chapter 4 is the runner-up at five. Six of the eight chapters shipped exactly four - this chapter among them, as $3$ content lessons plus this review. The running totals climb 4, 8, 17, 22, 26, 30, 34, 38; the census strip in the bench\'s last question draws them as bricks. And one carried witness per chapter is enough to relight each one. That is the table below\'s whole job: cover the right column, read the title, and say the witness before you look.' },
    { kind: 'table', caption: 'The book census, closed: 8 chapters, 38 written lessons, one carried witness per chapter. The titles are verbatim; the witness column is the one-fact-per-chapter roll call the bench quotes.', head: ['The chapter', 'The title, verbatim', 'Lessons', 'The carried witness'], rows: [
      ['ch.1', 'The Computing Machine', '4', 'the I-P-O-S cycle: input, process, output, storage'],
      ['ch.2', 'Interacting with Your Computer', '4', 'the I/O census - the devices, usability, the assistive ones'],
      ['ch.3', 'Data Representation: a First Meeting', '9', 'hex digit = 4 bits; ASCII 7-bit = 128 codes'],
      ['ch.4', 'Inside the Box', '5', 'the memory hierarchy, motherboard to buses, ports, the clock'],
      ['ch.5', 'Software Families', '4', 'the OS as the manager layer between you and the hardware'],
      ['ch.6', 'Connecting Computers', '4', 'the 32 Mbps byte-witness: 4 x 8 = 32'],
      ['ch.7', 'Files and Your Digital Space', '4', '8 families / 37 extensions + the magic numbers'],
      ['ch.8', 'The Synthesis and the Doorstep', '4', 'the 8-stop map + the 9 doors (this review is its fourth seat)'],
    ] },
    { kind: 'example', title: 'Recap Illustration: the book census, checked rung by rung.', steps: [
      'Take the ladder a chapter at a time: chapter 1 ships 4 lessons, chapter 2 ships 4, and chapter 3 - the data-representation meeting - ships 9, the deepest dive in the book.',
      'Now, the middle: chapter 4 ships 5 lessons inside the box, and chapters 5, 6 and 7 ship 4 apiece - software families, connecting computers, files and your digital space.',
      'So, this chapter: 3 content lessons plus this review, 4 seats - the eighth chapter of four, and the book\'s last.',
      'Then, total the column: $4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38$ written lessons, and the running totals read 4, 8, 17, 22, 26, 30, 34, 38.',
      'Hence the ladder and its totals together: 4, 4, 9, 5, 4, 4, 4, 4 per chapter, running 4, 8, 17, 22, 26, 30, 34, 38 - the book closes at thirty-eight.',
    ], answer: 'chapters 1-8 ship 4, 4, 9, 5, 4, 4, 4, 4 lessons - 38 in all; running totals 4, 8, 17, 22, 26, 30, 34, 38.' },
    { kind: 'callout', tone: 'insight', title: 'What the book promised, and what it delivered', text: 'The promise was the machine from zero, and the delivery is checkable. You can now trace one photo from camera card to cloud and name every chapter it crosses - the map made walkable. You can price a file in two honest unit systems. You can sniff its magic number whatever its label claims. You can place every fact at one of eight stops, and name the shelf door each stop feeds. What the book deliberately did NOT deliver is equally part of the design. It named the file-system machinery and left it to \'Operating Systems\'. It named the cloud transport and left it to \'Computer Networks\'. It named the full threat theory and left it to \'Cybersecurity\'. It met the cipher and left \'Cryptography\' to do the work. A first book that tried to teach everything would teach nothing well. This one built the doorstep instead - and the doorstep is load-bearing.' },
    { kind: 'para', text: 'Close the book honestly, then, the way it opened: with a claim you can check. It claimed the machine becomes yours when you can name its parts AND its habits - the stops and the stewardship together. And it staked that claim on numbers that survive re-derivation: every census in these thirty-eight lessons was engine-pinned before its prose was written, and this review has re-run the newest of them cold. The ladder below is the whole book on one page: eight rungs, one carried witness each, the I-P-O-S spine above and the drumbeat $4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38$ below. It is the last figure of the book by design. If you can redraw it from memory, the book is yours. If you cannot, the rung that fails you is tonight\'s reading - and it is never more than one chapter away.' },
    { kind: 'figure', caption: 'The book in one map (F3, the closing figure): the eight chapters as a ladder of rungs - The Computing Machine (4 lessons), Interacting with Your Computer (4), Data Representation: a First Meeting (9), Inside the Box (5), Software Families (4), Connecting Computers (4), Files and Your Digital Space (4), and The Synthesis and the Doorstep (4). Each rung carries its verbatim title, its lesson count, its running total and one carried witness. The I-P-O-S spine sits above, and the census strip 4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38 written lessons sits below. The CS shelf keeps 44 planned books; this is the first of them, and the next door in registry order is Digital Logic Design.', svg: cf8RBookSvg() },

    // ================================================================
    // 7. THE REVIEW RITUAL, AS A PROCEDURE
    // ================================================================
    { kind: 'heading', text: 'The Review Ritual, as a Recipe' },
    { kind: 'para', text: 'Every unit review of this book has ended the same way. Now that the book itself ends, say the ritual once as a procedure - the five moves you would run on any chapter of any book on this shelf, written as the pseudocode this course has used for procedures since chapter 1. It is like the bedtime routine: same steps, every night, nothing forgotten. Run it tonight on chapter 8. Run it next month on chapter 3 (the nine-lesson rung most worth re-climbing). And run it whenever a new book closes. The ritual is the book\'s parting gift, and it fits in one breath.' },
    { kind: 'algorithm', title: 'The completion-review ritual (run it on any chapter you close)', lines: [
      { code: 'REDRAW the one map from memory - panels, arrows, spine', note: 'the chapter map first: if the frame will not redraw, the facts have nothing to hang on.' },
      { code: 'RE-SAY every census as a roll call, right columns covered', note: 'the censuses are the chapter\'s skeleton: flags, factors, rings, registers, stops, doors.' },
      { code: 'RE-DERIVE the arithmetic witnesses, pencil only', note: 'the ladder cells, the divide gaps, the register splits - re-derived, never re-memorised.' },
      { code: 'LABEL every estimate and illustrative rate as what it is', note: 'the honesty census: a number without its label is the rumour this book taught you not to quote.' },
      { code: 'PLACE every fact at its stop; every curiosity at its door', note: 'the synthesis test: name the stop that owns it and the shelf door it feeds.' },
      { code: 'SIT the mixed bench cold, then sleep on the failures', note: 'fifteen questions, pencil only; every miss names tonight\'s reading, one section away.' },
    ], note: 'The ritual terminates because each move either passes or names a section to reopen; six moves, one pass, one chapter closed.' },

    // ================================================================
    // 8. THE MIXED BENCH: FIFTEEN QUESTIONS
    // ================================================================
    { kind: 'heading', text: 'The Mixed Bench: Fifteen Questions' },
    { kind: 'para', text: 'The bench is the review\'s proof of work, and this one is the book\'s last: fifteen questions spanning all three lessons and, at the end, the whole book - censuses re-said, witnesses re-derived, limits spotted, facts placed at stops, curiosities matched to doors - graded in four sets from L1 to L4. Four of them are honest exam-style asks in the registers the corner above maps, and three deliberately cross chapter borders, because the closing review\'s job is to make the whole book fire at once. Work them with a pencil and no notes. Take a breath first - this is the last bench of the book. Every solution is written the way the examination hall wants it, one move per line. And every number was engine-pinned before its question was phrased - the rates are labelled illustrative, the user figure is labelled an estimate, and the honesty is the point.' },
    { kind: 'exercises', title: 'Exercises 8.R - the mixed bench across the chapter and the book', sets: [
      { level: 'L1', questions: [
        { q: 'A message arrives claiming to be your bank. The From line carries a different domain than every link inside. It opens \'Dear Customer\'. It warns the account closes in 24 hours. And the link\'s domain reads payrnent-portal - the r-n pair doing m\'s work. Name the red-flag census in full, then say which flags this message trips, and the safe habit that answers it.', solution: [
          'Recall the census as a roll call: sender mismatch, urgency pressure, generic greeting, unexpected link or attachment, lookalike domain - five flags in all.',
          'Now, read the message against it: the From line disagrees with the links - sender mismatch. The 24-hour deadline - urgency pressure. \'Dear Customer\' where a bank knows your name - generic greeting.',
          'So, the link was never ordered and its domain is a homoglyph: unexpected link, and lookalike domain - with the r-n pair wearing m\'s costume exactly as the modern-into-modem witness draws it.',
          'Hence the count and the answer: five of five flags tripped. The safe habit that answers is the fifth - verify the sender out-of-band, opening the bank\'s own app or site directly, never the message\'s link.',
        ], answer: 'all five flags tripped - sender mismatch, urgency pressure, generic greeting, unexpected link, lookalike domain; verify out-of-band.' },
        { q: 'Say the 2025 and the 2024 internet-use rows from the divide register. Then work out both examination-favourite gaps: internet use by income in 2024, and 5G access by income in 2025. Which gap is wider, and what does that say about how the divide moves?', solution: [
          'Recall the rows: in 2025 about 6 billion people are online and 2.2 billion remain offline. A year earlier, 2024, the count read 5.5 billion online (68%) against 2.6 billion offline.',
          'Now, the first gap: 2024 internet use ran 93% in high-income countries against 27% in low-income ones, so $93 - 27 = 66$ percentage points.',
          'So, the second gap: 2025 5G access ran 84% against 4%, so $84 - 4 = 80$ percentage points.',
          'Hence the full row set and the verdict: 2025 reads 6B online and 2.2B offline, and 2024 read 5.5B against 2.6B. The gaps are 66 points for internet use and 80 for 5G. The wider 80 says the frontier moved, so the divide moved with it - from connection to quality: the meaningful-connectivity ground.',
        ], answer: '2025: 6B online / 2.2B offline; 2024: 5.5B / 2.6B; gaps 66 points (internet use) and 80 points (5G) - the 80-point 5G gap is wider.' },
        { q: 'Climb the AI milestone ladder again: the six dated rungs from 1950 to 2022, and the four pinned gaps (1950 to 1956, 1966 to 1997, 1997 to 2017, 2017 to 2022). Which rung carried the coinage of the very term, and what does the launch rung\'s user figure actually claim?', solution: [
          'Climb the ladder: 1950, Turing\'s \'Computing Machinery and Intelligence\'; 1956, the Dartmouth workshop; 1966, ELIZA; 1997, Deep Blue beats Kasparov; June 2017, \'Attention Is All You Need\' names the Transformer; 30 November 2022, ChatGPT launches.',
          'Now, the gaps as arithmetic: $1956 - 1950 = 6$ years, $1997 - 1966 = 31$ years, $2017 - 1997 = 20$ years and $2022 - 2017 = 5$ years.',
          'So, the coinage: the 1956 Dartmouth workshop coined the term artificial intelligence - the ladder\'s second rung.',
          'Hence the whole ladder in one line - 1950, 1956, 1966, 1997, 2017, 2022, with gaps 6, 31, 20 and 5. And the launch rung\'s claim: roughly 100 million users within two months, which is a UBS estimate, labelled as such, never a census.',
        ], answer: '1950 / 1956 / 1966 / 1997 / 2017 / 2022; gaps 6, 31, 20 and 5 years; Dartmouth 1956 coined the term; the 100-million figure is a labelled UBS estimate.' },
        { q: 'Put each fact at its stop of the whole-machine map, and name the chapter that owns it: (a) the I-P-O-S cycle; (b) a hex digit is 4 bits; (c) the OS as the manager layer; (d) the byte-vs-bit witness 4 x 8 = 32 Mbps; (e) the 3-2-1 backup rule.', solution: [
          'Sort by the map\'s own order: the cycle is the spine the whole map hangs on - STOP 1, chapter 1, where the book began.',
          'Now, the number facts: a hex digit is 4 bits is representation ground - STOP 3, chapter 3 - and the manager layer is the software seat - STOP 5, chapter 5.',
          'So, the transfer and stewardship facts: the rate witness is transfer ground - STOP 6, chapter 6 - and the backup rule is the files-and-stewardship seat - STOP 7, chapter 7.',
          'Hence the placements in map order: STOP 1 (the cycle), STOP 3 (the hex digit), STOP 5 (the manager layer), STOP 6 (the 32 Mbps rate witness), STOP 7 (the backup rule) - five facts, five stops, one per fact by the one-stop law.',
        ], answer: 'STOP 1 the cycle; STOP 3 the hex digit; STOP 5 the manager layer; STOP 6 the 32 Mbps witness; STOP 7 the 3-2-1 rule.' },
        { q: 'The APWG register reads 963,994, 877,536, 932,923 and 989,123 for the four quarters of 2024, then 1,003,924 for Q1 2025 and 1,130,393 for Q2 2025. Add up the year, name the largest 2024 quarter, and price the Q2 2025 rise over Q1 2025.', solution: [
          'Add the year in pairs, the way the engine does: $963{,}994 + 877{,}536 = 1{,}841{,}530$, and $932{,}923 + 989{,}123 = 1{,}922{,}046$.',
          'Now, the year itself: $1{,}841{,}530 + 1{,}922{,}046 = 3{,}763{,}576$ attacks across 2024 - every quarter below the million line.',
          'So, the largest quarter of 2024 is Q4, at 989,123 - the year\'s high-water mark, and still below one million.',
          'Hence the register in one line: 3,763,576 attacks across 2024, Q4 the largest quarter at 989,123, and Q2 2025 standing at 1,130,393 - up 13% on Q1 2025\'s 1,003,924, past the million line at last.',
        ], answer: '3,763,576 attacks in 2024; Q4 the largest at 989,123; Q2 2025 = 1,130,393, up 13% on Q1 2025 (1,003,924).' },
      ] },
      { level: 'L2', questions: [
        { q: '(Re-derivation) From the spaces alone, work out two cells of the attack-time ladder: the 4-digit PIN at 10 guesses per second, and the 8-character full-mix password at a billion guesses per second. Then say what the same 8-character space costs at a trillion guesses per second, and why the ladder labels every rate illustrative.', solution: [
          'Take the PIN cell: the space is $10^4 = 10{,}000$, expectation halves it, and $5{,}000$ guesses at $10$ per second is $500$ s.',
          'Now, the 8-character full-mix cell: the space is $62^8 = 218{,}340{,}105{,}584{,}896$; halve it and divide by $10^9$ for $109{,}170$ seconds.',
          'So, the hours: $109{,}170 / 3600 = 30.3$ hours - a day and a bit at a billion per second.',
          'Then, the trillion-rate cell: the same halved space over $10^{12}$ is about $109$ seconds flat.',
          'Hence the three cells in one line: 500 s (which is 8.3 minutes) for the PIN; 109,170 s = 30.3 hours for the 8-char full-mix at a billion per second; 109 s at a trillion - every rate illustrative, and expectation always half the space.',
        ], answer: 'the PIN falls in 500 s = 8.3 minutes; the 8-char full-mix in 109,170 s = 30.3 hours at a billion per second, and 109 s at a trillion - illustrative rates.', figures: [
          { caption: 'The attack-time ladder drawn again for this solution: five rungs placed by log10 of their seconds - the PIN at 500 s, the 8-char mix at 30.3 hours and 109 s, 16 lowercase at 691 years and 16 full-mix at 755 million years - each at its pinned illustrative rate.', svg: cf8RLadderSvg() },
        ] },
        { q: '(Re-derivation) The 2022 e-waste register reads: 62 Mt generated, 22.3% formally collected and recycled, 7.8 kg per person per year, generation up 82% from 2010, and 82 Mt projected by 2030. Work out the collected mass, the uncollected mass, the 2010 baseline and the 2030 rise percentage - then close the register.', solution: [
          'Take the collected mass: $0.223 \\times 62 = 13.8$ Mt formally collected and recycled.',
          'Now, the complement: $0.777 \\times 62 = 48.2$ Mt uncollected - and the register closes: $13.8 + 48.2 = 62$ Mt.',
          'So, the baseline behind the 82% growth: $62 / 1.82 \\approx 34.1$ Mt generated back in 2010.',
          'Then, the projection: $(82 - 62) / 62 \\approx 32\\%$, so 82 Mt by 2030 is a 32% rise on 2022.',
          'Hence the register in one line: 62 Mt generated in 2022, 13.8 Mt (22.3%) collected, 48.2 Mt uncollected, about 34.1 Mt back in 2010, and 82 Mt projected by 2030 - a 32% rise, with documented recycling five times slower.',
        ], answer: '13.8 Mt collected (22.3%), 48.2 Mt uncollected, and 13.8 + 48.2 = 62; the 2010 baseline about 34.1 Mt; 82 Mt by 2030 = +32% on 62.', figures: [
          { caption: 'The e-waste register worked out for this solution: the 62 Mt bar split into 13.8 Mt collected (22.3%) and 48.2 Mt uncollected, with the 34.1 Mt 2010 baseline and the 82 Mt 2030 projection as chips beside it.', svg: cf8REWasteSvg() },
        ] },
        { q: '(Re-derivation) An offline attacker runs at a trillion guesses per second for a full year of 365.25 days. Work out the password strength in bits that holds the line against exactly that effort. Then place the pinned entropy rows against your bar: which rows fall and which clear?', solution: [
          'Count the year: $365.25 \\times 86{,}400 = 31{,}557{,}600$ seconds.',
          'Now, the guesses a year buys: $10^{12} \\times 31{,}557{,}600 \\approx 3.16 \\times 10^{19}$; expectation doubles the space, so the bar sits at about $6.31 \\times 10^{19}$.',
          'So, price it in bits: $\\log_2 6.31 \\times 10^{19} \\approx 65.8$, pinned honestly as the ~66-bit bar.',
          'Then, the rows against it: 47.63 (8 full-mix) and 56.41 (12 lowercase) fall below; 71.45 (12 full-mix), 75.21 (16 lowercase), 94.01 (20 lowercase) and 95.27 (16 full-mix) clear it.',
          'Hence the bar and its verdicts in one line: about 66 bits - 47.63 and 56.41 fall below it, 71.45, 75.21, 94.01 and 95.27 clear it, and 16 lowercase at 75.21 is the cheapest clear.',
        ], answer: 'the ~66-bit bar; falling rows 47.63 and 56.41 bits; clearing rows 71.45, 75.21, 94.01 and 95.27 bits - 16 lowercase at 75.21 is the cheapest clear.', figures: [
          { caption: 'The 66-bit bar grid for this solution: the six pinned entropy rows drawn as bars on a 40-to-100-bit scale, against the bar an offline year at a trillion guesses per second cannot cross. 47.63 and 56.41 fall; 71.45 through 95.27 clear.', svg: cf8RBarSvg() },
        ] },
        { q: '(Cross-chapter) One photo from the vertical slice measures 12 megapixels at 3 bytes per pixel (RGB). Price it at the bits stop (chapter 3: the byte count, then both unit systems), then at the network stop (chapter 6: the rate witness 4 x 8 = 32 Mbps). How long does the upload take, and which chapters did the arithmetic just cross?', solution: [
          'Take the bits stop first: $12{,}000{,}000$ pixels at $3$ bytes each is $36{,}000{,}000$ bytes.',
          'Now, name the size both ways, chapter 7\'s two unit systems carried in: $36{,}000{,}000 / 10^6 = 36$ MB decimal, and $36{,}000{,}000 / 1{,}048{,}576 = 34.33$ MiB binary.',
          'So, the network stop: the rate witness says $4 \\times 8 = 32$ Mbps is $4$ MB per second - the byte-vs-bit conversion chapter 6 pinned.',
          'Then, the upload: $36 / 4 = 9$ seconds at that rate.',
          'Hence the crossing: the size arithmetic is chapter 3\'s (with chapter 7\'s two honest unit systems) and the rate arithmetic is chapter 6\'s - one photo, two stops, 36,000,000 bytes = 36 MB = 34.33 MiB, uploading in 9 seconds at the 32 Mbps witness\'s 4 MB per second.',
        ], answer: '36,000,000 bytes = 36 MB = 34.33 MiB; at 4 MB per second (32 Mbps) the upload takes 9 seconds - chapters 3 and 6 crossed, with chapter 7\'s units carried.', figures: [
          { caption: 'The photo priced at two stops for this solution: the bits stop prices 12 megapixels at 3 bytes per pixel as 36,000,000 bytes = 36 MB = 34.33 MiB. The network stop prices the upload at 4 MB per second (the 32 Mbps witness) = 9 seconds.', svg: cf8RJourneySvg() },
        ] },
      ] },
      { level: 'L3', questions: [
        { q: '(Exam-style) The WEF Future of Jobs Report 2025 expects, by 2030: 170 million jobs created (14% of today\'s employment) and 92 million displaced (8%). Work out the net change, the churn share, and the creation-to-displacement ratio. Then quote the three skill-side percentages the register is pinned on (core skills changing, upskilling planned, AI transforming business).', solution: [
          'Take the triangle: $170 - 92 = 78$, so a net gain of 78 million jobs by 2030.',
          'Now, the churn: $14\\% + 8\\% = 22\\%$ of today\'s jobs are created-and-displaced churn.',
          'So, the ratio: $170 / 92 = 1.85$ to two places - creation outpaces displacement by nearly double.',
          'Then, the skill side the register pins: nearly 40% of core skills change by 2030, 77% of employers plan upskilling, and 86% expect AI and information-processing technologies to transform their business.',
          'Hence the register in one line: 170 million created, 92 million displaced, net +78 million by 2030, churn 22%, ratio about 1.85 - with 40% of core skills changing, 77% upskilling and 86% expecting AI transformation.',
        ], answer: 'net +78 million by 2030; churn 22%; ratio about 1.85; skill side: 40% of core skills changing, 77% planning upskilling, 86% expecting AI transformation.' },
        { q: '(Exam-style) Name the chapter\'s four AI limits. Then say which limit each of these claims trips: (a) a chatbot cites a 2019 paper that does not exist; (b) a model asked about this week\'s news answers from a 2023 boundary; (c) a hiring tool trained on ten years of skewed records ranks one group below another.', solution: [
          'Recall the census first: hallucination, training-data cutoff, bias inherited from data, no guaranteed understanding - four limits, the chapter\'s own checklist.',
          'Now, (a): a fluent citation that does not exist is hallucination - confidence in the prose is not evidence in the world.',
          'So, (b): answering this week\'s question from a 2023 boundary is the training-data cutoff - the world moved on after training stopped.',
          'Then, (c): skewed history in, skewed ranking out is bias inherited from data - the hiring-tool case the chapter named.',
          'Hence the drill\'s verdict: (a) hallucination, (b) training-data cutoff, (c) bias inherited from data - and the fourth limit, no guaranteed understanding, is the standing label underneath all three.',
        ], answer: 'the four limits: hallucination, training-data cutoff, bias inherited from data, no guaranteed understanding; (a) hallucination, (b) training-data cutoff, (c) bias inherited from data.' },
        { q: '(Exam-style) For each curiosity, name the shelf door it opens and the chapters that feed it: (a) how does the system actually store my file tree on the disc; (b) how does a cipher turn plaintext into ciphertext; (c) how does a model like the one launched in 2022 actually learn.', solution: [
          'Take (a): file-storage machinery is the ground this book kept naming and not teaching - the Operating Systems door, fed by chapter 5\'s manager layer and chapter 7\'s files.',
          'Now, (b): ciphers and keys are the Cryptography door, fed by 8.1\'s key-and-ciphertext meeting, with chapter 7\'s encryption vocabulary carried in.',
          'So, (c): how models learn is the AI family door - Artificial Intelligence first, then Machine Learning and its kin - fed by 8.2\'s honest register.',
          'Then, recall the corridor\'s shape: 9 CS doors plus the maths door, and the registry order points at Digital Logic Design as the next book.',
          'Hence the three placements: (a) the Operating Systems door, fed by chapters 5 and 7; (b) the Cryptography door, fed by 8.1 and chapter 7; (c) the AI family door, fed by 8.2 - three doors of the corridor\'s 9 plus the maths door.',
        ], answer: '(a) the Operating Systems door, fed by chapters 5 and 7; (b) the Cryptography door, fed by 8.1 and chapter 7; (c) the AI family door, fed by 8.2.' },
        { q: 'Walk the vertical slice properly: one photo from camera card to cloud. Name all eight stops it crosses in order, the chapter that owns each, and the witnesses it meets on the way. Name at least the magic-number layer and the rate layer.', solution: [
          'Start at the arrival: the photo enters as input on a removable-storage device - STOP 2, chapter 2\'s I/O census - under the spine that began it all, STOP 1\'s I-P-O-S cycle.',
          'Now, its bytes are read at the extension contract - STOP 7, chapter 7: the format families and the magic numbers, where PNG opens 89 50 4E 47 and JPEG opens FF D8 FF.',
          'So, its megapixels are bits and its sizes are base arithmetic - STOP 3, chapter 3; it is opened by an application the operating system manages - STOP 5, chapter 5 - in memory the box supplies - STOP 4, chapter 4.',
          'Then, it travels at a rate in bits per second - STOP 6, chapter 6, the 32 Mbps witness - and it is shared by a user who checked the link and locked the screen: STOP 8, chapter 8, the steward.',
          'Hence the full walk, STOP 1 to STOP 8: the cycle (STOP 1), the input devices (STOP 2), the bits (STOP 3), the box (STOP 4), the software (STOP 5), the network (STOP 6), the files (STOP 7), the steward (STOP 8) - one artefact, eight stops, meeting the 89 50 4E 47 and 32 Mbps witnesses on the way.',
        ], answer: 'STOP 1 the cycle, STOP 2 the devices, STOP 3 the bits, STOP 4 the box, STOP 5 the software, STOP 6 the network (32 Mbps), STOP 7 the files (PNG 89 50 4E 47), STOP 8 the steward.' },
      ] },
      { level: 'L4', questions: [
        { q: '(Exam-style, cross-chapter) A user adopts the passphrase policy this book argued for: twenty lowercase letters, unique per site, held in a password manager, with 2FA on the accounts that matter. (a) Price the passphrase in bits by the entropy law. (b) Place it against the ~66-bit bar. (c) Say which rung of the attack-time ladder it owns at a trillion guesses per second, illustrative rate. (d) If the password still leaks, name the rule that answers ransomware and the factor census that answers phishers.', solution: [
          'Take (a) by the law: $E = L \\log_2 N$, so twenty lowercase letters give $20 \\times \\log_2 26 = 94.01$ bits - the second-strongest row of the pinned ladder.',
          'Now, (b): the bar sits at about 66 bits, and 94.01 clears it by a wide margin - one breath short of the 16-full-mix top row at 95.27.',
          'So, (c): at the illustrative trillion-per-second rate, half of $26^{20}$ is about 316 million years of 365.25-day years - a rung far beyond the 691-year 16-lowercase cell and one short of the 755-million-year 16-full-mix rung.',
          'Then, (d): if the password still leaks, the ransomware answer is the carried 3-2-1 rule - 3 copies on 2 media kinds with 1 offsite - and the phisher\'s answer is the second factor, drawn from the census of 3 kinds (knowledge, possession, inherence) and taken from a DIFFERENT kind than the password.',
          'Hence the policy in one line: 94.01 bits for the 20 lowercase letters, clearing the ~66-bit bar, owning a rung near 316 million years at the illustrative 10¹²-per-second rate - with 3-2-1 the resilience and 2FA the second lock.',
        ], answer: '94.01 bits, well past the ~66-bit bar; about 316 million years at 10¹² guesses per second (illustrative); 3-2-1 answers ransomware, and 2FA pairs the password with a factor from knowledge, possession or inherence - a different kind.' },
        { q: '(Cross-chapter) Close the book\'s census: give the lesson count per chapter, chapters 1 to 8 in order, and the total. Say which two chapters break the run of four. And name one carried witness for chapter 3, chapter 6 and chapter 7 from the census table.', solution: [
          'Recall the drumbeat chapter by chapter: 4, 4, 9, 5, 4, 4, 4, 4 - chapter 1 four, chapter 2 four, chapter 3 nine, chapter 4 five, chapters 5 through 8 four each.',
          'Now, the total: $4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38$ written lessons across 8 chapters.',
          'So, the run-breakers: chapter 3 with 9 lessons (the data-representation deep dive) and chapter 4 with 5 (inside the box) - every other chapter shipped exactly four.',
          'Then, the witnesses: chapter 3 carries hex digit = 4 bits and ASCII\'s 128 codes; chapter 6 carries the byte-vs-bit witness 4 x 8 = 32 Mbps; chapter 7 carries the 8 families / 37 extensions census with the magic numbers.',
          'Hence the census closes: 4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38 written lessons in 8 chapters - chapter 3 the 9-lesson high carrying hex 4 bits and ASCII 128, chapter 4 at 5, chapter 6 the 32 Mbps witness, chapter 7 the 37 extensions.',
        ], answer: 'chapters 1-8 ship 4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 = 38 lessons; chapter 3 (9 lessons) and chapter 4 (5) break the run; witnesses: hex 4 bits + ASCII 128 (ch 3), 32 Mbps (ch 6), 37 extensions (ch 7).', figures: [
          { caption: 'The book-census verification strip for this solution: eight bricks labelled chapter 1 to chapter 8 carrying 4, 4, 9, 5, 4, 4, 4 and 4 lessons, with the running totals 4, 8, 17, 22, 26, 30, 34 and 38, closing at 38 written lessons.', svg: cf8RCensusSvg() },
        ] },
      ] },
    ] },

    // ================================================================
    // 9. THE VOCABULARY HARVEST
    // ================================================================
    { kind: 'heading', text: 'The Word Harvest' },
    { kind: 'para', text: 'The chapter\'s terms, one line each - the ten the three lessons built and this review re-shelved into the glossary. Cover the right column and read the left as a roll call; any silence names the lesson to reopen. Six of the ten are new this chapter and four are the book\'s oldest friends said one last time. That is the right proportion for a closing review: the new words of the steward, judged against the machine\'s whole map.' },
    { kind: 'terms', items: [
      { term: 'phishing', def: 'social engineering delivered as a trustworthy-looking message - an attack on the human, not the machine; the APWG register counted 3,763,576 attacks across 2024.' },
      { term: 'social engineering', def: 'hacking the human rather than the machine: persuasion dressed as authority, urgency or familiarity, answered by the five-flag census and out-of-band verification.' },
      { term: 'two-factor authentication', def: 'pairing a password with a factor from a SECOND kind - knowledge, possession or inherence - so a stolen password alone no longer opens the door.' },
      { term: 'digital divide', def: 'the gap in access to computing and, just as much, the gap in the quality of access: 6 billion online against 2.2 billion offline in 2025, with 66- and 80-point gaps by income.' },
      { term: 'meaningful connectivity', def: 'the ITU frame for access that actually works: speed, reliability, affordability and skills - the divide measured as quality, not just connection.' },
      { term: 'hallucination', def: 'a fluent but false AI output - a citation that does not exist, delivered without hesitation; the first of the chapter\'s four AI limits.' },
      { term: 'e-waste', def: 'discarded electrical and electronic equipment; the 2022 register reads 62 Mt generated, 7.8 kg per person, 22.3% = 13.8 Mt formally collected.' },
      { term: 'whole-machine map', def: 'the 8-stop stack of this book, one stop per chapter, with the information processing cycle as its spine - every pinned number lives at exactly one stop.' },
      { term: 'doorstep', def: 'the shelf corridor this book feeds: 9 CS doors - from Digital Logic Design to the AI family - plus the maths door chapter 3 borrowed from.' },
      { term: 'I-P-O-S', def: 'the information processing cycle - input, process, output, storage - the four-stage spine of the map and the book\'s first and last word.' },
    ] },

    // ================================================================
    // 10. CHECK YOURSELF
    // ================================================================
    { kind: 'heading', text: 'Check Yourself' },
    { kind: 'para', text: 'Five questions: one per lesson, and two across the book\'s own census. Cover the options, commit to an answer, and only then read the explanation - because each one says why every wrong option fails. This is the last quiz of the CS shelf\'s first book. Make the key yours rather than the marks. Then close the book with a smile.' },
    { kind: 'quiz', items: [
      { q: 'The APWG phishing register crossed a line in 2025. Which quarter does the review quote for that crossing, and at what count?', options: ['Q4 2024, at 989,123 - the largest quarter of 2024', 'Q2 2025, at 1,130,393 - up 13% on Q1 2025', 'the 2024 year as a whole, 3,763,576 attacks', 'Q1 2025, at 1,003,924 - the first quarter past a million'], answer: 1, explain: 'The keyed option is the Q2 2025 quarter: 1,130,393 attacks, up 13% on Q1 2025 - the quarter the review keeps quoting because it confirms the crossing. Option 0 quotes Q4 2024, the largest quarter of 2024, but every 2024 quarter stayed below one million, so it cannot be the crossing. Option 2 quotes the 2024 YEAR in total, 3,763,576 - the annual register, not a quarter, and not the crossing. Option 3 names the genuine first-past-the-line quarter, Q1 2025 at 1,003,924, but the question asks for the quarter the review quotes for the crossing\'s confirmation, which is the larger quarter that followed. Say the shape, not just the number: four quarters below the line, then two above it.' },
      { q: 'Of the record 62 Mt of e-waste generated in 2022, how much was formally collected and recycled?', options: ['48.2 Mt - the uncollected share', '34.1 Mt - the 2010 baseline', '7.8 kg - the per-person line', '13.8 Mt - 22.3% of the register'], answer: 3, explain: 'The formally collected and recycled mass is 22.3% of 62 Mt, which is 13.8 Mt - the keyed option. Option 0 quotes the uncollected complement, 48.2 Mt (77.7%): the part that never reached formal recycling, which is the register\'s warning, not its collection. Option 1 quotes the implied 2010 baseline, about 34.1 Mt, which is a different year\'s generation behind the 82% growth, not a share of 2022. Option 2 quotes the per-capita line, 7.8 kg per person per year - a rate, not a mass. The register closes on the keyed value: 13.8 + 48.2 = 62, and documented recycling still rises five times slower than generation.' },
      { q: 'Sixteen lowercase letters, attacked offline at a trillion guesses per second (an illustrative rate), hold out for about how long?', options: ['500 s', '30.3 hours', '109 seconds', '755 million years', '691 years'], answer: 4, explain: 'The keyed option is 691 years: half of the 26¹⁶ space (about 4.36 x 10²² possibilities) at 10¹² guesses per second, counted in 365.25-day years. Option 0 is the 4-digit PIN\'s cell - a 10,000-space at 10 guesses per second, about 8.3 minutes, which is why a PIN is never a password. Option 1 is the 8-character full-mix cell at a billion per second (half of 62⁸ is 109,170 seconds). Option 2 is the SAME 8-character cell at the trillion rate - the lesson being that the same password lives in two worlds, throttled online and naked offline. Option 3 is the 16 FULL-MIX rung (about 4.77 x 10²⁸ possibilities), which clears into hundreds of millions of years. Length is the only rung that buys years, and the rates stay labelled illustrative.' },
      { q: 'At which stop of the whole-machine map does the byte-vs-bit rate witness 4 x 8 = 32 Mbps live?', options: ['STOP 6, the network stop (chapter 6)', 'STOP 3, the bits stop (chapter 3)', 'STOP 7, the files stop (chapter 7)', 'STOP 1, the cycle stop (chapter 1)'], answer: 0, explain: 'The rate witness belongs to STOP 6, the network stop: bits-per-second is transfer ground, and chapter 6 owns the byte-vs-bit conversion - 4 MB per second is 4 x 8 = 32 Mbps. Option 1 names STOP 3, the bits stop, which owns representation facts such as hex digit = 4 bits and ASCII\'s 128 codes - numbers about meaning, not motion. Option 2 names STOP 7, the files stop, which owns the format families, the tree and the 3-2-1 rule - storage and stewardship, not transfer. Option 3 names STOP 1, the cycle stop, which owns the I-P-O-S spine itself - the frame everything hangs on, not a rate. The one-stop law makes the placement unique: every fact lives at exactly one stop.' },
      { q: 'How many written lessons close this book?', options: ['32 - eight chapters of four each', '44 - the shelf\'s planned book count', '38 - the drumbeat 4+4+9+5+4+4+4+4', '34 - the running total after chapter 7'], answer: 2, explain: 'The keyed option is 38: the drumbeat reads 4 + 4 + 9 + 5 + 4 + 4 + 4 + 4, because chapter 3 shipped nine lessons and chapter 4 five, while the other six chapters shipped four each. Option 0 assumes four everywhere and forgets the two rung-breakers - the nine-lesson data-representation dive and the five-lesson box. Option 1 quotes 44, which is the CS shelf\'s planned BOOK count, not this book\'s lesson count - a scale error the census strip exists to prevent. Option 3 quotes 34, the running total after chapter 7, which forgets this chapter\'s four seats entirely. Close the census as the engine does: 4, 8, 17, 22, 26, 30, 34, 38 - the book ends at thirty-eight.' },
    ] },

    // ---------- the close of the book ----------
    { kind: 'para', text: 'The book closes here, and it closes the way it opened: with the machine made ordinary. Eight chapters and thirty-eight lessons ago you owned a switch. Now you own the stops and the stewardship together - the cycle and the devices, the bits and the box, the manager and the network, the files and their defences, and this chapter\'s double gift: the habits that keep the machine yours and the honest registers that keep your judgement yours. Take the map through whichever door opens next: \'Digital Logic Design\' in registry order, because chapter 3\'s bits are still warm; \'Operating Systems\' for the file-system machinery this book kept naming; \'Computer Networks\' for the cloud that carries your offsite copy; \'Cybersecurity\' for the full threat theory behind the five flags; the AI family for the honest theory behind the four limits. The shelf keeps 44 planned books, and the first of them is now behind you. The review\'s last word is the book\'s first principle, said once more at bench speed: name the stop, quote the witness, label the estimate - and the machine, at last, is yours.' },
  ],
}

