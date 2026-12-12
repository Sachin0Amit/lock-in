import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 10.R — ‘Unit 10 and Book Completion Review’ — part C
// (builders for the three SOLUTION figures — the craft-cousin panel, the
// nines-ladder cousin and the registered THE SHELF DOORSTEP graph —
// plus the LAST third of the lesson: the shelf doorstep (the OS book
// complete; Distributed Systems and Cloud Computing named as the next
// stops; the case studies on the Drive), the quiz (key V-OS10R
// [2, 1, 0, 3, 4]) and the exercises — eleven questions on three rungs
// spanning all three content seats, every cousin number our own and
// worked in the solution steps.)
// Pinned ground: pins-os10.txt sections A-D, quoted exactly.
// =====================================================================

// ---------------------------------------------------------------------
// SOLUTION FIGURE 1 — THE CRAFT-COUSIN PANEL. The self-test’s Gantt
// engine priced on our own fresh workload — M 6, N 12, O 3, P 9, all
// arriving at 0: the FCFS trace M→N→O→P (waits 0, 6, 18, 21 — average
// 11.25; turnarounds 6, 18, 21, 30 — average 18.75) against the SJF
// trace O→M→P→N (waits 0, 3, 9, 18 — average 7.5; turnarounds 3, 9,
// 18, 30 — average 15), with the worked ledger: 15 wait-seconds saved,
// the gap 3.75, both turnaround averages closing against the 7.5 mean
// burst.
// ---------------------------------------------------------------------
function os10RCraftPanelSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const x0 = 70
  const sc = 20
  const colors = ['#16a34a', '#d97706', '#0d9488', '#ea580c']
  const seg = (t1: number, t2: number, y: number, label: string, color: string): string => {
    const xa = x0 + t1 * sc
    const w = (t2 - t1) * sc
    return `
<rect x="${xa}" y="${y}" width="${w}" height="32" rx="4" fill="${color}" fill-opacity="0.16" stroke="${color}" stroke-width="1.4"/>
<text x="${xa + w / 2}" y="${y + 20}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534" ${halo}>${label}</text>`
  }
  const under = (t1: number, t2: number, y: number, w: string, ta: string): string => {
    const cx = x0 + ((t1 + t2) / 2) * sc
    return `\n<text x="${cx}" y="${y}" text-anchor="middle" font-size="9.5" fill="#166534" ${halo}>${w}</text>\n<text x="${cx}" y="${y + 15}" text-anchor="middle" font-size="9.5" fill="#0d9488" ${halo}>${ta}</text>`
  }
  const ticks = (y: number, ty: number): string => {
    let t = ''
    for (let v = 0; v <= 30; v += 6) {
      const x = x0 + v * sc
      t += `\n<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 6}" stroke="#0d9488" stroke-width="1.2"/><text x="${x}" y="${ty}" text-anchor="middle" font-size="9.5" fill="#0f766e" ${halo}>${v}</text>`
    }
    return t
  }
  let body = ''
  body += `\n<text x="70" y="84" font-size="10.5" font-weight="700" fill="#166534" ${halo}>FCFS — order M, N, O, P</text>`
  body += `\n<text x="670" y="84" text-anchor="end" font-size="10.5" font-weight="700" fill="#d97706" ${halo}>avg wait 11.25 · avg turnaround 18.75</text>`
  body += seg(0, 6, 94, 'M · 6', colors[0])
  body += seg(6, 18, 94, 'N · 12', colors[1])
  body += seg(18, 21, 94, 'O · 3', colors[2])
  body += seg(21, 30, 94, 'P · 9', colors[3])
  body += under(0, 6, 138, 'w 0', 'TA 6')
  body += under(6, 18, 138, 'w 6', 'TA 18')
  body += under(18, 21, 138, 'w 18', 'TA 21')
  body += under(21, 30, 138, 'w 21', 'TA 30')
  body += ticks(166, 182)
  body += `\n<text x="70" y="208" font-size="10.5" font-weight="700" fill="#166534" ${halo}>SJF — order O, M, P, N</text>`
  body += `\n<text x="670" y="208" text-anchor="end" font-size="10.5" font-weight="700" fill="#d97706" ${halo}>avg wait 7.5 · avg turnaround 15</text>`
  body += seg(0, 3, 218, 'O · 3', colors[2])
  body += seg(3, 9, 218, 'M · 6', colors[0])
  body += seg(9, 18, 218, 'P · 9', colors[3])
  body += seg(18, 30, 218, 'N · 12', colors[1])
  body += under(0, 3, 262, 'w 0', 'TA 3')
  body += under(3, 9, 262, 'w 3', 'TA 9')
  body += under(9, 18, 262, 'w 9', 'TA 18')
  body += under(18, 30, 262, 'w 18', 'TA 30')
  body += ticks(290, 306)
  const ledger = [
    'FCFS waits: 0 + 6 + 18 + 21',
    '= 45 → 45 ÷ 4 = 11.25',
    'FCFS TAs: 6 + 18 + 21 + 30',
    '= 75 → 75 ÷ 4 = 18.75',
    'SJF waits: 0 + 3 + 9 + 18',
    '= 30 → 30 ÷ 4 = 7.5',
    'SJF TAs: 3 + 9 + 18 + 30',
    '= 60 → 60 ÷ 4 = 15',
  ]
  let ledgerText = ''
  for (let i = 0; i < ledger.length; i++) {
    ledgerText += `\n<text x="716" y="${130 + i * 24}" font-size="10.5" fill="#166534" ${halo}>${ledger[i]}</text>`
  }
  return `<svg viewBox="0 0 1040 456" role="img" aria-label="The Gantt cousin priced both ways on a common zero-to-thirty time axis. The FCFS trace runs M for 6, then N for 12, then O for 3, then P for 9 — waits 0, 6, 18 and 21, turnarounds 6, 18, 21 and 30, average wait 11.25 and average turnaround 18.75. The SJF trace runs O, M, P, N — waits 0, 3, 9 and 18, turnarounds 3, 9, 18 and 30, average wait 7.5 and average turnaround 15. The worked ledger at the right: FCFS waits 0 plus 6 plus 18 plus 21 equals 45, average 11.25; FCFS turnarounds sum 75, average 18.75; SJF waits sum 30, average 7.5; SJF turnarounds sum 60, average 15; saved 45 minus 30 equals 15 wait-seconds; the average gap 11.25 minus 7.5 equals 3.75; and the check — each average turnaround equals its average wait plus the 7.5 mean burst, 18.75 and 15 both closing." ${font}>
  <g fill="#5eead4" opacity="0.3">
    <circle cx="200" cy="70" r="2"/><circle cx="600" cy="64" r="2"/><circle cx="980" cy="72" r="2"/>
    <circle cx="80" cy="440" r="2"/><circle cx="520" cy="448" r="2"/><circle cx="960" cy="444" r="2"/>
  </g>
  <text x="520" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>THE GANTT COUSIN, PRICED BOTH WAYS — M 6 · N 12 · O 3 · P 9, all arrive 0</text>
  <text x="520" y="52" text-anchor="middle" font-size="11" fill="#0d9488" ${halo}>a fresh workload, our own — the method is the pinned W/X/Y/Z census’s, the operands are new</text>${body}
  <rect x="700" y="84" width="316" height="360" rx="10" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
  <text x="858" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e" ${halo}>THE LEDGER, WORKED</text>${ledgerText}
  <text x="716" y="332" font-size="11" font-weight="700" fill="#ea580c" ${halo}>saved: 45 − 30 = 15 wait-seconds</text>
  <text x="716" y="356" font-size="11" font-weight="700" fill="#ea580c" ${halo}>the gap: 11.25 − 7.5 = 3.75</text>
  <text x="716" y="384" font-size="10.5" fill="#166534" ${halo}>the check: each avg TA = its</text>
  <text x="716" y="400" font-size="10.5" fill="#166534" ${halo}>avg wait + 7.5, the mean burst —</text>
  <text x="716" y="416" font-size="10.5" fill="#166534" ${halo}>11.25 + 7.5 = 18.75 · 7.5 + 7.5 = 15</text>
  <text x="375" y="344" text-anchor="middle" font-size="10.5" fill="#0d9488" ${halo}>the same workload, two orders — the short job first is the whole trick</text>
  <text x="375" y="366" text-anchor="middle" font-size="10.5" fill="#0d9488" ${halo}>the pinned shape: 13.5 vs 9.5, 16 saved, gap 4.0 — the cousin: 11.25 vs 7.5, 15 saved, gap 3.75</text>
</svg>`
}

// ---------------------------------------------------------------------
// SOLUTION FIGURE 2 — THE NINES-LADDER COUSIN. The pinned four rungs
// (99% → 5,256 min = 3.65 days; 99.9% → 525.6 min = 8.76 hours; 99.99%
// → 52.56 min; 99.999% → 5.256 min) with the NEW 99.95% rung priced
// in orange — 525,600 × 0.0005 = 262.8 minutes = 4.38 hours, exactly
// half the three-nines figure — bars log-scaled, the worked
// arithmetic beneath.
// ---------------------------------------------------------------------
function os10RNinesCousinSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const rungs = [
    { label: 'two nines · 99%', value: '5,256 min = 3.65 days', log: 3.7206, hot: false },
    { label: 'three nines · 99.9%', value: '525.6 min = 8.76 hours', log: 2.7206, hot: false },
    { label: 'the new rung · 99.95%', value: '262.8 min = 4.38 hours', log: 2.4197, hot: true },
    { label: 'four nines · 99.99%', value: '52.56 min', log: 1.7206, hot: false },
    { label: 'five nines · 99.999%', value: '5.256 min', log: 0.7206, hot: false },
  ]
  const bx = 268
  let body = ''
  for (let i = 0; i < rungs.length; i++) {
    const r = rungs[i]
    const y = 92 + i * 56
    const w = Math.round((r.log / 3.7206) * 560)
    const fill = r.hot ? '#ffedd5' : '#fef3c7'
    const stroke = r.hot ? '#ea580c' : '#16a34a'
    const ink = r.hot ? '#ea580c' : '#166534'
    body += `
<rect x="${bx}" y="${y}" width="${w}" height="30" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${r.hot ? 1.8 : 1.3}"/>
<text x="24" y="${y + 20}" font-size="11" font-weight="700" fill="${ink}" ${halo}>${r.label}</text>
<text x="${bx + w + 12}" y="${y + 20}" font-size="11" font-weight="700" fill="${ink}" ${halo}>${r.value}</text>`
  }
  return `<svg viewBox="0 0 1040 444" role="img" aria-label="The new rung priced on the five-nines ladder, bars log-scaled. Two nines, 99%, gives 5,256 minutes — 3.65 days down per year. Three nines, 99.9%, gives 525.6 minutes — 8.76 hours. The new rung, 99.95%, in orange: 525,600 times 0.0005 equals 262.8 minutes — 4.38 hours, exactly half the three-nines figure. Four nines, 99.99%, gives 52.56 minutes. Five nines, 99.999%, gives 5.256 minutes. The arithmetic strip beneath: the new rung worked as 525,600 times 0.0005 equals 262.8 minutes, converted 262.8 divided by 60 equals 4.38 hours; and the ladder still spans 5,256 divided by 5.256 equals a 1,000-fold difference from two nines to five — each added nine divides the downtime by ten." ${font}>
  <g fill="#5eead4" opacity="0.3">
    <circle cx="200" cy="70" r="2"/><circle cx="600" cy="64" r="2"/><circle cx="980" cy="72" r="2"/>
    <circle cx="60" cy="424" r="2"/><circle cx="520" cy="432" r="2"/><circle cx="960" cy="428" r="2"/>
  </g>
  <text x="520" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>THE NINES COUSIN — a new rung priced on the five-nines ladder</text>
  <text x="520" y="52" text-anchor="middle" font-size="11" fill="#0d9488" ${halo}>525,600 minutes per year · bar lengths log-scaled · the new rung in orange</text>${body}
  <rect x="24" y="364" width="984" height="54" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="516" y="386" text-anchor="middle" font-size="11" font-weight="700" fill="#166534" ${halo}>the new rung worked: 525,600 × 0.0005 = 262.8 minutes → 262.8 ÷ 60 = 4.38 hours down per year</text>
  <text x="516" y="406" text-anchor="middle" font-size="10.5" fill="#0d9488" ${halo}>exactly half of three nines’ 525.6 minutes — and the ladder still spans 5,256 ÷ 5.256 = 1,000× from two nines to five</text>
  <text x="520" y="436" text-anchor="middle" font-size="10.5" fill="#0d9488" ${halo}>each added nine divides the downtime by ten — 3.65 days · 8.76 hours · 52.56 minutes · 5.256 minutes</text>
</svg>`
}

// ---------------------------------------------------------------------
// SOLUTION FIGURE 3 (the registered builder) — THE SHELF DOORSTEP.
// The dependency graph of the shelf: the OS book complete — ten
// chapter chips from ch.1’s mode bit to ch.10’s synthesis, the
// 10-of-10, 47-lesson badge — arrowed into the two named next stops:
// Distributed Systems (networks the managers) and Cloud Computing
// (rents them at scale, the IaaS/PaaS/SaaS theory belonging to that
// book), with the case studies continuing on the Drive.
// ---------------------------------------------------------------------
function os10RShelfSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const chapters = [
    'ch.1 the mode bit · 5',
    'ch.2 fork and the PCB · 5',
    'ch.3 the Gantt trace · 4',
    'ch.4 the critical section · 5',
    'ch.5 the Banker walk · 5',
    'ch.6 the page walk · 5',
    'ch.7 the inode ladder · 5',
    'ch.8 the single tree · 5',
    'ch.9 the access matrix · 4',
    'ch.10 the synthesis · 4',
  ]
  let rows = ''
  for (let i = 0; i < chapters.length; i++) {
    rows += `\n<text x="40" y="${128 + i * 19}" font-size="10" fill="#166534" ${halo}>${chapters[i]}</text>`
  }
  return `<svg viewBox="0 0 1040 444" role="img" aria-label="The shelf doorstep: the OS book complete at left — ten chapter chips from chapter 1’s mode bit with 5 seats, chapter 2’s fork and PCB with 5, chapter 3’s Gantt trace with 4, chapter 4’s critical section with 5, chapter 5’s Banker walk with 5, chapter 6’s page walk with 5, chapter 7’s inode ladder with 5, chapter 8’s single tree with 5, chapter 9’s access matrix with 4, chapter 10’s synthesis with 4 — the badge reading 10 of 10 chapters, 47 lessons. Two arrows lead to the named next stops: Distributed Systems, which networks the managers — loosely coupled nodes on a communication network, the migration trio, the five design issues, the distributed file system line; and Cloud Computing, which rents the managers at scale — the IaaS, PaaS and SaaS theory belonging to the Cloud Computing book, declared here and not duplicated. Beneath, the chip: the case studies continue on the Drive — the Linux census of 1991 and the 80386 walks on beside the reader." ${font}>
  <g fill="#5eead4" opacity="0.3">
    <circle cx="200" cy="68" r="2"/><circle cx="620" cy="62" r="2"/><circle cx="980" cy="70" r="2"/>
    <circle cx="60" cy="428" r="2"/><circle cx="520" cy="436" r="2"/><circle cx="960" cy="432" r="2"/>
  </g>
  <text x="520" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>THE SHELF DOORSTEP — the OS book closed, the next stops named</text>
  <text x="520" y="52" text-anchor="middle" font-size="11" fill="#0d9488" ${halo}>the manager’s arc ends where the network’s begins</text>
  <rect x="24" y="80" width="310" height="280" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="179" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="#166534" ${halo}>THE OS BOOK — COMPLETE</text>${rows}
  <rect x="54" y="320" width="250" height="26" rx="10" fill="#fcd34d" fill-opacity="0.45" stroke="#ea580c" stroke-width="1.4"/>
  <text x="179" y="337" text-anchor="middle" font-size="11" font-weight="700" fill="#166534" ${halo}>10 of 10 · 47 lessons</text>
  <line x1="338" y1="145" x2="592" y2="145" stroke="#d97706" stroke-width="1.6"/>
  <polygon points="600,145 592,140.5 592,149.5" fill="#d97706"/>
  <line x1="338" y1="295" x2="592" y2="295" stroke="#d97706" stroke-width="1.6"/>
  <polygon points="600,295 592,290.5 592,299.5" fill="#d97706"/>
  <rect x="600" y="80" width="416" height="130" rx="10" fill="#ffedd5" stroke="#0d9488" stroke-width="1.5"/>
  <text x="808" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e" ${halo}>DISTRIBUTED SYSTEMS</text>
  <text x="808" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${halo}>networks the managers</text>
  <text x="808" y="140" text-anchor="middle" font-size="10" fill="#166534" ${halo}>loosely coupled nodes on a</text>
  <text x="808" y="156" text-anchor="middle" font-size="10" fill="#166534" ${halo}>communication network · the</text>
  <text x="808" y="172" text-anchor="middle" font-size="10" fill="#166534" ${halo}>migration trio · the five</text>
  <text x="808" y="188" text-anchor="middle" font-size="10" fill="#166534" ${halo}>design issues · the DFS line</text>
  <rect x="600" y="230" width="416" height="130" rx="10" fill="#ffedd5" stroke="#0d9488" stroke-width="1.5"/>
  <text x="808" y="254" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e" ${halo}>CLOUD COMPUTING</text>
  <text x="808" y="270" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${halo}>rents the managers at scale</text>
  <text x="808" y="290" text-anchor="middle" font-size="10" fill="#166534" ${halo}>the IaaS/PaaS/SaaS theory</text>
  <text x="808" y="306" text-anchor="middle" font-size="10" fill="#166534" ${halo}>belongs to the Cloud</text>
  <text x="808" y="322" text-anchor="middle" font-size="10" fill="#166534" ${halo}>Computing book — declared,</text>
  <text x="808" y="338" text-anchor="middle" font-size="10" fill="#166534" ${halo}>not duplicated</text>
  <rect x="24" y="380" width="984" height="44" rx="10" fill="#fef3c7" stroke="#ea580c" stroke-width="1.4"/>
  <text x="516" y="406" text-anchor="middle" font-size="11" font-weight="700" fill="#166534" ${halo}>THE CASE STUDIES CONTINUE ON THE DRIVE — the Linux census (1991, the 80386) walks on beside you</text>
</svg>`
}

export const blocks10Rc: Block[] = [
  {
    kind: 'heading',
    text: 'The shelf doorstep',
  },
  {
    kind: 'para',
    text: 'The OS book closes complete: ten chapters, 47 lessons, one arc — the trap census to the doorsteps, boot to synthesis, the mode bit to the hypervisor. The reader who has walked every station owns the manager of one machine. They can create processes and count them, schedule them and price the schedule, fence their races, declare their deadlocks safe or stuck, hand them memory that never runs out, name their files so the names outlive them, mount those files on one tree, guard the whole with a matrix, and — when the machine itself must be multiplied — stand a hypervisor under it. That was the promise ch.1 made, and the book has now kept it: to explain the manager by building it, mechanism by mechanism, until the reader can produce every piece cold.',
  },
  {
    kind: 'para',
    text: 'Past the door, the shelf continues, and the index names the next stops. Distributed Systems networks the managers: the ground seat 10.3 walked becomes a book of its own, where the loosely coupled nodes, the client-server and peer-to-peer configurations, the migration trio, the five design issues and the distributed file systems are studied for their own sake — where the manager of one machine becomes one node among many, and the questions change shape: not ‘which page do I replace’ but ‘which site holds the page, and what happens when the wire to it breaks’. The definition this book banked — a collection of loosely coupled nodes interconnected by a communication network, every node seeing the rest as remote and its own resources as local — is the first page of that next book, not the last page of this one.',
  },
  {
    kind: 'para',
    text: 'Cloud Computing rents the managers at scale, and the chapters on virtual machines pay off there: the hypervisor ladder of ch.9 is the machinery a cloud is built from, and the five-nines arithmetic is the contract a cloud sells by. The renting theory itself — IaaS, PaaS, SaaS, the layers a provider stacks to sell a machine it never hands over — belongs to the Cloud Computing book; this book declares the cross-reference and does not duplicate it, the same courtesy the security work extended to the Cybersecurity book next door on the shelf. And the case studies continue on the Drive: the living systems this book’s censuses verified — Linux chief among them, with its 1991 origin and its 80386 first target — walk on beside the reader as they cross the threshold.',
  },
  {
    kind: 'para',
    text: 'So the arc ends, and it ends on purpose rather than exhaustion: the manager’s arc ends where the network’s begins. One machine, fully understood — handed to the many. The reader who wants to know what happens when two of these machines must agree on one file, or ten thousand of them must share one queue, or a continent of them must survive one datacentre’s night, has a shelf waiting with their name on the next spines. The review closes the book; it does not close the subject. Few subjects stay closed — that is what makes them subjects.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE EXAM LEDGER, ONE LAST TIME',
    text: 'The GATE CSE S8 and UGC NET U5 lines this book serves, named one final time: ‘Security: protection, access matrix, program threats, system and network threats, cryptography, user authentication’ and ‘Virtual machines: types and implementations, virtualization’ — ch.9’s ground, plus the hypervisor half of ch.10’s doorstep. This review serves both lines at once: the ladder names every mechanism the syllabus lists, and the self-test ladder below prices the four numerical types the OS section of the paper actually asks — Gantt traces, banker’s tables, fault arithmetic, fork counts. The five-nines ladder and the migration trio serve the distributed boundary the NET paper probes. Produce them, timed, cold.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The book closes. What is the OS book’s final shape — the shape the completion census pins?',
        options: [
          '9 of 10 chapters stand complete, 47 lessons banked — the tenth chapter contributes no seats of its own, only this review.',
          '10 of 10 chapters, 47 lessons — but the four-seat chapters are ch.1, ch.3 and ch.9, the book opening light and closing light.',
          '10 of 10 chapters, 47 lessons — the ladder 5 + 5 + 4 + 5 + 5 + 5 + 5 + 5 + 4 + 4, with ch.3, ch.9 and ch.10 the three four-seat chapters.',
          '10 of 10 chapters, 47 lessons — the four-seat chapters are ch.3, ch.7 and ch.10, the file work compressed by design.',
          '10 of 10 chapters, 46 lessons — the review seat 10.R closes the book but does not count in the census, a colophon rather than a lesson.',
        ],
        answer: 2,
        explain: 'The pinned completion census: the book closes complete at 10 of 10 chapters and 47 lessons, the ladder running 5 + 5 + 4 + 5 + 5 + 5 + 5 + 5 + 4 + 4, and the three four-seat chapters are ch.3 (the scheduling craft), ch.9 (the trust work) and ch.10 (the synthesis itself). Option 0 miscounts the chapters — all ten stand complete, and ch.10 contributes its own four seats: 10.1, 10.2, 10.3 and 10.R. Option 1 names ch.1 as four-seat, but ch.1 runs a full five seats, and it drops ch.10 from the list entirely. Option 3 swaps in ch.7, which runs five seats — the file work was never compressed. Option 4 misprices the review seat: 10.R is a taught lesson with its own census, quiz and ladder, so the census banks 47 lessons, not 46.',
      },
      {
        q: 'Seat 10.2’s Gantt cousin priced one workload two ways — W 10, X 4, Y 16, Z 8, all arriving at 0. What did the census find?',
        options: [
          'FCFS order W, X, Y, Z averages wait 9.5; SJF order X, Z, W, Y averages wait 13.5 — the long job first wins, and the gap is 4.0.',
          'FCFS order W, X, Y, Z: waits 0, 10, 14, 30 — average wait 13.5, average turnaround 23; SJF order X, Z, W, Y: waits 0, 4, 12, 22 — average wait 9.5, average turnaround 19; SJF saves 16 wait-seconds, the gap 4.0.',
          'Both orders average the same wait — the workload’s total burst is order-invariant, so every average over the workload is too.',
          'SJF order X, Z, W, Y averages wait 9.5 but loses on turnaround: average turnaround 26 against FCFS’s 23 — the short order trades waits for completions.',
          'FCFS order W, X, Y, Z: waits 0, 10, 14, 30; SJF order X, Z, W, Y: waits 4, 8, 12, 16 — the average gap 2.0, four wait-seconds saved per process.',
        ],
        answer: 1,
        explain: 'The pinned craft census: FCFS runs W, X, Y, Z — waits 0, 10, 14 and 30 (each process waits out everything ahead of it), turnarounds 10, 14, 30 and 38, so the waits sum 54 and average 13.5 while the turnarounds sum 92 and average 23. SJF runs X, Z, W, Y — waits 0, 4, 12 and 22, turnarounds 4, 12, 22 and 38, so the waits sum 38 and average 9.5 while the turnarounds sum 76 and average 19. The short order saves 54 − 38 = 16 wait-seconds across the workload, and the average-wait gap is 13.5 − 9.5 = 4.0. Option 0 reverses the winner — with simultaneous arrivals, shortest-job-first is provably optimal for average waiting, and first-come-first-served cannot beat it. Option 2 confuses the invariant: the total burst (38) is order-invariant, but a process’s wait counts the bursts scheduled ahead of it, which the order changes. Option 3 invents a turnaround loss — SJF wins both averages here. Option 4 mis-prices SJF’s waits (Z waits out X’s 4, W waits out 12, Y waits out 22) and halves both the gap and the saving.',
      },
      {
        q: 'Seat 10.1’s case study pinned the Linux census. What does it say?',
        options: [
          'Development began in 1991 — Linus Torvalds, building a small self-contained kernel for the 80386, the first true 32-bit Intel processor; the first release had no networking and ran only on 80386-compatible Intel processors.',
          'Development began in 1985 — a university project to port UNIX to the 80286, a 16-bit part, with TCP/IP networking already in the first release.',
          'Linux is the Berkeley BSD kernel renamed — development began at Berkeley, and Torvalds merely joined the project later.',
          'Development began in 1991 — a monolithic commercial kernel for the 80486, licensed per-CPU and shipped with networking from the first release.',
          'Development began in 1991 — a small kernel for the 80386, but the first release already ran on SPARC and Alpha workstations alongside the Intel PC.',
        ],
        answer: 0,
        explain: 'The pinned Linux census: development began in 1991, when Linus Torvalds set out to build a small but self-contained kernel for the 80386 — the first true 32-bit processor in Intel’s range of PC-compatible CPUs — and the first release had no networking and ran only on 80386-compatible Intel processors. Option 1 moves the date, demotes the chip to the 16-bit 80286 and gifts the first release the networking it did not have. Option 3 contradicts the licensing history — the kernel was free software under the GPL, not commercial — and again invents first-release networking. Option 2 gets the origin wrong: the Linux kernel was written from scratch, not inherited from Berkeley, whatever it later borrowed from the wider UNIX tradition. Option 4 is right about 1991 and the 80386 but invents multi-architecture support: the first release was Intel-only. The census is the payoff — the task_struct as the PCB echo, CFS as the scheduling echo, the ext family as the journaling echo: the book’s arc mapped onto the living system.',
      },
      {
        q: 'Seat 10.3’s five-nines ladder priced its rungs on a year of 525,600 minutes. Which rung is priced correctly?',
        options: [
          'Two nines, 99%: 525.6 minutes down per year — a shade under nine hours.',
          'Three nines, 99.9%: 3.65 days down per year — 5,256 minutes.',
          'Four nines, 99.99%: 5.256 minutes down per year — the five-nines promise delivered one rung early.',
          'Three nines, 99.9%: 525.6 minutes down per year — 8.76 hours, one rung above two nines’ 3.65 days.',
          'Five nines, 99.999%: 52.56 minutes down per year — and each rung down the ladder halves the downtime.',
        ],
        answer: 3,
        explain: 'The pinned ladder, priced on 525,600 minutes a year: two nines (99%) leaves 5,256 minutes down — 3.65 days; three nines (99.9%) leaves 525.6 minutes — 8.76 hours; four nines (99.99%) leaves 52.56 minutes; five nines (99.999%) leaves 5.256 minutes. The ladder spans a 1,000× difference between two and five nines, because each added nine divides the downtime by ten. Option 0 hands two nines the three-nines figure. Option 1 swaps two nines’ figure into three nines’ mouth. Option 2 gives four nines the five-nines figure. Option 4 gets a near-miss number by taking four nines’ 52.56 minutes as five nines’ own — and its ratio is wrong besides: each rung divides downtime by ten, not by two. Only option 3 prices its rung correctly and places it honestly between its neighbours.',
      },
      {
        q: 'The book is complete. What does the shelf’s doorstep name — and where does the manager’s arc end?',
        options: [
          'Embedded Systems and the Internet of Things — the manager shrunk to a chip, the shelf’s two smallest stops.',
          'The Cybersecurity book — the cryptography theory the trust work deferred now returns as the door the synthesis opens onto.',
          'Computer Networks first, then Distributed Systems — the index’s order puts the wire before the systems strung on it.',
          'The Drive only — the case studies continue there, and the shelf itself names no next book; the manager’s story simply stops.',
          'Distributed Systems — which networks the managers — and Cloud Computing — which rents them at scale; the IaaS/PaaS/SaaS theory belongs to the Cloud Computing book, the case studies continue on the Drive, and the manager’s arc ends where the network’s begins.',
        ],
        answer: 4,
        explain: 'The pinned doorstep census: the OS book complete, the shelf continues — Distributed Systems networks the managers (the OSC ch.19 ground seat 10.3 walked: the loosely coupled nodes, the migration trio, the five design issues), and Cloud Computing rents them at scale, with the IaaS/PaaS/SaaS theory belonging to the Cloud Computing book — the cross-reference declared, not duplicated — and the case studies continuing on the Drive; the manager’s arc ends where the network’s begins. Option 0 invents embedded stops the index never named. Option 1 confuses the declared cross-reference: the security theory is a neighbour book’s property, but the doorstep itself names exactly two stops. Option 2 puts a wire book first — Computer Networks is not among the named next stops, and the index’s order is the two systems books. Option 3 keeps the Drive but drops both named books: the case studies are the companion on the journey, not the destination.',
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
            q: 'The one-page cousin. A user presses a key and asks for a document to be shown on screen. Walk that one request through the book’s ten stations — boot, process, schedule, synchronize, deadlock, memory, file, practice, guard, synthesis — naming at each station the chapter and the flagship mechanism that does the work. Ten stations, ten mechanisms, one journey.',
            solution: [
              'Take station 1, boot — ch.1’s ground: the mode bit splits the world into user and kernel, the trap census counts every door between them, and the keypress arrives as an interrupt — a trap into the manager.',
              'So, station 2, process — ch.2: the display task is forked and execed, fork/exec/wait giving it life, and the PCB census records its identity, state and program counter.',
              'Now, station 3, schedule — ch.3: the new PCB joins the ready queue, the Gantt trace prices its wait, and the criteria panel — utilisation, turnaround, waiting, response — decides it is worth running.',
              'Now, station 4, synchronize — ch.4: the task shares the screen buffer with the compositor, and Peterson’s protocol, a semaphore or a monitor fences the race on that critical section.',
              'Now, station 5, deadlock — ch.5: the task holds the frame buffer and wants the scan-out engine; the four conditions are checked, and the Banker walk confirms the grant leaves a safe state.',
              'Now, station 6, memory — ch.6: the document’s page is not resident; the page-table walk translates the address, the TLB arithmetic prices the lookup, and demand paging brings the page in.',
              'Now, station 7, file — ch.7: the document itself is found by the inode reach ladder — directory to inode to block — and the journal replay protects the write if the power fails mid-save.',
              'Now, station 8, practice — ch.8: the same walk in Linux’s clothes — the single tree rooted at /, the device node under /dev, the permissions arithmetic on the file’s mode bits.',
              'Now, station 9, guard — ch.9: the access matrix asks whether this domain may read that object; the ring ladder, and the hypervisor ladder if the task runs as a guest, guard the guard itself.',
              'Hence station 10, synthesis — ch.10: the whole journey drawn on one page, the manager managed — and past it the doorsteps, where the same request arrives from another machine.',
            ],
            answer: 'One request, ten stations: the trap (ch.1) admits it, fork/exec/wait (ch.2) embodies it, the Gantt trace (ch.3) schedules it, semaphores or monitors (ch.4) fence its sharing, the four conditions and the Banker walk (ch.5) keep it unstuck, the page walk and the TLB (ch.6) give it memory, the inode ladder and the journal (ch.7) persist it, the single tree and the permissions (ch.8) ground it in practice, the access matrix and the hypervisor ladder (ch.9) guard it — and ch.10 draws the whole as one page.',
          },
          {
            q: 'The completion census, produced cold. State the OS book’s final shape — chapters, lessons, the lesson ladder and its sum — then name the three four-seat chapters, say why the census counts the review seat at all, and work the sum aloud.',
            solution: [
              'Take the chapter count first: the book closes complete at 10 of 10 chapters — ch.1 ‘What an Operating System Is’ through ch.10 ‘The Synthesis and the Doorstep’, nothing planned, nothing pending.',
              'So, the lesson ladder as the pin table banks it: 5 + 5 + 4 + 5 + 5 + 5 + 5 + 5 + 4 + 4 — chapters 1 and 2 open at five seats, chapter 3 compresses to four, chapters 4 through 8 run five apiece, and chapters 9 and 10 close at four each.',
              'Now, the sum, run aloud: 5 + 5 = 10; 10 + 4 = 14; 14 + 5 = 19; 19 + 5 = 24; 24 + 5 = 29; 29 + 5 = 34; 34 + 5 = 39; 39 + 4 = 43; 43 + 4 = 47 — forty-seven lessons.',
              'Check the three four-seat chapters: ch.3 (CPU Scheduling), ch.9 (Protection, Security and Virtual Machines) and ch.10 (The Synthesis and the Doorstep) — ch.3 and ch.9 four-seat by design, ch.10 the third, its four seats being 10.1, 10.2, 10.3 and 10.R.',
              'Hence why the review counts: 10.R is a taught lesson with its own census, quiz and self-test ladder — a room, not a hallway — so the census banks 47 lessons, and the last room of the book is the one that completes the count.',
            ],
            answer: '10 of 10 chapters, 47 lessons — 5 + 5 + 4 + 5 + 5 + 5 + 5 + 5 + 4 + 4 = 47; the four-seat chapters are ch.3, ch.9 and ch.10; and the review seat counts because it is a taught lesson in its own right, not a colophon.',
          },
          {
            q: 'The doorstep census, verbatim. Define a distributed system as seat 10.3 pinned it; name the three node configurations; then give the three advantages with their named cousins — and say which advantage the five-nines ladder prices.',
            solution: [
              'Take the definition as pinned: a distributed system is a collection of loosely coupled nodes interconnected by a communication network — and from any node’s point of view the rest of the nodes and their resources are remote, while its own resources are local.',
              'So, the node-configuration census: client-server, peer-to-peer, and the hybrid of the two — one node serving, all nodes equal, or the deliberate mix.',
              'Now, the advantages census, three named subsections: resource sharing — files at remote sites, processing in distributed databases, and remote specialised hardware such as a supercomputer or a GPU; computation speedup — a computation partitioned into subcomputations that run concurrently, with load balancing the named cousin when an overloaded site reroutes requests to lightly loaded ones; and reliability — one site fails and the rest continue, given enough redundancy in both hardware and data.',
              'Check the ladder’s home: the five-nines ladder prices reliability — 525,600 minutes a year, from two nines’ 3.65 days down to five nines’ 5.256 minutes, a 1,000× span.',
              'Hence the doorstep in one line: the manager of one machine becomes one node among many, and the three advantages are the reasons anyone builds it that way.',
            ],
            answer: 'Loosely coupled nodes on a communication network, each seeing the rest as remote and its own as local; client-server, peer-to-peer, hybrid; resource sharing, computation speedup (with load balancing), reliability (with redundancy in hardware and data) — and the nines ladder prices the reliability advantage.',
          },
          {
            q: 'The Linux case study, recalled. Give the history census as 10.1 pinned it — the year, the person, the kernel’s first shape, the processor and its distinction, and the first release’s two limits. Then name the four echoes that map the book’s arc onto the living system.',
            solution: [
              'Take the history census: development began in 1991 — Linus Torvalds, a Finnish university student, creating a small but self-contained kernel.',
              'So, the target processor: the 80386 — the first true 32-bit processor in Intel’s range of PC-compatible CPUs; the kernel was written for it, and at first only for it.',
              'Now, the first release’s two limits: it had no networking, and it ran only on 80386-compatible Intel processors — a single-architecture, unwired first kernel.',
              'Check the echoes: the task_struct is the PCB echo of ch.2; the CFS scheduler is the scheduling echo of ch.3; the ext-family journaling file systems are ch.7’s echo; and the loadable-kernel-module discipline is ch.1’s LKM census made into the case study.',
              'Hence the synthesis honesty: every mechanism the book built is Linux’s actual machinery under different names — the census is the payoff of the whole book.',
            ],
            answer: '1991, Linus Torvalds, a small self-contained kernel for the 80386 — the first true 32-bit Intel processor; the first release had no networking and ran only on 80386-compatible Intel processors; the echoes: task_struct/PCB, CFS/scheduling, ext-family journaling/ch.7, LKM/ch.1.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The Gantt cousin, priced both ways. A fresh workload — M 6, N 12, O 3, P 9, all arriving at 0 — runs first come first served, then shortest job first. Produce both orders, both wait lists, both turnaround lists and both averages; then price what SJF saves across the workload and the average-wait gap, and check both turnaround averages against the workload’s mean burst. The solution figure draws both traces with the worked ledger.',
            solution: [
              'Take the workload first: bursts M 6, N 12, O 3, P 9 — total burst 6 + 12 + 3 + 9 = 30, mean burst 30 ÷ 4 = 7.5, the number every turnaround average must equal its wait average plus.',
              'So, FCFS order M, N, O, P — each process waits out everything ahead of it: M waits 0, N waits 6, O waits 6 + 12 = 18, P waits 18 + 3 = 21; the waits sum 0 + 6 + 18 + 21 = 45, so the average wait is 45 ÷ 4 = 11.25.',
              'Now, the FCFS turnarounds — wait plus burst: M 0 + 6 = 6, N 6 + 12 = 18, O 18 + 3 = 21, P 21 + 9 = 30; the sum is 6 + 18 + 21 + 30 = 75, so the average turnaround is 75 ÷ 4 = 18.75.',
              'Now, SJF order O, M, P, N — shortest first: O waits 0, M waits 3, P waits 3 + 6 = 9, N waits 9 + 9 = 18; the waits sum 0 + 3 + 9 + 18 = 30, so the average wait is 30 ÷ 4 = 7.5; the turnarounds are O 3, M 9, P 18, N 30 — sum 60, average turnaround 60 ÷ 4 = 15.',
              'Check both averages against the mean burst: FCFS 11.25 + 7.5 = 18.75 and SJF 7.5 + 7.5 = 15 — each average turnaround equals its average wait plus the 7.5 mean burst, so the arithmetic closes.',
              'Hence the savings: SJF saves 45 − 30 = 15 wait-seconds across the workload, and the average-wait gap is 11.25 − 7.5 = 3.75 — the same shape as the pinned W/X/Y/Z census (13.5 against 9.5, a gap of 4.0, 16 wait-seconds saved), the operands new.',
            ],
            answer: 'FCFS M, N, O, P: waits 0, 6, 18, 21 — average 11.25; turnarounds 6, 18, 21, 30 — average 18.75. SJF O, M, P, N: waits 0, 3, 9, 18 — average 7.5; turnarounds 3, 9, 18, 30 — average 15. SJF saves 15 wait-seconds; the average-wait gap is 3.75; both turnaround averages equal their wait average plus the 7.5 mean burst.',
            figures: [
              {
                caption: 'The Gantt cousin priced both ways: the FCFS trace M, N, O, P against the SJF trace O, M, P, N on a common 0-30 time axis, with the waits and turnarounds beneath each segment and the worked ledger at the right — FCFS waits 0 + 6 + 18 + 21 = 45, average 11.25, SJF waits 0 + 3 + 9 + 18 = 30, average 7.5, the 15 wait-seconds saved, the 3.75 gap, and both turnaround averages closing against the 7.5 mean burst.',
                svg: os10RCraftPanelSvg(),
              },
            ],
          },
          {
            q: 'The Banker’s cousin, walked. A fresh system of three processes and two resource types runs: Alloc Q1 (1,2), Q2 (2,1), Q3 (1,1); Max Q1 (3,4), Q2 (5,3), Q3 (4,3); Available (3,2). Compute the Need matrix, run the safety walk, and state the verdict with the final Available checked against the system total. Then re-price the system with Available (1,1) and say what changes.',
            solution: [
              'Take the Need matrix — Max minus Alloc, entry by entry: Q1 (3,4) − (1,2) = (2,2); Q2 (5,3) − (2,1) = (3,2); Q3 (4,3) − (1,1) = (3,2).',
              'So, the system total — the figure the walk must end at: the allocations sum to (1 + 2 + 1, 2 + 1 + 1) = (4,4), and the total is the allocation sum plus the opening Available: (4,4) + (3,2) = (7,6).',
              'Now, the safety walk with Available (3,2): Q1’s Need (2,2) fits — 2 ≤ 3 and 2 ≤ 2 — so Q1 may run; when it completes it releases its allocation, and Available becomes (3,2) + (1,2) = (4,4).',
              'Now, continue: Q2’s Need (3,2) fits (4,4), so Q2 runs — Available becomes (4,4) + (2,1) = (6,5); Q3’s Need (3,2) fits (6,5), so Q3 runs — Available becomes (6,5) + (1,1) = (7,6).',
              'Check the verdict: the final Available (7,6) equals the system total (7,6) — every process could complete in some order, so the state is SAFE, with the safe sequence Q1 → Q2 → Q3.',
              'Hence the re-price: with Available (1,1) instead, no Need fits — Q1 needs (2,2), Q2 and Q3 need (3,2), and all exceed (1,1) in the first coordinate — so there is no first candidate and nothing can run: the stuck state, the same shape as the pinned unsafe cousin where Available (0,1) left no runner.',
            ],
            answer: 'Need: Q1 (2,2), Q2 (3,2), Q3 (3,2); the system total is (7,6); the walk Q1 → Q2 → Q3 takes Available (3,2) → (4,4) → (6,5) → (7,6), equalling the total — SAFE; with Available (1,1) no first candidate exists — the stuck state.',
          },
          {
            q: 'The fault-arithmetic cousin. A fresh machine prices its TLB at 15 ns and its memory at 90 ns, with a 90% TLB hit rate. Compute the effective access time — hit path, miss path, both products, the sum — then check it against the pinned cousin (TLB 20 ns, memory 100 ns, hit 80%, EAT 140 ns) and say which change bought what.',
            solution: [
              'Take the method before the numbers: on a hit the cost is one TLB lookup plus one memory access; on a miss the page table is read from memory first, so the cost is one TLB lookup plus two memory accesses.',
              'So, the two paths on this machine: hit 15 + 90 = 105 ns, taken 90% of the time; miss 15 + 2 × 90 = 15 + 180 = 195 ns, taken 10%.',
              'Now, the expectation: EAT = 0.9 × 105 + 0.1 × 195 = 94.5 + 19.5 = 114 ns.',
              'Check against the pinned cousin: there the paths were 20 + 100 = 120 ns and 20 + 200 = 220 ns, so EAT = 0.8 × 120 + 0.2 × 220 = 96 + 44 = 140 ns.',
              'Hence what the changes bought: the lookup got faster (15 against 20), the memory got faster (90 against 100) and the hit rate rose (90% against 80%) — the cousin pays 114 ns against the pin’s 140 ns, a 26-ns saving, and the hit rate is the biggest lever of the three, because on both machines the miss path costs nearly twice the hit path.',
            ],
            answer: 'Hit path 15 + 90 = 105 ns; miss path 15 + 2 × 90 = 195 ns; EAT = 0.9 × 105 + 0.1 × 195 = 94.5 + 19.5 = 114 ns — against the pinned 140 ns, the faster TLB, faster memory and higher hit rate buy 26 ns, with the hit rate the biggest lever.',
          },
          {
            q: 'The nines cousin, priced. A provider’s service level promises 99.95% uptime — a rung the pinned ladder never priced. Work the annual downtime in minutes, convert it to hours, place the rung between its neighbours on the ladder, and verify the placement against the pin’s four rungs. The solution figure draws the ladder with the new rung slotted in.',
            solution: [
              'Take the year as the pin table does: 525,600 minutes — the ladder’s common denominator, the same year that prices all four pinned rungs.',
              'So, the failure fraction: 100% − 99.95% = 0.05% = 0.0005 of the year, so the downtime is 525,600 × 0.0005 = 262.8 minutes.',
              'Now, convert: 262.8 ÷ 60 = 4.38 hours down per year.',
              'Check the placement against the pins: three nines (99.9%) costs 525,600 × 0.001 = 525.6 minutes = 8.76 hours; four nines (99.99%) costs 525,600 × 0.0001 = 52.56 minutes; the new rung’s 262.8 minutes — 4.38 hours — sits between 8.76 hours and 52.56 minutes, exactly half of the three-nines figure, because 0.0005 is half of 0.001.',
              'Hence the ladder with the cousin in it: 99% → 5,256 min = 3.65 days; 99.9% → 525.6 min = 8.76 hours; 99.95% → 262.8 min = 4.38 hours; 99.99% → 52.56 min; 99.999% → 5.256 min — and the span from two nines to five is still 5,256 ÷ 5.256 = 1,000×.',
            ],
            answer: '99.95% of a 525,600-minute year leaves 525,600 × 0.0005 = 262.8 minutes = 4.38 hours down — exactly half the three-nines figure, slotted between 8.76 hours and 52.56 minutes on the pinned ladder, whose 1,000× span from two nines to five is unchanged.',
            figures: [
              {
                caption: 'The new rung priced on the five-nines ladder: the four pinned rungs — 99% at 5,256 minutes (3.65 days), 99.9% at 525.6 minutes (8.76 hours), 99.99% at 52.56 minutes and 99.999% at 5.256 minutes — with the new 99.95% rung in orange at 262.8 minutes (4.38 hours), exactly half the three-nines figure, and the worked arithmetic 525,600 × 0.0005 = 262.8 minutes beneath, bars log-scaled.',
                svg: os10RNinesCousinSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The fork-count cousin. A fresh program calls fork() five times in a row — no conditionals, no waiting. Count the processes that exist when the dust settles, split them into children and original, and check the children count against the number of fork() calls executed. State the general law, check your count against the pinned cousin (four forks, $2^{4} = 16$ processes), and say what the count would be with only two calls.',
            solution: [
              'Take the law first: every fork() call doubles the population — each existing process produces one copy of itself, parent and child both continuing from the same point — so after k sequential forks the world holds $2^{k}$ processes.',
              'So, the cousin’s count, doubling step by step: 1 → 2 → 4 → 8 → 16 → 32 — five forks give $2^{5} = 32$ processes.',
              'Now, split the crowd: 31 children plus the 1 original — every process except the first is somebody’s child.',
              'Check the children against the calls: the calls executed are 1 + 2 + 4 + 8 + 16 = 31 — each call creates exactly one child, so the children count equals the calls count, 31 = 31, and the crowd closes at 31 + 1 = 32.',
              'Hence the checks: the pinned cousin’s four forks give $2^{4} = 16$ processes — 15 children plus the 1 original, the calls summing 1 + 2 + 4 + 8 = 15 — the same law one doubling earlier; and two calls would give $2^{2} = 4$ processes, 3 children plus the original. The tree this builds is exactly ch.2’s drawing, each child a PCB entry the census carries.',
            ],
            answer: 'Five forks → $2^{5} = 32$ processes — 31 children plus the 1 original, the 31 children matching the 1 + 2 + 4 + 8 + 16 = 31 fork() calls executed; the pinned four-fork cousin gives $2^{4} = 16$ (15 children), and two calls would give 4.',
          },
          {
            q: 'The migration trio, identified. Five crossings, one trio — data, computation, process migration. Classify each: (a) a whole remote file is copied to your site before you edit it, and the modified copy is shipped back when you close it; (b) only the blocks you touch are fetched, and more are fetched on demand as you scroll; (c) a summary query runs at the site that holds the database, invoked by a remote procedure call, and only the result travels home; (d) the operating system moves your running build job to an idle node to even the load; (e) a browser receives a small program from a server and runs it locally. Then give the one-line tell that separates the trio.',
            solution: [
              'Take the trio as 10.3 pinned it: data migration, computation migration, process migration — the distributed operating system’s three levers, usable alone or in combination.',
              'So, (a): the data crosses, whole — the entire file transferred, then the modified copy returned: data migration by the whole-file method, the shape the Andrew file system used and found too inefficient.',
              'Now, (b): the data still crosses, but partially — only the needed portions, more fetched on demand, modified parts shipped back: data migration again, this time by the demand-paging cousin, the method most modern distributed systems use.',
              'Now, (c): the command crosses, not the data — an RPC executes at the site holding the files and returns only the summary: computation migration, right whenever transferring the data would take longer than running the command remotely.',
              'Now, (d) and (e): the process itself crosses — the build job moved to an idle node for load balancing, and the server’s small program shipped to the browser to run: both process migration, (d) hiding the move from the user, (e) the explicit variant where the move is the point.',
              'Hence the tell: ask what crosses the wire — bytes, a call, or a whole process; the answer names the migration.',
            ],
            answer: '(a) data migration, whole-file; (b) data migration, partial on demand — the demand-paging cousin; (c) computation migration by RPC; (d) process migration for load balancing; (e) process migration, explicit — the tell: what crosses the wire, bytes, a call or a process.',
          },
          {
            q: 'The shelf doorstep, named. The OS book is complete — 10 of 10 chapters, 47 lessons. State what the doorstep census says the shelf’s next stops are, what each does with the manager this book built, where the renting theory lives, and where the case studies continue — then close the book’s arc in one sentence. The solution figure draws the shelf-dependency graph.',
            solution: [
              'Take the completed shape first: the OS book closes at 10 of 10 chapters and 47 lessons — the ladder from ch.1’s mode bit to ch.10’s doorstep, the census this review has walked.',
              'So, the first named stop: Distributed Systems — it networks the managers; the OSC ch.19 ground seat 10.3 walked becomes a book of its own: the loosely coupled nodes, the migration trio, the five design issues, the five-nines arithmetic, the distributed file system line.',
              'Now, the second named stop: Cloud Computing — it rents the managers at scale, and the IaaS/PaaS/SaaS theory belongs to that book: the cross-reference declared here, not duplicated.',
              'Check the companions: ch.9’s virtual machines are handed over at the door — the modern deployment echo — and the case studies continue on the Drive.',
              'Hence the arc closed in one sentence: the manager’s arc ends where the network’s begins — one machine, fully understood, handed to the many.',
            ],
            answer: 'Distributed Systems networks the managers; Cloud Computing rents them at scale, the IaaS/PaaS/SaaS theory belonging to the Cloud Computing book (declared, not duplicated); ch.9’s virtual machines are handed over at the door and the case studies continue on the Drive; the manager’s arc ends where the network’s begins.',
            figures: [
              {
                caption: 'The shelf doorstep: the OS book complete — ten chapter chips from ch.1’s mode bit to ch.10’s synthesis, with the 10-of-10, 47-lesson badge — arrowed into the two named next stops, Distributed Systems (which networks the managers) and Cloud Computing (which rents them at scale, the IaaS/PaaS/SaaS theory belonging to that book), with the case studies continuing on the Drive.',
                svg: os10RShelfSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
