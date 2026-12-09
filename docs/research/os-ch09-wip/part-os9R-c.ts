import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 9.R — 'Unit 9 Completion Review' — part C
// (builders for the three SOLUTION figures — the cousin-matrix panel,
// the cousin-overcommit ledger, the dependency route into chapter 10 —
// plus the LAST third of the lesson: the doorstep to chapter 10, the
// quiz (key V-OS9R [1, 2, 4, 3, 0]) and the exercises — eleven
// questions on three rungs spanning all three content seats.
// Pinned ground: pins-os9.txt sections A-D, quoted exactly; every
// cousin number is our own, derived with the flagship’s method and
// worked in the solution steps.)
// =====================================================================

// ---------------------------------------------------------------------
// SOLUTION FIGURE 1 — THE COUSIN-MATRIX PANEL. The self-test’s matrix
// engine, priced: a 3×4 roster (E1 payments daemon, E2 audit clerk,
// E3 night scanner over ledger.db, rates.cfg, the vault drive and the
// spill log) — 12 cells, 8 non-empty, the ACL columns 3, 2, 1, 2
// against the capability rows 3, 2, 3.
// ---------------------------------------------------------------------
function os9RCousinMatrixSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const objects = ['ledger.db', 'rates.cfg', 'vault drive', 'spill log']
  const rows = [
    {
      label: 'E1 · payments daemon', rowTotal: 'row 3',
      cells: ['{read, write}', '{read}', '{append}', '—'],
    },
    {
      label: 'E2 · audit clerk', rowTotal: 'row 2',
      cells: ['{read}', '—', '—', '{append}'],
    },
    {
      label: 'E3 · night scanner', rowTotal: 'row 3',
      cells: ['{read}', '{read, write}', '—', '{read, append}'],
    },
  ]
  const colTotals = ['col 3', 'col 2', 'col 1', 'col 2']
  let body = ''
  // object headers
  for (let i = 0; i < 4; i++) {
    const cx = 208 + i * 170 + 83
    body += `\n<text x="${cx}" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${halo}>${objects[i]}</text>`
  }
  body += `\n<text x="124" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0d9488" ${halo}>DOMAINS</text>`
  body += `\n<text x="928" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0d9488" ${halo}>ROWS</text>`
  // cells
  for (let r = 0; r < 3; r++) {
    const y = 104 + r * 72
    const cy = y + 36
    body += `
<rect x="40" y="${y}" width="168" height="64" rx="8" fill="#ffedd5" stroke="#0d9488" stroke-width="1.3"/>
<text x="124" y="${cy + 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">${rows[r].label}</text>`
    for (let c = 0; c < 4; c++) {
      const x = 208 + c * 170
      const cx = x + 83
      const filled = rows[r].cells[c] !== '—'
      const fill = filled ? '#fef3c7' : '#ffedd5'
      const stroke = filled ? '#16a34a' : '#fcd34d'
      const color = filled ? '#166534' : '#d97706'
      body += `
<rect x="${x}" y="${y}" width="166" height="64" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.3"/>
<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="11" fill="${color}">${rows[r].cells[c]}</text>`
    }
    body += `
<rect x="892" y="${cy - 12}" width="72" height="24" rx="10" fill="#fcd34d" fill-opacity="0.45" stroke="#ea580c" stroke-width="1.2"/>
<text x="928" y="${cy + 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">${rows[r].rowTotal}</text>`
  }
  // ACL totals row
  body += `\n<text x="124" y="340" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0d9488" ${halo}>COLUMNS</text>`
  for (let c = 0; c < 4; c++) {
    const x = 208 + c * 170
    body += `
<rect x="${x}" y="324" width="166" height="24" rx="10" fill="#fcd34d" fill-opacity="0.45" stroke="#ea580c" stroke-width="1.2"/>
<text x="${x + 83}" y="340" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">${colTotals[c]}</text>`
  }
  body += `
<rect x="892" y="324" width="72" height="24" rx="10" fill="#fef3c7" stroke="#ea580c" stroke-width="1.4"/>
<text x="928" y="340" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Σ = 8</text>`
  return `<svg viewBox="0 0 1000 448" role="img" aria-label="The cousin roster priced: a 3 by 4 matrix. Row E1, the payments daemon, holds read and write on ledger.db, read on rates.cfg, and append on the vault drive, with an empty spill-log cell. Row E2, the audit clerk, holds read on ledger.db and append on the spill log, with rates.cfg and the vault drive empty. Row E3, the night scanner, holds read on ledger.db, read and write on rates.cfg, and read and append on the spill log, with the vault drive empty. The row totals read 3, 2 and 3; the column totals read ledger.db 3, rates.cfg 2, vault drive 1 and spill log 2; the census is 12 cells with 8 non-empty — the same eight read two ways. The ladder’s questions answered off the panel: ledger.db’s writer is E1 alone, the spill log’s appenders are E2 and E3, and only E1 touches the vault drive." ${font}>
  <g fill="#5eead4" opacity="0.3">
    <circle cx="180" cy="72" r="2"/><circle cx="560" cy="66" r="2"/><circle cx="900" cy="74" r="2"/>
    <circle cx="90" cy="410" r="2"/><circle cx="640" cy="416" r="2"/><circle cx="960" cy="408" r="2"/>
  </g>
  <text x="520" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>THE COUSIN ROSTER — a 3×4 matrix, our own, priced cold</text>
  <text x="520" y="56" text-anchor="middle" font-size="12" fill="#0d9488" ${halo}>the ladder’s matrix engine: 3 domains × 4 objects — 12 cells, 8 non-empty</text>${body}
  <text x="520" y="392" text-anchor="middle" font-size="11" font-weight="700" fill="#166534" ${halo}>the census: 12 cells · 8 non-empty — ACL columns 3 + 2 + 1 + 2 = 8 · capability rows 3 + 2 + 3 = 8, the same eight read two ways</text>
  <text x="520" y="414" text-anchor="middle" font-size="11" fill="#0d9488" ${halo}>the ladder’s questions: ledger.db’s writer is E1 alone · the spill log’s appenders are E2 and E3 · only E1 touches the vault drive</text>
</svg>`
}

// ---------------------------------------------------------------------
// SOLUTION FIGURE 2 — THE COUSIN-OVERCOMMIT LEDGER. The self-test’s
// overcommit engine: four guests configured for 8 GB each — 32 GB
// against a 24-GB host at ratio 4/3 — with the identical 25% slabs
// shared down to one copy for a 6-GB saving and an honest footprint
// of 26 GB, still 2 GB over the bar.
// ---------------------------------------------------------------------
function os9RCousinLedgerSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  let bars = ''
  for (let i = 0; i < 4; i++) {
    const y = 92 + i * 54
    bars += `
<rect x="24" y="${y}" width="400" height="44" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
<text x="34" y="${y + 27}" font-size="10.5" fill="#166534" ${halo}>guest ${String.fromCharCode(65 + i)} · 8 GB configured</text>
<rect x="324" y="${y}" width="100" height="44" rx="6" fill="#fcd34d" fill-opacity="0.5" stroke="#ea580c" stroke-width="1.3"/>
<text x="374" y="${y + 27}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534" ${halo}>2 GB</text>`
  }
  const ledger = [
    'configured: 4 guests × 8 GB = 32 GB',
    'physical: 24 GB → the ratio 32/24 = 4/3',
    'identical pages: 25% of 8 GB = 2 GB each',
    'shared down to one copy: 4 × 2 GB → 2 GB',
    'the dedup saving: 8 − 2 = 6 GB',
    'the honest footprint: 32 − 6 = 26 GB',
    'still 2 GB over the bar — the rest rides',
    'on pages the guests never touch at once',
  ]
  let lines = ''
  for (let i = 0; i < ledger.length; i++) {
    lines += `\n<text x="478" y="${150 + i * 30}" font-size="12" fill="#166534" ${halo}>${ledger[i]}</text>`
  }
  return `<svg viewBox="0 0 1040 480" role="img" aria-label="The cousin overcommit ledger: four guest bars of 8 GB configured each, every bar carrying a 2-GB amber slab marking the 25% that is identical across all four, stacked above a host bar of 24 GB physical with 8-GB and 16-GB ticks. The worked ledger at the right: configured 4 guests times 8 GB equals 32 GB; physical 24 GB, so the ratio is 32 over 24, which is 4 thirds; identical pages 25% of 8 GB is 2 GB each; shared down to one copy, 4 times 2 GB becomes one 2-GB copy; the dedup saving is 8 minus 2, which is 6 GB; the honest footprint is 32 minus 6, which is 26 GB — still 2 GB over the bar, the rest riding on pages the guests never touch at once." ${font}>
  <g fill="#5eead4" opacity="0.3">
    <circle cx="200" cy="76" r="2"/><circle cx="600" cy="70" r="2"/><circle cx="1000" cy="78" r="2"/>
    <circle cx="60" cy="460" r="2"/><circle cx="520" cy="466" r="2"/><circle cx="980" cy="458" r="2"/>
  </g>
  <text x="520" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>THE COUSIN LEDGER — 32 GB configured on a 24-GB host</text>
  <text x="520" y="56" text-anchor="middle" font-size="12" fill="#0d9488" ${halo}>the ladder’s overcommit engine: our own numbers, the same method as 9.3’s 24-on-16</text>${bars}
  <text x="24" y="312" font-size="10.5" font-weight="700" fill="#d97706" ${halo}>the amber slab: the 25% of each guest that is identical across all four</text>
  <rect x="24" y="336" width="400" height="44" rx="6" fill="#ffedd5" stroke="#0d9488" stroke-width="1.5"/>
  <text x="224" y="363" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534" ${halo}>the host: 24 GB physical</text>
  <line x1="157.3" y1="338" x2="157.3" y2="378" stroke="#d97706" stroke-width="1.4"/>
  <line x1="290.7" y1="338" x2="290.7" y2="378" stroke="#d97706" stroke-width="1.4"/>
  <text x="157" y="375" text-anchor="middle" font-size="9.5" fill="#166534" ${halo}>8 GB</text>
  <text x="291" y="375" text-anchor="middle" font-size="9.5" fill="#166534" ${halo}>16 GB</text>
  <rect x="458" y="92" width="558" height="332" rx="10" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
  <text x="737" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e" ${halo}>THE LEDGER, WORKED</text>${lines}
  <text x="520" y="452" text-anchor="middle" font-size="11" fill="#0d9488" ${halo}>dedup shrinks the bill; it does not close the gap — overcommit is a statistical bet, the honest lever behind cloud oversubscription</text>
</svg>`
}

// ---------------------------------------------------------------------
// SOLUTION FIGURE 3 — THE DEPENDENCY ROUTE. Chapters 1 through 9 as
// one chain flowing into chapter 10’s door — the manager on one page,
// the craft census (Gantt traces, banker’s tables, fault arithmetic),
// and the two doorsteps: Distributed Systems and Cloud Computing, with
// the case studies continuing on the Drive.
// ---------------------------------------------------------------------
function os9RDoorstepSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const chips = [
    { n: 'CH. 1', l: ['the dual-mode', 'manager'], hot: false },
    { n: 'CH. 2', l: ['processes,', 'threads, uid'], hot: false },
    { n: 'CH. 3', l: ['scheduling,', 'Gantt traces'], hot: false },
    { n: 'CH. 4', l: ['synchronization', 'and its tools'], hot: false },
    { n: 'CH. 5', l: ['deadlock, the', 'banker’s tables'], hot: false },
    { n: 'CH. 6', l: ['memory, page', 'fault arithmetic'], hot: false },
    { n: 'CH. 7', l: ['files and I/O,', 'the inode'], hot: false },
    { n: 'CH. 8', l: ['the Linux pole', '/etc and /dev'], hot: false },
    { n: 'CH. 9', l: ['THIS UNIT —', 'the trust work'], hot: true },
  ]
  let body = ''
  for (let i = 0; i < chips.length; i++) {
    const c = chips[i]
    const x = 24 + i * 118
    const cx = x + 52
    const fill = c.hot ? '#ffedd5' : '#fef3c7'
    const stroke = c.hot ? '#ea580c' : '#16a34a'
    body += `
<rect x="${x}" y="96" width="104" height="96" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="${c.hot ? 1.8 : 1.4}"/>
<text x="${cx}" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e" ${halo}>${c.n}</text>
<text x="${cx}" y="136" text-anchor="middle" font-size="10" fill="#166534">${c.l[0]}</text>
<text x="${cx}" y="152" text-anchor="middle" font-size="10" fill="#166534">${c.l[1]}</text>`
  }
  return `<svg viewBox="0 0 1240 590" role="img" aria-label="The dependency route into chapter 10: nine chapter chips in a row — chapter 1 the dual-mode manager, chapter 2 processes, threads and uid, chapter 3 scheduling and the Gantt traces, chapter 4 synchronization and its tools, chapter 5 deadlock and the banker’s tables, chapter 6 memory, page tables and fault arithmetic, chapter 7 files and I/O with the inode, chapter 8 the Linux pole with /etc and /dev, and chapter 9 highlighted as this unit, the trust work — flowing into chapter 10’s tall door panel: the synthesis and the doorstep, holding the manager on one page from boot to file with the mechanisms beside it, and the craft census of Gantt traces, banker’s tables and fault arithmetic. The bridges the unit cashed are named beneath the chips: chapter 1’s mode bit to the ring ladder, chapter 2’s uid to the domain, chapter 6’s page tables to the guest’s shadow tables, chapter 8’s /etc to the shadow file. From the door, two paths lead to the doorsteps: Distributed Systems, which networks the managers — processors that share neither memory nor clock, joined by network — and Cloud Computing, which rents the managers at scale, with 9.3’s virtual machines handed over at the door. The case studies continue on the Drive." ${font}>
  <g fill="#5eead4" opacity="0.3">
    <circle cx="200" cy="78" r="2"/><circle cx="620" cy="72" r="2"/><circle cx="1050" cy="80" r="2"/>
    <circle cx="120" cy="520" r="2"/><circle cx="700" cy="540" r="2"/><circle cx="1180" cy="520" r="2"/>
  </g>
  <text x="620" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>THE DEPENDENCY ROUTE — chapters 1 through 9 into chapter 10’s door</text>
  <text x="620" y="56" text-anchor="middle" font-size="12" fill="#0d9488" ${halo}>nine chapters of machinery, one door — and the two shelves the door opens onto</text>${body}
  <line x1="1074" y1="144" x2="1086" y2="144" stroke="#d97706" stroke-width="1.8"/>${head(1088, 144, 1, 0, '#d97706')}
  <rect x="1092" y="96" width="124" height="280" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
  <text x="1154" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="#ea580c" ${halo}>CH. 10</text>
  <text x="1154" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e" ${halo}>THE SYNTHESIS</text>
  <text x="1154" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e" ${halo}>AND THE DOORSTEP</text>
  <line x1="1104" y1="180" x2="1204" y2="180" stroke="#fcd34d" stroke-width="1"/>
  <text x="1154" y="200" text-anchor="middle" font-size="9.5" fill="#166534">the manager on</text>
  <text x="1154" y="215" text-anchor="middle" font-size="9.5" fill="#166534">one page — boot</text>
  <text x="1154" y="230" text-anchor="middle" font-size="9.5" fill="#166534">to file, the</text>
  <text x="1154" y="245" text-anchor="middle" font-size="9.5" fill="#166534">mechanisms beside</text>
  <text x="1154" y="260" text-anchor="middle" font-size="9.5" fill="#166534">the craft census:</text>
  <text x="1154" y="275" text-anchor="middle" font-size="9.5" fill="#166534">Gantt · banker’s</text>
  <text x="1154" y="290" text-anchor="middle" font-size="9.5" fill="#166534">· fault arithmetic</text>
  <text x="548" y="216" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534" ${halo}>the bridges the unit cashed: ch.1’s mode bit → the ring ladder · ch.2’s uid → the domain · ch.6’s page tables → the guest’s shadow tables · ch.8’s /etc → the shadow file</text>
  <text x="548" y="238" text-anchor="middle" font-size="10.5" fill="#0d9488" ${halo}>the craft census at the door: Gantt traces (ch. 3) · banker’s tables (ch. 5) · fault arithmetic (ch. 6) — the book’s engines at gate-exam level</text>
  <path d="M 1154 378 L 1154 400 L 340 400" fill="none" stroke="#d97706" stroke-width="1.8"/>
  <path d="M 1154 400 L 900 400" fill="none" stroke="#d97706" stroke-width="1.8"/>${head(340, 414, 0, 1, '#d97706')}${head(900, 414, 0, 1, '#d97706')}
  <rect x="140" y="420" width="400" height="104" rx="9" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="340" y="444" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${halo}>THE DOORSTEP · DISTRIBUTED SYSTEMS</text>
  <text x="340" y="466" text-anchor="middle" font-size="10.5" fill="#166534">networks the managers —</text>
  <text x="340" y="482" text-anchor="middle" font-size="10.5" fill="#166534">processors that share neither</text>
  <text x="340" y="498" text-anchor="middle" font-size="10.5" fill="#166534">memory nor clock, joined by network</text>
  <rect x="700" y="420" width="400" height="104" rx="9" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="900" y="444" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e" ${halo}>THE DOORSTEP · CLOUD COMPUTING</text>
  <text x="900" y="466" text-anchor="middle" font-size="10.5" fill="#166534">rents the managers at scale —</text>
  <text x="900" y="482" text-anchor="middle" font-size="10.5" fill="#166534">9.3’s virtual machines handed</text>
  <text x="900" y="498" text-anchor="middle" font-size="10.5" fill="#166534">over at the door</text>
  <text x="620" y="560" text-anchor="middle" font-size="11" fill="#0d9488" ${halo}>the case studies continue on the Drive — the book’s craft moves from the page to the terminal</text>
</svg>`
}

export const blocks9Rc: Block[] = [
  { kind: 'heading', text: 'The Doorstep: The Synthesis Waits' },
  {
    kind: 'para',
    text: 'One lesson remains in the book, and this review ends at its door. Chapter 10, ‘The Synthesis and the Doorstep’, does what its title says: it puts the manager on one page — the whole arc from boot to file, from the firmware’s first instruction to the read and write of a user’s document, with the mechanisms standing beside each stage rather than hidden inside it. The arc is the one this unit kept meeting: chapter 1’s dual-mode manager became the ring ladder in 9.1 and the hypervisor’s problem in 9.3; chapter 2’s process identity became the domain; chapter 6’s page tables became the guest’s shadow tables; chapter 8’s /etc became the shadow file. When chapter 10 says the manager on one page, it is cashing exactly these bridges — and the review’s concept map is the receipt.',
  },
  {
    kind: 'para',
    text: 'The synthesis also takes a craft census: the whole book’s engines, at gate-exam level. The Gantt traces of the scheduling work, where a CPU burst is drawn and priced; the banker’s tables of the deadlock work, where a state is declared safe or unsafe on paper; the fault arithmetic of the memory work, where effective access times are computed from hit rates — the engines the earlier chapters built and this unit’s examinations will assume. Gate-exam level means produced, not recognized: the census asks you to draw the trace, fill the table, run the arithmetic, cold. That is why this review ended in a ladder and a drill week rather than a summary — the synthesis will demand the same standard over the whole book, and the unit that just closed was the last chance to practise it on fresh ground.',
  },
  {
    kind: 'para',
    text: 'And then the doorsteps proper. Distributed Systems networks the managers — processors that share neither memory nor a clock, joined by network, each running its own instance of everything this book built — so the chapters on the next shelf begin where ch.9’s hypervisor ends: with several machines that must be made to act like one story. Cloud Computing rents the managers at scale — and 9.3’s virtual machines are handed over at the door: the overcommit ledger, the dedup saving, the type ladder and the image walk are the cloud’s own machinery, seen from the engine room before the business model arrives; the unit declared that echo, and the doorstep cashes it. The case studies continue on the Drive, where the whole book’s craft moves from the page to the terminal. Two doors, one hallway — and both open onto the same fact: the manager this book built is now the commodity being networked and rented.',
  },
  {
    kind: 'para',
    text: 'The unit is complete. The matrix drew the law and read it two ways; the war priced the smash, the salt and the login stack; the manager managed ran the operating system one level up and fenced the process that needed less than a machine. Three seats, one boundary, three bloodlines, four honest trades, six engines, one drill week. Say the closing census once more, from memory, without looking: fourteen of twenty, read both ways; offset 72, span 80, the canary’s $2^{64}$, sixty-five thousand five hundred and thirty-six variants, the 196,608× multiplier; twenty-four gigabytes on sixteen at one-and-a-half with the 4-GB saving, four crossings, five layers and the sixth. If that paragraph came out clean, the unit is yours — and chapter 10 is waiting at the end of the hall with the whole book in its hands.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'What the examiner asks of this unit',
    text: 'The GATE CSE S8 and UGC NET U5 registers read the unit as census and craft, and the ledger names both lines: ‘Security: protection, access matrix, program threats, system and network threats, cryptography, user authentication’ and ‘Virtual machines: types and implementations, virtualization’. Produce: the two readings of the roster with their totals; the smash arithmetic — offset 72, span 80 — and the canary’s $2^{64}$; the salt arithmetic with the 196,608× multiplier; the passwd and shadow field censuses; the PAM control flags; the type ladder with its named products; the overcommit ratio; the layer walk into the 6th COW layer. The repeat marks are the numbers — 14 of 20; 4,4,2,2,2 against 3,3,4,4; 72 and 80; 65,536 and 196,608; 7 and 9; 0 · 1 · 2; 1.5 and the 4-GB saving; 5 layers and the 6th — because they are checkable in one line and wrong in many. The unit’s register in one sentence: the censuses, produced cold, both directions.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Seat 9.1’s engine-verified roster runs four domains against five objects — 20 cells, 14 of them non-empty. Read the roster the ACL way, by column. How do the fourteen entries fall?',
        options: [
          'ledger.txt 3, rates.txt 3, invoice.txt 3, tape drive 3, log stream 2 — the columns fill evenly, one entry per interested domain.',
          'ledger.txt 4, rates.txt 4, invoice.txt 2, tape drive 2, log stream 2 — a grand total of 14, which the capability rows count again as 3, 3, 4, 4.',
          'ledger.txt 5, rates.txt 4, invoice.txt 2, tape drive 2, log stream 1 — every domain appears somewhere in every column that matters.',
          'ledger.txt 4, rates.txt 4, invoice.txt 3, tape drive 2, log stream 1 — still fourteen, but spread differently once the auditor’s invoice right is counted.',
          'The column reading cannot produce fourteen — an ACL lists one entry per object, so five objects give five entries and no more.',
        ],
        answer: 1,
        explain: 'The pinned ACL derivation: ledger.txt 4 entries, rates.txt 4, invoice.txt 2, the tape drive 2 and the log stream 2, totalling 14 — and the capability rows (D1 3, D2 3, D3 4, D4 4) count the same fourteen the other way, the row-and-column consistency the engine verified. Option 0 invents an even spread: the two text files are the busiest columns at four entries each, and no column in the roster fills to a uniform three. Option 2 invents a five-entry ledger column and demotes the log stream to one — but the appenders census pins the log stream’s appenders as D3 and D4, two domains, two entries. Option 3 reaches fourteen by the wrong road: invoice.txt holds exactly 2 entries and the log stream exactly 2, so its 3-and-1 split double-counts one object and drops another. Option 4 mistakes what an ACL lists — one entry per domain-and-object pairing in that object’s column, not one per object; the fourteen are the matrix’s non-empty cells, re-shelved by column.',
      },
      {
        q: 'The salt arithmetic of 9.2, pinned: a 16-bit salt, a 10,000-word dictionary, three stored hashes. What does salting cost the attacker, and by what factor does it multiply the attack?',
        options: [
          '10,000 × 3 = 30,000 trials either way — the salt changes how hashes are stored, not how many trials a dictionary attack needs.',
          '10,000 × 65,536 = 655,360,000 trials — a 65,536-fold multiplier, one variant per word in the dictionary.',
          '10,000 × 3 × 65,536 = 1,966,080,000 trials — a 196,608-fold multiplier, the variant count times the hash count.',
          '10,000 × 3 = 30,000 unsalted, and 30,000 × 16 = 480,000 salted — a 16-fold multiplier, one per salt bit.',
          '65,536 trials in total — the dictionary is walked once per salt variant, and the three hashes share the walk.',
        ],
        answer: 2,
        explain: 'The pinned economics: unsalted, one pass of the 10,000-word dictionary covers all three hashes, because the same password hashes the same way everywhere — 10,000 trials. A 16-bit salt gives 65,536 variants per password, so two users with the same password get different hashes; every stored hash must be attacked under its own salt, word by word and variant by variant: 10,000 × 3 × 65,536 = 1,966,080,000 trials — the multiplier 196,608 = 3 × 65,536, the hash count times the variant count. Option 0 misses the whole point: the salt exists precisely to make the trials multiply. Option 1 prices one hash’s variants and forgets the three hashes. Option 3 confuses bits with variants — sixteen bits mean 65,536 variants, not sixteen. Option 4 imagines a shared walk; there is no common pass, because no two hashes share a salt.',
      },
      {
        q: 'A type-2 hosted hypervisor runs a guest that makes one syscall round trip. Count the mode crossings, and name the bill the census says the type-1 world exists to dodge.',
        options: [
          '2 crossings — the trap into the guest kernel and the matching return; the host is never involved in a guest’s syscall.',
          '3 crossings — guest user to guest kernel, guest kernel to the VMM, and the return — with the host kernel sitting below it all and never seeing the call.',
          '8 crossings — each of the four legs doubles at the x86’s four rings, ring 0 through ring 3.',
          '16 crossings — two traps times four rings times two directions, the worst case the ring ladder allows.',
          '4 crossings — 2 forward crossings (guest user → guest kernel, then VMM/host user → host kernel) doubled by the return — and one crossing fewer per call is why the type-1 world exists.',
        ],
        answer: 4,
        explain: 'The pinned mode-crossing census: the guest user traps into the guest kernel — crossing 1; the guest kernel, believing itself privileged on real hardware, is in fact a host user process, so its privileged act traps again into the host kernel through the VMM — crossing 2; and the return walks both crossings back: 2 forward crossings × 2 directions = 4. The type-1 bare-metal hypervisor removes the host-OS layer, so the guest kernel talks to the hypervisor directly — one crossing fewer per call, which at syscall rates is a bill a datacentre feels. Option 0 forgets the host: a type-2 guest’s kernel is just a process from the host’s point of view. Option 1 stops at the VMM without pricing the host kernel’s trap. Options 2 and 3 multiply by the ring count — the census counts mode crossings, user to kernel and back, not ring-number arithmetic; the four rings are privilege levels, not a toll schedule.',
      },
      {
        q: 'The honest trade between the ACL column and the capability row — two readings of the same matrix — stated fairly:',
        options: [
          'The capability row revokes with one edit while the ACL column must chase every holder — capability systems bought cheap revocation and the column pays for it.',
          'Neither reading can revoke at all without the back-pointer indirection table — the fourteen cells are frozen until a capability table is rebuilt.',
          'Both readings revoke in one edit, so the real trade is delegation speed — a row copies rights faster than a column admits them.',
          'The ACL column revokes one right with a single edit, while the capability row must chase every holder — cheap revocation on one side, cheap delegation on the other.',
          'Revocation is impossible in any access-matrix scheme — the matrix is a mechanism, and mechanisms never carry policy like revocation.',
        ],
        answer: 3,
        explain: 'The pinned revocation census: revoking one right without indirection means scanning — worst case all 14 non-empty cells; the ACL column revokes with one edit (find the object’s column, strike the entry), while the capability row must chase every holder of the right. Back-pointers — indirection through a capability table — are the fix that drops the chase to the single entry, which is why option 1 reads the law backwards: the plain matrix column revokes fine without them. Option 0 states the trade reversed — it is the column that revokes cheaply and the row that delegates cheaply, a domain holding the transfer right handing rights along its row without touching any column. Option 2 flattens the trade: the two readings differ exactly at revocation, and delegation is where the row wins. Option 4 overstates into nonsense — the matrix is a mechanism that enforces policy, and revocation is policy the mechanism executes, by edit or by scan.',
      },
      {
        q: 'The book’s contract for chapter 10, ‘The Synthesis and the Doorstep’, is pinned. What does the doorstep proper name — and hand over?',
        options: [
          'Distributed Systems networks the managers, and Cloud Computing rents them at scale — 9.3’s virtual machines handed over at the door, with the case studies continuing on the Drive.',
          'Embedded Systems and Distributed Systems — the two poles of the scale trade, one shrinking the manager onto a chip, the other spreading it across a network.',
          'Cloud Computing and Mobile Computing — the two renting models the life-cycle census priced in 9.3’s create, clone and delete walk.',
          'Cybersecurity and Cryptography — the theory 9.2 deferred to the shelf’s own book now returns as the door the synthesis opens onto.',
          'Real-Time Systems and Fault Tolerance — the two engineering disciplines the craft census adds to the Gantt traces and the banker’s tables.',
        ],
        answer: 0,
        explain: 'The pinned doorstep census: chapter 10 puts the manager on one page — from boot to file, with the mechanisms beside — takes the craft census (Gantt traces, banker’s tables, fault arithmetic) at gate-exam level, and names the doorsteps proper: Distributed Systems, which networks the managers, and Cloud Computing, which rents them at scale — with 9.3’s virtual machines handed over at the door, the modern deployment echo the unit declared, and the case studies continuing on the Drive. Option 1 substitutes embedded systems, a real topic of the wider field but not the named door. Option 2 swaps in mobile computing, which the life-cycle census never priced. Option 3 confuses the declared cross-reference — the Cybersecurity book owns the cryptography theory as a neighbour on the shelf, not as chapter 10’s door. Option 4 invents two disciplines and grafts them onto a craft census that names exactly three engines: the traces, the tables and the arithmetic.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'The cousin roster, read both ways. Illustration 2 priced the 3×4 cousin — E1 the payments daemon, E2 the audit clerk, E3 the night scanner, over ledger.db, rates.cfg, the vault drive and the spill log. Produce the ACL column census and the capability row census, check the two totals against each other, and answer the census questions: who can write ledger.db, who can append to the spill log, and who touches the vault drive at all. The solution figure draws the priced panel.',
            solution: [
              'Take the roster as Illustration 2 priced it: 3 domains × 4 objects — 12 cells, 8 non-empty (E1 fills 3, E2 fills 2, E3 fills 3).',
              'So, read it the column way, object by object: ledger.db is touched by E1, E2 and E3 — 3 entries; rates.cfg by E1 and E3 — 2; the vault drive by E1 alone — 1; the spill log by E2 and E3 — 2.',
              'Now, check the column total: 3 + 2 + 1 + 2 = 8 — the same eight the non-empty census counted.',
              'Now, read it the row way: E1 holds ledger.db {read, write}, rates.cfg {read} and the vault drive {append} — 3; E2 holds ledger.db {read} and the spill log {append} — 2; E3 holds ledger.db {read}, rates.cfg {read, write} and the spill log {read, append} — 3.',
              'Check the row total: 3 + 2 + 3 = 8 — row and column agree, one matrix, two readings, one census.',
              'Hence the census questions, straight off the cells: the writer of ledger.db is E1 alone (only its cell carries write); the appenders of the spill log are E2 and E3; and only E1 touches the vault drive, append and nothing more.',
            ],
            answer: 'ACL columns: ledger.db 3, rates.cfg 2, vault drive 1, spill log 2 — total 8; capability rows: E1 3, E2 2, E3 3 — total 8; ledger.db’s writer is E1 alone; the spill log’s appenders are E2 and E3; only E1 touches the vault drive.',
            figures: [
              {
                caption: 'The cousin roster priced: E1 holds {read, write} on ledger.db, {read} on rates.cfg and {append} on the vault drive; E2 holds {read} on ledger.db and {append} on the spill log; E3 holds {read} on ledger.db, {read, write} on rates.cfg and {read, append} on the spill log — 12 cells, 8 non-empty, the column census 3, 2, 1, 2 against the row census 3, 2, 3.',
                svg: os9RCousinMatrixSvg(),
              },
            ],
          },
          {
            q: 'The smash geometry, produced cold. A 64-byte stack buffer, the saved frame pointer 8 bytes above it, the saved return address 8 bytes above that: give the return address’s offset, the span an 80-byte input smashes, and the blind-guess bill a 64-bit canary charges — then say what the canary is checked against, and what it does not do.',
            solution: [
              'Take the stack’s order: the buffer occupies bytes 0 through 63; the saved frame pointer sits 8 bytes above the buffer’s end; the saved return address sits 8 bytes above that.',
              'So, the offset: 64 + 8 = 72 — the pinned smash offset, the return address’s seat.',
              'Now, the span: an 80-byte input writes 80 − 64 = 16 bytes past the end — exactly the saved frame pointer (8 bytes) plus the saved return address (8 bytes); the smash span is 80.',
              'Check the canary: it is a random value planted below the saved frame pointer and checked on return — a 64-bit canary charges $2^{64} = 18,446,744,073,709,551,616$ blind guesses.',
              'Hence the honest limits: the canary is checked against the value planted at entry, and it does not prevent the overflow — the smash still happens, byte for byte; the canary only prices the hijack.',
            ],
            answer: 'Offset 72; span 80 — the 16 bytes over are the saved FP plus the return address; the canary’s blind-guess bill is $2^{64} = 18,446,744,073,709,551,616$; it is checked against the value planted at entry, and it prices the hijack rather than healing the bug.',
          },
          {
            q: 'The type ladder, identified from products. Classify each of IBM LPAR, Oracle LDOM, Xen, Hyper-V, KVM, vSphere/ESXi, VirtualBox, VMware Workstation and Parallels into the ladder; state the tell you used; then say what paravirtualization changes about the guest, and what the type-0 rung’s creation rule is.',
            solution: [
              'Take the ladder’s question as the tell: what does the hypervisor boot on — firmware, the bare metal, or a host operating system?',
              'So, type 0, the firmware partition: IBM LPAR and Oracle LDOM — resources dedicated by firmware.',
              'Now, type 1, the bare-metal hypervisor: Xen, Hyper-V, KVM and vSphere/ESXi — the hypervisor owns the box, and the operating systems run inside the VMs it provides.',
              'Now, type 2, the hosted hypervisor: VirtualBox, VMware Workstation and Parallels — each rides a host OS, a program among programs.',
              'Check the side technique: paravirtualization modifies the guest so that it KNOWS it is virtualized and cooperates — the alternative is full emulation, which imitates a machine the guest never heard of.',
              'Hence the type-0 creation rule, the honest price of dedication: the creation fails unless the vCPUs it asks for — the pinned two — are free and unallocated.',
            ],
            answer: 'Type 0: IBM LPAR, Oracle LDOM (firmware, dedicated — creation fails if the vCPUs are not free); type 1: Xen, Hyper-V, KVM, vSphere/ESXi (bare metal, OSes inside the VMs); type 2: VirtualBox, VMware Workstation, Parallels (hosted, rides a host OS); the tell is what it boots on; paravirtualization makes the guest know and cooperate.',
          },
          {
            q: 'The two file censuses, verbatim. Give /etc/passwd’s seven fields and /etc/shadow’s nine; state the three field-2 conventions of passwd and what each means; and say who may read the shadow file and which three utilities run setuid root to write it.',
            solution: [
              'Take /etc/passwd first, all seven fields: name, password, uid, gid, gecos, home, shell.',
              'So, /etc/shadow, all nine: login, hash, lastchg, min, max, warn, inactive, expire, flag.',
              'Now, the field-2 conventions of passwd: x means the hash lives in shadow; * means the login is disabled; a blank means no password is required — the red flag.',
              'Check the guard: the shadow file is root-readable only — the hashes left the world-readable passwd — and passwd, chfn and chsh run setuid root, so ordinary users change their own rows through the utilities without ever opening the file.',
              'Hence the split in one sentence: passwd is the public directory, shadow the vault, and the setuid trio is the only legal door between them.',
            ],
            answer: 'passwd: name, password, uid, gid, gecos, home, shell; shadow: login, hash, lastchg, min, max, warn, inactive, expire, flag; x = hash in shadow, * = disabled, blank = no password required; shadow is root-readable only; passwd, chfn and chsh run setuid root.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Price the cousin salt space. A site salts with 12 bits instead of 9.2’s 16. Give the variant count; then price an 8,000-word dictionary against 2 stored hashes — the unsalted walk, the salted walk, and the multiplier. Work every multiplication.',
            solution: [
              'Take the variant count first: 12 bits give $2^{12} = 4,096$ variants per password — the cousin of the pinned $2^{16} = 65,536$.',
              'So, the unsalted walk: with no salt, the same password hashes the same way everywhere, so one pass of the dictionary covers every copy — 8,000 trials against the 2 stored hashes.',
              'Now, the salted walk: each hash carries its own salt, so every word must be tried under every variant for each hash — 8,000 × 2 × 4,096 trials.',
              'Check the arithmetic: 8,000 × 2 = 16,000; then 16,000 × 4,096 = 65,536,000 — the salted bill.',
              'Check the multiplier: 65,536,000 ÷ 8,000 = 8,192 = 2 × 4,096 — the hash count times the variant count, exactly the shape of the pinned 196,608 = 3 × 65,536.',
              'Hence the method, which is the keeper: the multiplier is always hashes × variants — the census transfers, the arithmetic is new.',
            ],
            answer: 'A 12-bit salt gives $2^{12} = 4,096$ variants; unsalted, 8,000 trials; salted, 8,000 × 2 × 4,096 = 65,536,000 trials — an 8,192-fold multiplier, the hashes (2) times the variants (4,096).',
          },
          {
            q: 'Complete the PAM verdict table. The pinned stack runs pam_securetty(required), pam_unix(required), pam_tally(required), pam_nologin(requisite) — and the nologin module FAILS. State, for each module, whether it executes and what it contributes, and give the final verdict. Then re-run the table with pam_unix failing instead (required) and nologin passing — and say what changes and what does not.',
            solution: [
              'Take the pinned stack in order: pam_securetty, pam_unix, pam_tally — all required — and pam_nologin, requisite, sitting last.',
              'So, the pinned run: all four modules execute; the three required modules pass and accumulate their verdicts; the requisite fails, and a requisite failure aborts — the verdict is deny, the failure registered fast after the whole stack had already run.',
              'Now, the variation: pam_unix fails, required — and a required failure keeps counting, so execution continues: pam_tally runs and passes, pam_nologin runs and passes.',
              'Check the verdict: the accumulated failure still denies the login — deny again, but by accumulation rather than by abort.',
              'Hence the control census in one line: required keeps counting — every module runs and the verdict sums; requisite stops the count — nothing after it runs. Both tables end in deny, by different roads.',
            ],
            answer: 'Pinned run: all four execute, the three required pass and accumulate, the requisite fails and aborts — deny. Variation: pam_unix fails but is required, so counting continues — all four still execute, and the accumulated failure denies again; the road changes (abort vs accumulate), the verdict does not.',
          },
          {
            q: 'Order the layer lookup. The 5-layer image runs, top to bottom: app code, app config, python runtime, distro base, kernel-adjacent libs. Walk the lookup for the python interpreter; then for a shell utility that lives in the distro base; then say what happens when the container writes its own rates file — and what stays true about the 5-layer image throughout.',
            solution: [
              'Take the walk’s law: reads walk top-down, and the first match wins.',
              'So, the python interpreter: the walk consults the app-code layer (miss), the app-config layer (miss), and answers at the third layer — the python runtime: 3 layers consulted, found at the runtime layer, the pinned walk.',
              'Now, the shell utility from the distro base: app code (miss), app config (miss), python runtime (miss), distro base (hit) — 4 layers consulted, found at the fourth.',
              'Check the write: a write edits no layer — the file is copied up into a fresh 6th writable layer, copy-on-write, and later reads find it there first, at the top.',
              'Hence the honesty that holds throughout: the 5-layer image stays immutable — every write lands in the 6th — and the container shares the host kernel, so there is no guest kernel to boot.',
            ],
            answer: 'The interpreter: 3 layers consulted, found at the python runtime layer; the base utility: 4 layers consulted, found at the distro base; a write copies up into the fresh 6th COW layer — and the 5-layer image stays immutable, with the host kernel shared and no guest kernel to boot.',
          },
          {
            q: 'Walk the portals and price the revocation. In 9.1’s roster, D4 holds transfer-to-D2 and D1 holds switch-to-D3. Say what D4 may do to its tape rights and what happens to D2’s tape cell when it does; say what a switch actually changes; then price revoking one right with and without back-pointers, and state the split reading of who revokes cheaply.',
            solution: [
              'Take the copy rule: copy(right, from Di to Dj) is legal only when the transfer right sits in the (Di, Dj) cell — D4 holds transfer-to-D2, so the copy is legal.',
              'So, D4 transfers its tape rights — read and append — to D2: D2’s tape cell becomes {read, append}.',
              'Now, the switch: switch(Di to Dj) is legal only when switch sits in the (Di, Dj) cell; D1 holds switch-to-D3, and a switch is a capability-list rebind — the process changes which row it reads, with ZERO hardware crossings.',
              'Check the contrast: a transfer copies rights between rows — data movement; a switch re-points the process at a different row — a pointer change.',
              'Now, the revocation price: without indirection, revoking one right means scanning for its holder — worst case all 14 non-empty cells; with back-pointers, the cost falls to the single entry.',
              'Hence the split reading: the ACL column revokes with one edit; the capability row must chase every holder — cheap delegation against cheap revocation, the honest trade of the two views.',
            ],
            answer: 'D4 may transfer its tape read and append to D2 (transfer sits in the D4→D2 cell), making D2’s tape cell {read, append}; a switch — D1→D3, switch in the cell — is a rebind with zero hardware crossings; revocation costs worst case 14 cells scanned without indirection, one entry with back-pointers; the column edits once, the row chases.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Walk the cousin overcommit ledger. A 24-GB host runs four guests, each configured for 8 GB, and 25% of each guest’s resident memory is identical across all four. Give the configured total, the overcommit ratio, the dedup saving and the honest footprint — then say what the remainder rides on, and how the method mirrors 9.3’s pinned ledger. The solution figure draws the ledger.',
            solution: [
              'Take the configured total first: four guests at 8 GB each — 4 × 8 = 32 GB configured against 24 GB physical.',
              'So, the ratio: 32 over 24 = $\\frac{4}{3}$, about 1.33 — the cousin of the pinned 24-on-16 at 1.5, priced by the same division.',
              'Now, the dedup: 25% of each guest’s 8 GB is 2 GB; across four guests that is 4 × 2 = 8 GB of identical pages, shared down to one 2-GB copy.',
              'Check the saving: 8 − 2 = 6 GB — the same slab arithmetic as the pinned 4-GB saving, $(4 - 1) \\times 2$ against the pin’s $(3 - 1) \\times 2$.',
              'Now, the honest footprint: 32 − 6 = 26 GB — still 2 GB over the 24-GB bar, so dedup alone does not close the gap; the remainder rides on pages the guests never touch at once — overcommit is a statistical bet.',
              'Hence the mirror: the pinned ledger ran 24 GB on 16 GB at ratio 1.5 with a 4-GB saving; the cousin runs 32 on 24 at $\\frac{4}{3}$ with a 6-GB saving — the method transfers whole, and the honest lever behind cloud oversubscription is the same lever in both.',
            ],
            answer: '32 GB configured on 24 GB — ratio $\\frac{4}{3}$, about 1.33; the identical 25% is 4 × 2 GB shared down to one copy, saving 6 GB; the honest footprint is 32 − 6 = 26 GB, still 2 GB over — the rest rides on untouched pages, exactly as the pinned 24-on-16 ledger’s 20 GB rode past 16.',
            figures: [
              {
                caption: 'The cousin overcommit ledger: four guest bars of 8 GB each — 32 GB configured — every bar carrying its 2-GB identical slab, stacked above the 24-GB host bar; the worked arithmetic at the right runs 4 × 8 = 32, ratio 32/24 = 4/3, the 4 × 2 GB shared down to one 2-GB copy, the 6-GB saving, and the honest footprint of 26 GB — still 2 GB over the bar.',
                svg: os9RCousinLedgerSvg(),
              },
            ],
          },
          {
            q: 'Count the cousin gate walk. A ring-3 process issues 6 syscalls and takes 2 timer interrupts, then switches from D1 to D3 by a legal switch. Count the gates crossed, split by kind; say what the switch adds to the hardware count; and compare the walk with the pinned 4-and-1 walk of 9.1.',
            solution: [
              'Take the census’s rule: ring crossings are gates — every syscall instruction is a syscall gate, and every trap or interrupt is a trap gate; the pinned walk priced 4 syscalls and 1 timer interrupt as 5 gates.',
              'So, the cousin: the 6 syscalls contribute 6 syscall gates; the 2 timer interrupts contribute 2 trap gates.',
              'Now, the sum: 6 + 2 = 8 gates — the same arithmetic, new numbers.',
              'Check the switch: switching from D1 to D3 is a capability-list rebind — a policy act inside the matrix that contributes ZERO hardware crossings; the gate count stays 8.',
              'Hence the comparison: the pin’s 4 + 1 = 5 gates and the cousin’s 6 + 2 = 8 gates differ only in the operands — and in both walks, the switch is the one move that never touches the hardware.',
            ],
            answer: '6 syscall gates + 2 trap gates = 8 gates; the switch adds zero crossings, being a rebind rather than a trap; the pinned walk’s 4 syscalls + 1 timer interrupt = 5 gates is the same arithmetic with different operands.',
          },
          {
            q: 'Name the route into chapter 10. Trace the four bridges from the earlier chapters into this unit — chapters 1, 2, 6 and 8 — then state what the synthesis does with each flagship: the manager on one page, the craft census, and the two doorsteps. The solution figure draws the dependency route.',
            solution: [
              'Take the four bridges: chapter 1’s dual-mode bit returns twice — as 9.1’s ring ladder and as 9.3’s hypervisor problem; chapter 2’s uid identity returns as 9.1’s domain; chapter 6’s page tables return as the guest’s shadow tables in 9.3; chapter 8’s /etc returns as the shadow file in 9.2’s practice census.',
              'So, the manager on one page: chapter 10 walks the arc from boot to file with the mechanisms beside it — the whole book’s manager drawn as a single page, the bridges cashed.',
              'Now, the craft census: the engines at gate-exam level — Gantt traces from the scheduling work, banker’s tables from the deadlock work, fault arithmetic from the memory work; produced, not recognized.',
              'Check the doorsteps: Distributed Systems networks the managers — processors that share neither memory nor clock, joined by network; Cloud Computing rents them at scale, with 9.3’s virtual machines handed over at the door — and the case studies continue on the Drive.',
              'Hence the route in one sentence: four bridges in, one page of manager, a census of engines, two doors out — and the unit you just closed is the last room before the door.',
            ],
            answer: 'ch.1 → the ring ladder and the hypervisor’s problem; ch.2 → the domain; ch.6 → the guest’s shadow tables; ch.8 → the shadow file; ch.10 → the manager on one page (boot to file, mechanisms beside), the craft census (Gantt traces, banker’s tables, fault arithmetic), and the doorsteps — Distributed Systems and Cloud Computing, 9.3’s VMs handed over, with the case studies on the Drive.',
            figures: [
              {
                caption: 'The dependency route: nine chapter chips — ch.1’s dual-mode manager, ch.2’s processes and uid, ch.3’s Gantt traces, ch.4’s tools, ch.5’s banker’s tables, ch.6’s page tables and fault arithmetic, ch.7’s files, ch.8’s /etc and /dev, and ch.9 highlighted as this unit — flowing into chapter 10’s door, with the four bridges named beneath and the two doorstep panels — Distributed Systems and Cloud Computing — waiting below the door.',
                svg: os9RDoorstepSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
