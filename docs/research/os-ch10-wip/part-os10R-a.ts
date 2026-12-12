import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 10.R — ‘Unit 10 and Book Completion Review’ — part A
// (builders for the two opening figures — THE BOOK-COMPLETION CENSUS
// and THE BOOK MAP — plus the FIRST third of the lesson: the opening
// unit census of the three seats, the book-completion census restated
// exactly from the pin table (10 of 10 chapters, 47 lessons, the three
// four-seat chapters ch.3 / ch.9 / ch.10), Illustration 1 the census
// recalled, and the first half of the concept map walked edge by edge.)
// Pinned ground: pins-os10.txt sections A-D, quoted exactly; quiz key
// V-OS10R [2, 1, 0, 3, 4] lives in part C.
// =====================================================================

// ---------------------------------------------------------------------
// BODY FIGURE 1 — THE BOOK-COMPLETION CENSUS. The final shape as one
// shelf: ten chapter cards carrying their lesson pips (5, 5, 4, 5, 5,
// 5, 5, 5, 4, 4 — the three four-seat chapters edged orange), the
// summation strip 5+5+4+5+5+5+5+5+4+4 = 47 lessons on 10 of 10
// chapters, and the unit census beneath: the three seats and this
// review, each with its engine-verified witnesses.
// ---------------------------------------------------------------------
function os10RCensusSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const chapters = [
    { n: 'CH. 1', c: 5 }, { n: 'CH. 2', c: 5 }, { n: 'CH. 3', c: 4 }, { n: 'CH. 4', c: 5 },
    { n: 'CH. 5', c: 5 }, { n: 'CH. 6', c: 5 }, { n: 'CH. 7', c: 5 }, { n: 'CH. 8', c: 5 },
    { n: 'CH. 9', c: 4 }, { n: 'CH. 10', c: 4 },
  ]
  let cards = ''
  for (let i = 0; i < chapters.length; i++) {
    const ch = chapters[i]
    const x = 24 + i * 100
    const four = ch.c === 4
    const fill = four ? '#ffedd5' : '#fef3c7'
    const stroke = four ? '#ea580c' : '#16a34a'
    const ink = four ? '#ea580c' : '#166534'
    cards += `
<rect x="${x}" y="96" width="90" height="158" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="${four ? 1.8 : 1.3}"/>
<text x="${x + 45}" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="${ink}" ${halo}>${ch.n}</text>`
    for (let j = 0; j < ch.c; j++) {
      cards += `\n<rect x="${x + 39}" y="${126 + j * 17}" width="12" height="12" rx="3" fill="${four ? '#ea580c' : '#16a34a'}" fill-opacity="0.7"/>`
    }
    cards += `\n<text x="${x + 45}" y="243" text-anchor="middle" font-size="11" font-weight="700" fill="#166534" ${halo}>${ch.c}</text>`
  }
  const seats = [
    {
      t: '10.1 · THE ONE-PAGE LADDER',
      l: ['ten chapters × flagship', 'mechanisms · the ten-station arc ·', 'Linux 1991, the 80386'],
    },
    {
      t: '10.2 · THE CRAFT CENSUS',
      l: ['Gantt 13.5 vs 9.5 · Banker', 'P2 → P3 → P1 · EAT 140 ns ·', 'fork: 2⁴ = 16 processes'],
    },
    {
      t: '10.3 · THE DOORSTEPS',
      l: ['the advantages census · the', 'migration trio · five design', 'issues · the five-nines ladder'],
    },
    {
      t: '10.R · THIS REVIEW',
      l: ['the book census · the concept', 'map walked edge to edge · the', 'week plan · the shelf doorstep'],
    },
  ]
  let seatCards = ''
  for (let i = 0; i < seats.length; i++) {
    const x = 24 + i * 252
    seatCards += `
<rect x="${x}" y="312" width="240" height="118" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
<text x="${x + 120}" y="334" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e" ${halo}>${seats[i].t}</text>`
    for (let j = 0; j < seats[i].l.length; j++) {
      seatCards += `\n<text x="${x + 120}" y="${356 + j * 17}" text-anchor="middle" font-size="10" fill="#166534" ${halo}>${seats[i].l[j]}</text>`
    }
  }
  return `<svg viewBox="0 0 1040 470" role="img" aria-label="The book-completion census: ten chapter cards, each carrying its lesson count as a column of pips — chapters 1 and 2 with five pips, chapter 3 with four, chapters 4 through 8 with five, chapters 9 and 10 with four, the three four-seat chapters edged orange. The summation strip reads 5 plus 5 plus 4 plus 5 plus 5 plus 5 plus 5 plus 5 plus 4 plus 4 equals 47 lessons on 10 of 10 chapters. Beneath it the unit census: seat 10.1 the one-page ladder, ten chapters with flagship mechanisms, the ten-station arc and the Linux census of 1991 and the 80386; seat 10.2 the craft census — the Gantt pair at 13.5 against 9.5, the Banker walk P2 then P3 then P1, the 140-nanosecond EAT and the 16-process fork count; seat 10.3 the doorsteps — the advantages census, the migration trio, the five design issues and the five-nines ladder; and seat 10.R, this review." ${font}>
  <g fill="#5eead4" opacity="0.3">
    <circle cx="180" cy="72" r="2"/><circle cx="560" cy="66" r="2"/><circle cx="900" cy="74" r="2"/>
    <circle cx="90" cy="290" r="2"/><circle cx="640" cy="296" r="2"/><circle cx="980" cy="288" r="2"/>
  </g>
  <text x="520" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>THE BOOK-COMPLETION CENSUS — the OS book closes complete</text>
  <text x="520" y="56" text-anchor="middle" font-size="11.5" fill="#0d9488" ${halo}>10 of 10 chapters · 47 lessons · the three four-seat chapters: ch.3, ch.9, ch.10</text>${cards}
  <text x="532" y="286" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534" ${halo}>5 + 5 + <tspan fill="#ea580c">4</tspan> + 5 + 5 + 5 + 5 + 5 + <tspan fill="#ea580c">4</tspan> + <tspan fill="#ea580c">4</tspan> = 47 lessons · 10 of 10 chapters</text>${seatCards}
  <text x="520" y="456" text-anchor="middle" font-size="10.5" fill="#0d9488" ${halo}>the orange edges are the four-seat chapters — every count engine-verified in the pin table; the review seat is a taught lesson, not a colophon</text>
</svg>`
}

// ---------------------------------------------------------------------
// BODY FIGURE 2 — THE BOOK MAP. The whole arc as one route: the ten
// stations boot → process → schedule → synchronize → deadlock →
// memory → file → practice → guard → synthesis (boustrophedon, the
// route folding at deadlock), each carrying its chapter and flagship
// mechanism, ending in the doorstep strip: Distributed Systems and
// Cloud Computing, with the case studies continuing on the Drive.
// ---------------------------------------------------------------------
function os10RBookMapSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const arrowR = (x: number, cy: number): string =>
    `<line x1="${x + 178}" y1="${cy}" x2="${x + 195}" y2="${cy}" stroke="#d97706" stroke-width="1.6"/><polygon points="${x + 203},${cy} ${x + 195},${cy - 4.5} ${x + 195},${cy + 4.5}" fill="#d97706"/>`
  const arrowL = (x: number, cy: number): string =>
    `<line x1="${x - 4}" y1="${cy}" x2="${x - 20}" y2="${cy}" stroke="#d97706" stroke-width="1.6"/><polygon points="${x - 28},${cy} ${x - 20},${cy - 4.5} ${x - 20},${cy + 4.5}" fill="#d97706"/>`
  const box = (
    x: number, y: number, badge: string, name: string,
    l1: string, l2: string, foot: string, hot: boolean,
  ): string => {
    const fill = hot ? '#ffedd5' : '#fef3c7'
    const stroke = hot ? '#ea580c' : '#16a34a'
    return `
<rect x="${x}" y="${y}" width="176" height="92" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${hot ? 1.8 : 1.3}"/>
<text x="${x + 10}" y="${y + 17}" font-size="9" font-weight="700" fill="#0d9488" ${halo}>${badge}</text>
<text x="${x + 10}" y="${y + 34}" font-size="12.5" font-weight="700" fill="#166534" ${halo}>${name}</text>
<text x="${x + 10}" y="${y + 51}" font-size="10" fill="#166534" ${halo}>${l1}</text>
<text x="${x + 10}" y="${y + 65}" font-size="10" fill="#166534" ${halo}>${l2}</text>
<text x="${x + 10}" y="${y + 81}" font-size="9.5" font-style="italic" fill="#d97706" ${halo}>${foot}</text>`
  }
  const row1 = [
    { badge: 'STATION 1', name: 'BOOT', l1: 'ch.1 · the mode bit', l2: 'the trap census', foot: 'the dual-mode manager' },
    { badge: 'STATION 2', name: 'PROCESS', l1: 'ch.2 · fork/exec/wait', l2: 'the PCB census', foot: 'the illusion begins' },
    { badge: 'STATION 3', name: 'SCHEDULE', l1: 'ch.3 · the Gantt trace', l2: 'the criteria panel', foot: 'the CPU shared' },
    { badge: 'STATION 4', name: 'SYNCHRONIZE', l1: 'ch.4 · Peterson, sema-', l2: 'phores, monitors', foot: 'the shared variable' },
    { badge: 'STATION 5', name: 'DEADLOCK', l1: 'ch.5 · the four', l2: 'conditions, the Banker', foot: 'the circular wait' },
  ]
  const row2 = [
    { badge: 'STATION 6', name: 'MEMORY', l1: 'ch.6 · the page walk', l2: 'the TLB arithmetic', foot: 'endless memory' },
    { badge: 'STATION 7', name: 'FILE', l1: 'ch.7 · the inode ladder', l2: 'the journal replay', foot: 'permanent names' },
    { badge: 'STATION 8', name: 'PRACTICE', l1: 'ch.8 · the single tree', l2: 'permissions arithmetic', foot: '/etc and /dev' },
    { badge: 'STATION 9', name: 'GUARD', l1: 'ch.9 · the access matrix', l2: 'the hypervisor ladder', foot: 'the guarded guard' },
    { badge: 'STATION 10', name: 'SYNTHESIS', l1: 'ch.10 · the one page', l2: 'craft census + doorsteps', foot: 'the manager managed' },
  ]
  let body = ''
  for (let i = 0; i < 5; i++) {
    const s = row1[i]
    body += box(24 + i * 204, 84, s.badge, s.name, s.l1, s.l2, s.foot, false)
    if (i < 4) body += `\n${arrowR(24 + i * 204, 130)}`
  }
  for (let i = 0; i < 5; i++) {
    const s = row2[i]
    body += box(840 - i * 204, 250, s.badge, s.name, s.l1, s.l2, s.foot, i === 4)
    if (i < 4) body += `\n${arrowL(840 - i * 204, 296)}`
  }
  body += `
<line x1="928" y1="180" x2="928" y2="240" stroke="#d97706" stroke-width="1.6"/>
<polygon points="928,248 923.5,240 932.5,240" fill="#d97706"/>
<line x1="112" y1="346" x2="112" y2="388" stroke="#d97706" stroke-width="1.6"/>
<polygon points="112,396 107.5,388 116.5,388" fill="#d97706"/>
<rect x="24" y="400" width="984" height="112" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
<text x="516" y="422" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534" ${halo}>THE DOORSTEP — the manager’s arc ends where the network’s begins</text>
<rect x="44" y="434" width="460" height="52" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
<text x="274" y="452" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e" ${halo}>DISTRIBUTED SYSTEMS — networks the managers</text>
<text x="274" y="470" text-anchor="middle" font-size="9.5" fill="#166534" ${halo}>loosely coupled nodes · the migration trio · the five design issues</text>
<rect x="528" y="434" width="464" height="52" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.3"/>
<text x="760" y="452" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e" ${halo}>CLOUD COMPUTING — rents the managers at scale</text>
<text x="760" y="470" text-anchor="middle" font-size="9.5" fill="#166534" ${halo}>the IaaS/PaaS/SaaS theory lives in the Cloud Computing book</text>
<text x="516" y="502" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${halo}>the case studies continue on the Drive — ch.9’s virtual machines handed over at the door</text>`
  return `<svg viewBox="0 0 1040 560" role="img" aria-label="The book map: the whole arc as one route. Row one runs boot, station 1 with chapter 1’s mode bit and trap census; process, station 2 with chapter 2’s fork/exec/wait and PCB census; schedule, station 3 with chapter 3’s Gantt trace and criteria panel; synchronize, station 4 with chapter 4’s Peterson, semaphores and monitors; deadlock, station 5 with chapter 5’s four conditions and Banker walk. The route folds down to row two: memory, station 6 with chapter 6’s page walk and TLB arithmetic; file, station 7 with chapter 7’s inode ladder and journal replay; practice, station 8 with chapter 8’s single tree and permissions arithmetic; guard, station 9 with chapter 9’s access matrix and hypervisor ladder; synthesis, station 10, chapter 10’s one page, edged orange. Below, the doorstep strip: Distributed Systems, which networks the managers, and Cloud Computing, which rents them at scale, with the case studies continuing on the Drive." ${font}>
  <g fill="#5eead4" opacity="0.3">
    <circle cx="180" cy="72" r="2"/><circle cx="560" cy="66" r="2"/><circle cx="960" cy="74" r="2"/>
    <circle cx="60" cy="540" r="2"/><circle cx="520" cy="548" r="2"/><circle cx="980" cy="544" r="2"/>
  </g>
  <text x="520" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>THE BOOK MAP — the whole arc as one route: ten stations to the doorstep</text>
  <text x="520" y="56" text-anchor="middle" font-size="11" fill="#0d9488" ${halo}>boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis → the doorsteps</text>${body}
  <text x="520" y="540" text-anchor="middle" font-size="10.5" fill="#0d9488" ${halo}>the concept map in one picture: ten stations, eleven edges, one doorstep — every edge named in the walk below</text>
</svg>`
}

export const blocks10Ra: Block[] = [
  {
    kind: 'para',
    text: 'This is the last lesson of the book. Not the last lesson of a chapter — the last lesson of the whole operating-systems text, the ninth book on the CS shelf, the room from which every other room is visible. A unit review ordinarily looks back over one chapter; this one looks back over ten, because the unit it reviews is the unit that closes the book. Chapter 10, ‘The Synthesis and the Doorstep’, was built in three seats, and the review’s first job is the unit census: what each seat carried, what it verified, and why the three seats together are the book’s argument rather than its appendix.',
  },
  {
    kind: 'para',
    text: 'Seat 10.1, ‘The Manager on One Page’, carried the one-page ladder — ten chapters, each named with its flagship mechanism, from ch.1’s mode bit and trap census to ch.9’s access matrix and hypervisor ladder — and walked the ten-station arc, boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis, from the machine’s first tap to the manager managed. Beside it rode the Linux case study: development began in 1991, Linus Torvalds, a small self-contained kernel for the 80386 — the first true 32-bit Intel processor — and the first release had no networking and ran only on 80386-compatible Intel processors. Seat 10.2, ‘The Craft Census’, repriced the book’s four numerical engines on fresh cousin numbers: the W/X/Y/Z Gantt pair at 13.5 against 9.5, the Banker’s walk P2 → P3 → P1, the 140-ns effective access time, the sixteen-process fork count. Seat 10.3, ‘The Doorsteps’, opened the map outward: the advantages census, the migration trio, the five design issues, the five-nines ladder — and the two named stops beyond the book.',
  },
  {
    kind: 'para',
    text: 'This lesson, 10.R, reviews the unit — and, because the unit closes the book, the book too. The 10.R review doubles as the book-completion review, and its programme is fixed: the unit census above; the book-completion census below; the concept map walked edge by edge; the bloodlines recalled; a self-test ladder of eleven exercises across three levels spanning all three seats; a spaced-repetition week plan; and the shelf doorstep that names where the reader goes next. Nothing here is new machinery, and that is the point of a synthesis. Every mechanism was built in an earlier chapter; the review’s work is to prove the reader can still produce them cold — recognition was never the standard this book accepted.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE LAST ROOM',
    text: 'A unit review asks: can you still run the chapter’s engines? A book-completion review asks something larger: can you still say what the whole building is for? The OS book’s answer was fixed in ch.1 and never changed — the manager sells convenience and efficiency at once, by manufacturing illusions: a machine of your own, endless memory, permanent named files, a guarded guard. Ten chapters built those illusions one mechanism at a time. This review checks that the reader can name every illusion, the mechanism that manufactures it, and the door each one opens onto the next.',
  },
  {
    kind: 'heading',
    text: 'The book-completion census — ten of ten, forty-seven lessons',
  },
  {
    kind: 'para',
    text: 'The final shape is engine-checked, and it deserves to be said cold, the way a census says things: the OS book closes complete at 10 of 10 chapters and 47 lessons. The lesson ladder runs 5 + 5 + 4 + 5 + 5 + 5 + 5 + 5 + 4 + 4 — chapters 1 and 2 open the book at five seats each; chapter 3 compresses to four; chapters 4 through 8 run five apiece; chapters 9 and 10 close at four each. Three chapters carry four seats, and the three are not accidents: ch.3 and ch.9 are four-seat chapters by design, and ch.10 is the third — its four seats being 10.1, 10.2, 10.3 and this review, the review that completes the count.',
  },
  {
    kind: 'table',
    caption: 'The completion census — ten chapters, ten flagship mechanisms, ten stations, 47 lessons',
    head: ['Chapter', 'Title', 'Seats', 'The flagship mechanism', 'The station'],
    rows: [
      ['ch.1', 'What an Operating System Is', '5', 'the mode bit, the trap census', 'boot'],
      ['ch.2', 'Processes and Threads', '5', 'fork/exec/wait, the PCB census', 'process'],
      ['ch.3', 'CPU Scheduling', '4', 'the Gantt trace, the criteria panel', 'schedule'],
      ['ch.4', 'Synchronization', '5', 'Peterson, semaphores, monitors', 'synchronize'],
      ['ch.5', 'Deadlocks', '5', 'the four conditions, the Banker walk', 'deadlock'],
      ['ch.6', 'Memory Management', '5', 'the page-table walk, the TLB arithmetic', 'memory'],
      ['ch.7', 'File Systems and I/O', '5', 'the inode reach ladder, the journal replay', 'file'],
      ['ch.8', 'The Linux Practice Pole', '5', 'the single tree, the permissions arithmetic', 'practice'],
      ['ch.9', 'Protection, Security and Virtual Machines', '4', 'the access matrix, the hypervisor ladder', 'guard'],
      ['ch.10', 'The Synthesis and the Doorstep', '4', 'the synthesis itself', 'synthesis'],
      ['—', 'the whole book', '47', 'the manager, complete', 'the doorstep'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the table’s last column top to bottom and it says the arc aloud: boot, process, schedule, synchronize, deadlock, memory, file, practice, guard, synthesis — the ten stations of the one-page ladder, in the order a machine lives them. Read the fourth column and it names the mechanism that runs each station. Read the third column and it prices the book: five seats, five, four, five, five, five, five, five, four, four — forty-seven lessons, of which this one is the last. A synthesis you can only recognise when you see it is not a synthesis you own; the completion standard is production, unaided: the chapters, the stations, the mechanisms, the seat counts, said cold.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The census recalled',
    steps: [
      'Take the chapter ladder as the pin table banks it: 5, 5, 4, 5, 5, 5, 5, 5, 4, 4 — ten chapters, no chapter larger than five seats, none smaller than four.',
      'So, run the sum aloud, term by term: 5 + 5 = 10; 10 + 4 = 14; 14 + 5 = 19; 19 + 5 = 24; 24 + 5 = 29; 29 + 5 = 34; 34 + 5 = 39; 39 + 4 = 43; 43 + 4 = 47 — forty-seven lessons.',
      'Now, name the three four-seat chapters: ch.3 (CPU Scheduling), ch.9 (Protection, Security and Virtual Machines) and ch.10 (The Synthesis and the Doorstep) — ch.3 and ch.9 four-seat by design, ch.10 the third.',
      'Check the seats against the synthesis: ch.10’s four seats are 10.1 the one-page ladder, 10.2 the craft census, 10.3 the doorsteps and 10.R this review — the review doubles as the book-completion review and completes the count.',
      'Hence the final shape stated cold: 10 of 10 chapters, 47 lessons, three four-seat chapters — the book closes complete, nothing planned, nothing pending.',
    ],
    answer: 'The OS book: 10 of 10 chapters, 47 lessons — 5 + 5 + 4 + 5 + 5 + 5 + 5 + 5 + 4 + 4 = 47; the four-seat chapters are ch.3, ch.9 and ch.10, and 10.R is the seat that closes the count.',
  },
  {
    kind: 'figure',
    caption: 'The book-completion census: the ten chapter cards with their lesson pips — chapters 3, 9 and 10, the three four-seat chapters, edged orange — the summation strip 5 + 5 + 4 + 5 + 5 + 5 + 5 + 5 + 4 + 4 = 47 lessons on 10 of 10 chapters, and beneath it the unit census: 10.1’s one-page ladder, 10.2’s craft census (the Gantt pair at 13.5 against 9.5, the Banker walk P2 → P3 → P1, the 140-ns EAT, the sixteen-process fork count), 10.3’s doorsteps, and this review.',
    svg: os10RCensusSvg(),
  },
  {
    kind: 'para',
    text: 'A census is a count; a map is a count with the roads drawn. The book’s eleven edges — the dependencies between the chapters — are the real payload of the completion review, because they are what an examiner actually probes: never ‘what is a semaphore’ in isolation, but ‘why does the ready queue exist at all’, which is a question about an edge. The concept map below walks the whole book as one route, and the walk is the review’s second engine: the reader who can draw the route unaided has the book; the reader who can only admire it has a souvenir.',
  },
  {
    kind: 'heading',
    text: 'The concept map, walked edge by edge',
  },
  {
    kind: 'para',
    text: 'The map runs from the trap census to the doorsteps: the trap census → fork → the ready queue → the critical section → the four conditions → the page walk → the inode → the single tree → the access matrix → the hypervisor → the one page → the doorsteps. Twelve nodes, eleven edges, every node a mechanism some chapter built and every edge a reason the next chapter had to exist. Walked aloud, the map is the book’s argument in miniature: each mechanism creates the problem the next mechanism solves, which is why the chapters had to come in this order and could not have come in any other.',
  },
  {
    kind: 'para',
    text: 'Begin at the beginning. Ch.1’s trap census establishes the dual-mode world — user below, kernel above, the trap the single door between — and counts every crossing. Edge 1 runs trap census → fork: the trap is the door, and fork is the first controlled program through it, because creating a process is a privileged act; ch.2’s fork/exec/wait and the PCB census follow directly, and without the door no process could ever ask for anything. Edge 2 runs fork → the ready queue: the child a fork creates must be scheduled, and the PCB walks out of ch.2’s census straight into ch.3’s ready queue, where the Gantt trace and the criteria panel price its waiting. Edge 3 runs the ready queue → the critical section: the moment two scheduled processes share one variable, the race that was impossible on a single-process machine becomes the central fact of ch.4 — Peterson’s protocol, the semaphore, the monitor.',
  },
  {
    kind: 'para',
    text: 'Edge 4 runs the critical section → the four conditions: badly-ordered waits circle into the knot ch.5 names with the four conditions — mutual exclusion, hold and wait, no preemption, circular wait — and prices the escape with the Banker’s walk. Edge 5 runs the four conditions → the page walk: the deadlock chapter treats resources as counts, and the largest resource of all is memory, which ch.6 hands out page by page — the page-table walk and the TLB arithmetic giving every process the illusion of an address space larger than the machine. Edge 6 runs the page walk → the inode: a virtual page can be file-backed, and the file it is backed by is ch.7’s inode, reached down the ladder from directory name to inode to block, kept honest across crashes by the journal replay. The walk’s second half — the tree, the matrix, the hypervisor, the one page, the doorsteps — is where this review goes next.',
  },
  {
    kind: 'figure',
    caption: 'The book map: the whole arc as one route — the ten stations boot through synthesis, each carrying its chapter and its flagship mechanism, the route folding at deadlock, and the doorstep beneath: Distributed Systems, which networks the managers, and Cloud Computing, which rents them at scale, with the case studies continuing on the Drive.',
    svg: os10RBookMapSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. The book map walked, first half',
    steps: [
      'Take node 1, the trap census — ch.1’s flagship: the dual-mode manager, the mode bit splitting user from kernel, and the counted doors between them; every later chapter’s request passes through one of these doors.',
      'So, edge 1, trap census → fork: process creation is privileged, so ch.2’s fork, exec and wait ride the trap — and the PCB census records what the fork produced: identity, state, program counter.',
      'Now, edge 2, fork → the ready queue: the forked child needs the CPU, so the PCB enters ch.3’s ready queue, and the Gantt trace with the criteria panel — utilisation, turnaround, waiting, response — decides when it runs.',
      'Now, edge 3, the ready queue → the critical section: once two processes run, they share data, and ch.4’s tools — Peterson’s protocol, the semaphore, the monitor — fence the critical section.',
      'Now, edge 4, the critical section → the four conditions: waits ordered badly circle, and ch.5 names the knot with the four conditions, pricing the safe escape with the Banker walk.',
      'Hence the first half in one line: the trap makes fork possible, fork fills the queue, the queue creates the race, the race can deadlock — four edges, five chapters, one argument.',
    ],
    answer: 'Edges 1-4: trap census → fork (creation is privileged) → the ready queue (children need scheduling) → the critical section (scheduled processes share) → the four conditions (badly-ordered waits circle) — ch.1 → ch.2 → ch.3 → ch.4 → ch.5, every edge a reason the next chapter exists.',
  },
  {
    kind: 'para',
    text: 'The second half of the walk is where the book’s later style lives: from ch.8 on, the chapters stop building new machinery and start compounding the machinery they already have. The inode mounts, the matrix fills, the guard turns on itself — and the whole is drawn on one page. That compounding, and the three bloodlines running beneath it, are the next section’s work.',
  },
]
