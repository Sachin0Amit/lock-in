import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Operating Systems - chapter 10 "The Synthesis and the Doorstep"
 * (whole-chapter 4-of-4: CS RUN 42, 2026-12-09 — the FINAL chapter; the
 * book closes COMPLETE at 10 of 10 chapters, 47 lessons. A fifth mid-run
 * recycle rolled the git store back to the ch.7 bank — the pushed line
 * (6026b2ea, this chapter's bank among it) restored per FIRST-SHIPPED-
 * STANDS, and the 12 untracked part files survived on disk). The pins
 * engine ALL GREEN 48/48 before any prose — OUR OWN one-page ladder
 * (ten chapters x flagship mechanisms, the ten-station arc, the Linux
 * case-study census: 1991, the 80386, the LKM discipline), the craft
 * census on fresh cousin numbers (the W/X/Y/Z Gantt pair at 13.5 vs
 * 9.5 average wait, the Banker cousin with the P2->P3->P1 safe walk
 * and the (0,1) stuck state, the 140-ns EAT, the 16-process fork
 * count), the doorsteps census (the three advantages, the migration
 * trio, the five design issues, the transport census) with the
 * five-nines ladder (3.65 days / 8.76 h / 52.56 min / 5.256 min — the
 * 1,000x span) and the book-completion census.
 *
 * PROVENANCE: ground = cs-os-osc10e-ch19 (Silberschatz, Galvin, Gagne,
 * Operating System Concepts 10e ch.19 Networks and Distributed Systems,
 * banked extract) + cs-os-osc10e-ch20 (ch.20 The Linux System, banked) +
 * the book's own ch.1-9 engines repriced on OUR OWN cousin numbers.
 * STUDY-NEVER-REPRODUCE absolute: every roster, trace, table, figure,
 * quiz item and exercise below is OUR OWN, engine-pinned in
 * scripts/pins_os10.py and closed per-lesson by the Z census
 * (verify-cs-os-ch10.ts).
 */
// ---------------------------------------------------------------------------
// 101 part part-os101-a.ts
// ---------------------------------------------------------------------------

// ==================== seat 10.1, part a — the one-page ladder and the arc walked ====================
// Figure builders: THE ONE-PAGE LADDER (ten chapters, each with its flagship mechanism and its arc
// station beside it) and THE ARC WALK (one command carried from keystroke to disk through all ten
// stations). Both are used in this part.

function os101LadderSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const chapters = [
    { n: 1, title: 'What an Operating System Is', mech: 'the mode bit and the trap census', station: 'boot' },
    { n: 2, title: 'Processes and Threads', mech: 'fork/exec/wait and the PCB census', station: 'process' },
    { n: 3, title: 'CPU Scheduling', mech: 'the Gantt trace and the criteria panel', station: 'schedule' },
    { n: 4, title: 'Synchronization', mech: 'Peterson/semaphores/monitors', station: 'synchronize' },
    { n: 5, title: 'Deadlocks', mech: 'the four conditions and the Banker walk', station: 'deadlock' },
    { n: 6, title: 'Memory Management', mech: 'the page-table walk and the TLB arithmetic', station: 'memory' },
    { n: 7, title: 'File Systems and I/O', mech: 'the inode reach ladder and the journal replay', station: 'file' },
    { n: 8, title: 'The Linux Practice Pole', mech: 'the single tree and the permissions arithmetic', station: 'practice' },
    { n: 9, title: 'Protection, Security and Virtual Machines', mech: 'the access matrix and the hypervisor ladder', station: 'guard' },
    { n: 10, title: 'The Synthesis and the Doorstep', mech: 'the synthesis itself', station: 'synthesis' },
  ]
  const rows = chapters
    .map((c, i) => {
      const y = 48 + i * 50
      const last = c.n === 10
      return `<rect x="24" y="${y}" width="64" height="46" rx="6" fill="${last ? '#7c3aed' : '#2563eb'}"/>
  <text x="56" y="${y + 28}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff" ${F}>ch.${c.n}</text>
  <rect x="98" y="${y}" width="448" height="46" rx="6" fill="${last ? '#e2e8f0' : '#e2e8f0'}" stroke="${last ? '#7c3aed' : '#2563eb'}" stroke-width="${last ? 1.8 : 1.2}"/>
  <text x="112" y="${y + 19}" font-size="10" font-weight="600" fill="#334155" ${halo} ${F}>${c.title}</text>
  <text x="112" y="${y + 37}" font-size="10.5" font-weight="600" fill="#1e293b" ${halo} ${F}>${c.mech}</text>
  <rect x="558" y="${y}" width="178" height="46" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
  <text x="647" y="${y + 18}" text-anchor="middle" font-size="8.5" font-weight="600" fill="#d97706" ${F}>arc station</text>
  <text x="647" y="${y + 36}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706" ${F}>${c.station}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 660" role="img" aria-label="The one-page ladder: ten rungs, one per chapter, each with its flagship mechanism and its arc station. Chapter 1, What an Operating System Is — the mode bit and the trap census — at station boot. Chapter 2, Processes and Threads — fork, exec, wait and the PCB census — at station process. Chapter 3, CPU Scheduling — the Gantt trace and the criteria panel — at station schedule. Chapter 4, Synchronization — Peterson, semaphores and monitors — at station synchronize. Chapter 5, Deadlocks — the four conditions and the Banker walk — at station deadlock. Chapter 6, Memory Management — the page-table walk and the TLB arithmetic — at station memory. Chapter 7, File Systems and I/O — the inode reach ladder and the journal replay — at station file. Chapter 8, The Linux Practice Pole — the single tree and the permissions arithmetic — at station practice. Chapter 9, Protection, Security and Virtual Machines — the access matrix and the hypervisor ladder — at station guard. Chapter 10, The Synthesis and the Doorstep — the synthesis itself, highlighted — at station synthesis. The bottom band states the census: ten chapters, ten flagship mechanisms, ten arc stations." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE ONE-PAGE LADDER — TEN CHAPTERS, TEN FLAGSHIP MECHANISMS</text>

  <!-- the spine the rungs hang on -->
  <line x1="56" y1="48" x2="56" y2="544" stroke="#94a3b8" stroke-width="2"/>
  ${rows}

  <!-- the census band -->
  <rect x="24" y="560" width="712" height="76" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="380" y="584" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>THE CENSUS — ten chapters · ten flagship mechanisms · ten arc stations</text>
  <text x="380" y="606" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>the order is the arc itself: boot → process → schedule → synchronize → deadlock →</text>
  <text x="380" y="624" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>memory → file → practice → guard → synthesis — ten stations, one machine, one page</text>
</svg>`
}

function os101ArcWalkSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const stations = [
    { n: 1, name: 'boot', ch: 'ch.1', lines: ['firmware hands off; the', 'kernel rises in kernel', 'mode; the shell appears'] },
    { n: 2, name: 'process', ch: 'ch.2', lines: ['the shell forks a child;', 'the child execs note —', 'a PCB is allocated'] },
    { n: 3, name: 'schedule', ch: 'ch.3', lines: ['the scheduler queues', 'the child; the Gantt', 'trace gains a segment'] },
    { n: 4, name: 'synchronize', ch: 'ch.4', lines: ['the child takes the', 'ledger’s mutex before', 'the append — a P wait'] },
    { n: 5, name: 'deadlock', ch: 'ch.5', lines: ['lock ordering refuses', 'the circular wait; the', 'conditions never close'] },
    { n: 6, name: 'memory', ch: 'ch.6', lines: ['demand paging pulls', 'the tool’s pages in;', 'the TLB shortens walks'] },
    { n: 7, name: 'file', ch: 'ch.7', lines: ['the append reaches the', 'inode; the journal', 'takes the transaction'] },
    { n: 8, name: 'practice', ch: 'ch.8', lines: ['the single tree', 'resolves the path; the', 'permission bits admit'] },
    { n: 9, name: 'guard', ch: 'ch.9', lines: ['the process’s domain —', 'uid plus open files —', 'its row of the matrix'] },
    { n: 10, name: 'synthesis', ch: 'ch.10', lines: ['the line lands on disk;', 'the arc closes — the', 'manager managed'] },
  ]
  const box = (s: { n: number; name: string; ch: string; lines: string[] }, x: number, y: number) => {
    const last = s.n === 10
    const head = `${s.n} · ${s.name}`
    return `<rect x="${x}" y="${y}" width="128" height="92" rx="8" fill="${last ? '#e2e8f0' : '#e2e8f0'}" stroke="${last ? '#7c3aed' : '#2563eb'}" stroke-width="${last ? 1.8 : 1.2}"/>
  <text x="${x + 10}" y="${y + 19}" font-size="11" font-weight="700" fill="${last ? '#7c3aed' : '#334155'}" ${halo} ${F}>${head}</text>
  <text x="${x + 118}" y="${y + 19}" text-anchor="end" font-size="9" font-weight="600" fill="#d97706" ${F}>${s.ch}</text>
  <text x="${x + 10}" y="${y + 40}" font-size="9" fill="#1e293b" ${halo} ${F}>${s.lines[0]}</text>
  <text x="${x + 10}" y="${y + 54}" font-size="9" fill="#1e293b" ${halo} ${F}>${s.lines[1]}</text>
  <text x="${x + 10}" y="${y + 68}" font-size="9" fill="#1e293b" ${halo} ${F}>${s.lines[2]}</text>`
  }
  const topRow = stations.slice(0, 5).map((s, i) => box(s, 20 + i * 148, 80)).join('\n  ')
  const bottomRow = stations
    .slice(5)
    .map((s, i) => box(s, 612 - i * 148, 250))
    .join('\n  ')
  const topArrows = [168, 316, 464, 612]
    .map(
      (x) => `<line x1="${x - 17}" y1="126" x2="${x - 3}" y2="126" stroke="#d97706" stroke-width="2"/>
  <path d="M ${x - 1} 126 L ${x - 9} 122 L ${x - 9} 130 Z" fill="#d97706"/>`,
    )
    .join('\n  ')
  const bottomArrows = [612, 464, 316, 168]
    .map(
      (x) => `<line x1="${x - 4}" y1="296" x2="${x - 18}" y2="296" stroke="#d97706" stroke-width="2"/>
  <path d="M ${x - 20} 296 L ${x - 12} 292 L ${x - 12} 300 Z" fill="#d97706"/>`,
    )
    .join('\n  ')
  return `<svg viewBox="0 0 760 452" role="img" aria-label="The arc walk: one command — note add close the till — travels the ten pinned stations. Boot: firmware hands off, the kernel rises in kernel mode, the shell appears. Process: the shell forks a child, the child execs the note tool, a PCB is allocated. Schedule: the scheduler queues the child and the Gantt trace gains a segment. Synchronize: the child takes the ledger’s mutex before the append. Deadlock: lock ordering refuses the circular wait, the four conditions never close. Memory: demand paging pulls the tool’s pages in, the TLB shortens walks. File: the append reaches the inode, the journal takes the transaction first. Practice: the single tree resolves the path, the permission bits admit the operator. Guard: the process’s domain — uid plus open files — is its row of the matrix. Synthesis: the line lands on disk, the manager managed. The closing band prints the pinned arc: boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE ARC WALK — ONE COMMAND, TEN STATIONS, KEYSTROKE TO DISK</text>

  <!-- the command being walked -->
  <rect x="24" y="34" width="712" height="32" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="380" y="55" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e293b" ${F}>the command: note add "close the till" — one line must travel from the keyboard to the ledger on disk</text>

  <!-- stations 1-5, left to right -->
  ${topRow}
  ${topArrows}

  <!-- the walk turns -->
  <line x1="676" y1="172" x2="676" y2="244" stroke="#d97706" stroke-width="2"/>
  <path d="M 676 250 L 670 238 L 682 238 Z" fill="#d97706"/>
  <text x="664" y="212" text-anchor="end" font-size="9.5" font-weight="600" fill="#d97706" ${halo} ${F}>the walk turns</text>

  <!-- stations 6-10, right to left -->
  ${bottomRow}
  ${bottomArrows}

  <!-- the pinned census -->
  <rect x="24" y="360" width="712" height="76" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="380" y="384" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>TEN STATIONS, ONE ARC — THE PINNED CENSUS</text>
  <text x="380" y="406" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis</text>
  <text x="380" y="424" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>from the machine’s first tap to the manager managed — one command crossed every station</text>
</svg>`
}

export const blocks101a: Block[] = [
  { kind: 'heading', text: 'Nine Chapters, One Machine' },
  {
    kind: 'para',
    text: 'Nine chapters ago, the **manager** was a rumour. You pressed a power button. A screen lit up. A prompt appeared — and somewhere between the button and the prompt, a machine had been invented on your behalf. That machine is the operating system: the quiet **manager** of the whole computer. Since then, this book has taken that manager apart in public, one station at a time. Chapter 1 pried open the mode bit and counted the traps. Chapter 2 taught processes to be born with fork(), dressed with exec(), and reaped with wait(). Chapter 3 raced them across a Gantt trace and read the verdict off the criteria panel. Chapter 4 locked them with Peterson, semaphores and monitors. Chapter 5 named the four conditions and walked the Banker through his tables. Chapter 6 paged memory through the page-table walk and priced the TLB. Chapter 7 climbed the inode reach ladder and replayed the journal. Chapter 8 walked the single tree and did the permissions arithmetic. Chapter 9 drew the access matrix and stacked the hypervisor ladder. That was the taking-apart. This chapter is the putting-back-together.',
  },
  {
    kind: 'para',
    text: 'This is the tenth and final chapter, and it has exactly one job: putting the machine back together. A final chapter can fail in two familiar ways. It can pad forward into material nobody needed. Or it can wave vaguely at the past and take a victory lap. This one does neither. The method is strict. First, take the nine machines the book built and bolt them together on one page — so you can see the whole book in a single glance. Second, walk one command through the whole assembly, from keystroke to disk — so you see the machine working, not just posing. Third, prove the assembly is not a classroom mock-up: every mechanism this book built runs in production, this minute, inside a system you can install yourself. That proof is the **Linux case study** — a complete, real system, examined station by station — and it is the spine of this lesson.',
  },
  {
    kind: 'para',
    text: 'The unit divides its labour three ways, and knowing the split helps you read this page. Lesson 10.1 — this lesson — assembles the machine: the one-page ladder, the arc walk, and the living-system mapping. Lesson 10.2 reprices the craft. The four numerical engines the examination loves — the Gantt trace, the Banker walk, the fault arithmetic, the fork counting — come back on fresh numbers, cold, under exam conditions. Lesson 10.3 opens the doorsteps. There the manager meets the network, and the shelf continues into Distributed Systems and Cloud Computing. This lesson hands the baton to 10.2 at its close; the doorsteps remain 10.3’s to open. Nothing in the next three lessons will be new machinery — the machinery is finished. What remains is three things: seeing it whole, pricing it cold, and pointing it at the world.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What a synthesis chapter owes you',
    text: 'What does a synthesis chapter owe you? Three things — and this one signs for all three. First, a MAP. One page you can hold in your head in the examination hall. Every chapter is a station on it, and every station has a name. Second, PROOF OF COHERENCE. Evidence that the nine stations were never nine machines — they were one machine, shown to you nine times. Third, A DOORSTEP. An honest statement of what this book does not cover, and which book on the shelf picks it up next. A chapter that claims to synthesise but gives you none of the three has only repeated itself, with feeling.',
  },
  { kind: 'heading', text: 'The One-Page Ladder' },
  {
    kind: 'para',
    text: 'Every chapter of this book carried one **flagship mechanism** — the single engine that, if the chapter were taken from you tomorrow, you could still name in a breath. That was a discipline, not an accident. Each chapter installed exactly one load-bearing beam. Everything else in the chapter hung from that beam — the definitions, the illustrations, the census tables. So the ladder writes itself. Take the ten chapters in book order. Write beside each one its flagship mechanism. The whole book now stands on one page. And because the chapter order turns out to be the machine’s own working order, the arc’s station stands beside each rung as well. That coincidence — pedagogy matching machinery — is the first quiet payoff of the synthesis. The rest of the lesson stands on it. Picture ten toys in a row, each with one big moving part — name the moving part, and the toy is yours.',
  },
  {
    kind: 'para',
    text: 'Now a word of honesty about this choice, because a census that names one flagship per chapter could be read as erasing the rest. It is not erasing anything. Each chapter built more than one mechanism — chapter 4 built three lock families, and chapter 7 built both the naming and the durability machinery. The flagship is simply the one the census pinned: the beam the examination and the rest of the book lean on hardest. Naming Peterson does not delete the test-and-set. Naming the journal does not delete the disk arm. The ladder is a recall device, not an inventory. It guarantees one thing: the biggest idea in each chapter is never more than one breath away.',
  },
  {
    kind: 'figure',
    caption: 'The one-page ladder. Ten rungs in book order. Each rung carries its flagship mechanism and its arc station: ch.1 the mode bit and the trap census (boot); ch.2 fork/exec/wait and the PCB census (process); ch.3 the Gantt trace and the criteria panel (schedule); ch.4 Peterson/semaphores/monitors (synchronize); ch.5 the four conditions and the Banker walk (deadlock); ch.6 the page-table walk and the TLB arithmetic (memory); ch.7 the inode reach ladder and the journal replay (file); ch.8 the single tree and the permissions arithmetic (practice); ch.9 the access matrix and the hypervisor ladder (guard); ch.10 — highlighted — the synthesis itself (synthesis). The band beneath states the census: ten chapters, ten flagship mechanisms, ten arc stations.',
    svg: os101LadderSvg(),
  },
  {
    kind: 'para',
    text: 'Read the ladder as a spine, not a list — each rung assumes the rung above it. It is like a tower of blocks: each block needs the block under it to stay up. There is nothing to protect until the mode bit exists. So ch.1 comes first, and protection is a latecomer at ch.9. There is nothing to schedule until processes exist — ch.2 before ch.3. And there is nothing to deadlock until processes hold locks — ch.4 before ch.5. Paging presumes processes to own the pages. Files presume memory to cache their blocks in. The single tree and its permission bits presume files to arrange. The access matrix and the hypervisor presume objects and processes to relate. So the order is logical necessity first, and authorial chronology second.',
  },
  {
    kind: 'para',
    text: 'And the ladder reads in both directions. Downward it is construction: each station adds one capability to the machine beneath it. Upward it is justification. Ask why the guard exists, and the answer lives two rungs down — processes and objects to relate. Ask why files journal, and the answer lives a rung down — durable names need crash-safe writes. Ask why processes exist at all, and the answer lives at the bottom — the mode bit needs something to contain. A syllabus you can only read downward is a list. A syllabus that survives being read upward is a machine. Hold both readings — the examination tests both.',
  },
  {
    kind: 'table',
    caption: 'The one-page ladder — ten chapters, ten flagship mechanisms, ten arc stations. Read down for construction, up for justification.',
    head: ['rung', 'chapter', 'flagship mechanism', 'arc station'],
    rows: [
      ['ch.1', 'What an Operating System Is', 'the mode bit and the trap census', 'boot'],
      ['ch.2', 'Processes and Threads', 'fork/exec/wait and the PCB census', 'process'],
      ['ch.3', 'CPU Scheduling', 'the Gantt trace and the criteria panel', 'schedule'],
      ['ch.4', 'Synchronization', 'Peterson/semaphores/monitors', 'synchronize'],
      ['ch.5', 'Deadlocks', 'the four conditions and the Banker walk', 'deadlock'],
      ['ch.6', 'Memory Management', 'the page-table walk and the TLB arithmetic', 'memory'],
      ['ch.7', 'File Systems and I/O', 'the inode reach ladder and the journal replay', 'file'],
      ['ch.8', 'The Linux Practice Pole', 'the single tree and the permissions arithmetic', 'practice'],
      ['ch.9', 'Protection, Security and Virtual Machines', 'the access matrix and the hypervisor ladder', 'guard'],
      ['ch.10', 'The Synthesis and the Doorstep', 'the synthesis itself', 'synthesis'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the ladder aloud.',
    steps: [
      'Take the first rung and say it whole: ch.1, What an Operating System Is — the mode bit and the trap census — station boot. The machine comes up privileged. It counts its traps. Then it pulls the ladder up behind it, so nothing unprivileged can climb back up.',
      'So, rung two: ch.2, Processes and Threads — fork/exec/wait and the PCB census — station process. A birth with fork(), a change of clothes with exec(), and a reaping with wait() — with a control block holding the whole story.',
      'Now, rung three: ch.3, CPU Scheduling — the Gantt trace and the criteria panel — station schedule. The trace draws where the time went. The panel judges it — waiting time, turnaround time, response time.',
      'Now, rungs four and five together: ch.4, Synchronization — Peterson/semaphores/monitors — station synchronize; ch.5, Deadlocks — the four conditions and the Banker walk — station deadlock. First the lock. Then the sickness the lock can catch. Then the physician who walks the tables.',
      'Check rungs six and seven: ch.6, Memory Management — the page-table walk and the TLB arithmetic — station memory; ch.7, File Systems and I/O — the inode reach ladder and the journal replay — station file. An address becomes a page. A page becomes a block. A block becomes a file — and the journal makes the file survive the crash.',
      'Hence the last three rungs: ch.8, The Linux Practice Pole — the single tree and the permissions arithmetic — station practice; ch.9, Protection, Security and Virtual Machines — the access matrix and the hypervisor ladder — station guard; ch.10, The Synthesis and the Doorstep — the synthesis itself — station synthesis. Said aloud, the ladder is the arc, and the arc is the book.',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the syllabus on one page',
    text: 'The examination ledger for this book names two live lines: "Security: protection, access matrix, program threats, system and network threats, cryptography, user authentication", and "Virtual machines: types and implementations, virtualization". This lesson serves both from inside the ladder. The guard station is the protection-and-access-matrix ground. The hypervisor ladder is the virtual-machines ground. You crossed both in chapter 9, and the ladder keeps both one glance away. The larger service is the whole rung set: an operating-systems paper can only ask about stations of this ladder. So the ladder is the syllabus on one page. From here on, revision is walking the ladder — not paging the book.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'synthesis', def: 'the putting-together a final chapter performs — the parts built earlier are shown again as one machine, delivering a map, a proof of coherence, and a doorstep.' },
      { term: 'flagship mechanism', def: 'the one load-bearing engine each chapter of this book installed — the mode bit, the PCB census, the Gantt trace, and so on — a thing you can name in one breath.' },
      { term: 'the one-page ladder', def: 'the ten chapters in book order, each with its flagship mechanism and its arc station beside it — the whole book resting on one page.' },
      { term: 'the arc', def: 'the machine’s own working order — ten stations, pinned: boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis.' },
      { term: 'echo', def: 'the case-study relation: a mechanism this book built showing up again in a living system under a different name — the PCB echoing as the process descriptor task_struct.' },
      { term: 'case study', def: 'a complete, real system taken as the testing ground for concepts — here Linux, mapped station by station onto this book’s arc.' },
    ],
  },
  { kind: 'heading', text: 'The Arc Walked' },
  {
    kind: 'para',
    text: 'The ladder gives you the machine in book order; the arc gives you the machine in working order. And the census is pinned: TEN stations, boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis, from the machine’s first tap to the manager managed. The two orders are the same order. Can you guess why? Because each engine was taught exactly when the machine needed it next. That match is the deepest structural fact this book has to teach. The chapter order made teaching sense — each engine arrived exactly when it had something to work on. And that same order is the one the machine follows when it comes alive and when it serves a command. The arc is not a metaphor laid over the book after the fact. It is the book’s own spine — walked instead of built.',
  },
  {
    kind: 'para',
    text: 'To make the arc breathe, walk one command through it, all the way, keystroke to disk. Keep our small transaction shop: a terminal by the till, a ledger the shop cannot afford to lose, and an operator who types one line at the prompt — note add "close the till" — and presses Enter. One little line — and ten stations ahead. Walk it with us. That single, unremarkable line will cross every station of the arc. The boot that made the prompt possible. The fork and exec that turned the keystroke into a process. The scheduler’s segment on the trace. The mutex on the ledger. The ordering discipline that keeps the locks safe. The pages that carry the code. The inode and journal that make the write durable. The tree and permission bits that admit it. The matrix row that bounds it. And, at the very end, this page — the synthesis that names the whole walk.',
  },
  {
    kind: 'para',
    text: 'Treat the arc as an ownership map rather than a pipeline diagram. Every mechanism the walk touches belongs to exactly one station — the chapter that installed it — and the arc’s order says who owns what. The trap is boot’s. The control block is process’s. The trace is schedule’s. The mutex is synchronize’s. The four conditions are deadlock’s. The page walk is memory’s. The inode and journal are file’s. The tree and the permission bits are practice’s. The matrix row is guard’s. The naming of the whole walk is synthesis’s. Ownership is what lets ten stations cover one command without gaps: if a mechanism is working, some station owns it. If no station owns it, the machine is not doing it.',
  },
  {
    kind: 'figure',
    caption: 'The arc walk. One command — note add "close the till" — travels the ten stations. Boot: firmware hands off, the kernel rises in kernel mode, the shell appears. Process: the shell forks a child, the child execs the note tool, a PCB is allocated. Schedule: the scheduler queues the child and the Gantt trace gains a segment. Synchronize: the child takes the ledger’s mutex before the append. Deadlock: lock ordering refuses the circular wait — the four conditions never close. Memory: demand paging pulls the tool’s pages in and the TLB shortens every walk. File: the append reaches the inode and the journal takes the transaction first. Practice: the single tree resolves the path and the permission bits admit the operator. Guard: the child’s domain — uid plus open files — is its row of the matrix. Synthesis: the line lands on disk — the manager managed. The closing band prints the pinned arc census.',
    svg: os101ArcWalkSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the first half. The prompt the operator types at exists because station one finished its work long ago. The firmware handed off. The kernel came up with the mode bit on the manager’s side. The daemons started. The shell appeared. The keystroke itself is station one’s census in miniature — every key press is an interrupt, a trap across the mode boundary, one more crossing of the guarded path. At station two the shell forks a child. The child execs the note tool. And a PCB — identity, state, bookkeeping — is allocated to hold the story. At station three the scheduler accepts the child into the run queue, and the Gantt trace gains one more segment — a segment the criteria panel will later judge. At station four the child takes the ledger’s mutex before appending — the semaphore’s discipline, the monitor’s house. At station five that discipline pays its quiet rent: because the locks are always taken in a fixed order, the circular-wait condition never closes, and the four conditions that make up a deadlock never all hold at once.',
  },
]

// ---------------------------------------------------------------------------
// 101 part part-os101-b.ts
// ---------------------------------------------------------------------------

// ==================== seat 10.1, part b — the walk’s second half, then the Linux case study ====================
// Figure builder: THE LINUX CASE STUDY (the 1991 census band over the book-vs-Linux mapping — the
// book’s flagship mechanisms on the left, the living system’s names on the right).

function os101LinuxCaseSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const pairs = [
    { tag: 'ch.1 · the mode bit', mech: 'the trap census — dual mode', name: 'kernel mode vs user mode', detail: 'all kernel code privileged; no user code in the kernel' },
    { tag: 'ch.1 · the structure census', mech: 'the LKM census', name: 'a monolithic kernel + modules', detail: 'loadable kernel modules, loaded and unloaded on demand' },
    { tag: 'ch.2 · the PCB census', mech: 'fork/exec/wait', name: 'task_struct — the descriptor', detail: 'fork() and exec(); clone() with its share flags — tasks' },
    { tag: 'ch.3 · the criteria panel', mech: 'the Gantt trace', name: 'CFS — the fair scheduler', detail: 'N runnable tasks, each afforded its weighted share' },
    { tag: 'ch.4 · semaphores, monitors', mech: 'Peterson’s protocol', name: 'spinlocks and semaphores', detail: 'the preempt count; top and bottom halves' },
    { tag: 'ch.6 · the page-table walk', mech: 'the TLB arithmetic', name: 'vm_area_struct + page tables', detail: 'the page cache; copy-on-write; paging, never swapping' },
    { tag: 'ch.7 · the reach ladder', mech: 'the journal replay', name: 'the VFS + the ext journal', detail: 'inode · file · superblock · dentry; committed, then replayed' },
    { tag: 'ch.8/9 · permission bits', mech: 'the access matrix', name: 'the protection mask; UID/GID', detail: 'read/write/execute × owner/group/world; setuid' },
    { tag: 'ch.9 · the hypervisor ladder', mech: 'the manager managed', name: 'kernel virtualization support', detail: 'one kernel hosting another — the ladder’s top rung' },
  ]
  const rows = pairs
    .map((p, i) => {
      const y = 124 + i * 56
      return `<rect x="24" y="${y}" width="310" height="52" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="36" y="${y + 21}" font-size="9.5" font-weight="600" fill="#334155" ${halo} ${F}>${p.tag}</text>
  <text x="36" y="${y + 40}" font-size="10.5" font-weight="600" fill="#1e293b" ${halo} ${F}>${p.mech}</text>
  <line x1="340" y1="${y + 26}" x2="418" y2="${y + 26}" stroke="#d97706" stroke-width="1.8"/>
  <path d="M 424 ${y + 26} L 412 ${y + 22} L 412 ${y + 30} Z" fill="#d97706"/>
  <rect x="426" y="${y}" width="310" height="52" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="438" y="${y + 21}" font-size="10.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>${p.name}</text>
  <text x="438" y="${y + 40}" font-size="9.5" fill="#1e293b" ${halo} ${F}>${p.detail}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 648" role="img" aria-label="The Linux case study. The 1991 census band: development began in 1991 — Linus Torvalds, a small, self-contained kernel for the 80386, the first true 32-bit Intel processor; the first release had NO networking and ran only on 80386-compatible machines. Below, the mapping — the book’s flagship mechanisms on the left, the living system’s names on the right: the mode bit as kernel mode vs user mode; the LKM census as the monolithic kernel plus loadable modules; the PCB as task_struct with fork, exec and clone; the criteria panel as CFS the fair scheduler; Peterson’s protocol as kernel spinlocks and semaphores with the preempt count; the page-table walk as vm_area_struct plus hardware page tables with copy-on-write; the reach ladder and journal replay as the VFS objects and the ext-family journal; the permission bits and access matrix as the protection mask with UID and GID; the hypervisor ladder as kernel virtualization support." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE LINUX CASE STUDY — THE BOOK’S MACHINERY, LINUX’S NAMES</text>

  <!-- the 1991 census band -->
  <rect x="24" y="34" width="712" height="64" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="380" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${halo} ${F}>THE 1991 CENSUS — development began in 1991: Linus Torvalds, a small, self-contained kernel</text>
  <text x="380" y="78" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>for the 80386 — the first true 32-bit Intel processor; the first release had NO networking, and ran only on 80386-compatible machines</text>

  <!-- column headers -->
  <text x="179" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${F}>THE BOOK BUILT</text>
  <text x="581" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${F}>LINUX CALLS IT</text>

  ${rows}
</svg>`
}

export const blocks101b: Block[] = [
  {
    kind: 'para',
    text: 'Walk the second half. At station six the child faults its first instruction, and demand paging answers. The tool’s pages are not pre-loaded — they arrive as they are touched. The page-table walk turns each virtual address into a frame number, and the TLB shortens the walk for every address after the first. At station seven the append becomes a file-system event. The note tool resolves the ledger’s inode. The reach ladder counts off the blocks — direct, then indirect. And the journal takes the transaction BEFORE the blocks are touched, so a crash mid-write leaves recovery a replay instead of a ruin. At station eight the practice pole holds the floor. The single tree resolves the path the tool opened. And the permission bits on the ledger admit the operator’s write — owner, group, world, each read-write-execute. At station nine the guard looks down on the whole walk. The child’s domain — its uid plus the files it holds open — is one row of the access matrix, nothing more. And if this shop ran its till inside a virtual machine, the hypervisor ladder would stand one level above every station at once. At station ten the line lands on the disk platter. The shell reaps the child. The walk is done: ten stations, one command, one machine.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk one command.',
    steps: [
      'Take the command and pin it: note add "close the till" — one line typed at a shell prompt, bound for the ledger on disk. Every station of the arc will touch it.',
      'So, boot and process first: the machine came up in kernel mode and dropped to user mode behind the shell. The shell forks a child. The child execs the note tool. And a PCB is allocated to carry the child’s identity, state and bookkeeping.',
      'Now, schedule and synchronize: the scheduler queues the child — the Gantt trace gains a segment — and when the child runs, it takes the ledger’s mutex, a semaphore wait, before it appends.',
      'Now, deadlock and memory: the fixed lock order denies the circular wait, so the four conditions never close. Meanwhile demand paging brings the tool’s pages in, and the TLB shortens each page-table walk.',
      'Check file, practice and guard: the append climbs the inode reach ladder and the journal takes the transaction first. The single tree resolves the path and the permission bits admit the operator. And the child’s domain — uid plus open files — is its row of the access matrix.',
      'Hence synthesis: the line is durably on disk. The shell reaps the child with wait(). The arc closes — from the machine’s first tap to the manager managed, ten stations, one command, one machine.',
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The arc is a map, not a stopwatch',
    text: 'Students misread the arc in one reliable way: as a pipeline, visited once, in strict sequence. It is not. A real command interleaves. The permission check happens at open time. The pages fault in throughout the run. The scheduler steps in between every pair of stations. And the journal write overlaps the block writes. The arc’s order is ownership, not timing: each station names the chapter that owns the mechanism being used at that moment. Walk the map in its own order, and you meet every mechanism exactly once, in the order the book installed them. But never claim a real note command executes the stations serially — the examination will happily ask which stations overlap.',
  },
  {
    kind: 'para',
    text: 'Why does the arc end where it ends — at guard, then synthesis? Because protection is the station that makes the other stations survivable. Without the matrix, one misbehaving process undoes the scheduler, the locks, the pager and the journal in a single stray write. The guard is the manager managed from inside — each process bounded by its row. The hypervisor ladder is the same idea one level up — the whole manager bounded by another manager. That is why ch.9 could carry both without strain. And synthesis is the arc’s tenth station for a simple reason: a machine that can be named is a machine that can be carried. The walk you just took is the machine’s whole curriculum, compressed to a command. From the first tap of power to the manager managed: that is the arc’s census, and it is pinned.',
  },
  { kind: 'heading', text: 'The Linux Case Study' },
  {
    kind: 'para',
    text: 'A concept is only fully owned when it survives contact with a complete, real system — where the trade-offs were actually made, under real deadlines, by real engineers, and the result runs on everything from telephones to room-filling supercomputers. That is the case study’s job here, and the system is Linux. The choice is not nostalgia. Linux is a UNIX-family system, descended in spirit from the same lineage this book’s practice pole taught in chapter 8. And — more importantly for us — its kernel implements, in production, essentially every mechanism this book spent nine chapters building. The case study reads the book’s arc onto the living system and counts the echoes. The census that comes back is the payoff of the whole book.',
  },
  {
    kind: 'para',
    text: 'Begin where the system began, with the history census the pins bank. Every system has a birthday, and Linux’s birthday facts are pinned — so learn them exactly. Linux development began in 1991, when Linus Torvalds — a Finnish university student — set out to create a small, self-contained kernel for the 80386 processor: the first true 32-bit processor in Intel’s range of PC-compatible CPUs. Two facts in that census shape everything after. First, the target was a personal-computer processor, not a laboratory minicomputer. So the system grew up squeezing maximal function out of modest hardware — and the instinct never left it. Second, the source was made available freely — at no cost, with minimal distribution restrictions — very early. So the kernel’s history became a collaboration of developers across the Internet, growing from a partial subset of UNIX services toward everything a modern system is expected to provide.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The first release',
    text: 'The first public release was small enough to hold in the head. It had NO networking. It ran only on 80386-compatible Intel processors and PC hardware, with extremely limited device-driver support. The virtual memory subsystem was basic — but it was already honest: shared pages with copy-on-write and protected address spaces were there from the start. The only file system it understood was the Minix file system, the platform the first kernels were cross-developed on. Networking, the wider architectures, the grown-up file systems — all of that came later, milestone by milestone. The census is worth memorising exactly because the gap between that release and today’s system is the whole story of an operating system growing up in public.',
  },
  {
    kind: 'para',
    text: 'Now the design principles, because they decide which echoes you will find. In overall design the system resembles the traditional, non-microkernel UNIX implementations: the kernel is one single **monolithic kernel** — one binary. The stated reason is performance. Everything shares one address space, so a call from one subsystem into another is a cheap C function invocation rather than a message hop between address spaces. And hardware interrupts need no context switch to reach kernel code. The price is the melting pot: core scheduling and virtual memory, the device drivers, the file systems and the networking code all live in the same address space. Modularity survives anyway — through the module discipline below. And the mode boundary is kept absolute. Kernel code runs in the processor’s privileged **kernel mode**, with full access to the machine’s resources. User code runs in **user mode**, with a controlled subset. And no user code is built into this kernel at all.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'the KERNEL — the core privileged executive: processes and threads, scheduling, virtual memory, file systems, device drivers, networking. All of it runs in kernel mode.',
      'the SYSTEM LIBRARIES — the standard function layer applications actually call. The C library implements the user-mode side of the system-call interface, plus much functionality that never needs kernel privilege at all.',
      'the SYSTEM UTILITIES — the specialised management programs: one-shot tools that initialise and configure the system, and the daemons that run permanently — answering network connections, accepting logons, updating logs.',
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Kernel, system, distribution',
    text: 'Keep the three layers distinct, because the examination enjoys blurring them. The KERNEL is the original piece at the centre — the privileged executive that manages all system resources and interacts directly with the hardware. The Linux SYSTEM adds the supporting software around the kernel — much of it shared with the wider UNIX world (the BSD tools, the X window system, the GNU project’s compiler and libraries) — which is why "Linux" strictly names a kernel, and the system is a family album. A DISTRIBUTION is the packaged product: the kernel and system plus administrative tools for installation, upgrading and package management. In five-year-old words: the KERNEL is the boss brain that talks straight to the machine’s muscles. The SYSTEM is that boss brain plus all the helper programs around it. A DISTRIBUTION is the whole lunchbox you take home — brain, helpers, and the tools that set everything up. Saying "the Linux kernel has no GUI" and "my Linux laptop has a GUI" are both true, because they talk about different layers.',
  },
  {
    kind: 'para',
    text: 'Here is chapter 1’s structure census, come back as living discipline: the **loadable kernel module** — a piece of kernel code you can plug in and pull out while the system runs. The kernel can load and unload arbitrary sections of kernel code at run time. A module runs in privileged kernel mode — full access to the machine, no less than the kernel itself — and may implement a device driver, a file system, or a networking protocol. The convenience is exactly the one chapter 1 advertised. Without modules, testing a new driver means recompiling, relinking and rebooting the whole kernel. With modules, the driver is compiled alone and loaded into the already-running kernel — and distributed as a module, so users need not rebuild anything. It is like swapping one puzzle piece while the whole picture stays on the wall. A standard minimal kernel can boot with no extra drivers built in, loading them explicitly at startup or on demand. The till’s barcode-scanner driver arrives when the scanner is plugged in, and leaves when it is unplugged.',
  },
  {
    kind: 'algorithm',
    title: 'The module-load discipline — from request to registration',
    lines: [
      { code: 'a process requests a service the kernel does not currently have loaded', note: 'a device, a file system, a network protocol — the kernel informs the module manager, not the user' },
      { code: 'the loader utility (user mode) asks the kernel to reserve kernel memory for the module', note: 'the kernel returns the address; the loader relocates the module’s code to it' },
      { code: 'the loader scans the module for unresolved references and resolves each against the kernel’s exported symbol table', note: 'a symbol must be explicitly exported — the exported set is the module’s entire interface to the kernel' },
      { code: 'if any reference cannot be resolved: REJECT the module', note: 'all-or-nothing — the kernel accepts no half-loaded modules' },
      { code: 'a second call copies the module in and adds its own exported symbols to the kernel’s table', note: 'later modules may now link against the newcomer' },
      { code: 'the kernel calls the module’s startup routine, which registers its functionality in the dynamic tables', note: 'device drivers (character, block, network), file systems, network protocols, binary formats' },
      { code: 'the conflict-resolution mechanism lets the module reserve hardware resources in advance', note: 'I/O ports, interrupt lines, DMA channels — reserved against clashes, refused if taken' },
      { code: 'when the service is no longer in use, the manager unloads the module', note: 'the census closes: load on demand, register on arrival, reserve before use, unload when idle' },
    ],
    note: 'Chapter 1 asked how a monolithic kernel stays modular. Here is the answer as mechanism, not slogan. Notice the two-sided honesty of the symbol table: the kernel exports only what it chooses to export, and the module is accepted only if everything it wants is on that list.',
  },
  {
    kind: 'para',
    text: 'Now the echoes, station by station — and the process station echoes loudest. The PCB of chapter 2 is called, in the living kernel, **task_struct**: a single structure holding exactly the census the chapter taught. Identity: the PID, the credentials, the personality, the namespace. Environment: the argument and environment vectors, inherited from the parent and replaced at exec(). Context: the scheduling context with its saved registers, the accounting, the file table, the signal-handler table, the virtual-memory context. The creation liturgy is chapter 2’s, word for word: fork() creates a process without loading a new program; exec() runs a new program without creating a process; wait() reaps. And the process-versus-thread question gets the cleanest answer in any system. Linux does not distinguish them — it calls both tasks — because clone() takes flags saying which subcontexts the child SHARES: the memory space, the file-system info, the signal handlers, the open files. fork() is simply clone() with the flags set to share nothing. The book’s distinction survives as a flag set; the census survives intact.',
  },
  {
    kind: 'para',
    text: 'The schedule station echoes as the Completely Fair Scheduler — **CFS** — and the echo is a critique of chapter 3’s first engine. The traditional UNIX scheduler this book taught first — fixed time slices, boosted or penalised by priority — is precisely the design CFS replaced. Fair scheduling eliminates fixed slices: if $N$ tasks are runnable, each is afforded a proportion of the processor’s time. Picture $N$ friends sharing one big cookie: everyone gets a fair slice, and a friend with a bigger weight gets a bigger slice. Start from an equal $1/N$, then weight each task’s share by its nice value (smaller nice, higher weight; the default nice leaves the weight unchanged). Two configurable dials bound the policy. The TARGET LATENCY is the interval within which every runnable task must run at least once. The MINIMUM GRANULARITY is the floor beneath which no allotment may sink, however many tasks are runnable — because switch costs paid per allotment would otherwise eat the machine. Above the fair class sit the real-time classes, first-come-first-served and round-robin, where absolute priority outranks fairness. The criteria panel never changed; it simply became policy.',
  },
  {
    kind: 'equation',
    latex: '\\text{allotment}_i \\;\\propto\\; \\frac{w_i}{\\sum_{j} w_j}',
    note: 'The CFS share: with N runnable tasks, task i runs for a slice proportional to its weight over the total weight of all runnable tasks — no fixed quantum appears anywhere in the formula. The target latency and the minimum granularity bound the result, and the nice value sets the weights.',
  },
  {
    kind: 'figure',
    caption: 'The Linux case study. The 1991 census band: development began in 1991 — Linus Torvalds, a small, self-contained kernel for the 80386, the first true 32-bit Intel processor; the first release had NO networking and ran only on 80386-compatible machines. Below, the mapping — the book’s flagship mechanisms left, the living system’s names right: the mode bit as kernel mode vs user mode; the LKM census as the monolithic kernel plus loadable modules; the PCB as task_struct with fork(), exec() and clone(); the criteria panel as CFS the fair scheduler; Peterson’s protocol as the kernel’s spinlocks and semaphores with the preempt count; the page-table walk as vm_area_struct plus hardware page tables with copy-on-write; the reach ladder and journal replay as the VFS objects and the ext-family journal; the permission bits and access matrix as the protection mask with UID and GID; the hypervisor ladder as kernel virtualization support.',
    svg: os101LinuxCaseSvg(),
  },
  {
    kind: 'table',
    caption: 'The echo census — ten stations, ten flagship mechanisms, and what the living kernel calls each. The ch.5 row is honest: the Banker walk is the analysis engine, repriced cold in lesson 10.2.',
    head: ['the book’s station', 'the book’s mechanism', 'the living system’s name'],
    rows: [
      ['ch.1 · boot', 'the mode bit and the trap census', 'kernel mode vs user mode — the privileged split; no user code in the kernel'],
      ['ch.1 · boot', 'the structure census (the LKM census)', 'a monolithic kernel plus loadable kernel modules, loaded on demand'],
      ['ch.2 · process', 'the PCB census', 'task_struct — identity, environment and context in one descriptor'],
      ['ch.2 · process', 'fork/exec/wait', 'fork() and exec(); clone() with its share flags — everything is a task'],
      ['ch.3 · schedule', 'the criteria panel and the Gantt trace', 'CFS — each of N runnable tasks afforded its weighted share of the processor'],
      ['ch.4 · synchronize', 'Peterson/semaphores/monitors', 'kernel spinlocks and semaphores; the preempt count; top and bottom halves'],
      ['ch.5 · deadlock', 'the four conditions and the Banker walk', 'the analysis discipline — order the locks, deny the circular wait; 10.2 reprices it cold'],
      ['ch.6 · memory', 'the page-table walk and the TLB arithmetic', 'vm_area_struct regions plus hardware page tables; the page cache; copy-on-write'],
      ['ch.7 · file', 'the inode reach ladder and the journal replay', 'the VFS objects; the ext-family journal — committed, replayed, recovered'],
      ['ch.8/9 · practice and guard', 'the single tree, the permission bits, the matrix', 'one mount tree over many file systems; the protection mask — read/write/execute × owner/group/world; UID and GID; setuid'],
    ],
  },
  {
    kind: 'para',
    text: 'The resource stations echo just as loudly. The memory station’s two views are the living system’s own design. Each address space is described logically as a set of regions — vm_area_struct entries with permissions and backing — and physically through the hardware page tables the pager fills on demand. Pages are loaded on demand. Shared pages are copy-on-write. And there is no whole-process swapping at all — paging only, individual pages moving between memory and backing store. The file station echoes as the **virtual file system** — one front door for many file systems. It has four object types: the inode object for a file, the file object for an open file, the superblock object for a mounted file system, and the dentry object for a directory entry. Each carries a function table, so the VFS can call a read without knowing whether the inode belongs to a disk, a network or a purely virtual file system whose contents are computed on demand. And the journal is chapter 7’s replay, running nightly. Transactions are written sequentially to the journal and committed. The journal is then replayed across the real structures. On recovery, committed work is completed and aborted work is undone — the circular-buffer discipline the reach ladder’s chapter called the journal replay.',
  },
  {
    kind: 'para',
    text: 'The guard station closes the census. Authentication in the living system keeps the classical password-plus-salt shape chapter 9 sketched, but its modern discipline is **pluggable authentication modules** — PAM — a shared library any system component can call, with modules loaded on demand per a system-wide configuration. It is the LKM trick, applied to the door itself. Access control is the **protection mask**: every object carries read, write and execute permissions for owner, group and world, adjudicated by UID and GID — chapter 8’s permissions arithmetic, bit for bit. There is one privileged root UID that bypasses the checks. And the setuid mechanism (real against effective identity) lets a program borrow a file owner’s rights for one task. Add the kernel’s virtualization support — one kernel hosting another, the hypervisor ladder’s top rung — and the census is complete: every station of the arc has a row in the living system.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census is the payoff',
    text: 'Stop and notice what the mapping proved. The book did not build a toy and call it a manager. It built — station by station — the actual machinery of one of the most widely deployed kernels in the world, under teaching names. Same machine, different name tags. The mode bit is kernel mode. The PCB is task_struct. The criteria panel is CFS policy. The locks are spinlocks and semaphores. The page walk is the two-view address space. The reach ladder is the VFS inode. The journal replay is the ext-family journal. The permission bits are the protection mask. The hypervisor ladder is kernel virtualization support. That the mapping is this literal is not luck — it is the payoff of the whole book, and the next section states it honestly.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'monolithic kernel', def: 'a kernel built as one binary in one address space — chosen for performance: subsystems cooperate by cheap function invocation, not interprocess messages; the Linux design.' },
      { term: 'loadable kernel module', def: 'a section of kernel code loaded and unloaded at run time; it runs in privileged kernel mode and may implement a device driver, a file system or a network protocol.' },
      { term: 'exported symbol', def: 'a kernel symbol explicitly published in the kernel’s symbol table — the well-defined doorway a module may call through; unexported internals are unreachable, and unresolved references reject the module.' },
      { term: 'task_struct', def: 'the Linux process descriptor — the PCB of the living kernel: identity, environment and context in one structure, one per task.' },
      { term: 'CFS', def: 'the Completely Fair Scheduler — fair scheduling with no fixed slices: N runnable tasks share the processor, each weighted by its nice value, bounded by the target latency and the minimum granularity.' },
      { term: 'virtual file system', def: 'the abstraction layer that lets many file systems — disk, network, virtual — present one face, through the inode, file, superblock and dentry objects and their function tables.' },
      { term: 'protection mask', def: 'the living system’s permissions arithmetic: read, write and execute for owner, group and world, decided by UID and GID, with setuid allowing a borrowed effective identity.' },
    ],
  },
]

// ---------------------------------------------------------------------------
// 101 part part-os101-c.ts
// ---------------------------------------------------------------------------

// ==================== seat 10.1, part c — the synthesis honesty, the doorstep, quiz, exercises ====================
// Figure builders: THE ECHO PANEL (the book’s mechanisms beside the living system’s names — the
// solution figure for the echo-census exercise) and THE BOOT-TO-GUARD LADDER COUSIN (the ten rungs
// compact — the solution figure for the rebuild-the-ladder exercise).

function os101EchoPanelSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const cards = [
    { book: 'the mode bit · ch.1', echo: 'kernel mode / user mode' },
    { book: 'the PCB census · ch.2', echo: 'task_struct' },
    { book: 'the criteria panel · ch.3', echo: 'CFS — the fair share' },
    { book: 'the journal replay · ch.7', echo: 'the ext-family journal' },
    { book: 'the permissions arithmetic · ch.8', echo: 'the protection mask' },
    { book: 'the hypervisor ladder · ch.9', echo: 'kernel virtualization support' },
  ]
  const panel = cards
    .map((c, i) => {
      const x = 24 + (i % 3) * 243
      const y = 48 + Math.floor(i / 3) * 108
      return `<rect x="${x}" y="${y}" width="226" height="88" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="${x + 14}" y="${y + 26}" font-size="10" font-weight="600" fill="#1e293b" ${halo} ${F}>${c.book}</text>
  <line x1="${x + 14}" y1="${y + 44}" x2="${x + 40}" y2="${y + 44}" stroke="#d97706" stroke-width="1.8"/>
  <path d="M ${x + 46} ${y + 44} L ${x + 36} ${y + 40} L ${x + 36} ${y + 48} Z" fill="#d97706"/>
  <text x="${x + 14}" y="${y + 70}" font-size="10.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>${c.echo}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 344" role="img" aria-label="The echo panel: six cards, each pairing one of the book’s mechanisms with the living system’s name for it — the mode bit of chapter 1 as kernel mode against user mode; the PCB census of chapter 2 as task_struct; the criteria panel of chapter 3 as CFS, the fair share; the journal replay of chapter 7 as the ext-family journal; the permissions arithmetic of chapter 8 as the protection mask; the hypervisor ladder of chapter 9 as kernel virtualization support. The bottom band states the synthesis honesty: every mechanism the book built is the living system’s machinery, under different names — the census is the payoff of the whole book." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE ECHO PANEL — THE BOOK’S MECHANISMS, THE LIVING SYSTEM’S NAMES</text>
  ${panel}
  <rect x="24" y="262" width="712" height="64" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="380" y="286" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>THE SYNTHESIS HONESTY — every mechanism the book built is the living system’s machinery</text>
  <text x="380" y="308" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>under different names: the census is the payoff of the whole book — one page, one machine, one arc</text>
</svg>`
}

function os101BootGuardSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const rungs = [
    { n: 1, station: 'boot', l1: 'the mode bit', l2: 'the trap census' },
    { n: 2, station: 'process', l1: 'fork/exec/wait', l2: 'the PCB census' },
    { n: 3, station: 'schedule', l1: 'the Gantt trace', l2: 'the criteria panel' },
    { n: 4, station: 'synchronize', l1: 'Peterson/semaphores', l2: 'monitors' },
    { n: 5, station: 'deadlock', l1: 'the four conditions', l2: 'the Banker walk' },
    { n: 6, station: 'memory', l1: 'the page-table walk', l2: 'the TLB arithmetic' },
    { n: 7, station: 'file', l1: 'the inode reach ladder', l2: 'the journal replay' },
    { n: 8, station: 'practice', l1: 'the single tree', l2: 'the permissions arith.' },
    { n: 9, station: 'guard', l1: 'the access matrix', l2: 'the hypervisor ladder' },
    { n: 10, station: 'synthesis', l1: 'the synthesis itself', l2: '— this page' },
  ]
  const chip = (r: { n: number; station: string; l1: string; l2: string }, x: number, y: number) => {
    const last = r.n === 10
    return `<rect x="${x}" y="${y}" width="132" height="72" rx="8" fill="${last ? '#e2e8f0' : '#e2e8f0'}" stroke="${last ? '#7c3aed' : '#2563eb'}" stroke-width="${last ? 1.8 : 1.2}"/>
  <text x="${x + 8}" y="${y + 18}" font-size="10.5" font-weight="700" fill="${last ? '#7c3aed' : '#334155'}" ${halo} ${F}>ch.${r.n} · ${r.station}</text>
  <text x="${x + 8}" y="${y + 37}" font-size="9" fill="#1e293b" ${halo} ${F}>${r.l1}</text>
  <text x="${x + 8}" y="${y + 51}" font-size="9" fill="#1e293b" ${halo} ${F}>${r.l2}</text>`
  }
  const top = rungs.slice(0, 5).map((r, i) => chip(r, 20 + i * 147, 56)).join('\n  ')
  const bottom = rungs
    .slice(5)
    .map((r, i) => chip(r, 608 - i * 147, 176))
    .join('\n  ')
  const topArrows = [167, 314, 461, 608]
    .map(
      (x) => `<line x1="${x - 12}" y1="92" x2="${x - 2}" y2="92" stroke="#d97706" stroke-width="1.8"/>
  <path d="M ${x} 92 L ${x - 8} 88 L ${x - 8} 96 Z" fill="#d97706"/>`,
    )
    .join('\n  ')
  const bottomArrows = [608, 461, 314, 167]
    .map(
      (x) => `<line x1="${x - 2}" y1="212" x2="${x - 12}" y2="212" stroke="#d97706" stroke-width="1.8"/>
  <path d="M ${x - 14} 212 L ${x - 6} 208 L ${x - 6} 216 Z" fill="#d97706"/>`,
    )
    .join('\n  ')
  return `<svg viewBox="0 0 760 316" role="img" aria-label="The boot-to-synthesis ladder cousin: ten chips in a snake — chapters 1 to 5 left to right on the top row, then the walk turns and chapters 6 to 10 run right to left on the bottom row. Chapter 1 boot — the mode bit and the trap census. Chapter 2 process — fork/exec/wait and the PCB census. Chapter 3 schedule — the Gantt trace and the criteria panel. Chapter 4 synchronize — Peterson/semaphores and monitors. Chapter 5 deadlock — the four conditions and the Banker walk. Chapter 6 memory — the page-table walk and the TLB arithmetic. Chapter 7 file — the inode reach ladder and the journal replay. Chapter 8 practice — the single tree and the permissions arithmetic. Chapter 9 guard — the access matrix and the hypervisor ladder. Chapter 10 synthesis — the synthesis itself, highlighted. The bottom band prints the order as the pinned arc." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE LADDER COUSIN — BOOT TO SYNTHESIS, TEN RUNGS</text>
  ${top}
  ${topArrows}
  <line x1="674" y1="128" x2="674" y2="166" stroke="#d97706" stroke-width="1.8"/>
  <path d="M 674 172 L 668 160 L 680 160 Z" fill="#d97706"/>
  ${bottom}
  ${bottomArrows}
  <rect x="24" y="258" width="712" height="40" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="380" y="283" text-anchor="middle" font-size="9.5" font-weight="600" fill="#7c3aed" ${halo} ${F}>THE ORDER IS THE ARC — boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis</text>
</svg>`
}

export const blocks101c: Block[] = [
  { kind: 'heading', text: 'The Synthesis Honesty' },
  {
    kind: 'para',
    text: 'Say the honesty plainly, because it is the chapter’s thesis and the book’s last lesson: every mechanism this book built IS the living system’s actual machinery, under different names. Here is a tiny game: point at any engine in this book, and this lesson will hand you its living name. That is not a compliment the chapter pays Linux. It is a verification Linux pays the book. When chapter 2 taught you the PCB census, it was teaching the fields of a structure that exists — task_struct, with identity, environment and context exactly as censused. When chapter 7 replayed a journal, it was rehearsing the recovery logic the ext family runs after every crash. When chapter 8 did the permissions arithmetic — read, write, execute against owner, group, world — it was teaching you to read a protection mask, bit for bit. The book’s diagrams were never cartoons of a machine. They were portraits of one, drawn from a slightly kinder angle.',
  },
  {
    kind: 'para',
    text: 'Honesty also means naming where the echo is a renaming rather than a transcription. Peterson’s two-process protocol does not run, verbatim, inside the kernel. The kernel’s own primitives are spinlocks and semaphores, with the preempt count deciding when the kernel itself may be interrupted and the top-half/bottom-half split dividing interrupt work — the same discipline (mutual exclusion, progress, bounded waiting) in different clothes. The Banker’s walk is an admission analysis, not a nightly kernel routine — it is the examination’s instrument, and lesson 10.2 reprices it cold. What survives every renaming is the invariant: the question each chapter answered is the question the living system answers, and the mechanism it built is the mechanism the living system implements or bounds. Renaming a discipline is not weakening it. It is evidence the discipline was general enough to survive contact with production.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One page, one machine, one arc',
    text: 'The synthesis, compressed to its smallest honest form. ONE PAGE — the ladder: ten rungs, every flagship named. ONE MACHINE — the arc: ten stations in working order, each rung load-bearing for the rungs above it. ONE ARC — a single command walks the page from keystroke to disk, and every station it crosses is a chapter you have already passed. The recall standard this page sets is the standard the examination sets too: any station, quizzed cold, must be nameable in one breath.',
  },
  {
    kind: 'para',
    text: 'Use the page the way revisers use a map. Cover the mechanism column of the ladder and recite it from the chapter names. Cover the chapter names and recite them from the mechanisms. Read the arc aloud until the order is reflex rather than recall. The ladder is also a triage device: an operating-systems question can only live at one of the ten stations. So the moment a question names its subject — a wait, a lock, a page, an inode, a mask — you already know which station owns it and which chapter’s engine to run. Half of examination speed is knowing where you are. The ladder is the compass, and unlike most compasses it fits on one page.',
  },
  { kind: 'heading', text: 'The Doorstep' },
  {
    kind: 'para',
    text: 'The book closes the way the machine boots: deliberately, and in order. One page — the ladder, ten rungs, every flagship named. One machine — the arc, ten stations, one command walked end to end. One arc that turned out to be the chapter order all along. And one honesty: the machine is real. It is running, this minute, on telephones and room-filling supercomputers alike, and its names for your mechanisms are the case study you have just read. The manager this book set out to introduce — the thing that turns a power button into a working machine — is now a colleague: you know its stations, its engines, its census numbers and its living name.',
  },
  {
    kind: 'para',
    text: 'Two doors stand open from this page, and the unit walks through both. Lesson 10.2 reprices the craft. The four numerical engines the examination loves — the Gantt trace, the Banker walk, the fault arithmetic, the fork counting — return on fresh numbers: cold, timed, at gate level. There the ladder stops being a map and becomes a workshop. Lesson 10.3 opens the doorsteps proper. The manager meets the network in Distributed Systems, and is rented at scale in Cloud Computing — and the IaaS/PaaS/SaaS theory belongs to the Cloud Computing book on this shelf, a cross-reference this book declares rather than duplicates. A finished book that pretends to be the whole subject would be lying twice. This one points at the next volumes and hands you the ladder on the way out.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'What this lesson served on the syllabus line',
    text: 'Close the ledger honestly. This lesson served the whole arc as revision — the syllabus’s operating-systems line on one page. It served the "Security: protection, access matrix" ground again at the guard station. It served the "Virtual machines: types and implementations, virtualization" ground at the hypervisor rung. And it served the standard closing question of every systems examination and interview — name the mechanism, then name it in the living kernel. The ladder is the answer key to all four asks, and the echo census is the evidence.',
  },
  {
    kind: 'para',
    text: 'One page, then. Fold it and keep it: boot is the mode bit, process is the PCB, schedule is the Gantt trace, synchronize is the semaphore, deadlock is the Banker, memory is the page walk, file is the inode, practice is the tree, guard is the matrix — and synthesis is the page itself. The next lesson prices this craft cold, on fresh numbers, against the clock. Bring the ladder.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The Linux history census. Which statement is the verified one?',
        options: [
          'Development began in 1991: Linus Torvalds, a Finnish university student, creating a small, self-contained kernel for the 80386 — the first true 32-bit Intel processor — and the first release had NO networking.',
          'Development began in 1991, but the first release already shipped full networking — the project began life as a network file server.',
          'Development began in 1991, for the 80386 — but the 80386 was not a 32-bit processor, so the kernel’s 32-bit memory model arrived only with later processors.',
          'Development began in 1991, and the first release ran on many architectures at once — SPARC, Alpha and MIPS support from day one.',
          'Development began in 1991, but as a microkernel: user-mode servers implemented the file system and the drivers from the very first release.',
        ],
        answer: 0,
        explain: 'The pinned census: development began in 1991, when Linus Torvalds began creating a small, self-contained kernel for the 80386 — the first true 32-bit Intel processor in the PC-compatible range — and the first release had NO networking. Option 1 fails on the release: the first release had no networking at all; networking arrived only with a later milestone, and it was among that milestone’s biggest new features. Option 2 fails on the processor: the 80386 was the first TRUE 32-BIT Intel processor — its 32-bitness is precisely why it was the chosen target. Option 3 fails on portability: the first release ran only on 80386-compatible Intel processors and PC hardware — the other architectures were integrated later, not from day one. Option 4 fails on the architecture: the kernel is a single, monolithic binary in one address space, with loadable modules for modularity — not a microkernel with user-mode servers.',
      },
      {
        q: 'Which option pairs chapters with their flagship mechanisms correctly?',
        options: [
          'ch.2 — the four conditions and the Banker walk; ch.4 — the mode bit and the trap census; ch.6 — the access matrix and the hypervisor ladder.',
          'ch.1 — the mode bit and the trap census; ch.2 — fork/exec/wait and the PCB census; ch.3 — the Gantt trace and the criteria panel.',
          'ch.5 — the page-table walk and the TLB arithmetic; ch.7 — the single tree and the permissions arithmetic; ch.8 — the inode reach ladder and the journal replay.',
          'ch.4 — the four conditions and the Banker walk; ch.5 — Peterson/semaphores/monitors; ch.9 — the page-table walk and the TLB arithmetic.',
          'ch.6 — the journal replay; ch.8 — the hypervisor ladder; ch.10 — the single tree and the permissions arithmetic.',
        ],
        answer: 1,
        explain: 'The one-page ladder pins the pairings: ch.1 the mode bit and the trap census; ch.2 fork/exec/wait and the PCB census; ch.3 the Gantt trace and the criteria panel — option 1 restates the first three rungs exactly. Option 0 misassigns three rungs: the four conditions and the Banker walk are ch.5’s flagship, the mode bit and trap census are ch.1’s, and the access matrix and hypervisor ladder are ch.9’s. Option 2 is off by one station throughout: the page-table walk and TLB arithmetic are ch.6’s, the single tree and permissions arithmetic are ch.8’s, and the inode reach ladder and journal replay are ch.7’s. Option 3 swaps the lock pair: Peterson/semaphores/monitors is ch.4’s engine, while the four conditions and the Banker walk belong to ch.5 — and ch.9’s flagship is the matrix and the hypervisor, not the page walk. Option 4 fails on all three counts: the journal replay is ch.7’s, the hypervisor ladder is ch.9’s, and the single tree and permissions arithmetic are ch.8’s — ch.10’s flagship is the synthesis itself.',
      },
      {
        q: 'The arc census: which is the correct order of the ten stations?',
        options: [
          'boot → process → memory → schedule → synchronize → deadlock → file → practice → guard → synthesis.',
          'boot → schedule → process → synchronize → deadlock → memory → file → practice → guard → synthesis.',
          'process → boot → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis.',
          'boot → process → schedule → synchronize → memory → deadlock → file → practice → guard → synthesis.',
          'boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis.',
        ],
        answer: 4,
        explain: 'The pinned arc is boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis — option 4, from the machine’s first tap to the manager managed. Option 0 fails in the early middle: memory cannot precede schedule — pages belong to processes, a process must be queued and run before its pages fault, and the memory station owns the page-table walk that serves running code. Option 1 fails at the second step: you cannot schedule before a process exists — the scheduler’s queue is a queue of processes, so boot hands over to process, and only then to schedule. Option 2 fails at the very first step: nothing precedes boot — the machine’s first tap is the arc’s first station, and a process cannot exist before the machine that runs it. Option 3 swaps the middle pair: deadlock follows synchronization, not memory — the four conditions require processes already holding locks, and locks are the synchronize station’s machinery; the Banker walk presumes the semaphore.',
      },
      {
        q: 'What is the discipline of the Completely Fair Scheduler (CFS)?',
        options: [
          'Every task receives a fixed time slice, boosted or penalised by its priority — the traditional UNIX design, retained unchanged.',
          'Tasks run first-come, first-served until they exit or block — the ready queue is never reordered.',
          'One queue is serviced round-robin, every task receiving an identical fixed quantum regardless of how many tasks are runnable.',
          'No fixed time slices: with N tasks runnable, each is afforded its share of the processor — weighted by its nice value, bounded below by a minimum granularity — so allotments shrink and grow with the load.',
          'A lottery: every task holds tickets, and a random draw decides who runs next — fairness emerges from the odds.',
        ],
        answer: 3,
        explain: 'CFS is fair scheduling: it eliminates fixed time slices — with N runnable tasks each is afforded its proportion of the processor, weighted by nice value, with the target latency bounding the interval in which every runnable task must run at least once and the minimum granularity flooring each allotment so switching costs never dominate as the run queue grows. Option 0 names the traditional fixed-slice UNIX scheduler — the very design CFS was created to replace. Option 1 confuses the fair policy with a real-time class: first-come-first-served is one of the real-time policies, where absolute priority outranks fairness. Option 2 makes the twin mistake — round-robin is the other real-time class, and identical fixed quanta regardless of load are exactly what fair scheduling abolished. Option 4 names lottery scheduling, a different design in which fairness is statistical rather than proportional — not the living kernel’s fair policy.',
      },
      {
        q: 'A loadable kernel module asks to join the running kernel. What does the discipline require before it is accepted?',
        options: [
          'Nothing but a reboot: the module is linked into the kernel image, and the machine restarts with the new kernel.',
          'The module is copied in verbatim and its symbols are resolved lazily, on first use — an unresolved reference surfaces as a crash later.',
          'The loader reserves kernel memory, resolves the module’s unresolved references against the kernel’s exported symbol table — rejecting the module if any reference cannot be resolved — and only then is it copied in, its startup routine registering its functionality in the kernel’s tables.',
          'The module is loaded into user memory and runs in user mode, communicating with the kernel through ordinary interprocess communication.',
          'The module is copied in first; registration in the kernel’s driver tables is optional and can be deferred until an administrator runs the registration tool.',
        ],
        answer: 2,
        explain: 'The load discipline is all-or-nothing and it happens in kernel mode: the loader asks the kernel to reserve kernel memory; it scans the module for unresolved references and resolves each against the kernel’s EXPORTED symbol table; it rejects the module outright if any reference cannot be resolved; then the module is copied in, and the kernel calls its startup routine, which registers its functionality — a device driver, a file system, a network protocol, a binary format — in the dynamic tables, with the conflict-resolution mechanism reserving hardware resources against clashes. Option 0 denies the entire point: modules exist precisely so a running kernel need not be rebuilt or rebooted. Option 1 inverts the failure model: resolution happens at load time, and an unresolvable module is REJECTED — the kernel accepts no half-loaded modules. Option 3 misstates the mode: modules run in privileged kernel mode with full access to the machine — which is exactly why the discipline is strict. Option 4 leaves the module an isolated region of memory: until the startup routine registers it, the kernel does not know what functionality it provides — registration is the arrival, not an optional afterthought.',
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
            q: 'Rebuild the one-page ladder from memory. List the ten chapters in book order, each with its flagship mechanism and its arc station.',
            solution: [
              'Take the spine first: the rungs are ordered by dependency — nothing can be protected before the mode bit exists, and nothing scheduled before processes exist. So the ladder runs ch.1 to ch.10, top to bottom.',
              'So, the first rung: ch.1, What an Operating System Is — the mode bit and the trap census — at station boot.',
              'Now, the process block: ch.2, Processes and Threads — fork/exec/wait and the PCB census — at station process; ch.3, CPU Scheduling — the Gantt trace and the criteria panel — at station schedule; ch.4, Synchronization — Peterson/semaphores/monitors — at station synchronize; ch.5, Deadlocks — the four conditions and the Banker walk — at station deadlock.',
              'Check the resource block: ch.6, Memory Management — the page-table walk and the TLB arithmetic — at station memory; ch.7, File Systems and I/O — the inode reach ladder and the journal replay — at station file.',
              'Now, the last three rungs: ch.8, The Linux Practice Pole — the single tree and the permissions arithmetic — at station practice; ch.9, Protection, Security and Virtual Machines — the access matrix and the hypervisor ladder — at station guard; ch.10, The Synthesis and the Doorstep — the synthesis itself — at station synthesis.',
              'Hence the ladder closes onto the arc: the chapter order is the station order — boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis — ten rungs, one page, one machine.',
            ],
            answer: 'ten rungs — ch.1 boot (the mode bit and the trap census) through ch.10 synthesis (the synthesis itself); the order is the pinned arc.',
            figures: [
              {
                caption: 'The ladder cousin: the ten rungs from boot to synthesis, each chapter chip carrying its flagship mechanism; the bottom band prints the order as the pinned arc census.',
                svg: os101BootGuardSvg(),
              },
            ],
          },
          {
            q: 'Name the ten arc stations in order, and for each one name the chapter that owns it.',
            solution: [
              'Take the census in one breath, pinned: boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis.',
              'So, the first five owners: boot is ch.1 (the mode bit and the trap census); process is ch.2 (fork/exec/wait and the PCB census); schedule is ch.3 (the Gantt trace and the criteria panel); synchronize is ch.4 (Peterson/semaphores/monitors); deadlock is ch.5 (the four conditions and the Banker walk).',
              'Now, the last five owners: memory is ch.6 (the page-table walk and the TLB arithmetic); file is ch.7 (the inode reach ladder and the journal replay); practice is ch.8 (the single tree and the permissions arithmetic); guard is ch.9 (the access matrix and the hypervisor ladder); synthesis is ch.10 (the synthesis itself).',
              'Check the pairing rule: the arc’s station order equals the chapter order. The machine’s working order is the book’s teaching order — which is the structural coincidence the whole synthesis rests on.',
              'Hence each station is a chapter and each chapter a station: ten and ten, no orphans on either side.',
            ],
            answer: 'boot ch.1 · process ch.2 · schedule ch.3 · synchronize ch.4 · deadlock ch.5 · memory ch.6 · file ch.7 · practice ch.8 · guard ch.9 · synthesis ch.10.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'State the Linux history census: the year development began, who began it, the target processor and its big distinction, and what the first release lacked.',
            solution: [
              'Take the year and the author first: Linux development began in 1991, when Linus Torvalds — a Finnish university student — set out to create a small, self-contained kernel.',
              'So, the target: the 80386 processor — the first true 32-bit processor in Intel’s range of PC-compatible CPUs. The 32-bitness is the load-bearing fact.',
              'Now, the first release’s two limits: it had NO networking, and it ran only on 80386-compatible Intel processors and PC hardware.',
              'Check the shape of the claim: a small kernel for a personal-computer processor, with free source that grew a worldwide Internet collaboration — from a partial subset of services toward a full modern system.',
              'Hence the census in one line: 1991 · Linus Torvalds · the 80386 (the first true 32-bit Intel processor) · the first release with no networking, 80386-compatible only.',
            ],
            answer: '1991, Linus Torvalds, the 80386 — the first true 32-bit Intel processor — and a first release with NO networking that ran only on 80386-compatible machines.',
          },
          {
            q: 'Walk a loadable kernel module from request to registration. What must the discipline do before the kernel says yes to the module?',
            solution: [
              'Take the trigger: a process requests a service — a device, a file system, a network protocol — that the kernel does not currently have loaded; the kernel informs the module manager and gives it the chance to load it.',
              'So, the loader — a user-mode utility — asks the kernel to reserve a contiguous area of kernel virtual memory. The kernel returns the address, so the loader can relocate the module’s code there.',
              'Now, the decisive step: the loader scans the module for unresolved references and resolves each against the kernel’s EXPORTED symbol table, substituting real addresses. If any reference cannot be resolved, the module is REJECTED — all-or-nothing, no half-loaded modules.',
              'Then a second call copies the module verbatim into the reserved space and adds the module’s own exported symbols to the kernel’s table, so later modules may link against the newcomer.',
              'Check the arrival: the kernel calls the module’s startup routine, which registers its functionality in the dynamic tables — device drivers (character, block, network), file systems, network protocols, binary formats — while the conflict-resolution mechanism lets the module reserve hardware resources (I/O ports, interrupt lines, DMA channels) against clashes.',
              'Hence the census closes: load on demand, register on arrival, reserve before use, unload when idle — the chapter-1 structure census running as living discipline inside a monolithic kernel.',
            ],
            answer: 'reserve kernel memory, resolve every unresolved reference against the exported symbol table or reject, copy in, then register via the startup routine and reserve hardware resources — all in kernel mode.',
          },
          {
            q: 'The echo census: give the living kernel’s name for each of the book’s mechanisms — the mode bit, the PCB, the criteria panel, the journal replay, the permissions arithmetic, the hypervisor ladder.',
            solution: [
              'Take the mode bit first: the living system calls its two sides kernel mode and user mode — all kernel code runs privileged, and no user code is built into the kernel.',
              'So, the PCB: the process descriptor is task_struct — identity, environment and context, exactly the chapter-2 census, one structure per task.',
              'Now, the criteria panel: the time-sharing policy is the Completely Fair Scheduler — fair scheduling, with N runnable tasks each afforded its weighted share of the processor, bounded by target latency and minimum granularity.',
              'Check the journal replay: the ext-family journal — transactions written sequentially and committed, then replayed across the real structures, with recovery completing committed work and undoing aborted work.',
              'Now, the permissions arithmetic: the protection mask — read, write and execute for owner, group and world, adjudicated by UID and GID, with setuid allowing a borrowed effective identity.',
              'Hence the hypervisor ladder: the kernel’s own virtualization support — one kernel hosting another, the manager managed one level up. The panel closes with the census’s verdict: every mechanism the book built is the living system’s machinery, under different names.',
            ],
            answer: 'kernel mode/user mode · task_struct · CFS · the ext-family journal · the protection mask with UID and GID · kernel virtualization support.',
            figures: [
              {
                caption: 'The echo panel: six of the book’s mechanisms beside the living system’s names — the mode bit, the PCB, the criteria panel, the journal replay, the permissions arithmetic and the hypervisor ladder; the band states the synthesis honesty.',
                svg: os101EchoPanelSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Walk the command note add "close the till" through the arc yourself. Name each of the ten stations it crosses, and the mechanism that station contributes.',
            solution: [
              'Take station 1, boot: the machine came up first — firmware handed off, the kernel rose in kernel mode with the mode bit on the manager’s side, daemons started, the shell appeared. Without this station there is no prompt to type at. And every key press after it is itself a trap across the mode boundary.',
              'So, stations 2 and 3 — process and schedule: the shell forks a child, the child execs the note tool, and a PCB is allocated. The scheduler queues the child, and the Gantt trace gains one more segment for the criteria panel to judge.',
              'Now, stations 4 and 5 — synchronize and deadlock: the child takes the ledger’s mutex before appending — a semaphore wait inside a monitor’s house. And the fixed lock order denies the circular wait, so the four conditions never close.',
              'Now, station 6, memory: demand paging pulls the tool’s pages in as they are touched, the page-table walk turns each virtual address into a frame, and the TLB shortens every walk after the first.',
              'Check stations 7 and 8 — file and practice: the append climbs the inode reach ladder while the journal takes the transaction before the blocks are touched; the single tree resolves the path and the permission bits — owner, group, world — admit the operator’s write.',
              'Check station 9, guard: the child’s domain — its uid plus the files it holds open — is exactly one row of the access matrix, and on a virtualised till the hypervisor ladder would stand one level above the whole walk.',
              'Hence station 10, synthesis: the line is durably on disk, the shell reaps the child with wait(), and the arc closes — from the machine’s first tap to the manager managed, ten stations, one command, one machine.',
            ],
            answer: 'boot the trap census · process fork/exec and the PCB · schedule the trace segment · synchronize the mutex · deadlock the ordering that keeps the four conditions open · memory the page walk · file the inode and journal · practice the tree and the permission bits · guard the matrix row · synthesis the closed arc.',
          },
          {
            q: 'A friend claims the book built a toy: "none of this runs on a real machine." Refute the claim with the echo census. Be honest about where the echo is literal, and where it is a renaming of the discipline.',
            solution: [
              'Take the strongest refutation first: the PCB census is literally a structure in the living kernel — task_struct, holding identity, environment and context exactly as chapter 2 censused them; the book did not invent the census, it discovered one that ships on telephones and room-filling supercomputers alike.',
              'So, extend the literal echoes: the mode bit is kernel mode against user mode; the criteria panel is CFS policy — N runnable tasks sharing the processor; the journal replay is the ext-family journal, committed then replayed, with recovery completing committed work and undoing aborted work; the permissions arithmetic is the protection mask, read/write/execute × owner/group/world, adjudicated by UID and GID; the hypervisor ladder is the kernel’s own virtualization support.',
              'Now, be honest about the renamings: Peterson’s two-process protocol is a teaching instrument. The kernel’s own primitives are spinlocks and semaphores, with the preempt count and the top-half/bottom-half split — which honour the same invariants (mutual exclusion, progress, bounded waiting) that Peterson proved achievable.',
              'Check the second honest renaming: the Banker’s walk is an admission analysis, not a nightly kernel routine — it is the examination’s instrument, repriced cold in lesson 10.2. So claim it as analysis discipline, not as a resident algorithm.',
              'Hence the refutation closes: a toy explains its subject and stops; this book’s every mechanism either runs in the living system or runs in it under different names, and where the name changed the invariant survived — the census is the payoff.',
            ],
            answer: 'literal: task_struct, kernel/user mode, CFS, the ext journal, the protection mask, virtualization support; renamed with the invariant intact: Peterson → spinlocks and semaphores; Banker → the analysis engine of 10.2 — the book built the living machinery under teaching names.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// 102 part part-os102-a.ts
// ---------------------------------------------------------------------------

// ==================== seat 10.2, part a — the craft census opens; the Gantt cousin ====================
// Figure builder: THE GANTT COUSIN — the workload W 10 / X 4 / Y 16 / Z 8 (all arriving at 0),
// FCFS and SJF traces drawn side by side, every wait, turnaround and average priced on the page.

function os102GanttCousinSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const bursts: Record<string, number> = { W: 10, X: 4, Y: 16, Z: 8 }
  const X = (t: number) => 140 + t * 14
  const fcfs = [
    { name: 'W', from: 0, to: 10 },
    { name: 'X', from: 10, to: 14 },
    { name: 'Y', from: 14, to: 30 },
    { name: 'Z', from: 30, to: 38 },
  ]
  const sjf = [
    { name: 'X', from: 0, to: 4 },
    { name: 'Z', from: 4, to: 12 },
    { name: 'W', from: 12, to: 22 },
    { name: 'Y', from: 22, to: 38 },
  ]
  const trace = (y: number, segs: { name: string; from: number; to: number }[]) =>
    segs
      .map(
        (s, i) =>
          `<rect x="${X(s.from)}" y="${y}" width="${(s.to - s.from) * 14}" height="34" fill="${
            i % 2 === 0 ? '#e2e8f0' : '#e2e8f0'
          }" stroke="#2563eb" stroke-width="1.4"/>
  <text x="${(X(s.from) + X(s.to)) / 2}" y="${y + 21}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e293b" ${halo} ${F}>${s.name} · ${bursts[s.name]}</text>`
      )
      .join('\n  ')
  const ticks = (y: number, ts: number[]) =>
    ts
      .map(
        (t) =>
          `<line x1="${X(t)}" y1="${y}" x2="${X(t)}" y2="${y + 5}" stroke="#d97706" stroke-width="1.4"/>
  <text x="${X(t)}" y="${y + 17}" text-anchor="middle" font-size="9.5" fill="#334155" ${F}>${t}</text>`
      )
      .join('\n  ')
  return `<svg viewBox="0 0 760 452" role="img" aria-label="The Gantt cousin: one workload — W burst 10, X burst 4, Y burst 16, Z burst 8, all arriving at 0 — priced under two orders. FCFS runs W, X, Y, Z: waits 0, 10, 14, 30, turnarounds 10, 14, 30, 38, average wait 13.5, average turnaround 23. SJF runs X, Z, W, Y: waits 0, 4, 12, 22, turnarounds 4, 12, 22, 38, average wait 9.5, average turnaround 19. The verdict band: SJF saves 16 wait-seconds, the average-wait gap 4.0." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE GANTT COUSIN — ONE WORKLOAD, TWO TRACES, THE VERDICT PRICED</text>
  <text x="380" y="44" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>the workload — W 10 · X 4 · Y 16 · Z 8 · every burst in seconds, all four processes arriving at 0</text>

  <text x="24" y="74" font-size="11.5" font-weight="700" fill="#1e293b" ${F}>FCFS — first come, first served · order W, X, Y, Z</text>
  ${trace(84, fcfs)}
  ${ticks(118, [0, 10, 14, 30, 38])}
  <text x="406" y="160" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>waits — W 0 · X 10 · Y 14 · Z 30 · total 54 · average 13.5</text>
  <text x="406" y="178" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>turnarounds — W 10 · X 14 · Y 30 · Z 38 · total 92 · average 23</text>

  <text x="24" y="212" font-size="11.5" font-weight="700" fill="#1e293b" ${F}>SJF — shortest job first · order X, Z, W, Y</text>
  ${trace(222, sjf)}
  ${ticks(256, [0, 4, 12, 22, 38])}
  <text x="406" y="298" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>waits — X 0 · Z 4 · W 12 · Y 22 · total 38 · average 9.5</text>
  <text x="406" y="316" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>turnarounds — X 4 · Z 12 · W 22 · Y 38 · total 76 · average 19</text>

  <rect x="24" y="340" width="712" height="104" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="380" y="368" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>THE VERDICT — SJF SAVES 16 WAIT-SECONDS · THE AVG-WAIT GAP 4.0</text>
  <text x="380" y="392" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>total wait 54 → 38 · average wait 13.5 → 9.5 · average turnaround 23 → 19 — the same four bursts, reordered</text>
  <text x="380" y="416" text-anchor="middle" font-size="10" fill="#334155" ${F}>16 wait-seconds saved across 4 jobs = 4.0 per job — chapter 3’s criteria panel, repriced cold</text>
</svg>`
}

export const blocks102a: Block[] = [
  { kind: 'heading', text: 'Four Kinds of Numbers' },
  {
    kind: 'para',
    text: 'Our book built big machines, one chapter at a time. Chapter 2 made processes out of fork and exec. Chapter 3 made the scheduler and its Gantt trace. Chapter 5 made the deadlock machinery and the Banker walk. Chapter 6 made translation and the TLB arithmetic. The rest of the book filed, guarded and polished the result. Lesson 10.1 climbed the whole ladder on a single page. This lesson does something different with all that machinery. It asks: can you RUN it — cold, on numbers you have never seen? That is exactly what the operating-systems section of the GATE CSE S8 paper asks. The paper does not want essays. It wants four kinds of numbers: Gantt traces, banker’s tables, fault arithmetic, fork counts. Four crafts, one census.',
  },
  {
    kind: 'para',
    text: 'Give the exercise its true name — a census of craft. A census counts what is already there, house by house. This one counts the book’s engines, craft by craft, on fresh numbers. Each craft receives a cousin: our own brand-new workload, a brand-new allocation table, a brand-new hit rate, a brand-new fork chain. Every value is chosen so the engine can be verified line by line — and every one of them is ours. Nothing on these pages is a memory test. You cannot reproduce the answers from chapter 3 or chapter 5, because the numbers are new. You can only derive them. That is precisely the skill the examination buys, and precisely what understanding an engine has meant all along.',
  },
  {
    kind: 'para',
    text: 'Two words of the method need pinning before the first engine turns over. **Repriced cold** means: book closed, ninety seconds per craft, no notes. The chapters taught each engine with its own worked example, and you learned those examples by heart — that was necessary, and it was never sufficient. The census re-runs every engine on numbers you have never priced, at examination speed, and the standard is unforgiving: the trace must be drawn, the walk must be named, the arithmetic must land exactly. A **cousin** is the fresh instance itself — same engine, new numbers — and this lesson fields four of them, one per craft. Each one is small enough to verify by hand and sharp enough to be missed under pressure.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the four numerical types ARE the paper’s OS section',
    text: 'The GATE CSE S8 operating-systems ground asks its marks overwhelmingly as computation, and the computation arrives in four shapes. There is the Gantt trace (served by chapter 3 — the criteria panel). There is the banker’s table (chapter 5 — the four conditions and the Banker walk). There is fault arithmetic (chapter 6 — the page-table walk and the TLB arithmetic). And there is the fork count (chapter 2 — fork, exec, wait and the PCB census). This lesson reprices all four on our own cousin numbers, cold, at gate-exam level. The UGC NET line walks the same ground one octave up — when it asks the same four shapes in prose, the arithmetic underneath is unchanged.',
  },
  {
    kind: 'para',
    text: 'The census runs in this order. Take the crafts one at a time. First the Gantt cousin — one workload, two orders, the verdict priced to the half-second. Then the Banker’s cousin — a three-process table, a safety walk with a named witness, and a stuck state where the walk halts before it starts. Then the two smallest engines, and the two most fumbled at speed: the EAT cousin (two paths, one weighted price, in nanoseconds) and the fork count (a tree that ends in sixteen processes). Last comes the method itself — how to price any cousin cold in ninety seconds, the classic distractors mapped like traps, and the doorstep that hands this book to its successors on the shelf.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'craft census', def: 'the careful re-pricing of the book’s chapter engines on fresh, never-seen numbers, at examination speed — the census counts the crafts, and the cousins supply the numbers to count with.' },
      { term: 'repriced cold', def: 'worked with the book closed and the clock running — no recognising, only working it out; the standard the GATE CSE S8 paper actually tests.' },
      { term: 'cousin', def: 'our own fresh instance of a classic engine — same machine, new numbers — so that answering it needs the method, not the memory.' },
      { term: 'Gantt trace', def: 'the time-line chart of a schedule — one bar per process along a time axis, like a train timetable; every waiting time and turnaround time is read off it.' },
      { term: 'waiting time', def: 'the time a process spends ready but not running: start time minus arrival time — the whole queueing bill, the time spent waiting its turn.' },
      { term: 'turnaround time', def: 'completion time minus arrival time — the whole life of the process from the system’s point of view, first minute to last.' },
      { term: 'burst time', def: 'the CPU time a process needs between arrival and completion — the work it carries; the number the ready queue is scheduled around.' },
    ],
  },
  { kind: 'heading', text: 'The Gantt Cousin: Two Traces, One Verdict' },
  {
    kind: 'para',
    text: 'Here is the first cousin, whole and small enough to hold in your head: four processes — W, X, Y and Z — arrive together at time 0, with burst times of 10, 4, 16 and 8 seconds. A burst time is the work a process needs: how long it wants the processor. That is the entire workload. Picture four kids waiting for one swing: the swing is the processor, and the order you let them on is the whole game. No I/O interleaves, no priorities are declared, nothing arrives mid-flight. The cousin is deliberately bare so that exactly one question remains — in what order should the ready queue be drained? Two orders price the answer completely. First-come-first-served — FCFS for short — runs the processes as they stand in the arrival list. Shortest-job-first — SJF for short — sorts the same four bursts by length before running any of them.',
  },
  {
    kind: 'para',
    text: 'Run FCFS first. The order is W, X, Y, Z. W starts immediately and owns the processor for its full 10 seconds. X, ready and waiting the whole time, runs next for 4. Then Y runs 16. Then Z runs the last 8. Every wait is read off the start of a process’s own block: W waits 0, X waits 10, Y waits 10 + 4 = 14, Z waits 10 + 4 + 16 = 30. The waiting times are [0, 10, 14, 30]. Add each process’s burst to its wait, and the turnaround times appear: [10, 14, 30, 38]. The last completion lands at time 38 — the sum of all four bursts, as it must be when the processor never idles.',
  },
  {
    kind: 'para',
    text: 'That FCFS trace carries a name from chapter 3: the **convoy effect**. The long job W leads the column, and the short jobs suffer behind it — X spends ten seconds queued to do four seconds of work, and Z waits thirty seconds to do eight. It is like cars trapped behind a slow truck on a single-lane road: everything behind the leader pays the leader’s pace. And the payment is regressive — the shortest jobs, which would finish almost instantly if let through, wait the longest fractions of their own little lives. Notice also what every-arrival-at-0 buys the arithmetic: with no arrivals mid-stream, each wait is simply the prefix sum of the bursts ahead of it, the processor never idles, and every wait-second on the page is a scheduling choice rather than an accident of arrival.',
  },
  {
    kind: 'para',
    text: 'Now run SJF on the same four bursts. Sorted by length, the order becomes X, Z, W, Y — the 4-second job first, then the 8, then the 10, then the 16. X starts immediately. Z waits 4. W waits 4 + 8 = 12. Y waits 4 + 8 + 10 = 22. Waiting times [0, 4, 12, 22], turnaround times [4, 12, 22, 38]. The last completion is still at 38 — reordering cannot change the total work. But the waiting column has shrunk from 54 seconds to 38, and the averages with it: 9.5 against 13.5 for waiting, 19 against 23 for turnaround.',
  },
  {
    kind: 'figure',
    caption: 'The Gantt cousin, both traces priced. Top: FCFS in arrival order W, X, Y, Z — waits [0, 10, 14, 30], turnarounds [10, 14, 30, 38], averages 13.5 and 23. Bottom: SJF in burst order X, Z, W, Y — waits [0, 4, 12, 22], turnarounds [4, 12, 22, 38], averages 9.5 and 19. The verdict band prices the reorder: SJF saves 16 wait-seconds, the average-wait gap 4.0 — chapter 3’s criteria panel repriced cold.',
    svg: os102GanttCousinSvg(),
  },
  {
    kind: 'table',
    caption: 'The Gantt cousin — one workload, two orders · burst times in seconds · the same Z-to-Y column read two ways.',
    head: ['job', 'burst', 'FCFS wait', 'FCFS turnaround', 'SJF wait', 'SJF turnaround'],
    rows: [
      ['W', '10', '0', '10', '12', '22'],
      ['X', '4', '10', '14', '0', '4'],
      ['Y', '16', '14', '30', '22', '38'],
      ['Z', '8', '30', '38', '4', '12'],
      ['average', '—', '13.5', '23', '9.5', '19'],
    ],
  },
  {
    kind: 'formula',
    name: 'Turnaround time',
    latex: 'T_{\\text{turnaround}} = T_{\\text{waiting}} + T_{\\text{burst}}',
    note: 'the whole life of a process, arrival to completion. With every arrival at 0, waiting and turnaround differ by exactly the burst — which is why SJF’s 16 saved wait-seconds come back as 16 saved turnaround-seconds (92 → 76), the average falling 23 → 19.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Price the Gantt cousin cold.',
    steps: [
      'Take the workload as given — W 10, X 4, Y 16, Z 8, every process arriving at 0 — and notice what is NOT given: no priorities, no I/O, no arrivals after 0. The only degree of freedom is the order, which is why one workload can price two policies.',
      'So, drain the queue in arrival order for FCFS — W owns 0 to 10, X runs 10 to 14, Y runs 14 to 30, Z runs 30 to 38 — and read each wait off the start of its own block: [0, 10, 14, 30].',
      'Now, sort by burst for SJF — X owns 0 to 4, Z runs 4 to 12, W runs 12 to 22, Y runs 22 to 38 — and read the waits again: [0, 4, 12, 22].',
      'Check the turnarounds, each wait plus its own burst: FCFS [10, 14, 30, 38] and SJF [4, 12, 22, 38] — and notice that Y finishes at 38 under both orders; the long job is long either way, and only the SHORT jobs’ lives change.',
      'Now, average both columns: FCFS wait 54 ÷ 4 = 13.5 and turnaround 92 ÷ 4 = 23; SJF wait 38 ÷ 4 = 9.5 and turnaround 76 ÷ 4 = 19.',
      'Hence the verdict in one line: SJF saves 54 − 38 = 16 wait-seconds — 4.0 seconds per job, the average-wait gap 13.5 − 9.5 — and the same four bursts, reordered, buy every second of it.',
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The exchange argument: SJF minimizes average waiting time',
    text: 'The law first, in grown-up words. Suppose a schedule runs a longer job A immediately before a shorter job B, both ready. Swap just those two: B’s wait falls by A’s burst, A’s wait rises by B’s burst, and nobody else moves — a net saving of A − B wait-seconds, strictly positive. Any order containing such an inversion can therefore be improved, and the order containing none — shortest first — is optimal. In five-year-old words: if a bigger kid is lined up ahead of a smaller kid, let the smaller kid go first — the bigger kid waits a little longer, the smaller kid goes home sooner, and the whole line finishes happier. Priced on this cousin’s own head: FCFS runs W (burst 10) ahead of X (burst 4); swapping just that pair saves exactly 10 − 4 = 6 wait-seconds. The census’s full sort to X, Z, W, Y is that swap compounded until no inversions remain, which is where the 16 saved wait-seconds live.',
  },
  {
    kind: 'para',
    text: 'Stand back and the trace becomes an instrument — chapter 3’s criteria panel is measured BY the Gantt trace. CPU utilization is the filled fraction of the axis; here the processor never idles, so utilization is total under both orders. Throughput is jobs per unit time; here 4 jobs in 38 seconds either way, because reordering does not change the total work. Turnaround and waiting are the columns just computed — 13.5 and 23 under FCFS, 9.5 and 19 under SJF. Response time, the interactive criterion, is not in play at all: no user waits on a keystroke in this cousin, and an option that quotes one is quoting a number this workload cannot produce. The trace is how the panel gets its numbers; the census is the panel repriced.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The Gantt distractor census',
    text: 'First, waiting against turnaround: turnaround = wait + burst, so 13.5 pairs with 23 and 9.5 with 19; options quoting 13.5 where 23 belongs are fishing for the swap. Second, totals against averages: SJF saves 16 wait-seconds in TOTAL and 4.0 PER JOB — an option offering 16 as the average has divided by nothing, and one offering 4.0 as the total has divided once too often. Third, response time is neither number: it is time to FIRST response, an interactive criterion, and this cousin has no interactive jobs — a response-time option is a ghost. Fourth, redraw before you average: one mis-read block start corrupts every wait downstream of it. That is why the census draws the trace first and reads every number off the drawing.',
  },
  {
    kind: 'para',
    text: 'One craft down, three to go. The Gantt cousin priced how fast work finishes. The next cousin prices something subtler — whether the system can promise that work finishes at all. Same cold standard, fresh numbers: chapter 5’s deadlock-avoidance engine, the Banker’s walk, on a table small enough to verify by hand and sharp enough to flip its verdict when a single number changes.',
  },
]

// ---------------------------------------------------------------------------
// 102 part part-os102-b.ts
// ---------------------------------------------------------------------------

// ==================== seat 10.2, part b — the Banker’s cousin; the EAT cousin and the fork count ====================
// Figure builder: THE BANKER’S COUSIN — the Alloc/Max/Need table, the three-step safety walk
// (P2 → P3 → P1, Work ending at the system total (8,7)) and the unsafe cousin’s stuck state.

function os102BankerCousinSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const rows = [
    { p: 'P1', alloc: '(0, 1)', max: '(7, 5)', need: '(7, 4)' },
    { p: 'P2', alloc: '(2, 0)', max: '(3, 2)', need: '(1, 2)' },
    { p: 'P3', alloc: '(3, 3)', max: '(4, 4)', need: '(1, 1)' },
  ]
  const tableRows = rows
    .map((r, i) => {
      const y = 86 + i * 36
      return `<rect x="24" y="${y}" width="70" height="36" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="59" y="${y + 22}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" ${F}>${r.p}</text>
  <rect x="94" y="${y}" width="80" height="36" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="134" y="${y + 22}" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>${r.alloc}</text>
  <rect x="174" y="${y}" width="80" height="36" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="214" y="${y + 22}" text-anchor="middle" font-size="10.5" fill="#1e293b" ${F}>${r.max}</text>
  <rect x="254" y="${y}" width="82" height="36" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="295" y="${y + 22}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c3aed" ${F}>${r.need}</text>`
    })
    .join('\n  ')
  const card = (y: number, title: string, fit: string, release: string) => `<rect x="360" y="${y}" width="376" height="60" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="372" y="${y + 22}" font-size="10.5" font-weight="700" fill="#1e293b" ${F}>${title}</text>
  <text x="372" y="${y + 39}" font-size="10" fill="#1e293b" ${F}>${fit}</text>
  <text x="372" y="${y + 54}" font-size="10" font-weight="700" fill="#7c3aed" ${F}>${release}</text>`
  const arrow = (y: number) => `<line x1="548" y1="${y}" x2="548" y2="${y + 8}" stroke="#7c3aed" stroke-width="1.8"/>
  <path d="M 548 ${y + 14} L 543 ${y + 5} L 553 ${y + 5} Z" fill="#7c3aed"/>`
  return `<svg viewBox="0 0 760 454" role="img" aria-label="The Banker’s cousin. Left: the table — Alloc P1 (0,1), P2 (2,0), P3 (3,3); Max P1 (7,5), P2 (3,2), P3 (4,4); Need P1 (7,4), P2 (1,2), P3 (1,1); Available (3,3); the system total (3,3) plus (5,4) equals (8,7). Right: the three-step safety walk — P2 first, Available becomes (5,3); P3 next, Available (8,6); P1 last, Available (8,7), the system total — SAFE. The bottom band prices the unsafe cousin: Available (0,1) leaves no first candidate — the stuck state." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE BANKER’S COUSIN — THE TABLE, THE WALK, THE STUCK STATE</text>
  <text x="380" y="44" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>3 processes · 2 resource types, R1 and R2 · every pair printed (R1, R2)</text>

  <rect x="24" y="58" width="312" height="28" fill="#2563eb"/>
  <text x="59" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>process</text>
  <text x="134" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>Alloc</text>
  <text x="214" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>Max</text>
  <text x="295" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" ${F}>Need</text>
  ${tableRows}
  <rect x="24" y="194" width="312" height="36" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.4"/>
  <text x="180" y="216" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" ${F}>Available (3, 3) — the free pool</text>

  <rect x="24" y="246" width="312" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="180" y="270" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" ${F}>NEED = MAX − ALLOC</text>
  <text x="180" y="292" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>P1 (7,5) − (0,1) = (7,4)</text>
  <text x="180" y="308" text-anchor="middle" font-size="9.5" fill="#1e293b" ${F}>P2 (3,2) − (2,0) = (1,2) · P3 (4,4) − (3,3) = (1,1)</text>
  <text x="180" y="324" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7c3aed" ${F}>system total (3,3) + (5,4) = (8,7)</text>

  ${card(58, 'STEP 1 — P2 finishes first', 'Need (1, 2) fits Available (3, 3)', 'release Alloc (2, 0) → Available (5, 3)')}
  ${arrow(120)}
  ${card(136, 'STEP 2 — P3 next', 'Need (1, 1) fits Available (5, 3)', 'release Alloc (3, 3) → Available (8, 6)')}
  ${arrow(198)}
  ${card(214, 'STEP 3 — P1 last', 'Need (7, 4) fits Available (8, 6)', 'release Alloc (0, 1) → Available (8, 7) = the total')}
  <rect x="360" y="282" width="376" height="36" rx="8" fill="#2563eb"/>
  <text x="548" y="305" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff" ${F}>SAFE — the walk P2 → P3 → P1 completes</text>

  <rect x="24" y="346" width="712" height="100" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>
  <text x="380" y="372" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626" ${halo} ${F}>THE UNSAFE COUSIN — the same table, but Available (0, 1): NO first candidate</text>
  <text x="380" y="394" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>P1 (7,4): 7 &gt; 0 — no · P2 (1,2): 1 &gt; 0 and 2 &gt; 1 — no · P3 (1,1): 1 &gt; 0 — no (R2 fits, R1 does not)</text>
  <text x="380" y="416" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>the stuck state — no process can run first; the avoidance verdict is to refuse the grant that lands here</text>
</svg>`
}

export const blocks102b: Block[] = [
  { kind: 'heading', text: 'The Banker’s Cousin: The Table and the Walk' },
  {
    kind: 'para',
    text: 'The second craft changes the question. A Gantt trace asks how fast. A banker’s table asks whether the state is SAFE — whether the system, looking only at its ledger of allocations and declared claims, can promise that every process finishes. This is chapter 5’s deadlock-avoidance machinery, the **Banker’s algorithm**, and the examination asks it in one of two moods: find a safe sequence, or prove that none exists. The cousin runs it cold — three processes, two resource types, one verdict that flips on a single changed number.',
  },
  {
    kind: 'para',
    text: 'Three processes — P1, P2, P3 — share two resource pools, R1 and R2, and every quantity is a pair (R1, R2). The Alloc row says what each process HOLDS right now: P1 (0,1), P2 (2,0), P3 (3,3). The Max row says what each process has DECLARED it might still need at the worst moment of its run: P1 (7,5), P2 (3,2), P3 (4,4). The free pool — Available — holds (3,3). Picture a shelf of spare parts: some are lent out, and (3,3) are still free to hand out. Close the ledger and it balances: the allocations sum to (5,4), and free plus held is the system total, (3,3) + (5,4) = (8,7). Every unit in the system is either granted or free. The table is the whole world the Banker needs.',
  },
  {
    kind: 'para',
    text: 'The Banker’s first move is one subtraction, and the examination nearly always opens there. **Need** = Max − Alloc, process by process, coordinate by coordinate: P1’s (7,5) − (0,1) = (7,4); P2’s (3,2) − (2,0) = (1,2); P3’s (4,4) − (3,3) = (1,1). The Need column is the soul of the table — it is what each process can still ASK FOR, and the safety walk tests Needs against the free pool, never Maxes. Test the wrong column and every verdict downstream is wrong: the Max row is a declaration, the Need row is the demand.',
  },
  {
    kind: 'derivation',
    title: 'The Need column — Max − Alloc, coordinate by coordinate',
    statement: 'For each process, the Banker subtracts what it holds from what it declared, one resource type at a time; the remainder is the claim the walk must clear against the free pool.',
    steps: [
      { label: 'P1', formula: '(7, 5) - (0, 1) = (7, 4)', explanation: 'P1 holds one R2 unit and nothing of R1. Its remaining claim is seven R1 units and four R2 units.' },
      { label: 'P2', formula: '(3, 2) - (2, 0) = (1, 2)', explanation: 'P2 holds two R1 units. It may still ask for one R1 and two R2.' },
      { label: 'P3', formula: '(4, 4) - (3, 3) = (1, 1)', explanation: 'P3 holds three of each. One more of each would complete it.' },
    ],
    result: 'Need: P1 (7,4) · P2 (1,2) · P3 (1,1) — the three claims the safety walk must clear against Available (3,3).',
  },
  {
    kind: 'table',
    caption: 'The Banker’s cousin — every pair (R1, R2) · Available (3,3) · the system total (8,7) = (3,3) + the alloc sum (5,4).',
    head: ['process', 'Alloc (R1, R2)', 'Max (R1, R2)', 'Need = Max − Alloc'],
    rows: [
      ['P1', '(0, 1)', '(7, 5)', '(7, 4)'],
      ['P2', '(2, 0)', '(3, 2)', '(1, 2)'],
      ['P3', '(3, 3)', '(4, 4)', '(1, 1)'],
      ['the ledger', 'alloc sum (5, 4)', 'claims, declared ahead', 'Available (3, 3) · total (8, 7)'],
    ],
  },
  {
    kind: 'para',
    text: 'Now the question. A state is **safe** if some order exists in which every process can run to completion — even if every one of them hit its full declared Need at once. The walk hunts for that order. The trick is pretend-play: let a process finish in our imagination, and it hands back everything it holds. Work starts at Available (3,3). Who fits first? P1 needs (7,4), and 7 exceeds 3 — no. P2 needs (1,2): 1 ≤ 3 and 2 ≤ 3, yes. P3 needs (1,1): fits as well. The walk takes P2 (either candidate serves; the census walk takes P2 first), pretends it runs to completion, and pours its whole allocation back: Work = (3,3) + (2,0) = (5,3). Round two: P1 still fails, 7 exceeding 5; P3 fits, finishes, releases (3,3): Work = (8,6). Round three: P1’s (7,4) now fits — 7 ≤ 8 and 4 ≤ 6 — so P1 finishes, releases (0,1), and Work ends at (8,7): the system total, every unit back in the pool. The state is SAFE, and the witness is the sequence P2 → P3 → P1.',
  },
  {
    kind: 'figure',
    caption: 'The Banker’s cousin. Left: the table — Alloc, Max and the Need column (Max − Alloc), with Available (3,3) and the system total (3,3) + (5,4) = (8,7). Right: the three-step safety walk — P2 first (Need (1,2) fits; Available becomes (5,3)), then P3 (Available (8,6)), then P1 (Available (8,7), the system total) — SAFE. The bottom band prices the unsafe cousin: Available (0,1) leaves no first candidate — the stuck state.',
    svg: os102BankerCousinSvg(),
  },
  {
    kind: 'algorithm',
    title: 'The safety walk — the avoidance engine',
    lines: [
      { code: 'Work ← Available · Finish[i] ← false for every process i', note: 'pretend every process still has its whole Need ahead of it' },
      { code: 'find i with Finish[i] = false and Need[i] ≤ Work', note: 'the fit test is a conjunction — BOTH coordinates must clear' },
      { code: 'if no such i exists → halt: the state is UNSAFE', note: 'the stuck state — no first candidate, the walk dies before it starts' },
      { code: 'else pretend i completes: Work ← Work + Alloc[i] · Finish[i] ← true', note: 'a finished process releases everything it holds' },
      { code: 'repeat until every Finish[i] = true → the state is SAFE', note: 'the witness sequence is the order the completions happened in' },
    ],
    note: 'Priced on the cousin: Work runs (3,3) → (5,3) → (8,6) → (8,7), the system total — the witness is P2 → P3 → P1.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the Banker’s cousin.',
    steps: [
      'Take the table cold — Alloc P1 (0,1), P2 (2,0), P3 (3,3); Max P1 (7,5), P2 (3,2), P3 (4,4); Available (3,3) — and compute the Need column before anything else: (7,4), (1,2), (1,1).',
      'So, set Work = (3,3) and test each Need: P1’s (7,4) fails on R1 (7 > 3); P2’s (1,2) fits both coordinates; P3’s (1,1) fits both — two candidates, and the walk takes P2 first.',
      'Now, let P2 finish and release its Alloc (2,0): Work = (3,3) + (2,0) = (5,3).',
      'Check the survivors: P1 still fails (7 > 5 on R1); P3’s (1,1) fits, so P3 finishes and releases (3,3): Work = (5,3) + (3,3) = (8,6).',
      'Now, the last test: P1’s Need (7,4) fits (8,6) — 7 ≤ 8 and 4 ≤ 6 — so P1 finishes and releases (0,1): Work = (8,6) + (0,1) = (8,7).',
      'Hence the verdict: the walk P2 → P3 → P1 completes, Work ends at (8,7) — exactly the system total, Available (3,3) plus the alloc sum (5,4) — and the state is SAFE.',
    ],
  },
  {
    kind: 'para',
    text: 'One honesty note that earns marks. The safety question asks whether AT LEAST ONE completing order exists — not which one. This cousin admits two witnesses: the census walk P2 → P3 → P1, and also P3 → P2 → P1 — start with P3 instead and Work goes (3,3) + (3,3) = (6,6), after which P2 clears easily and P1 finishes exactly as before. What no witness can do is begin with P1: (7,4) against (3,3) fails the very first fit test. So: when the examination asks for a safe sequence, any valid sequence earns the verdict. When it asks whether the state is safe, the answer is the existence — and your witness is the proof.',
  },
  {
    kind: 'para',
    text: 'Now break exactly one number and watch the verdict flip. Keep the table — the same Alloc, the same Max, the same Need — and shrink the free pool to (0,1), the difference being the (3,2) a careless grant would have handed away. Walk it. P1 needs (7,4) against (0,1): 7 exceeds 0 — no. P2 needs (1,2): 1 exceeds 0 and 2 exceeds 1 — no. P3 needs (1,1): the R2 coordinate fits, 1 ≤ 1, but R1 fails, 1 > 0 — no. The fit test is a conjunction, and not one process clears R1. There is no first candidate, and the walk halts before it starts. That is the stuck state — no process can run. The verdict flips from SAFE to UNSAFE on a single changed number.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Unsafe is not deadlock',
    text: 'Deadlock is the circle itself: processes blocked, each holding and waiting on the next in a ring — mutual exclusion, hold and wait, no preemption and circular wait all closed at once. Unsafe is the lost GUARANTEE: the table can no longer prove everyone finishes, so the circle has become possible. In five-year-old words: unsafe means the playground gate was left open — someone COULD run out; deadlock means someone already ran out and is stuck. The Banker is an avoidance engine — it refuses the grant that would land the system in the stuck state, which is why chapter 5 keeps detection (the circle has formed; unwind it or kill a victim) separate from avoidance (never let it form). Price the cousin’s lesson exactly: (0,1) is not a deadlock; it is the state the Banker refuses to enter.',
  },
  {
    kind: 'para',
    text: 'Banker’s tables arrive at the examination in three costumes. Costume one: compute the Need column — the free marks, one subtraction per process. Costume two: find a safe sequence, or prove none exists — the walk, this cousin’s P2 → P3 → P1 being the model witness. Costume three: answer the grant question — a process requests units; should the Banker say yes? The grant question is the walk in disguise — apply the grant tentatively (Alloc up, Available down, Need down by the same amount), re-walk the result, and grant only if the resulting state is still safe. The unsafe cousin is that costume’s warning shot: with the pool at (0,1) and these Needs, no walk exists at all, so the grant that empties the pool that far is the grant the Banker refuses.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'Banker’s algorithm', def: 'the deadlock-avoidance engine: grant a request only if the resulting state is safe — only if some order lets every process run to completion. Look before you lend.' },
      { term: 'safe state', def: 'a state from which at least one completing order exists — a state the system can promise to get everyone out of; the safety sequence is the witness, and any valid witness proves the point.' },
      { term: 'safety sequence', def: 'an order in which every process, taking its full Need, still finishes and releases everything — P2 → P3 → P1 is this cousin’s pinned witness.' },
      { term: 'unsafe state', def: 'no completing order exists — the table cannot promise that every process finishes; a lost guarantee, not yet a deadlock.' },
      { term: 'Need', def: 'Max − Alloc, computed coordinate by coordinate — what the process can still ask for: its claim on the free pool.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: banker’s tables',
    text: 'The marks come as the Need subtraction (Max − Alloc, coordinate-wise), the safe sequence (walk the fit test; any valid witness earns the verdict), and the unsafe verdict (no first candidate — the stuck state). Served by chapter 5: the four conditions are the theory the walk stands on, and the walk is the avoidance engine that keeps those conditions from ever closing into a circle. The census pins this cousin’s numbers — Alloc, Max, Need, Available (3,3), the walk to (8,7), the (0,1) cousin with no first candidate — so that every one of those marks can be rehearsed on a table you can verify by hand.',
  },
  {
    kind: 'para',
    text: 'Two crafts down, two to go — and the third is the smallest engine in the book. Two memory numbers and a hit rate: the translation machinery of chapter 6, priced per reference. The examination calls the family fault arithmetic, because the same weighted-path engine prices page-fault service as well. Our instance is the effective-access-time cousin, and it is fumbled at speed more often than the Banker’s walk itself.',
  },
  { kind: 'heading', text: 'The EAT Cousin and the Fork Count' },
  {
    kind: 'para',
    text: 'Chapter 6 built the translation path: every memory reference a process issues must first be translated — virtual page number to physical frame — and that costs time. The **TLB** is the small, fast cache of recent translations, and it makes the lookup cheap when it hits. The craft prices that path. Given the TLB lookup time, the memory access time and a hit rate, compute the effective access time — the average cost of one translated reference. The cousin’s numbers: TLB lookup 20 ns, memory access 100 ns, hit rate 80 percent.',
  },
  {
    kind: 'para',
    text: 'Two paths price one reference. The hit path is the shortcut; the miss path is the long road. On a HIT — probability 0.8 — the translation is already in the TLB: consult the TLB (20 ns), then fetch the data from memory (100 ns); the hit path costs 20 + 100 = 120 ns. On a MISS — probability 0.2 — the TLB is consulted and misses (20 ns), the page-table entry must be fetched from memory (100 ns), and only then can the data itself be fetched (another 100 ns); the miss path costs 20 + 100 + 100 = 220 ns. The miss path is exactly the hit path plus one extra memory trip, and that extra trip is the whole price of missing.',
  },
  {
    kind: 'equation',
    latex: '\\text{EAT} = 0.8 \\times (20 + 100) + 0.2 \\times (20 + 100 + 100) = 0.8 \\times 120 + 0.2 \\times 220 = 96 + 44 = 140\\ \\text{ns}',
    note: 'The hit path is one TLB consult plus one memory trip (120 ns); the miss path adds the page-table fetch — a second memory trip (220 ns); the weights are the hit rate and its complement.',
  },
  {
    kind: 'formula',
    name: 'Effective access time (EAT)',
    latex: '\\text{EAT} = h \\times (t_{\\text{TLB}} + t_{\\text{mem}}) + (1 - h) \\times (t_{\\text{TLB}} + 2 \\times t_{\\text{mem}})',
    note: 'with h the hit rate — here 0.8, with 20 ns and 100 ns giving 96 + 44 = 140 ns. The same engine prices page-fault service: put the fault-service time in the miss term and weight by the fault rate.',
  },
  {
    kind: 'para',
    text: 'Weight and add: EAT = 0.8 × 120 + 0.2 × 220 = 96 + 44 = 140 ns. Read the price back. At an 80 percent hit rate, translation adds 40 ns to the raw 100-ns access — two-fifths of an untranslated reference, spent just finding out where to go. The distractors are the paths themselves: 120 is the hit path priced alone, 220 the miss path alone, 170 the unweighted mean of the two, 96 the weighted hit term left unfinished. Only the full weighting lands at 140, and the census pins it there.',
  },
  {
    kind: 'para',
    text: 'The fourth craft is chapter 2 at its most countable. It is a doubling game. A process calls fork(), and the kernel clones it — one process becomes two, a parent and a child, each then executing the code that follows the call. When EVERY surviving process executes each remaining fork, the count doubles per call: 1 → 2 → 4 → 8 → 16. Four forks therefore leave $2^{4} = 16$ processes alive. Now split them: 15 children and exactly 1 original. Every process in the final tree except the root was created by some fork along the way, which is why the children count is $2^{4} - 1$.',
  },
  {
    kind: 'para',
    text: 'The trap is the discipline the count silently assumes: no wait() that parks a parent, no exec() that replaces a child’s image, no early exit — every survivor forks on. Break any leg of that discipline and the doubling collapses. A parent that waits after its first fork sits out the remaining calls, and the tree becomes a chain. An execed child stops multiplying even though its process entry survives. The examination’s variants are exactly such broken legs, and the defense never changes: redraw the tree level by level and count the leaves — never recite $2^{n}$ at a question that has quietly stopped being a pure cascade.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Count the fork tree.',
    steps: [
      'Take the original process — one — and the discipline of the cascade: every process alive executes each remaining fork call; no waits, no execs, no early exits.',
      'So, grow the tree level by level: after fork 1 there are 2 processes; after fork 2, 4; after fork 3, 8; after fork 4, 16 — the count doubles per call because every survivor splits.',
      'Now, read the total as a power: $2^{4} = 16$ processes alive when the cascade ends.',
      'Check the children census: every process except the original was created by some fork along the way, so the children number $16 - 1 = 15$, each a child of the process that forked it.',
      'Hence the two numbers the examination wants — 16 processes, 15 children plus the 1 original — and the discipline that earns them: the tree, redrawn level by level, never a formula recited blind.',
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'effective access time (EAT)', def: 'the weighted average cost of one translated memory reference — the hit path and the miss path, each priced by how often it happens.' },
      { term: 'TLB hit ratio', def: 'the fraction of references whose translation is found in the TLB — the weight h that prices the two paths, 0.8 here.' },
      { term: 'fork count', def: 'the process census after a pure cascade of n fork calls, every survivor forking on: $2^{n}$ processes, of which $2^{n} - 1$ are children.' },
    ],
  },
  {
    kind: 'para',
    text: 'Four cousins fielded. What remains is the method itself — why the examination returns to exactly these four shapes, how each is priced cold in ninety seconds, and where every classic distractor hides. That is the census as method, and it opens the last third of this lesson.',
  },
]

// ---------------------------------------------------------------------------
// 102 part part-os102-c.ts
// ---------------------------------------------------------------------------

// ==================== seat 10.2, part c — the census as method; the doorstep; quiz + exercises ====================
// Figure builders: THE EAT PANEL (hit path against miss path, the weighted verdict) and
// THE FORK TREE (four doublings to 16 processes, 15 children + the 1 original) — both used in
// the exercises below — and THE STUCK-STATE PANEL (Available (0,1), no first candidate).

function os102EatPanelSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const box = (x: number, y: number, w: number, label: string, stroke: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="32" rx="6" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.4"/>
  <text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" font-size="10.5" fill="#1e293b" ${halo} ${F}>${label}</text>`
  const link = (x1: number, x2: number, y: number) =>
    `<line x1="${x1}" y1="${y}" x2="${x2 - 8}" y2="${y}" stroke="#7c3aed" stroke-width="1.8"/>
  <path d="M ${x2} ${y} L ${x2 - 10} ${y - 5} L ${x2 - 10} ${y + 5} Z" fill="#7c3aed"/>`
  return `<svg viewBox="0 0 760 386" role="img" aria-label="The EAT panel. The hit path, probability 0.8: TLB lookup 20 ns plus one memory access 100 ns, equaling 120 ns. The miss path, probability 0.2: TLB lookup 20 ns, then the page-table fetch from memory 100 ns, then the data fetch 100 ns, equaling 220 ns. The verdict: EAT = 0.8 times 120 plus 0.2 times 220 = 96 plus 44 = 140 ns — 40 ns above the raw 100-ns access." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE EAT COUSIN — TWO PATHS, ONE WEIGHTED PRICE</text>
  <text x="380" y="44" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>TLB lookup 20 ns · memory access 100 ns · hit rate 80%</text>

  <rect x="24" y="58" width="712" height="104" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="40" y="80" font-size="11" font-weight="700" fill="#1e293b" ${F}>THE HIT PATH — probability 0.8</text>
  ${box(40, 92, 150, 'TLB lookup · 20 ns', '#2563eb')}
  ${link(192, 222, 108)}
  ${box(224, 92, 170, 'memory access · 100 ns', '#2563eb')}
  <text x="412" y="112" font-size="12" font-weight="700" fill="#7c3aed" ${F}>= 120 ns</text>
  <text x="40" y="150" font-size="9.5" fill="#334155" ${F}>one TLB consult + one memory fetch for the data — the translation was cached</text>

  <rect x="24" y="174" width="712" height="122" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
  <text x="40" y="196" font-size="11" font-weight="700" fill="#1e293b" ${F}>THE MISS PATH — probability 0.2</text>
  ${box(40, 208, 150, 'TLB lookup · 20 ns', '#d97706')}
  ${link(192, 222, 224)}
  ${box(224, 208, 190, 'page-table fetch · 100 ns', '#d97706')}
  ${link(416, 446, 224)}
  ${box(450, 208, 170, 'the data fetch · 100 ns', '#d97706')}
  <text x="636" y="228" font-size="12" font-weight="700" fill="#7c3aed" ${F}>= 220 ns</text>
  <text x="40" y="270" font-size="9.5" fill="#334155" ${F}>the TLB misses, so the page-table entry is fetched from memory BEFORE the data — two memory trips</text>

  <rect x="24" y="310" width="712" height="68" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="380" y="338" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed" ${halo} ${F}>EAT = 0.8 × 120 + 0.2 × 220 = 96 + 44 = 140 ns</text>
  <text x="380" y="360" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>the weighted price of translation at an 80% hit rate — 40 ns above the raw 100-ns access</text>
</svg>`
}

function os102ForkTreeSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const levelY = [64, 128, 192, 256, 320]
  const xs: number[][] = []
  for (let d = 0; d <= 4; d++) {
    const n = 1 << d
    const step = 600 / n
    const row: number[] = []
    for (let j = 0; j < n; j++) row.push(150 + (j + 0.5) * step)
    xs.push(row)
  }
  const edges: string[] = []
  for (let d = 0; d < 4; d++) {
    for (let j = 0; j < xs[d].length; j++) {
      for (const c of [2 * j, 2 * j + 1]) {
        edges.push(
          `<line x1="${xs[d][j]}" y1="${levelY[d] + 7}" x2="${xs[d + 1][c]}" y2="${levelY[d + 1] - 7}" stroke="#d97706" stroke-width="1"/>`
        )
      }
    }
  }
  const nodes: string[] = [`<circle cx="${xs[0][0]}" cy="${levelY[0]}" r="8" fill="#2563eb"/>`]
  for (let d = 1; d <= 3; d++)
    for (const x of xs[d])
      nodes.push(`<circle cx="${x}" cy="${levelY[d]}" r="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>`)
  for (const x of xs[4])
    nodes.push(`<circle cx="${x}" cy="${levelY[4]}" r="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>`)
  const labels = ['start — 1 process', 'after fork 1 — 2', 'after fork 2 — 4', 'after fork 3 — 8', 'after fork 4 — 16']
  const levelLabels = labels
    .map((t, d) => `<text x="24" y="${levelY[d] + 3.5}" font-size="9.5" fill="#334155" font-weight="600" ${F}>${t}</text>`)
    .join('\n  ')
  return `<svg viewBox="0 0 760 412" role="img" aria-label="The fork tree: one original process at the root; the count doubles per fork — after fork 1 there are 2 processes, after fork 2 there are 4, after fork 3 there are 8, after fork 4 there are 16 — so four forks leave 16 processes: 15 children plus the 1 original, every survivor having executed each remaining call." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE FORK TREE — FOUR FORKS, SIXTEEN PROCESSES</text>
  <text x="450" y="46" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1e293b" ${F}>the original</text>
  ${levelLabels}
  ${edges.join('\n  ')}
  ${nodes.join('\n  ')}
  <rect x="24" y="348" width="712" height="56" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="380" y="372" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed" ${F}>THE COUNT — 4 forks → 2⁴ = 16 processes: 15 children + the 1 original</text>
  <text x="380" y="394" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>every surviving process executes each remaining fork — chapter 2’s PCB census, repriced cold</text>
</svg>`
}

function os102StuckStateSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const rows = [
    { p: 'P1', why: 'Need (7, 4) against Available (0, 1) — R1: 7 &gt; 0 · R2: 4 &gt; 1' },
    { p: 'P2', why: 'Need (1, 2) against Available (0, 1) — R1: 1 &gt; 0 · R2: 2 &gt; 1' },
    { p: 'P3', why: 'Need (1, 1) against Available (0, 1) — R1: 1 &gt; 0 · R2: 1 ≤ 1 fits' },
  ]
  const cards = rows
    .map(
      (r, i) => `<rect x="24" y="${60 + i * 60}" width="712" height="52" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.3"/>
  <rect x="36" y="${70 + i * 60}" width="46" height="32" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
  <text x="59" y="${91 + i * 60}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" ${F}>${r.p}</text>
  <text x="100" y="${91 + i * 60}" font-size="10" fill="#1e293b" ${F}>${r.why}</text>
  <text x="724" y="${91 + i * 60}" text-anchor="end" font-size="10.5" font-weight="700" fill="#dc2626" ${F}>CANNOT finish</text>`
    )
    .join('\n  ')
  return `<svg viewBox="0 0 760 340" role="img" aria-label="The stuck state: with the same Needs P1 (7,4), P2 (1,2), P3 (1,1) but Available (0,1), every process fails the fit test — P1 fails both coordinates, P2 fails both, P3 fits R2 but fails R1 — so there is no first candidate and the safety walk halts before it starts; the verdict is unsafe, not yet deadlock." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE STUCK STATE — AVAILABLE (0, 1), NO FIRST CANDIDATE</text>
  <text x="380" y="44" text-anchor="middle" font-size="10.5" fill="#64748b" ${F}>the same table — Need P1 (7,4) · P2 (1,2) · P3 (1,1) — but the free pool is (0, 1), not (3, 3)</text>
  ${cards}
  <rect x="24" y="248" width="712" height="84" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.8"/>
  <text x="380" y="276" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626" ${halo} ${F}>NO FIRST CANDIDATE — the safety walk halts before it starts</text>
  <text x="380" y="298" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>the fit test is a CONJUNCTION: a process needs BOTH coordinates to fit, and none of the three clears R1</text>
  <text x="380" y="320" text-anchor="middle" font-size="10" fill="#1e293b" ${F}>unsafe is not yet deadlock — it means the state could deadlock; avoidance refuses the grant that lands here</text>
</svg>`
}

export const blocks102c: Block[] = [
  { kind: 'heading', text: 'The Census as Method' },
  {
    kind: 'para',
    text: 'Four cousins, four verdicts — now the method behind choosing them. Of everything ten chapters built, why do exactly these four crafts carry the examination’s numerical weight? Because they compress. Each one takes a chapter’s machinery and squashes it into a procedure that fits in ninety seconds and lands on one checkable number. The trace prices a scheduler. The walk prices the deadlock machinery. The weighted paths price the memory hierarchy. The tree prices the process model. Checkability is the point — a mark scheme can verify 9.5 or 140 ns, so the GATE CSE S8 paper returns to these four shapes year after year under fresh paint.',
  },
  {
    kind: 'table',
    caption: 'The census map — four crafts, four chapter engines, four verdicts to price cold.',
    head: ['the craft', 'the chapter engine', 'the verdict to price'],
    rows: [
      ['Gantt traces', 'ch.3 — the criteria panel and the trace', 'SJF average wait 9.5 against FCFS 13.5 — the gap 4.0, the saving 16 wait-seconds'],
      ['banker’s tables', 'ch.5 — the four conditions and the Banker walk', 'the witness P2 → P3 → P1, Work ending (8,7) = (3,3) + (5,4) — SAFE'],
      ['fault arithmetic', 'ch.6 — the page-table walk and the TLB arithmetic', 'EAT = 0.8 × 120 + 0.2 × 220 = 96 + 44 = 140 ns'],
      ['fork counting', 'ch.2 — fork, exec, wait and the PCB census', '$2^{4} = 16$ processes — 15 children + the 1 original'],
    ],
  },
  {
    kind: 'para',
    text: 'Here are the ninety-second recipes, one per craft — short enough to hold in your head under exam pressure, complete enough to finish inside the clock:',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Gantt, ninety seconds: fix the order (arrival, or sort by burst), draw the trace block by block, read each wait off the START of its own block, add the burst for the turnaround, average both columns — the verdict is the comparison.',
      'Banker, ninety seconds: subtract Need first — Max minus Alloc, coordinate by coordinate — then walk: Work starts at Available, take any process whose Need fits BOTH coordinates, pour its Alloc back, repeat; SAFE with a witness sequence, UNSAFE when no first candidate exists.',
      'Fault arithmetic, ninety seconds: price the hit path (TLB plus one memory trip), price the miss path (TLB plus two trips, the page-table fetch between them), weight by the hit rate and its complement, add the products.',
      'Fork count, ninety seconds: confirm the discipline — every survivor forks on, no waits, no execs — then double per call: $2^{n}$ processes, $2^{n} - 1$ children.',
    ],
  },
  {
    kind: 'para',
    text: 'Each craft also owns a family of distractors, and the census collects them in one place. Learn the traps as shapes, not as specific wrong numbers. The examination repaints them every year — the shapes are what repeat.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The distractor census, one line per craft',
    text: 'GANTT — the wait/turnaround swap (13.5 against 23, 9.5 against 19); the total against the average (16 saved wait-seconds, 4.0 per job); the response-time ghost. BANKER — testing Max where Need belongs: against Maxes, P3’s (4,4) fails the opening pool (3,3) and even the post-P2 (5,3), so a perfectly safe cousin gets mis-declared unsafe; and the unsafe-equals-deadlocked confusion. EAT — the two raw paths (120, 220), the unweighted mean (170), the half-finished weighting (96). FORK — 16 against 15, and the one-child-per-fork miscount (5) that forgets every survivor forks on.',
  },
  {
    kind: 'para',
    text: 'The census is not examination preparation; it is the book’s proof of purchase. Chapter 3 taught the criteria panel as theory; here the panel computed 13.5 against 9.5. Chapter 5 taught the four conditions as dangers; here the walk turned them into a ledger that either ends at (8,7) or refuses to start. Chapter 6 taught translation as machinery; here the machinery priced itself at 140 ns. Chapter 2 taught fork as a system call; here the call became a tree with sixteen leaves. That is what understanding an engine has meant all along. Not that you can visit it, but that you can RUN it — cold, on numbers you have never seen, in ninety seconds.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census is the payoff',
    text: 'Lesson 10.1 walked the one-page ladder and named each chapter’s flagship mechanism beside its station. This lesson is the same walk priced — each mechanism asked to compute on demand. A reader who can draw the trace, walk the table, weight the paths and count the tree holds the whole machine room in reflex. That was the point of ten chapters. And it is the honest difference between having read an operating-systems book and having learned one.',
  },
  { kind: 'heading', text: 'The Doorstep' },
  {
    kind: 'para',
    text: 'The craft census closes the machine room’s accounts. Ten chapters built the manager. 10.1 mapped it boot to guard. This lesson priced its engines. What remains is the door. Lesson 10.3 steps through it, onto the doorsteps the shelf has been promising: Distributed Systems, where the manager’s problems — naming, communication, the migration trio, the design issues — meet the network; and Cloud Computing, where the manager itself is rented at scale. The IaaS/PaaS/SaaS theory belongs to the Cloud Computing book by the shelf’s own division of labor — declared here, not duplicated. Before that door opens, this chapter wants the machine room left tidy: every engine able to run cold, every number able to prove itself.',
  },
  {
    kind: 'para',
    text: 'The GATE lens, one last time, in the sharpest form this lesson owns: the four numerical types ARE the GATE CSE S8 paper’s operating-systems section. Gantt traces — chapter 3’s criteria panel and trace. Banker’s tables — chapter 5’s four conditions and walk. Fault arithmetic — chapter 6’s translation walk and TLB arithmetic. Fork counts — chapter 2’s fork, exec, wait and PCB census. When the paper hands you numbers, it is handing you one of these four engines wearing a fresh coat of paint. Price it cold, in ninety seconds, the way four cousins have just been priced — and then step through the door into 10.3, where the machines finally talk to each other.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: carry the census into the hall',
    text: 'Four crafts, four pinned verdicts, four engines behind them: the trace (13.5 against 9.5, the gap 4.0), the walk (P2 → P3 → P1 ending (8,7) SAFE; the (0,1) cousin stuck with no first candidate), the weighting (140 ns), the tree (16 processes, 15 children). Every one of these numbers is reproducible from the table or workload in under a minute — which is the whole point of pricing cold: the pin is the check, and the check is the confidence.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The census workload — W burst 10, X burst 4, Y burst 16, Z burst 8, all arriving at 0 — is run under shortest-job-first. What is the average waiting time?',
        options: [
          '9.5 seconds — the SJF waits [0, 4, 12, 22] sum to 38, divided by 4 jobs',
          '13.5 seconds — the FCFS average wait, carried over by habit',
          '19 seconds — the SJF average turnaround time, not the average wait',
          '23 seconds — the FCFS average turnaround time',
          '14.5 seconds — the mean of the two schedules’ average waits',
        ],
        answer: 0,
        explain: 'Run SJF and the order is X, Z, W, Y: X waits 0, Z waits 4, W waits 4 + 8 = 12, Y waits 4 + 8 + 10 = 22. That is 38 wait-seconds over 4 jobs, an average of 9.5 — so the first option is right. Option 1 quotes FCFS, where the waits [0, 10, 14, 30] average 13.5; it answers a different policy. Option 2 quotes this schedule’s average TURNAROUND — wait plus burst, [4, 12, 22, 38], averaging 19 — the classic wait/turnaround swap. Option 3 is the FCFS average turnaround, doubly wrong in policy and column. Option 4 averages the two schedules’ averages — (13.5 + 9.5) ÷ 2 = 14.5 — a number no engine computes. The schedule in force is the schedule you average.',
      },
      {
        q: 'The Banker’s cousin — Alloc P1 (0,1), P2 (2,0), P3 (3,3); Max P1 (7,5), P2 (3,2), P3 (4,4); Available (3,3). Which of the following is a valid safety sequence?',
        options: [
          'P1 → P2 → P3 — the table order, and table order is always safe',
          'P3 → P1 → P2 — the smallest Need goes first, then the largest',
          'P2 → P1 → P3 — once P2 releases, the pool covers P1',
          'P2 → P3 → P1 — Needs (1,2), (1,1), (7,4) clear in turn, and Work ends at (8,7), the system total',
          'No safety sequence exists — with Available (3,3) the state is unsafe',
        ],
        answer: 3,
        explain: 'The Needs are P1 (7,4), P2 (1,2), P3 (1,1). Walk P2 first: (1,2) fits (3,3), so Work becomes (3,3) + (2,0) = (5,3). Then P3: (1,1) fits, and Work becomes (5,3) + (3,3) = (8,6). Then P1: (7,4) fits (8,6), and Work ends at (8,7) — the system total. So P2 → P3 → P1 is a witness, and option 3 is right. Option 0 fails at its first step: P1’s Need (7,4) exceeds (3,3) on R1, so no walk can open with P1. Option 1 opens legally with P3 — Work becomes (6,6) — but P1’s (7,4) still fails there (7 > 6), so the order dies at its second step. Option 2 fails after its legal P2 opening: Work (5,3) against P1’s (7,4) fails on R1 (7 > 5). Option 4 flips the verdict — the state is safe precisely because a completing order exists; it is the (0,1) cousin that has no sequence at all.',
      },
      {
        q: 'A memory system prices translation: TLB lookup 20 ns, memory access 100 ns, TLB hit rate 80%. What is the effective access time?',
        options: [
          '120 ns — the hit path, which is what 80% of references cost',
          '220 ns — the miss path, priced to be safe',
          '140 ns — 0.8 × 120 + 0.2 × 220 = 96 + 44',
          '96 ns — 0.8 × 120, the weighted hit term',
          '170 ns — the unweighted mean of the two paths, (120 + 220) ÷ 2',
        ],
        answer: 2,
        explain: 'The hit path is 20 + 100 = 120 ns — one TLB consult, one memory trip. The miss path is 20 + 100 + 100 = 220 ns — the consult misses, the page-table entry costs a memory trip, then the data costs another. Weighted: 0.8 × 120 = 96 and 0.2 × 220 = 44, so EAT = 96 + 44 = 140 ns — option 2. Option 0 prices only the hit path — the 80% majority — and ignores the 20% that pays 220; an average must carry both crowds. Option 1 prices only the miss path, the mirror error. Option 3 stops at the hit term and forgets to add the miss term 44 — a half-finished weighting. Option 4 averages the two paths WITHOUT their probabilities — (120 + 220) ÷ 2 = 170 — which would be correct only at a 50% hit rate, not 80%.',
      },
      {
        q: 'One original process executes a pure cascade of four fork() calls — every process alive executes each remaining call, with no wait() and no exec(). How many processes exist at the end, and how many are children?',
        options: [
          '5 processes — one child per fork, plus the original',
          '16 processes — 15 children plus the 1 original',
          '8 processes — 7 children plus the original',
          '32 processes — the count doubles once per fork past the first',
          '16 processes — all 16 of them children of the original',
        ],
        answer: 1,
        explain: 'Every survivor forks on, so the count doubles per call: 1 → 2 → 4 → 8 → 16. After four forks, $2^{4} = 16$ processes exist, and exactly 1 of them is the original — so 15 are children, which is option 1. Option 0 assumes only the original forks, one child per call — the classic miscount; after the first fork there are always two processes running the second call. Option 2 stops one doubling short — that is three forks, $2^{3} = 8$. Option 3 over-doubles — 32 would need five doublings, and there are only four calls. Option 4 gets the total right but the census wrong: the original is nobody’s child, so the children number $16 - 1 = 15$, never 16.',
      },
      {
        q: 'The unsafe cousin holds the same table — Need P1 (7,4), P2 (1,2), P3 (1,1) — but Available is (0,1) instead of (3,3). What does the safety walk find?',
        options: [
          'P3 can finish first — its Need (1,1) fits (0,1) coordinate by coordinate',
          'P2 can finish first — its Need (1,2) fits, because one R2 unit is free',
          'P1 can finish first — the largest holder drains back and refills the pool',
          'The walk reorders to P3 → P2 → P1 and completes anyway — safety needs only SOME order',
          'No process can finish first — the state is stuck, and the verdict is unsafe',
        ],
        answer: 4,
        explain: 'Test every Need against (0,1). P1’s (7,4) fails both coordinates (7 > 0 and 4 > 1). P2’s (1,2) fails both (1 > 0 and 2 > 1). P3’s (1,1) fits R2 (1 ≤ 1) but fails R1 (1 > 0) — and the fit test is a conjunction, so one failed coordinate kills the whole test. No process qualifies. The walk halts before it starts — the stuck state — and option 4 is right. Option 0 checks only the R2 coordinate of P3’s Need; R1 has zero units free and P3 needs one. Option 1 makes the same single-coordinate mistake for P2, whose Need fails R1 as well. Option 2 invents a largest-holder-first rule — no such rule exists; the walk tests Need against Available and nothing else. Option 3 confuses this state with the safe cousin, where reordering to P3 → P2 → P1 genuinely completes; here no FIRST candidate exists, so no order exists at all.',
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
            q: 'Price the Gantt cousin cold: the workload W 10, X 4, Y 16, Z 8 arrives together at 0. Give both orders, all four waiting times and turnarounds in each, both averages, and the savings SJF buys.',
            solution: [
              'Take the workload and the two orders the census pins: FCFS drains the arrival order W, X, Y, Z; SJF sorts by burst into X, Z, W, Y.',
              'So, draw the FCFS trace — W owns 0 to 10, X runs 10 to 14, Y runs 14 to 30, Z runs 30 to 38 — and read each wait off the start of its own block: [0, 10, 14, 30].',
              'Now, draw the SJF trace — X owns 0 to 4, Z runs 4 to 12, W runs 12 to 22, Y runs 22 to 38 — and read the waits again: [0, 4, 12, 22].',
              'Check the turnarounds, each wait plus its own burst: FCFS [10, 14, 30, 38]; SJF [4, 12, 22, 38] — and notice Y finishes at 38 under both orders.',
              'Now, average both columns: FCFS 54 ÷ 4 = 13.5 wait and 92 ÷ 4 = 23 turnaround; SJF 38 ÷ 4 = 9.5 and 76 ÷ 4 = 19.',
              'Hence the savings: SJF saves 54 − 38 = 16 wait-seconds — the average-wait gap 13.5 − 9.5 = 4.0 seconds per job, with the turnaround average falling 23 → 19.',
            ],
            answer: 'FCFS — waits [0, 10, 14, 30], turnarounds [10, 14, 30, 38], averages 13.5 / 23 · SJF — waits [0, 4, 12, 22], turnarounds [4, 12, 22, 38], averages 9.5 / 19 · SJF saves 16 wait-seconds, the gap 4.0',
          },
          {
            q: 'A single original process runs a pure cascade of four fork() calls — every process alive executes each remaining call, with no wait() and no exec(). How many processes exist at the end, and how many of them are children? Draw the tree.',
            solution: [
              'Take the discipline first: every surviving process executes each remaining fork — no waits, no execs, no early exits — so the tree fills completely and the count doubles per call.',
              'So, grow the tree level by level: 1 process before any fork; 2 after fork 1; 4 after fork 2; 8 after fork 3; 16 after fork 4.',
              'Now, read the total as a power: $2^{4} = 16$ processes alive when the cascade ends.',
              'Check the children census: every process except the original was created by some fork along the way, so the children number $16 - 1 = 15$.',
              'Hence the two numbers the census pins — 16 processes, 15 children plus the 1 original — and the figure is the tree itself, drawn level by level.',
            ],
            answer: '$2^{4} = 16$ processes — 15 children + the 1 original',
            figures: [
              {
                caption: 'The fork tree: the original at the root, the count doubling per fork — 1, 2, 4, 8, 16 — so four forks leave 16 processes: 15 children plus the 1 original, every survivor having executed each remaining call.',
                svg: os102ForkTreeSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the Banker’s cousin cold: Alloc P1 (0,1), P2 (2,0), P3 (3,3); Max P1 (7,5), P2 (3,2), P3 (4,4); Available (3,3). Compute Need, find a safe sequence, and prove the walk ends at the system total.',
            solution: [
              'Take the Need column first — Max minus Alloc, coordinate by coordinate: P1 (7,5) − (0,1) = (7,4); P2 (3,2) − (2,0) = (1,2); P3 (4,4) − (3,3) = (1,1).',
              'So, set Work = Available = (3,3) and hunt the first candidate: P1 fails (7 > 3 on R1); P2 fits (1 ≤ 3 and 2 ≤ 3); P3 fits (1 ≤ 3 and 1 ≤ 3) — take P2 first.',
              'Now, let P2 finish and release its Alloc (2,0): Work = (3,3) + (2,0) = (5,3).',
              'Check the survivors: P1 still fails (7 > 5 on R1); P3’s (1,1) fits, so P3 finishes and releases (3,3): Work = (5,3) + (3,3) = (8,6).',
              'Now, the last test: P1’s Need (7,4) fits (8,6) — 7 ≤ 8 and 4 ≤ 6 — so P1 finishes and releases (0,1): Work = (8,6) + (0,1) = (8,7).',
              'Hence the verdict: SAFE, witnessed by P2 → P3 → P1, with Work ending at (8,7) — exactly the system total, Available (3,3) plus the alloc sum (5,4).',
            ],
            answer: 'Need P1 (7,4) · P2 (1,2) · P3 (1,1) — the safe sequence P2 → P3 → P1, Work ending (8,7) = (3,3) + (5,4) — SAFE',
          },
          {
            q: 'The unsafe cousin: the SAME table, but Available is (0,1) instead of (3,3). Show why no first candidate exists, and state exactly what the verdict means.',
            solution: [
              'Take the same Need column — P1 (7,4), P2 (1,2), P3 (1,1) — and the shrunk pool (0,1): zero units of R1, one of R2.',
              'So, test P1: Need (7,4) against (0,1) — 7 > 0 on R1 and 4 > 1 on R2; both coordinates fail, no.',
              'Now, test P2: Need (1,2) — 1 > 0 on R1 and 2 > 1 on R2; both fail, no.',
              'Check P3: Need (1,1) — R2 fits (1 ≤ 1) but R1 fails (1 > 0); the fit test is a conjunction, and one failed coordinate kills it — no.',
              'Hence no first candidate: the walk halts before it starts — the stuck state — and the verdict is UNSAFE; not a deadlock yet, but the guarantee is gone, and the avoidance discipline refuses whatever grant would have landed the system here.',
            ],
            answer: 'no process’s Need fits (0,1) — P1 (7,4), P2 (1,2) and P3 (1,1) all fail on R1 — UNSAFE: the stuck state, no first candidate',
            figures: [
              {
                caption: 'The stuck state, priced row by row: against Available (0,1), P1’s Need (7,4) fails both coordinates, P2’s (1,2) fails both, and P3’s (1,1) fits R2 (1 ≤ 1) but fails R1 (1 > 0) — no first candidate, the walk halts before it starts.',
                svg: os102StuckStateSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Price the EAT cousin cold: TLB lookup 20 ns, memory access 100 ns, hit rate 80%. Give both path prices, the weighting, and the verdict — then read the verdict back against the raw access.',
            solution: [
              'Take the hit path first: the translation is in the TLB — one lookup (20 ns) plus one memory fetch for the data (100 ns) = 120 ns.',
              'So, price the miss path: the lookup misses (20 ns), the page-table entry must be fetched from memory (100 ns), and only then the data (another 100 ns) = 220 ns — the hit path plus one extra memory trip.',
              'Now, weight by the rates: hit 0.8 × 120 = 96 ns; miss 0.2 × 220 = 44 ns.',
              'Check the sum: EAT = 96 + 44 = 140 ns.',
              'Hence the reading: at an 80% hit rate, translation costs 40 ns over the raw 100-ns access — the figure prices both paths and the weighting in one panel.',
            ],
            answer: 'EAT = 0.8 × 120 + 0.2 × 220 = 96 + 44 = 140 ns — 40 ns above the raw 100-ns access',
            figures: [
              {
                caption: 'The EAT panel: the hit path — TLB 20 ns plus one memory access 100 ns = 120 ns at probability 0.8 — against the miss path — TLB 20 ns, page-table fetch 100 ns, data fetch 100 ns = 220 ns at probability 0.2; the verdict band: EAT = 96 + 44 = 140 ns.',
                svg: os102EatPanelSvg(),
              },
            ],
          },
          {
            q: 'The examiner’s ninety seconds, four times over: state the four pinned verdicts cold — the Gantt cousin, the Banker’s cousin, the EAT cousin and the fork count — one line each, with the check that proves it.',
            solution: [
              'Take the Gantt cousin: order X, Z, W, Y for SJF — the waits [0, 4, 12, 22] sum to 38, so the average wait is 9.5 against FCFS’s 13.5; the check: the gap is 4.0 per job and the total saving 16 wait-seconds.',
              'So, the Banker’s cousin: Need (7,4), (1,2), (1,1) against Available (3,3) — the walk P2 → P3 → P1 with Work (5,3), then (8,6), then (8,7); the check: (8,7) equals the system total (3,3) + (5,4), so SAFE.',
              'Now, the EAT cousin: hit path 120 ns, miss path 220 ns, weighted 0.8 × 120 + 0.2 × 220; the check: 96 + 44 = 140 ns.',
              'Check the fork count: the cascade doubles 1 → 2 → 4 → 8 → 16; the check: $16 - 1 = 15$ children beside the 1 original.',
              'Hence the census in four lines — 9.5 against 13.5; P2 → P3 → P1 ending (8,7), SAFE; 140 ns; 16 processes, 15 children — each verdict carrying its own one-line proof, which is what pricing cold means.',
            ],
            answer: 'Gantt 9.5 vs 13.5 (gap 4.0, saving 16 wait-seconds) · Banker P2 → P3 → P1 → (8,7) SAFE · EAT 140 ns · fork 16 processes, 15 children',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// 103 part part-os103-a.ts
// ---------------------------------------------------------------------------

// ==================== seat 10.3, part a — the door out, the three advantages, the wire ====================
// Figure builder: THE DOORSTEP MAP — one machine’s manager against the networked many: the definition
// census (LOCAL against REMOTE), the node-configuration census (client-server · peer-to-peer · hybrid),
// and the doorsteps band. Used in this part.

function os103DoorstepMapSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const dtext = (x: number, y: number, t: string, size: number, fill: string, w = '400', anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${w}" fill="${fill}" ${halo} ${F}>${t}</text>`
  const wtext = (x: number, y: number, t: string, size: number, w = '400') =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${w}" fill="#ffffff" ${F}>${t}</text>`
  const head = (x: number, y: number, dx: number, dy: number, fill: string) => {
    const len = Math.hypot(dx, dy)
    const ux = dx / len, uy = dy / len
    const bx = x - 10 * ux, by = y - 10 * uy
    const px = -uy, py = ux
    return `<path d="M ${x} ${y} L ${bx + 4.5 * px} ${by + 4.5 * py} L ${bx - 4.5 * px} ${by - 4.5 * py} Z" fill="${fill}"/>`
  }
  return `<svg viewBox="0 0 760 624" role="img" aria-label="The doorstep map: on the left THIS NODE — one machine holding the kernel this book built plus its own CPU, memory, files and devices, all LOCAL; across a communication network (no shared memory, no shared clock) sit sites B, C and D, each running its own kernel, memory and clock — the rest and their resources are REMOTE. The middle row gives the node-configuration census: client-server (one node holds the resource, the client asks to use it), peer-to-peer (equal peers, each both serving and requesting), and hybrid (both patterns in one system). The lower bands state the definition census — loosely coupled nodes interconnected by a communication network — and the doorsteps: Distributed Systems networks the managers, Cloud Computing rents them at scale, and the case studies continue on the Drive." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE DOORSTEP MAP — ONE MANAGER, MANY MACHINES</text>

  <!-- left: the one node, everything LOCAL -->
  <rect x="24" y="52" width="252" height="204" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  ${dtext(150, 74, 'THIS NODE', 11, '#1e293b', '700')}
  ${dtext(150, 90, 'the manager of one machine', 9.5, '#334155')}
  <rect x="54" y="100" width="192" height="42" rx="6" fill="#2563eb"/>
  ${wtext(150, 117, 'the kernel', 10.5, '700')}
  ${wtext(150, 132, 'the manager this book built', 9.5)}
  <rect x="54" y="152" width="88" height="34" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(98, 173, 'its CPU', 9.5, '#1e293b')}
  <rect x="150" y="152" width="88" height="34" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(194, 173, 'its memory', 9.5, '#1e293b')}
  <rect x="54" y="194" width="88" height="34" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(98, 215, 'its files', 9.5, '#1e293b')}
  <rect x="150" y="194" width="88" height="34" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(194, 215, 'its devices', 9.5, '#1e293b')}
  ${dtext(150, 246, 'its own resources = LOCAL', 10.5, '#7c3aed', '700')}

  <!-- middle: the communication network -->
  <line x1="276" y1="154" x2="316" y2="154" stroke="#d97706" stroke-width="1.6"/>
  ${head(282, 154, -1, 0, '#d97706')}
  ${head(310, 154, 1, 0, '#d97706')}
  <line x1="444" y1="154" x2="484" y2="154" stroke="#d97706" stroke-width="1.6"/>
  ${head(450, 154, -1, 0, '#d97706')}
  ${head(478, 154, 1, 0, '#d97706')}
  <rect x="316" y="126" width="128" height="56" rx="28" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  ${dtext(380, 148, 'the communication', 10, '#1e293b')}
  ${dtext(380, 164, 'network', 10, '#1e293b')}
  ${dtext(380, 196, 'no shared memory,', 9.5, '#334155')}
  ${dtext(380, 210, 'no shared clock', 9.5, '#334155')}
  ${dtext(380, 224, 'messages do all the work', 9.5, '#334155')}

  <!-- right: the many, everything REMOTE -->
  <rect x="484" y="52" width="252" height="204" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  ${dtext(610, 74, 'THE MANY', 11, '#1e293b', '700')}
  ${dtext(610, 90, 'sites B, C, D — the networked rest', 9.5, '#334155')}
  <rect x="500" y="100" width="72" height="72" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(536, 116, 'site B', 10, '#1e293b', '700')}
  <rect x="510" y="124" width="52" height="16" fill="#2563eb"/>
  ${wtext(536, 136, 'kernel', 9.5)}
  ${dtext(536, 156, 'resources', 9.5, '#334155')}
  <rect x="578" y="100" width="72" height="72" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(614, 116, 'site C', 10, '#1e293b', '700')}
  <rect x="588" y="124" width="52" height="16" fill="#2563eb"/>
  ${wtext(614, 136, 'kernel', 9.5)}
  ${dtext(614, 156, 'resources', 9.5, '#334155')}
  <rect x="656" y="100" width="72" height="72" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(692, 116, 'site D', 10, '#1e293b', '700')}
  <rect x="666" y="124" width="52" height="16" fill="#2563eb"/>
  ${wtext(692, 136, 'kernel', 9.5)}
  ${dtext(692, 156, 'resources', 9.5, '#334155')}
  ${dtext(610, 196, 'each runs its own kernel, its own', 9.5, '#334155')}
  ${dtext(610, 210, 'memory, its own clock', 9.5, '#334155')}
  ${dtext(610, 246, 'the rest + their resources = REMOTE', 10.5, '#7c3aed', '700')}

  <!-- the node-configuration census -->
  ${dtext(380, 276, 'THE NODE-CONFIGURATION CENSUS', 11, '#334155', '700')}

  <rect x="24" y="288" width="228" height="176" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  ${dtext(138, 310, 'CLIENT–SERVER', 11, '#1e293b', '700')}
  <rect x="104" y="322" width="68" height="26" rx="5" fill="#2563eb"/>
  ${wtext(138, 339, 'server', 10)}
  <rect x="48" y="382" width="68" height="26" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(82, 399, 'client', 10, '#1e293b')}
  <rect x="160" y="382" width="68" height="26" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(194, 399, 'client', 10, '#1e293b')}
  <line x1="82" y1="382" x2="118" y2="350" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(118, 350, 36, -32, '#7c3aed')}
  <line x1="194" y1="382" x2="158" y2="350" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(158, 350, -36, -32, '#7c3aed')}
  ${dtext(138, 424, 'one node holds the resource;', 9.5, '#1e293b')}
  ${dtext(138, 438, 'the client asks to use it', 9.5, '#1e293b')}

  <rect x="268" y="288" width="228" height="176" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  ${dtext(382, 310, 'PEER-TO-PEER', 11, '#1e293b', '700')}
  <rect x="348" y="322" width="68" height="26" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(382, 339, 'peer', 10, '#1e293b')}
  <rect x="282" y="382" width="68" height="26" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(316, 399, 'peer', 10, '#1e293b')}
  <rect x="414" y="382" width="68" height="26" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(448, 399, 'peer', 10, '#1e293b')}
  <line x1="354" y1="348" x2="322" y2="378" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(322, 378, -32, 30, '#7c3aed')}
  ${head(354, 348, 32, -30, '#7c3aed')}
  <line x1="410" y1="348" x2="442" y2="378" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(442, 378, 32, 30, '#7c3aed')}
  ${head(410, 348, -32, -30, '#7c3aed')}
  <line x1="352" y1="395" x2="412" y2="395" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(352, 395, -1, 0, '#7c3aed')}
  ${head(412, 395, 1, 0, '#7c3aed')}
  ${dtext(382, 424, 'no server, no client — equal peers,', 9.5, '#1e293b')}
  ${dtext(382, 438, 'each serves and each requests', 9.5, '#1e293b')}

  <rect x="512" y="288" width="228" height="176" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  ${dtext(626, 310, 'HYBRID', 11, '#1e293b', '700')}
  <rect x="592" y="322" width="68" height="26" rx="5" fill="#2563eb"/>
  ${wtext(626, 339, 'server', 10)}
  <rect x="536" y="382" width="68" height="26" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(570, 399, 'peer', 10, '#1e293b')}
  <rect x="648" y="382" width="68" height="26" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(682, 399, 'peer', 10, '#1e293b')}
  <line x1="570" y1="382" x2="606" y2="350" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(606, 350, 36, -32, '#7c3aed')}
  <line x1="682" y1="382" x2="646" y2="350" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(646, 350, -36, -32, '#7c3aed')}
  ${head(682, 382, 36, 32, '#7c3aed')}
  <line x1="606" y1="395" x2="646" y2="395" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(606, 395, -1, 0, '#7c3aed')}
  ${head(646, 395, 1, 0, '#7c3aed')}
  ${dtext(626, 424, 'both patterns in one system —', 9.5, '#1e293b')}
  ${dtext(626, 438, 'the census’s third configuration', 9.5, '#1e293b')}

  <!-- the definition census -->
  <rect x="24" y="476" width="712" height="56" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  ${dtext(380, 500, 'THE DEFINITION CENSUS — LOOSELY COUPLED nodes on a communication network', 11, '#7c3aed', '700')}
  ${dtext(380, 520, 'from any node’s view: the rest are REMOTE · its own are LOCAL · nothing shared but the wire', 10, '#1e293b')}

  <!-- the doorsteps -->
  <rect x="24" y="544" width="712" height="60" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  ${dtext(380, 568, 'THE DOORSTEPS — Distributed Systems networks the managers · Cloud Computing rents them at scale', 10.5, '#334155', '700')}
  ${dtext(380, 588, 'the case studies continue on the Drive — the manager you built is one node of a larger machine', 10, '#1e293b')}
</svg>`
}

export const blocks103a: Block[] = [
  { kind: 'heading', text: 'The Door Out of One Machine' },
  {
    kind: 'para',
    text: 'This whole book was a story about ONE machine. You pressed the power button and it woke up. Then, chapter by chapter, you and the book built its manager. The boot sequence that starts the machine. The processes it runs. The scheduler that shares it. The synchronization that keeps them polite. The deadlock machinery that unblocks them. The memory it hands out. The files it keeps. The practice pole where you touched the living system. And the guard and the hypervisor that wrapped the whole thing in law. Lesson 10.1 laddered the result onto one page. Lesson 10.2 repriced the engines on fresh numbers. But one guess sat under every chapter and was never checked: there is exactly one machine. This lesson opens the last door — the one marked NETWORK — and walks through it. Because the manager this book built is about to acquire colleagues.',
  },
  {
    kind: 'para',
    text: 'Open the door and look: the cast multiplies. A **distributed system** is a collection of processors that do not share memory and do not share a clock. Each node keeps its own local memory and its own timekeeper. The nodes communicate with one another through a communication network instead of through shared state. Nothing you learned is repealed on the far side. Every node is a complete machine with a complete manager inside it. What changes is the relationship between the machines. They are **loosely coupled** — joined by messages, the way chapter 2’s processes were joined by pipes and mailboxes, and by nothing else. And from the point of view of any one node, the world splits cleanly in two: the rest of the nodes and their respective resources are **REMOTE**, whereas its own resources are **LOCAL**.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The distributed system, defined',
    text: 'The census definition, banked from the ground: a distributed system is a collection of LOOSELY COUPLED nodes interconnected by a communication network. From the point of view of a specific node, the rest of the nodes and their respective resources are REMOTE, whereas its own resources are LOCAL. In five-year-old words: it is a team of little computers. None of them can peek into another’s toy box, and none of them shares a clock. Each keeps its own memory and its own time. They work together by passing notes over a wire. From where one computer sits, its own things are LOCAL — right here. Everything the other computers hold is REMOTE — over the wire. The nodes themselves vary wildly in size and function — small microprocessors, personal machines, large general-purpose systems — and go by several names in the literature: processors, sites, machines, hosts. A site is a location; a node is the system at that site. Hold the LOCAL/REMOTE asymmetry tight: every census in this lesson hangs from it.',
  },
  {
    kind: 'para',
    text: 'The nodes can arrange themselves in three shapes, and the census names all three. In the **client-server** configuration, one node at one site — the server — holds a resource that another node — the client, or user — would like to use. It is the classroom cupboard: one keeper holds the key, and the others ask to borrow. This is the arrangement of the departmental file server and every laptop that knocks on it. In the **peer-to-peer** configuration there are no servers and no clients at all. The nodes share equal responsibilities and can act as both — serving and requesting in the same breath. And the **hybrid** configuration mixes the two — some services centralized, some exchanged peer to peer. That is what most real systems actually are. Three shapes, one wire: the configuration decides who asks whom, never whether asking is possible.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'distributed system', def: 'a collection of loosely coupled nodes interconnected by a communication network — no shared memory, no shared clock; each node runs a complete manager of its own. A team that can only pass notes.' },
      { term: 'node', def: 'one system at a site — one machine on the team; the processors go by many names — processors, sites, machines, hosts — where a site is the location and the node is the machine that sits there.' },
      { term: 'LOCAL', def: 'from one node’s point of view, the resources it owns right here — its own CPU, memory, files and devices.' },
      { term: 'REMOTE', def: 'from one node’s point of view, everything the other nodes hold — the rest of the nodes and their respective resources, over the wire.' },
      { term: 'client-server', def: 'the node configuration in which one node (the server) holds a resource that another (the client) would like to use — the cupboard and the asker.' },
      { term: 'peer-to-peer', def: 'the configuration with no servers and no clients — nodes share equal responsibilities and act as both, each a keeper and an asker at once.' },
      { term: 'hybrid', def: 'the third configuration: client-server and peer-to-peer mixed in one system.' },
    ],
  },
  {
    kind: 'para',
    text: 'Given the wire and the messages, the rest of the distributed edifice is the single-machine story told at a larger grain. Messages are passed between systems much as they were passed between processes in the single-computer message system of chapter 2. And given that floor, all the higher-level functionality found in standalone systems can be expanded to encompass the distributed one: file storage becomes remote file access, execution of applications becomes remote execution, and procedure calls become remote procedure calls. You have been using such a system all along. The Internet itself is the most basic distributed system most people ever meet. And every large-scale service you have touched — from cloud photo libraries to trend analysis over oceans of data to parallel scientific computation — is one more shape of the same arrangement.',
  },
  {
    kind: 'figure',
    caption: 'The doorstep map. Left: THIS NODE — one machine with the kernel this book built and its own CPU, memory, files and devices, all LOCAL. Across the communication network (no shared memory, no shared clock — messages do all the work) sit the many: sites B, C and D, each running its own kernel, memory and clock — the rest and their resources are REMOTE. The middle row is the node-configuration census: client-server (one node holds the resource, the client asks to use it), peer-to-peer (equal peers, each both serving and asking) and hybrid (both patterns in one system). The lower bands state the definition census — loosely coupled nodes on a communication network — and the doorsteps: Distributed Systems networks the managers, Cloud Computing rents them at scale, and the case studies continue on the Drive.',
    svg: os103DoorstepMapSvg(),
  },
  {
    kind: 'para',
    text: 'Read the map once more before moving on, because every later section of this lesson is a tour of one of its regions. The left panel is the book: one node, one kernel — the manager this book built — with its own CPU, memory, files and devices marked LOCAL. The right panel is the rest: sites B, C and D, each a complete machine running its own kernel, its own memory, its own clock, coupled to you by nothing but the communication network. The middle row gives the three node configurations. The bottom bands give the definition census and, beneath it, the two doorsteps — the subjects of this lesson’s final movement. The map is the whole lesson in miniature: a manager, a wire, many machines, and two doors at the bottom.',
  },
  { kind: 'heading', text: 'The Three Advantages' },
  {
    kind: 'para',
    text: 'Why would anyone build such a thing? The census answers with three named reasons — **resource sharing**, **computation speedup**, and **reliability** — and the names are worth memorizing exactly as they stand. The examination asks for the trio, not for your enthusiasm. Each advantage also has a chapter of this book hiding inside it. The first is chapter 7’s files opened over the wire. The second is chapter 3’s scheduler gone fleet-wide. The third is the failure story this book told for one machine, answered with spares.',
  },
  {
    kind: 'para',
    text: 'Resource sharing is the plainest of the three. If a number of different sites with different capabilities are connected to one another, then a user at one site may be able to use the resources available at another. A user at site A may query a database located at site B, while a user at site B accesses a file that resides at site A — and neither of them books a flight. The census names the shared goods precisely: sharing files at remote sites, processing information in a distributed database, printing files at remote sites, and using remote specialized hardware — the expensive kind, such as a supercomputer or a graphics processing unit, the machine no department buys twice. The pattern is always the same: one site owns, another uses, and the wire carries the request and the result.',
  },
  {
    kind: 'para',
    text: 'Computation speedup is the second reason, and it has two faces. If a particular computation can be partitioned into subcomputations that run concurrently, then the distributed system can distribute the subcomputations among the various sites and run them at the same time. One oven bakes one tray; ten ovens bake ten trays at once. That is the natural shape for large-scale processing of big data sets: a year of customer records is cut into slices, one slice per site, all slices at once. The second face is **load balancing**, the census’s named cousin: if a particular site is currently overloaded with requests, some of them can be moved or rerouted to other, more lightly loaded sites. Chapter 3’s scheduler solved this problem for processes on one CPU — which ready queue gets the work. Load balancing is the same decision made for jobs across a fleet. It is common among distributed-system nodes and among the services of the Internet at large.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census trap: three, not four',
    text: 'The advantages census is exactly THREE named items: resource sharing, computation speedup, and reliability. Load balancing is not a fourth advantage — it is the named mechanism INSIDE computation speedup, the way the TLB is not a fourth memory policy but the cache inside the page walk. Transparency is not an advantage either: it is one of the five design issues further on, a property of the built system rather than a reason to build it. An option list that offers four advantages, one of them load balancing or transparency, is testing whether you memorized the trio or the vibes. Memorize the trio — three names, no more.',
  },
  {
    kind: 'para',
    text: 'Reliability is the third reason, and it is the one this lesson will eventually price in minutes. If one site in a distributed system fails, the remaining sites can continue operating. Where a single machine’s failure takes its whole workload down with it, a fleet degrades instead of dying. But the census states the caveat with unusual honesty: if the system is composed of diversified machines, each of which is responsible for some crucial function — the web server, the file system — then a single failure may halt the operation of the whole system. The crucial function left with the machine. The condition that redeems the promise is redundancy, and the census names both kinds: with enough redundancy, in both hardware and data, the system can continue operation even if some of its nodes have failed. Two name servers instead of one. Two copies of the file instead of one. Reliability is not a mood, it is a parts list.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Redundancy is the condition, not the conclusion',
    text: 'Read the reliability census as a conditional, not a guarantee. “One site fails, the rest continue” holds when the failed site’s function exists elsewhere — a backup name server holds the domain’s records, a second machine holds the file’s replica. Diversified crucial machines — one web server, one file server, no understudies — turn the same failure into a whole-system halt. When an examination option says a distributed system is simply more reliable than a single machine, full stop, that option has silently dropped the condition. The honest sentence keeps it: with enough redundancy in hardware and data, the system continues even if some of its nodes have failed.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Price the nines.',
    steps: [
      'Take the year in minutes: 365 × 24 × 60 = 525,600 — the denominator every availability promise is priced against, and the engine of this lesson’s final section.',
      'So, take the two-nines promise, 99%. The leftover fraction is 1%, and 525,600 × 0.01 = 5,256 minutes of downtime. Divide by 24 × 60: that is 3.65 DAYS down per year — a long weekend of darkness.',
      'Now, add the third nine — 99.9%. The leftover shrinks tenfold, to 0.1%, and 525,600 × 0.001 = 525.6 minutes = 8.76 hours — one working day of outage.',
      'Check the fourth and fifth nines — 99.99% and 99.999%. The leftovers 0.01% and 0.001% price to 52.56 minutes (under an hour) and 5.256 minutes (about five) — the top rung of the ladder.',
      'Hence the ladder’s law: each added nine divides the downtime by ten. So the span from two nines to five is 10 × 10 × 10 = a 1,000× difference — 3.65 days against barely five minutes. The same year, four different promises.',
    ],
  },
  {
    kind: 'table',
    caption: 'The advantages census — three named reasons, each with a chapter of this book inside it.',
    head: ['advantage', 'what it buys', 'the chapter cousin'],
    rows: [
      ['resource sharing', 'files at remote sites · distributed databases · remote specialized hardware (a supercomputer, a GPU)', 'chapter 7’s files, opened over the wire'],
      ['computation speedup', 'partitioned subcomputations run concurrently + LOAD BALANCING moves work off overloaded sites', 'chapter 3’s scheduler, gone fleet-wide'],
      ['reliability', 'one site fails, the rest continue — on redundancy in hardware and in data', 'the failure story, answered with spares'],
    ],
  },
  {
    kind: 'para',
    text: 'The three advantages ride on one shared organ: the network. Resource sharing crosses it. Subcomputations scatter across it. Redundancy is only redundancy if the surviving copies can still reach one another over it. So the next question is unavoidable — what, physically and logically, is the wire? The census’s answer comes as a pair and then a stack: two kinds of network by geography, and two kinds of transport by temperament.',
  },
  { kind: 'heading', text: 'The Wire: LAN, WAN and the Two Transports' },
  {
    kind: 'para',
    text: 'There are basically two types of networks, and the difference between them is the way they are geographically distributed. **Local-area networks** are composed of hosts distributed over small areas — a single building, or a number of adjacent buildings. They live in offices and homes, where all the sites are close to one another. A LAN is the one schoolroom: everyone is close enough to pass notes by hand. **Wide-area networks** are composed of systems distributed over a large area — think of the distance across a country. They are the long haul. A WAN is the highway between towns: longer roads, more chances of a flat tire. The geography is not trivia. Because all the sites in a LAN are close, its communication links tend to have a higher speed and a lower error rate than their wide-area counterparts. And that difference in speed and reliability is reflected directly in the design of the distributed system that sits on top.',
  },
  {
    kind: 'para',
    text: 'The LAN’s home family is Ethernet, and its wireless cousins join it in every office. A typical LAN may consist of a number of different machines — workstations, servers, laptops, tablets and phones — various shared peripheral devices such as printers and storage arrays, and one or more routers providing access to other networks. Ethernet’s shape deserves one sentence of wonder: it is a multiaccess bus with no central controller. That is exactly why new hosts can be added to the network so easily. There is no switchboard to ask — only a wire to speak on. That absence of a center is what lets a department grow its network by plugging in. And it is the quiet reason the peer-to-peer configuration is even possible.',
  },
  {
    kind: 'para',
    text: 'The WAN is the opposite temperament. Its sites are physically distributed over a large geographical area, joined by telephone lines, leased lines, optical cable, microwave links and satellite channels. The links are controlled by **routers** — specialized communication processors whose whole job is directing traffic toward other routers and networks. Hosts generally live on LANs. The LANs connect to the wide area through regional networks. And the regional networks interlink into the worldwide network of networks. WANs are generally slower than LANs, though the backbone routes between major cities carry fiber at startling speeds — it is usually the last mile to homes and small shops that slows the party down. The first WAN was born as an academic research project and grew into the Internet: a distributed system you are using to read this sentence.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The academic project that ate the world',
    text: 'The first wide-area network was designed and built as a research project — a way for a wide community of users to share hardware and software conveniently and economically across distance. It grew into a worldwide network of networks: millions of computer systems, differing in speed, CPU type and operating system, agreeing on nothing except the protocols that carry their packets. The lesson for the manager is in that last clause — a distributed system does not require uniform machines, only uniform manners at the wire.',
  },
  {
    kind: 'table',
    caption: 'The network-structure census — the local area against the wide area, the Ethernet family against the routed long haul.',
    head: ['the pair', 'LAN — the local area', 'WAN — the wide area'],
    rows: [
      ['geography', 'small areas — one building or a few adjacent ones', 'a large area — the long haul across regions'],
      ['temperament', 'short links: faster, lower error rates', 'the routed road: generally slower, weather-beaten'],
      ['the family', 'the Ethernet family and its wireless cousins — a multiaccess bus, no central controller', 'routers and the long haul — telephone, leased and optical lines, microwave, satellite'],
      ['typical cast', 'workstations, servers, laptops, shared printers and storage, a router or more', 'regional networks interlinked into the worldwide network of networks'],
    ],
  },
  {
    kind: 'para',
    text: 'Naming and routing are what make the wire usable. For a process at site A to exchange information with a process at site B, each must be able to specify the other. Networked systems share no memory, so a host initially knows nothing about the processes on other hosts. The convention: remote processes are identified by the pair of a host name, unique within the network, and an identifier unique within that host. Names are for humans, who remember words. The networking hardware wants numbers. So a resolution mechanism must turn one into the other. The early answer was a canonical file of names and addresses copied to every host, which became untenable as the network grew. The lasting answer is the **domain-name system** — hierarchical names read from most specific to most general, resolved by name servers, cached aggressively by every host that has resolved once. Routing is the twin job. Routers consult routing tables — configured by hand or populated by routing protocols — and use the network part of the destination address to pass a packet from its source network toward its destination network. The whole design is layered: each layer speaks only to its peer on the far machine, each adds its header on the way down and strips it on the way up, and the famous seven-layer model and its leaner Internet descendant are both just bookkeeping for that symmetry.',
  },
  {
    kind: 'para',
    text: 'At the top of that stack sits the census’s sharpest pairing. A host with a single network address can be running multiple server processes, all waiting for packets. The transport layer names them with **port numbers**, so that a packet arrives not just at a machine but at a waiting process. It is like mail: the street address finds the building, and the name on the letter finds the person inside it. The transport layer offers exactly two characters to carry it there: one that promises nothing and one that promises everything. The pairing is a named line at every level of this subject’s examinations. So take both characters slowly.',
  },
  {
    kind: 'para',
    text: 'The first character is **UDP**, the user datagram protocol: a bare-bones extension of IP with the addition of a port number, and that is nearly the whole description. It is connectionless — there is no connection setup at the beginning of the transmission to set up state, and no teardown at the end. The client simply starts sending. It is fire-and-forget: packets may be lost, packets may arrive at the receiver out of order, and the sender will never hear about either. It is up to the application to figure out these error cases and adjust, or to decide it does not care. What UDP sells is speed — nothing is paid for setup, for acknowledgment, for order. And the buyer must understand precisely what is not in the purchase.',
  },
  {
    kind: 'para',
    text: 'The second character is **TCP**, the transmission control protocol, and it is the opposite purchase. It is connection-oriented: a series of control packets between sender and receiver — the famous handshake — opens the connection and sets up state on both ends, and a matching exchange of control packets closes it gracefully. It is reliable: whenever a host sends a packet, the receiver returns an acknowledgment. If the ACK is not received before a timer expires, the sender sends that packet again. Sequence numbers in every header let the receiver put the packets in order and notice the ones missing from the stream. The abstraction the buyer receives is an in-order, uninterrupted byte stream — send bytes here, they arrive there, in order and complete. TCP polices the stream with flow control, so a fast sender does not overrun a slow receiver, and congestion control, so a busy sender does not drown the routers between them. All of it is machinery, and machinery takes time. TCP is slower than UDP, which is simply the honest price of the guarantees.',
  },
  {
    kind: 'table',
    caption: 'The transport census — the connectionless fire-and-forget against the connection-oriented reliable stream.',
    head: ['the pair', 'UDP', 'TCP'],
    rows: [
      ['connection', 'connectionless — no setup, no teardown, no state', 'connection-oriented — the handshake opens state on both ends'],
      ['reliability', 'fire-and-forget: loss and reordering are the application’s problem', 'ACKs + timers + retransmission — nothing is quietly given up'],
      ['order', 'datagrams may arrive out of order', 'sequence numbers restore an in-order byte stream'],
      ['the extra kit', 'almost none — that is the point', 'flow control + congestion control steady the stream'],
      ['the price', 'the fastest ride on the wire', 'slower than UDP — the guarantees are purchased, not free'],
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'LAN', def: 'local-area network — hosts distributed over a small area such as a single building or a few adjacent buildings; the Ethernet family’s home ground.' },
      { term: 'WAN', def: 'wide-area network — systems distributed over a large area, joined by the routed long haul: telephone lines, leased lines, optical cable, microwave and satellite channels.' },
      { term: 'naming and name resolution', def: 'a remote process is named by a host name plus an identifier; DNS resolves the hierarchical host name into the numeric address the networking hardware wants.' },
      { term: 'UDP', def: 'the user datagram protocol — the connectionless, fire-and-forget transport: no setup, no teardown, no ACK; loss and reordering are the application’s problem.' },
      { term: 'TCP', def: 'the transmission control protocol — the connection-oriented, reliable transport: handshake, ACKs, timers and sequence numbers deliver an in-order, uninterrupted byte stream.' },
      { term: 'port number', def: 'the transport-layer handle that names the waiting process on a host — how a packet finds its server among many.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the transport pair',
    text: 'The UDP/TCP census is a standing examination line, and its distractors are always the same three moves. Invert the pairing — TCP becomes the connectionless one. A simple character swap. Launder UDP — “unreliable” becomes “unusable,” which is false: it means the guarantees live in the application, and a redundant stream such as clock ticks rides UDP happily. Hide the price — TCP’s reliability is described as free, which it is not. TCP is slower than UDP, and the slowness IS the purchase. Name the two characters exactly: UDP the connectionless fire-and-forget; TCP the connection-oriented reliable byte stream.',
  },
  {
    kind: 'para',
    text: 'The wire is built and the two transports are named. What remains is the question this lesson has been walking toward since the door opened: once the packets can cross, what crosses — and who decides? The answer splits the operating systems themselves into two postures. And it hands this book its exit.',
  },
]

// ---------------------------------------------------------------------------
// 103 part part-os103-b.ts
// ---------------------------------------------------------------------------

// ==================== seat 10.3, part b — the migration trio, the five design issues, the ladder ====================
// Figure builders: THE MIGRATION TRIO (data · computation · process crossing the wire, with the
// transfer-time rule and the driver census) and THE FIVE-NINES LADDER (the four rungs priced
// against 525,600 minutes a year, one decade per rung, the 1,000× bracket). Both used in this part.

function os103MigrationSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const dtext = (x: number, y: number, t: string, size: number, fill: string, w = '400') =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${w}" fill="${fill}" ${halo} ${F}>${t}</text>`
  const wtext = (x: number, y: number, t: string, size: number, w = '400') =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${w}" fill="#ffffff" ${F}>${t}</text>`
  const head = (x: number, y: number, dx: number, dy: number, fill: string) => {
    const len = Math.hypot(dx, dy)
    const ux = dx / len, uy = dy / len
    const bx = x - 10 * ux, by = y - 10 * uy
    const px = -uy, py = ux
    return `<path d="M ${x} ${y} L ${bx + 4.5 * px} ${by + 4.5 * py} L ${bx - 4.5 * px} ${by - 4.5 * py} Z" fill="${fill}"/>`
  }
  return `<svg viewBox="0 0 760 560" role="img" aria-label="The migration trio: site A — the user’s machine, running the manager this book built — on the left, and site B — where the big file lives, a peer with its own manager, memory and clock — on the right. Lane 1, data migration: the bytes themselves cross from B to A, whole file or portions on demand, with modified parts shipped back. Lane 2, computation migration: the request crosses from A to B — an RPC, or a message that spawns process Q beside the data — and small results cross back. Lane 3, process migration: the runner itself crosses, the whole process, PCB and all. The rule band: when transferring the data costs more than executing it remotely, move the computation, not the data. The driver band: the network OS makes the user drive the crossing (ssh, FTP/scp, Dropbox/Google Drive); the distributed OS drives it under the hood." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE MIGRATION TRIO — THREE WAYS WORK CROSSES THE WIRE</text>

  <!-- site A -->
  <rect x="24" y="52" width="200" height="340" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  ${dtext(124, 74, 'SITE A — the user’s machine', 10.5, '#1e293b', '700')}
  <rect x="44" y="84" width="160" height="26" rx="5" fill="#2563eb"/>
  ${wtext(124, 101, 'the manager at A', 10)}
  <rect x="44" y="126" width="160" height="40" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(124, 143, 'the copy lands here —', 9.5, '#1e293b')}
  ${dtext(124, 157, 'accesses turn local', 9.5, '#1e293b')}
  <rect x="44" y="182" width="160" height="40" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(124, 199, 'process P at A', 9.5, '#1e293b', '700')}
  ${dtext(124, 213, 'wants a summary', 9.5, '#1e293b')}
  <rect x="44" y="250" width="160" height="40" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(124, 267, 'process P, packed', 9.5, '#1e293b', '700')}
  ${dtext(124, 281, 'to move if it must', 9.5, '#1e293b')}
  ${dtext(124, 318, 'the whole book, one manager:', 9.5, '#334155')}
  ${dtext(124, 332, 'chapters 1–9 on one machine', 9.5, '#334155')}

  <!-- site B -->
  <rect x="536" y="52" width="200" height="340" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  ${dtext(636, 74, 'SITE B — where the data lives', 10.5, '#1e293b', '700')}
  <rect x="556" y="84" width="160" height="26" rx="5" fill="#2563eb"/>
  ${wtext(636, 101, 'the manager at B', 10)}
  <rect x="556" y="126" width="160" height="40" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(636, 143, 'the big file lives here', 9.5, '#1e293b')}
  ${dtext(636, 157, '(portions on demand)', 9.5, '#1e293b')}
  <rect x="556" y="182" width="160" height="40" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(636, 199, 'process Q, spawned at B', 9.5, '#1e293b', '700')}
  ${dtext(636, 213, 'runs beside the data', 9.5, '#1e293b')}
  <rect x="556" y="250" width="160" height="40" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>
  ${dtext(636, 267, 'B receives the whole', 9.5, '#1e293b')}
  ${dtext(636, 281, 'process — PCB and all', 9.5, '#1e293b')}
  ${dtext(636, 318, 'a peer with its own manager,', 9.5, '#334155')}
  ${dtext(636, 332, 'memory and clock', 9.5, '#334155')}

  <!-- lane 1: data migration -->
  ${dtext(380, 134, '1 · DATA MIGRATION', 10.5, '#334155', '700')}
  <line x1="532" y1="152" x2="232" y2="152" stroke="#7c3aed" stroke-width="2"/>
  ${head(232, 152, -1, 0, '#7c3aed')}
  ${dtext(380, 170, 'the bytes themselves cross', 9.5, '#1e293b')}

  <!-- lane 2: computation migration -->
  ${dtext(380, 190, '2 · COMPUTATION MIGRATION', 10.5, '#334155', '700')}
  <line x1="228" y1="206" x2="532" y2="206" stroke="#7c3aed" stroke-width="2"/>
  ${head(532, 206, 1, 0, '#7c3aed')}
  <line x1="532" y1="220" x2="228" y2="220" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/>
  ${head(228, 220, -1, 0, '#d97706')}
  ${dtext(380, 238, 'the request crosses; small results return', 9.5, '#1e293b')}

  <!-- lane 3: process migration -->
  ${dtext(380, 258, '3 · PROCESS MIGRATION', 10.5, '#334155', '700')}
  <line x1="228" y1="276" x2="532" y2="276" stroke="#7c3aed" stroke-width="2"/>
  ${head(532, 276, 1, 0, '#7c3aed')}
  ${dtext(380, 294, 'the whole process crosses the wire', 9.5, '#1e293b')}

  <!-- the transfer-time rule -->
  <rect x="24" y="404" width="712" height="52" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  ${dtext(380, 426, 'THE RULE — when transferring the data costs more than executing it remotely,', 10.5, '#334155', '700')}
  ${dtext(380, 444, 'move the computation, not the data — send the request, not the bytes', 10.5, '#1e293b')}

  <!-- who drives the crossing -->
  <rect x="24" y="468" width="712" height="64" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  ${dtext(380, 490, 'WHO DRIVES — network OS: the user drives the crossing (ssh · FTP/scp · Dropbox/Google Drive)', 10.5, '#7c3aed', '700')}
  ${dtext(380, 508, 'distributed OS: the system drives it — remote resources reached the same way as local ones', 10, '#1e293b')}
  ${dtext(380, 524, 'the trio: data migration · computation migration · process migration — any combination', 10, '#1e293b')}
</svg>`
}

function os103NinesLadderSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const dtext = (x: number, y: number, t: string, size: number, fill: string, w = '400', anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${w}" fill="${fill}" ${halo} ${F}>${t}</text>`
  const head = (x: number, y: number, dx: number, dy: number, fill: string) => {
    const len = Math.hypot(dx, dy)
    const ux = dx / len, uy = dy / len
    const bx = x - 10 * ux, by = y - 10 * uy
    const px = -uy, py = ux
    return `<path d="M ${x} ${y} L ${bx + 4.5 * px} ${by + 4.5 * py} L ${bx - 4.5 * px} ${by - 4.5 * py} Z" fill="${fill}"/>`
  }
  const rungs: { pct: string; barW: number; minutes: string; human: string }[] = [
    { pct: '99% · two nines', barW: 484, minutes: '5,256 minutes', human: '= 3.65 DAYS' },
    { pct: '99.9% · three nines', barW: 374, minutes: '525.6 minutes', human: '= 8.76 hours' },
    { pct: '99.99% · four nines', barW: 264, minutes: '52.56 minutes', human: '= under an hour' },
    { pct: '99.999% · five nines', barW: 154, minutes: '5.256 minutes', human: '= about five minutes' },
  ]
  const bars = rungs
    .map((r, i) => {
      const y0 = 58 + i * 70
      const top = i < 3
      return `<rect x="150" y="${y0}" width="${r.barW}" height="36" fill="${top ? '#e2e8f0' : '#e2e8f0'}" stroke="${top ? '#2563eb' : '#7c3aed'}" stroke-width="${top ? 1.4 : 2}"/>
  ${dtext(140, y0 + 22, r.pct, 11, '#1e293b', '700', 'end')}
  ${dtext(162, y0 + 22, r.minutes, 11, '#1e293b', '700', 'start')}
  ${dtext(150 + r.barW + 10, y0 + 22, r.human, 10.5, '#7c3aed', '700', 'start')}`
    })
    .join('\n  ')
  const dividers = [0, 1, 2]
    .map(i => {
      const yTop = 58 + i * 70 + 36
      const yBot = 58 + (i + 1) * 70 - 5
      const yMid = (yTop + yBot) / 2 + 4
      return `<line x1="155" y1="${yTop + 3}" x2="155" y2="${yBot - 6}" stroke="#d97706" stroke-width="1.6"/>
  ${head(155, yBot, 0, 1, '#d97706')}
  ${dtext(166, yMid, '÷ 10', 10, '#d97706', '700', 'start')}`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 438" role="img" aria-label="The five-nines ladder: four rungs priced against 525,600 minutes a year, bar length one decade per rung. Two nines, 99%: 5,256 minutes = 3.65 days down a year. Three nines, 99.9%: 525.6 minutes = 8.76 hours. Four nines, 99.99%: 52.56 minutes, under an hour. Five nines, 99.999%: 5.256 minutes, about five minutes — the highlighted top rung. Each ÷10 divider marks one decade, and the bracket spans the 1,000× difference from two nines to five. The lower band prices the arithmetic: a year holds 525,600 minutes (365 × 24 × 60); downtime = 525,600 × the leftover; each added nine divides the downtime by ten." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE FIVE-NINES LADDER — DOWNTIME PRICED AT 525,600 MINUTES A YEAR</text>
  ${bars}
  ${dividers}
  <path d="M 712 58 L 724 58 L 724 304 L 712 304" fill="none" stroke="#7c3aed" stroke-width="1.8"/>
  ${dtext(700, 176, '1,000×', 12, '#7c3aed', '700', 'end')}
  ${dtext(700, 194, 'three decades', 9.5, '#1e293b', '400', 'end')}
  ${dtext(380, 330, 'bar length = decades of downtime (logarithmic rungs — each rung one full decade lower)', 9.5, '#334155')}
  <rect x="24" y="342" width="712" height="72" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  ${dtext(380, 366, 'THE ARITHMETIC — a year holds 525,600 minutes: 365 × 24 × 60', 11, '#7c3aed', '700')}
  ${dtext(380, 386, 'downtime = 525,600 × the leftover: 1% → 5,256 · 0.1% → 525.6 · 0.01% → 52.56 · 0.001% → 5.256', 10, '#1e293b')}
  ${dtext(380, 404, 'each added nine divides the downtime by 10 — two nines to five: 10 × 10 × 10 = the 1,000× span', 10, '#1e293b')}
</svg>`
}

export const blocks103b: Block[] = [
  { kind: 'heading', text: 'Crossing the Wire: the Migration Trio' },
  {
    kind: 'para',
    text: 'An operating system meets the network in one of two postures, and the census names them both. A **network operating system** provides an environment in which users can access remote resources — the resource-sharing advantage, made real. But the access is driven BY THE USER: you reach a remote machine by logging in to it, or you bring its data to you by transferring it across. You do the walking yourself — the system just hands you the road. The posture deserves a moment of respect, because it is the posture of every machine you own. All general-purpose operating systems in use today are network operating systems, and even the embedded ones in phones are. It is the simpler posture to implement — each machine keeps its own identity, its own files, its own users. And it is the harder one to live in, for reasons this section will price precisely.',
  },
  {
    kind: 'para',
    text: 'The first doorway is remote login, and the Internet’s facility for it is ssh. It is like asking to sit at a friend’s desk in another school: you type, and their computer answers. You issue the name of a far machine. An encrypted connection forms between yours and it. The networking software then builds a transparent, bidirectional link — your keystrokes travel to a process on the remote machine, and that process’s output travels back to your screen. The remote process asks you to prove yourself, and then acts as your proxy: you compute on the far machine exactly as any local user of that machine would. Notice what did not happen, though. Your files did not follow you. Your environment did not follow you. YOU crossed, and only you.',
  },
  {
    kind: 'para',
    text: 'The second doorway is remote file transfer. Each machine maintains its own local file system. If you want a file that lives on another one, the file must be copied explicitly from there to here — the Internet’s tools are FTP and its more private, encrypted cousins such as sftp and scp. The exchange is one-directional and individual: one user, one file, one command. Another pair wanting the opposite transfer must issue their own. The third doorway is cloud storage, and you know its names — Dropbox and Google Drive, the bank’s own named examples: upload files to a cloud server, download them to the local machine, share them with other users through a web link, all through a graphical interface. The doorways multiply. The posture never changes.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The paradigm-change problem',
    text: 'Notice what all three doorways demand of the person walking through them: a change of paradigms. FTP requires a command set entirely different from the normal operating-system commands. ssh requires the user to know the appropriate commands on the REMOTE system — a laptop user who lands on a UNIX machine must speak UNIX for the duration of the session. Cloud storage requires logging in through a browser or a native application, and then learning its graphical commands for upload, download and share. Users would find it more convenient not to be required to change paradigms at all. And that convenience, stated as a design brief, IS the distributed operating system: access remote resources the same way you access local ones, with the system — not the user — driving the crossing.',
  },
  {
    kind: 'para',
    text: 'So here is the second posture. In a **distributed operating system**, users access remote resources in the same way they access local resources, and the migration of data and processes from one site to another is under the operating system’s control. Depending on the goals of the system, it can implement three kinds of migration — **data migration**, **computation migration**, and **process migration** — or any combination of the three. The trio is the census’s own naming, and it is the named line at the boundary between this course and the networking course. Walk all three slowly. The figure holds them side by side.',
  },
  {
    kind: 'figure',
    caption: 'The migration trio. Site A — the user’s machine, running the manager this book built — on the left; site B — where the big file lives, a peer with its own manager, memory and clock — on the right. Lane 1, data migration: the bytes themselves cross, whole file or portions on demand, with modified parts shipped back. Lane 2, computation migration: the request crosses (an RPC, or a message that spawns process Q beside the data) and small results return. Lane 3, process migration: the runner itself crosses — the whole process, PCB and all. The rule band prices the choice: when transferring the data costs more than executing it remotely, move the computation, not the data. The driver band names who steers — the network OS makes the user drive (ssh · FTP/scp · Dropbox/Google Drive), the distributed OS drives under the hood.',
    svg: os103MigrationSvg(),
  },
  {
    kind: 'para',
    text: '**Data migration** is the bytes themselves crossing. Suppose a user on site A wants data — a file, say — that resides at site B; the system can transfer it by one of two basic methods. The first transfers the entire file to site A. From that point on, all access is local, and when the user is done, a copy of the file (if it was modified) is sent back to site B. The cost profile is brutal: even if only a modest change was made to a large file, all the data must travel. And the whole-file method has in fact been tried at scale and found too inefficient — it is, if you like, an automated file-transfer desk. The second method transfers to site A only those portions of the file needed for the immediate task. It ships another portion when another is required, and sends back only the parts that were modified. That is demand paging — chapter 6’s engine, with the wire as the disk and your access pattern as the working set — and most modern distributed systems take this road. Either way, data migration is more than the mere transfer. If the two sites represent characters or integers differently, the system must also perform data translations, because bytes that arrive unreadable have not arrived.',
  },
  {
    kind: 'para',
    text: '**Computation migration** turns the arrow around: rather than moving the data to the computation, move the computation to the data. Instead of hauling all the flour to your kitchen, you walk to the bakery and ask. The canonical job needs a summary of various large files that reside at different sites, and it is more efficient to access the files where they live and return the small results to the site that initiated the work. The census states the rule plainly: if the time to transfer the data is longer than the time to execute the remote command, the remote command should be used. The machinery comes in two flavors, both old friends by now. A remote procedure call: process P invokes a predefined procedure at the far site, the procedure executes appropriately, and the results return to P — chapter 2’s RPC kit gone wide. Or a message: process P sends word to site A, and the operating system there creates a new process Q whose function is to carry out the designated task. Q sends the needed result back through the message system when it finishes — and P may execute concurrently with Q, even with helpers running on several sites at once. Nothing forbids chaining, either: one RPC might invoke another RPC, and Q might send messages that spawn further processes at further sites still.',
  },
  {
    kind: 'para',
    text: '**Process migration** is the logical extension: the process itself, submitted at one site, is not always executed at the site where it was initiated — the entire process, or parts of it, may run at different sites. The census names the reasons a shop pays for that. Load balancing: the processes, or subprocesses, are distributed across the sites to even the workload — the fleet-wide scheduler again. Computation speedup: a single process divided into subprocesses that run concurrently on different sites cuts the total turnaround time. Hardware preference: the process has characteristics that suit a specialized processor — matrix inversion belongs on a GPU — rather than a general microprocessor. Software preference: the process requires software available at only one particular site, and the software cannot move, or it is less expensive to move the process. Data access: when the data are numerous, it is more efficient to run the process remotely, beside the large database, than to transfer all the data and run locally — the transfer-time rule, worn by a process. Two complementary techniques move the work. The system can hide the migration from the user entirely — the usual choice for load balancing and speedup among homogeneous systems. Or the user can be allowed — or required — to specify how the process migrates, the usual choice when a hardware or software preference is the reason for the trip.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Choose the migration.',
    steps: [
      'Take the job: process P at site A must summarize three large files, and the files live at sites B, C and D. Moving all of them to A means every byte crosses the wire — just so A can keep a few summary lines.',
      'So, price the first option, data migration: three large transfers cross the wire, and even the portion method ships real bytes for a job whose outputs are small. This is the whole-file trade the Andrew file system found too inefficient, softened but not solved.',
      'Now, price the second, computation migration: send one small request to each site — an RPC to a predefined routine, or a message that spawns a helper process Q beside the data. Each summary crosses back as a small result. And the census’s rule fires directly: when the time to transfer the data exceeds the time to execute the remote command, use the remote command.',
      'Check the third, process migration: it would move P itself — justified by load balancing, computation speedup, hardware preference, software preference or data access. But this job needs none of the five reasons; P runs fine at home if the summaries come to it.',
      'Hence the trio in action, each crossing the same wire differently: data migration moves the bytes, computation migration moves the request, process migration moves the runner. And for this job the pick is computation migration — three requests out, three small results back.',
    ],
  },
  {
    kind: 'para',
    text: 'One more walk before the design issues, because the world wide web is the trio running in public. Between a web server and a web client there is data migration — the server’s files stream down to the client, which is the server doing the transferring for you. There is computation migration — a web client can trigger a database operation on the web server, the work happening where the data lives. And there is even a form of process migration — code sent from the server to the client, to be executed there in the browser. A network operating system provides most of these features. A distributed operating system makes them seamless and easily accessible. And that seamlessness, says the census, is a fair share of the reason the web grew as hugely as it did.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'network operating system', def: 'an OS whose users reach remote resources by driving the crossing themselves — remote login (ssh), remote file transfer (FTP/scp), cloud storage (Dropbox, Google Drive).' },
      { term: 'distributed operating system', def: 'an OS under which users access remote resources in the same way as local ones — the migration is the system’s business, not the user’s.' },
      { term: 'data migration', def: 'the data crosses the wire — the whole file, or only the portions needed, with modified parts shipped back; translations ride along when the sites differ.' },
      { term: 'computation migration', def: 'the computation crosses instead — an RPC to a far routine, or a message that spawns a helper process at the data’s side; small results return.' },
      { term: 'process migration', def: 'the process itself crosses — the entire process, or parts of it, executing at another site, for any of five named reasons.' },
      { term: 'the transfer-time rule', def: 'if the time to transfer the data is longer than the time to execute the remote command, the remote command should be used.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the migration trio is a named line',
    text: 'At the boundary between the operating-system course and the networking course, the trio is named ground: data migration, computation migration, process migration — and the classic examination form is the scenario match. A large file and a small result: computation migration, by the transfer-time rule. A process that needs the GPU at site B: process migration, hardware preference. A user copying a file home from the server: data migration — and note who steers: under a network OS the USER drives the crossing, under a distributed OS the SYSTEM does. Every option that quietly swaps the driver is testing the second distinction, not the first.',
  },
  { kind: 'heading', text: 'The Five Design Issues' },
  {
    kind: 'para',
    text: 'Whether the system or the user drives the crossing, the designer inherits five problems, and the census of five is banked and named: **failure detection**, **reconfiguration**, **recovery from failure**, **transparency**, and **scalability**. The first three are one story told in three acts — robustness, the system withstanding its failures. The last two are the standing goals the finished system is judged against. Take them in order, and take the first three as a cycle. A distributed system that can detect, reconfigure and recover is a system that treats failure as weather rather than as catastrophe.',
  },
  {
    kind: 'para',
    text: 'Act one: detection. A distributed system may suffer various kinds of hardware failure — the failure of a link, a host, or a site, and the loss of a message are the common kinds. And here is the brutal constraint that shapes everything downstream: in an environment with no shared memory, we generally cannot differentiate among link failure, site failure, host failure and message loss. We can usually detect that ONE of these failures has occurred. We cannot tell which. The instrument is the **heartbeat**. It works like a friend who calls at the same time every afternoon: silence is a signal too. Sites with a direct link between them send each other an I-am-up message at fixed intervals. A site that stops hearing can wait another period, or send an Are-you-up? probe, and repeat the procedure. The cleverest move is the detour — send the Are-you-up? by another route. If the answer comes back, the distant site is alive and the DIRECT LINK is what died. But if the time-out expires on every route, the only safe sentence remains: some type of failure has occurred. Detection, at its ceiling, learns THAT — never WHICH.',
  },
  {
    kind: 'algorithm',
    title: 'The heartbeat — failure detection with no shared memory',
    lines: [
      { code: 'sites A and B exchange I-am-up messages at fixed intervals', note: 'the heartbeat — the only window one node has on another' },
      { code: 'A misses B’s beat → wait one more period, or send Are-you-up?', note: 'one silence is evidence of nothing; the probe is the second witness' },
      { code: 'no reply within the time-out → conclude: SOME failure occurred', note: 'site down, link down, or message lost — the census cannot say which' },
      { code: 'send Are-you-up? again, by another route if one exists', note: 'a positive reply by the detour means B is up — the direct LINK failed' },
      { code: 'still nothing → the one safe sentence: something has failed', note: 'the detection ceiling — naming the failed piece is reconfiguration’s work' },
    ],
    note: 'The ceiling is the lesson: with no shared memory, no node can distinguish a dead site from a dead link from a lost message. Every robust design downstream starts from that honest ceiling rather than pretending past it.',
  },
  {
    kind: 'para',
    text: 'Act two: reconfiguration. The failure detected, the system must rearrange itself so that computation can continue. If a direct link has failed, the information must be broadcast to every site in the system, so that the various routing tables can be updated and the traffic routed around the wound. If the system believes a site has failed, then all sites must be notified — so that no one keeps calling a dead number. And if the failed site was serving as a central coordinator for some activity — deadlock detection, say, chapter 5’s engine gone fleet-wide — then the survivors must elect a new coordinator. The election is exactly where the deepest danger lives. It deserves its own warning.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Two coordinators are worse than none',
    text: 'Remember the detection act’s ceiling: it cannot tell a dead site from an unreachable one. Suppose the coordinator site is alive but cut off behind a partition. The survivors, hearing silence, elect a new coordinator — and for a while the system runs TWO. Each coordinator, sovereign in its own partition, may initiate conflicting actions. If the coordinators are responsible for implementing mutual exclusion, two processes may be executing simultaneously in their critical sections — chapter 4’s most defended invariant, broken not by a bug but by geography. The detection ceiling is not an academic footnote. It is the crack through which the whole consistency story leaks.',
  },
  {
    kind: 'para',
    text: 'Act three: recovery. When a failed link or site is repaired, it must be integrated back into the system gracefully and smoothly — a system that holds a grudge against its repaired parts has not actually recovered. The heartbeat keeps running, which is how the repair gets noticed at all. The recovered site must notify all other sites that it is up again. And then it must catch up: it may need routing-table information, the list of sites that are down, the messages that could not be delivered while it was gone, a transaction log of unexecuted transactions, even its mail. Notice the symmetry with reconfiguration — the news flows through the same channels, in the opposite direction. Leaving the system is as choreographed as entering it.',
  },
  {
    kind: 'para',
    text: 'Then the two standing goals. **Transparency** first: ideally, a distributed system should look to its users like a conventional, centralized system. The user interface of a transparent distributed system should not distinguish between local and remote resources — users should be able to access remote resources as though they were local, and the system itself should be responsible for locating the resources and arranging the appropriate interaction. Transparency has a second face, **user mobility**: it would be convenient to allow users to log in on ANY machine in the system rather than forcing them to a specific one. A transparent system delivers it by bringing the user’s environment — the home directory, the desktop — to wherever the login happens. Authentication protocols such as LDAP carry the identity across machines, and desktop virtualization carries the session. The design goal is not that the network vanish from the machine room. It is that the network vanish from the user’s desk.',
  },
  {
    kind: 'para',
    text: '**Scalability** last: the capability of a system to adapt to increased service load. In plain words: when more guests arrive, does the party survive? Systems have bounded resources and can become completely saturated — a file server’s CPU running at a punishing utilization, or its disks’ I/O requests overwhelming the subsystem. And a scalable system is defined by two measurements: it reacts to increased load more gracefully, degrading more moderately, and its resources reach a saturated state later. The traps are honest ones. Adding new resources might solve the load problem but generate additional indirect load on other resources — new machines clog the network and raise the service loads on everything they touch. And even perfect design cannot accommodate an ever-growing load. A scalable design should withstand high service load, accommodate growth of the user community, and allow simple integration of added resources; distribution of control and data is how it earns those three clauses. The storage side has its own lever, too: compression and deduplication, cutting the bytes that must be stored — and, better still, the bytes that must cross the wire at all.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'failure detection', def: 'learning THAT something failed — heartbeat I-am-up beats, Are-you-up? probes, time-outs; with no shared memory, never WHICH.' },
      { term: 'reconfiguration', def: 'the response to detection: broadcast the failure, update the routing tables, stop using the failed site’s services, elect a new coordinator.' },
      { term: 'recovery from failure', def: 'the repaired site rejoins gracefully — it announces itself and catches up on routing tables, down-lists, undelivered messages, transaction logs and mail.' },
      { term: 'transparency', def: 'the ideal that a distributed system should look to its users like a conventional, centralized one — the interface must not tell LOCAL from REMOTE.' },
      { term: 'scalability', def: 'the capability to adapt to increased service load — degrade moderately, saturate later, grow without a redesign.' },
      { term: 'distributed file system (DFS)', def: 'a file system whose clients, servers and storage devices are dispersed among the machines of a distributed system — chapter 7’s files meet the network.' },
    ],
  },
  {
    kind: 'para',
    text: 'One line closes the section, and it walks chapter 7 back onstage. A **distributed file system (DFS)** is a file system whose clients, servers and storage devices are dispersed among the machines of a distributed system: service activity has to be carried out across the network, and instead of a single centralized data repository there are multiple and independent storage devices. The distinctive features are the multiplicity and autonomy of its clients and servers. And the ideal, as always, is transparency — the DFS should appear to its clients to be a conventional, centralized file system, its client interface never distinguishing local files from remote ones, the system itself locating the files and arranging the transport. The architectures split two ways. The client-server model: NFS, the most common UNIX-based DFS, built for simple and fast crash recovery. Its server is stateless, keeping no track of which client is accessing which file, so every operation must be idempotent — safe to issue more than once — and a crashed server simply comes back while the clients re-issue. And OpenAFS, built for scalability: it caches whole files on the client — the same whole-file trade you met in data migration, paid this time in cache size. The cluster-based model: a metadata server keeps the mapping of which data servers hold which chunks of which files, the chunks are replicated for survival and parallel access, and the model is the home of the big-data file systems. Chapter 7 gave you the inode, the tree and the journal. The DFS gives them a passport.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Performance transparency is the hardest face',
    text: 'The transparent ideal has a cruel twin. An ideal DFS would not merely LOOK like a local file system — it would PERFORM like one. But a remote access carries overhead a local access never dreams of: the request must be delivered to the server, the response must travel back across the network, and each direction pays the CPU cost of running the communication protocol software on top of the transfer itself. Caching — bringing the data near the client so repeated accesses never leave home — is how real distributed file systems fight the gap. And the fight never entirely ends. Performance is transparency’s last, stubborn face.',
  },
  { kind: 'heading', text: 'The Five-Nines Ladder and the Two Doorsteps' },
  {
    kind: 'para',
    text: 'Reliability was the third advantage, promised conditionally on redundancy; now price it, because priced reliability is the currency the doorsteps trade in. Availability is bought and sold in nines. A year holds 525,600 minutes. An availability promise leaves a leftover fraction. And the leftover — times 525,600 — is the downtime you bought. Illustration 1 walked the arithmetic once. The derivation, the figure and the table below hold it steady. This ladder is this lesson’s own engine, and every rung is one step from the pin.',
  },
  {
    kind: 'derivation',
    title: 'Price the ladder',
    statement: 'A year holds 525,600 minutes. An availability promise p leaves a leftover fraction (1 − p) of the year down; each added nine divides the leftover by ten.',
    steps: [
      { label: 'A year in minutes', formula: '525{,}600 = 365 \\times 24 \\times 60', explanation: 'the denominator of every availability promise — minutes per year, the engine’s fixed point.' },
      { label: 'The leftover law', formula: '\\text{downtime} = 525{,}600 \\times (1 - p)', explanation: 'the promise prices the uptime; the buyer pays for the leftover.' },
      { label: 'Two nines', formula: '525{,}600 \\times 0.01 = 5{,}256\ \\text{min} = 3.65\ \\text{days}', explanation: '99% availability — a long weekend of darkness per year.' },
      { label: 'Three nines', formula: '525{,}600 \\times 0.001 = 525.6\ \\text{min} = 8.76\ \\text{hours}', explanation: '99.9% — one working day of outage.' },
      { label: 'Four nines', formula: '525{,}600 \\times 0.0001 = 52.56\ \\text{min}', explanation: '99.99% — under an hour down per year.' },
      { label: 'Five nines', formula: '525{,}600 \\times 0.00001 = 5.256\ \\text{min}', explanation: '99.999% — about five minutes, the ladder’s top rung.' },
    ],
    result: 'each added nine divides the downtime by $10$: from two nines to five is $10 \\times 10 \\times 10$ — a $1{,}000\\times$ span, $3.65$ days against $5.256$ minutes.',
  },
  {
    kind: 'figure',
    caption: 'The five-nines ladder. Four rungs priced against 525,600 minutes a year: 99% (two nines) buys 5,256 minutes of downtime — 3.65 days; 99.9% (three) buys 525.6 minutes — 8.76 hours; 99.99% (four) buys 52.56 minutes — under an hour; 99.999% (five, the highlighted rung) buys 5.256 minutes — about five. Bar length is the decade count (logarithmic rungs — each ÷10 divider marks one full decade down); the bracket spans the 1,000× difference from two nines to five. The lower band prices the arithmetic: downtime = 525,600 × the leftover, each added nine dividing the downtime by ten.',
    svg: os103NinesLadderSvg(),
  },
  {
    kind: 'para',
    text: 'Read the ladder the way a service contract reads it. Two nines — 99% — sounds like a soaring promise, until the arithmetic prices it at 3.65 days of downtime a year: the machine is dark for a long weekend. Three nines cuts that to 8.76 hours, one working day of outage. Four nines buys 52.56 minutes, under the hour. Five nines buys 5.256 minutes — barely five minutes of darkness per year. And the ladder’s shape is its real lesson: each added nine divides the downtime by exactly ten, so the distance from two nines to five is a 1,000× difference — not an improvement but an order of magnitude, three times over. Five nines is not a slightly better two nines. It is a different species of system. And the advantages census told you what the species is made of — redundancy in hardware and in data, three decades deep.',
  },
  {
    kind: 'formula',
    name: 'the downtime ladder',
    latex: '\\text{downtime per year} = 525{,}600 \\times (1 - p)',
    note: 'p the availability promise; each added nine divides the leftover by ten — two nines to five spans a 1,000× difference.',
  },
  {
    kind: 'table',
    caption: 'The five-nines ladder, priced at 525,600 minutes a year.',
    head: ['promise', 'nines', 'leftover', 'downtime a year', 'in human time'],
    rows: [
      ['99%', 'two', '1%', '5,256 min', '3.65 days'],
      ['99.9%', 'three', '0.1%', '525.6 min', '8.76 hours'],
      ['99.99%', 'four', '0.01%', '52.56 min', 'under an hour'],
      ['99.999%', 'five', '0.001%', '5.256 min', 'about five minutes'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The three arithmetic traps',
    text: 'The ladder is easy money on an examination and easy ruin for the careless, and the traps are always three. Decimal drift: 52.56 minutes (four nines) against 5.256 minutes (five) against 525.6 minutes (three) — one digit apart, a decade apart. Unit slips: 525.6 minutes is 8.76 HOURS, and writing 525.6 seconds is the classic laundered wrong answer. Rung swaps: 99% is two nines and 99.999% is five — count the nines after the decimal point, never the digits in the promise. Check every rung against 525,600 and the leftover law, and all three traps close.',
  },
  {
    kind: 'para',
    text: 'A priced promise is the doorway’s currency — because a fleet you can rent is a fleet whose availability somebody must promise in writing. And the doorsteps are where this book, and this chapter, hand the manager over. The last third of the lesson walks through both doors and closes the book behind you.',
  },
]

// ---------------------------------------------------------------------------
// 103 part part-os103-c.ts
// ---------------------------------------------------------------------------

// ==================== seat 10.3, part c — the doorsteps, the close, the quiz, the exercises ====================
// Figure builders (SOLUTION figures, used in the exercise solutions below): THE TRANSPORT PANEL
// (UDP the connectionless fire-and-forget against TCP the connection-oriented reliable stream)
// and THE DESIGN-ISSUE RING (the five design issues as a cycle — detection → reconfiguration →
// recovery — with transparency and scalability as the two standing goals).

function os103TransportPanelSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const dtext = (x: number, y: number, t: string, size: number, fill: string, w = '400') =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${w}" fill="${fill}" ${halo} ${F}>${t}</text>`
  const head = (x: number, y: number, dx: number, dy: number, fill: string) => {
    const len = Math.hypot(dx, dy)
    const ux = dx / len, uy = dy / len
    const bx = x - 10 * ux, by = y - 10 * uy
    const px = -uy, py = ux
    return `<path d="M ${x} ${y} L ${bx + 4.5 * px} ${by + 4.5 * py} L ${bx - 4.5 * px} ${by - 4.5 * py} Z" fill="${fill}"/>`
  }
  return `<svg viewBox="0 0 760 468" role="img" aria-label="The transport panel, UDP against TCP. Left panel, UDP — connectionless and fire-and-forget: a request crosses from client to server, the server fires a stream of datagrams back, one is dropped and nobody retransmits it; no setup, no teardown, no ACK — loss and reordering land on the application; port numbers name the processes. Right panel, TCP — connection-oriented and reliable: the handshake opens state on both ends, sequence numbers ride every packet, each packet is acknowledged, a lost packet’s timer expires and it is resent — an in-order, uninterrupted byte stream, steadied by flow and congestion control. The band beneath states the census: UDP the fastest with no guarantees, TCP the slower price of the guarantees." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE TRANSPORT PANEL — UDP AGAINST TCP</text>

  <!-- UDP panel -->
  <rect x="24" y="44" width="348" height="330" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  ${dtext(198, 66, 'UDP — CONNECTIONLESS · FIRE-AND-FORGET', 11, '#1e293b', '700')}
  <line x1="90" y1="84" x2="90" y2="336" stroke="#334155" stroke-width="2"/>
  <line x1="306" y1="84" x2="306" y2="336" stroke="#334155" stroke-width="2"/>
  ${dtext(90, 354, 'client', 10, '#334155', '600')}
  ${dtext(306, 354, 'server', 10, '#334155', '600')}
  ${dtext(198, 99, 'the request', 9.5, '#1e293b')}
  <line x1="94" y1="110" x2="302" y2="110" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(302, 110, 1, 0, '#7c3aed')}
  <line x1="302" y1="138" x2="94" y2="138" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(94, 138, -1, 0, '#7c3aed')}
  <line x1="302" y1="162" x2="94" y2="162" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(94, 162, -1, 0, '#7c3aed')}
  <line x1="302" y1="190" x2="238" y2="190" stroke="#dc2626" stroke-width="1.6"/>
  <line x1="216" y1="182" x2="232" y2="198" stroke="#dc2626" stroke-width="2"/>
  <line x1="216" y1="198" x2="232" y2="182" stroke="#dc2626" stroke-width="2"/>
  ${dtext(198, 208, 'dropped — nobody retransmits', 9.5, '#dc2626', '700')}
  <line x1="302" y1="218" x2="94" y2="218" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(94, 218, -1, 0, '#7c3aed')}
  ${dtext(198, 252, 'no setup · no teardown · no ACK', 9.5, '#1e293b')}
  ${dtext(198, 268, 'the sender fires and forgets —', 9.5, '#1e293b')}
  ${dtext(198, 284, 'loss + reordering land on the application', 9.5, '#1e293b')}
  ${dtext(198, 304, 'port numbers name the processes', 9.5, '#334155')}

  <!-- TCP panel -->
  <rect x="388" y="44" width="348" height="330" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  ${dtext(562, 66, 'TCP — CONNECTION-ORIENTED · RELIABLE', 11, '#1e293b', '700')}
  <line x1="454" y1="84" x2="454" y2="336" stroke="#334155" stroke-width="2"/>
  <line x1="670" y1="84" x2="670" y2="336" stroke="#334155" stroke-width="2"/>
  ${dtext(454, 354, 'client', 10, '#334155', '600')}
  ${dtext(670, 354, 'server', 10, '#334155', '600')}
  ${dtext(562, 96, 'the handshake opens state on both ends', 9.5, '#1e293b')}
  <line x1="458" y1="104" x2="666" y2="104" stroke="#334155" stroke-width="1.4" stroke-dasharray="4 3"/>
  ${head(666, 104, 1, 0, '#334155')}
  <line x1="666" y1="116" x2="458" y2="116" stroke="#334155" stroke-width="1.4" stroke-dasharray="4 3"/>
  ${head(458, 116, -1, 0, '#334155')}
  ${dtext(562, 136, 'the request — sequence numbers ride', 9.5, '#1e293b')}
  <line x1="458" y1="144" x2="666" y2="144" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(666, 144, 1, 0, '#7c3aed')}
  <line x1="666" y1="172" x2="458" y2="172" stroke="#7c3aed" stroke-width="1.6"/>
  ${head(458, 172, -1, 0, '#7c3aed')}
  <line x1="458" y1="186" x2="666" y2="186" stroke="#d97706" stroke-width="1.3"/>
  ${head(666, 186, 1, 0, '#d97706')}
  ${dtext(562, 203, 'each packet is ACKed', 9.5, '#1e293b')}
  <line x1="666" y1="224" x2="604" y2="224" stroke="#dc2626" stroke-width="1.6"/>
  <line x1="580" y1="216" x2="596" y2="232" stroke="#dc2626" stroke-width="2"/>
  <line x1="580" y1="232" x2="596" y2="216" stroke="#dc2626" stroke-width="2"/>
  ${dtext(562, 242, 'no ACK — the timer expires', 9.5, '#dc2626', '700')}
  <line x1="666" y1="258" x2="458" y2="258" stroke="#7c3aed" stroke-width="2"/>
  ${head(458, 258, -1, 0, '#7c3aed')}
  ${dtext(562, 276, 'the lost packet is resent', 9.5, '#1e293b')}
  ${dtext(562, 298, 'ACKs · timers · sequence numbers', 9.5, '#1e293b')}
  ${dtext(562, 314, 'an in-order, uninterrupted byte stream', 9.5, '#1e293b')}
  ${dtext(562, 330, 'flow + congestion control steady it', 9.5, '#1e293b')}

  <!-- the census band -->
  <rect x="24" y="388" width="712" height="56" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  ${dtext(380, 410, 'THE CENSUS — UDP: connectionless, fire-and-forget, no guarantees, and the fastest', 10.5, '#334155', '700')}
  ${dtext(380, 430, 'TCP: connection-oriented, reliable, in-order byte stream — the slower price of the guarantees', 10.5, '#1e293b')}
</svg>`
}

function os103DesignIssuesRingSvg(): string {
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'stroke="#ffffff" stroke-width="3" paint-order="stroke"'
  const dtext = (x: number, y: number, t: string, size: number, fill: string, w = '400', anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${w}" fill="${fill}" ${halo} ${F}>${t}</text>`
  const head = (x: number, y: number, dx: number, dy: number, fill: string) => {
    const len = Math.hypot(dx, dy)
    const ux = dx / len, uy = dy / len
    const bx = x - 10 * ux, by = y - 10 * uy
    const px = -uy, py = ux
    return `<path d="M ${x} ${y} L ${bx + 4.5 * px} ${by + 4.5 * py} L ${bx - 4.5 * px} ${by - 4.5 * py} Z" fill="${fill}"/>`
  }
  const card = (x: number, y: number, title: string, lines: string[]) => {
    const cx = x + 95
    const body = lines
      .map((l, i) => `<text x="${cx}" y="${y + 36 + i * 13}" text-anchor="middle" font-size="9.5" fill="#1e293b" ${halo} ${F}>${l}</text>`)
      .join('\n  ')
    return `<rect x="${x}" y="${y}" width="190" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="${cx}" y="${y + 20}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" ${halo} ${F}>${title}</text>
  ${body}`
  }
  return `<svg viewBox="0 0 760 476" role="img" aria-label="The design-issue ring: five cards arranged in a cycle. Failure detection — heartbeat I-am-up beats; an Are-you-up? probe by another route; with no shared memory you learn THAT something failed, never WHICH. Reconfiguration — broadcast the failure, update routing tables, stop using the site, elect a new coordinator; a partition risks two coordinators. Recovery — the repaired site rejoins: notify all, then catch up on routing tables, down-lists, undelivered messages, transaction logs and mail. Transparency — the system should look like a conventional centralized one; the interface must not tell LOCAL from REMOTE. Scalability — adapt to increased load: degrade moderately, saturate later, grow without a redesign. Orange arrows walk a failure clockwise from detection through reconfiguration to recovery; the dashed arrow closes the cycle; the dashed teal link joins the two goals." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#059669" ${F}>THE DESIGN-ISSUE RING — FIVE CARDS, ONE CYCLE</text>
  ${card(285, 80, 'FAILURE DETECTION', ['heartbeat: I-am-up beats; an', 'Are-you-up? probe by another', 'route — with no shared memory', 'you learn THAT, never WHICH'])}
  ${card(437, 189, 'RECONFIGURATION', ['broadcast the failure · update', 'routing tables · stop using the', 'site · elect a new coordinator —', 'a partition risks TWO of them'])}
  ${card(437, 287, 'RECOVERY', ['the repaired site rejoins:', 'notify all, then catch up —', 'routing tables, down-lists,', 'undelivered messages, logs, mail'])}
  ${card(133, 287, 'TRANSPARENCY', ['the system should look like a', 'conventional centralized one —', 'the interface must not tell', 'LOCAL from REMOTE; users roam'])}
  ${card(133, 189, 'SCALABILITY', ['adapt to increased load —', 'degrade moderately, saturate', 'later; grow without a redesign;', 'spares are reliability too'])}
  <line x1="448" y1="158" x2="492" y2="192" stroke="#7c3aed" stroke-width="2"/>
  ${head(492, 192, 44, 34, '#7c3aed')}
  ${dtext(505, 150, 'the failure walk', 9.5, '#7c3aed', '700', 'start')}
  <line x1="532" y1="274" x2="532" y2="284" stroke="#7c3aed" stroke-width="2"/>
  ${head(532, 288, 0, 1, '#7c3aed')}
  <path d="M 443 305 C 420 260 402 210 385 172" fill="none" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/>
  ${head(385, 172, -17, -38, '#d97706')}
  <line x1="327" y1="329" x2="433" y2="329" stroke="#059669" stroke-width="1.4" stroke-dasharray="5 4"/>
  ${head(327, 329, -1, 0, '#059669')}
  ${head(433, 329, 1, 0, '#059669')}
  ${dtext(380, 348, 'the standing goals', 9.5, '#334155', '700')}
  <rect x="24" y="392" width="712" height="60" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
  ${dtext(380, 416, 'THE CENSUS — FIVE design issues: failure detection · reconfiguration · recovery from failure', 10.5, '#7c3aed', '700')}
  ${dtext(380, 436, 'transparency · scalability — the first three walk a failure; the last two hold the whole system up', 10, '#1e293b')}
</svg>`
}

export const blocks103c: Block[] = [
  {
    kind: 'para',
    text: 'Here is the shape of the handover, and the census states it in three lines. Distributed Systems networks the managers: the one machine this book built becomes many machines that must cooperate — and the cooperating is a discipline of its own. Cloud Computing rents them at scale: the manager you now understand is rented by the hour, in the thousands, by people who will never see the machine room. And the case studies continue on the Drive — the living-system discipline that chapter 8 began and the one-page ladder completed does not end with this book. It continues where the machines are many.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The doorstep census — the book’s contract',
    text: 'Distributed Systems networks the managers · Cloud Computing rents them at scale · the case studies continue on the Drive. In five-year-old words: first, the little computers learn to share and work as one team — that is Distributed Systems, the team’s coach. Then somebody rents the whole team out by the hour to anyone who needs it — that is Cloud Computing. And the practice machines you get to take apart live on the Drive. And one boundary is drawn honestly: the IaaS/PaaS/SaaS ladder — infrastructure, platform and software as a service — is the Cloud Computing book’s spine, not this book’s last page. This lesson DECLARES the cross-reference; it does not duplicate the theory. The two doorsteps are named, and the door itself is marked.',
  },
  {
    kind: 'para',
    text: 'Take the first doorstep slowly, because it is this book’s closest heir. Everything in this lesson — the definition census with its LOCAL/REMOTE asymmetry, the three advantages, the LAN/WAN pair and the two transports, the migration trio, the five design issues, the ladder — is the opening vocabulary of the distributed-systems study. What changes across the doorstep is the unit of study. This book managed one machine and treated the network as a door. The next book starts on the far side of that door, where the system IS many machines and the questions become consistency, coordination and agreement — how do nodes that share nothing decide anything together? You are walking through with a complete manager in your kit. The next book is the manager, networked.',
  },
  {
    kind: 'para',
    text: 'The second doorstep changes the verb: where distributed systems network the managers, cloud computing rents them at scale. The fleet is elastic — machines by the hour, storage by the terabyte. And everything this book held fixed (one manager, one machine, one owner) the cloud varies by the thousand. Chapter 9 already rehearsed the smaller version of this move: the hypervisor rents one physical machine to many systems. The cloud rents many physical machines to anyone at all. But the theory of what is rented — infrastructure as a service, platform as a service, software as a service, the whole service ladder — is the next book’s spine. And a final chapter that pretended to teach it in three paragraphs would be lying to you twice: once about the depth, and once about the boundary. The door is declared; walk through it in the next book.',
  },
  {
    kind: 'para',
    text: 'And the case studies continue on the Drive. This book’s practice pole walked one living system end to end — the single tree, the permissions arithmetic, the journaling, the loadable modules — and the synthesis chapter mapped the whole arc onto it. The case-study discipline survives this doorstep. On the Drive, the distributed and cloud systems themselves are taken apart the same way — the manager’s census running on machines you will never touch but now completely understand. The Linux pole was one living system. The Drive is the living system, networked.',
  },
  {
    kind: 'para',
    text: 'So the book ends where it began, with one machine — except that you now know what is inside it, and what is beyond it. Ten stations, boot to guard: the manager grew a mode bit, then processes, then a scheduler, then locks and monitors, then deadlock machinery, then memory and pages, then files and journals, then a practice pole and a real tree, then the guard and the hypervisor. And this chapter laddered it onto one page, repriced its engines, and walked it to the door. The manager of one machine is one node of a larger machine. The shelf continues — Distributed Systems, then Cloud Computing, next on the shelf — and the case studies continue on the Drive. You know what a node is now: it is everything in this book, running LOCAL, with everything else REMOTE.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The synthesis payoff: what survives the wire',
    text: 'Run the book’s census one last time, as survivals. The mode bit and the gates still guard every node in the fleet. fork/exec/wait still make the far helpers — process Q, spawned at site B to run beside the data, is chapter 2’s trio wearing a passport. The scheduler becomes load balancing; mutual exclusion becomes the coordinator’s danger; demand paging becomes portioned data migration; chapter 7’s files become the distributed file system; the access matrix still guards each node’s objects; the hypervisor’s rental becomes the cloud’s. Nothing you learned is wasted by the wire — the wire is where it all gets hired.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the boundary is a named line',
    text: 'The distributed/OS boundary is named NET ground in the examination ledger: the migration trio (data, computation, process) and the five design issues (failure detection, reconfiguration, recovery, transparency, scalability) are the listed items, with the UDP/TCP census and the definition’s LOCAL/REMOTE asymmetry as their standard companions. The UGC NET line draws the same boundary from the other side. Expect the scenario match and the census recital — and expect the distractors to be neighbors: load balancing offered as a fourth advantage, transparency offered as part of the definition, the transport characters swapped or laundered. This lesson priced every one of them.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'Distributed Systems (the doorstep)', def: 'the shelf’s next OS-side book: it networks the managers — one machine’s machinery becomes many machines’ cooperation.' },
      { term: 'Cloud Computing (the doorstep)', def: 'the shelf’s renting doorstep: it rents the managers at scale — machines by the hour, planetary fleets.' },
      { term: 'the IaaS/PaaS/SaaS ladder', def: 'the cloud service ladder — infrastructure, platform and software as a service. Its theory belongs to the Cloud Computing book; this lesson declares the cross-reference, it does not duplicate it.' },
      { term: 'availability (the nines)', def: 'the uptime promise, priced in nines against 525,600 minutes a year — each added nine divides the downtime by ten.' },
      { term: 'five nines', def: '99.999% availability — 5.256 minutes of downtime a year; the ladder’s top rung, bought with redundancy in hardware and data.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'You are one node in a distributed system. How does the definition census classify everything from your point of view?',
        options: [
          'The rest of the nodes and their resources are REMOTE; its own resources are LOCAL — the nodes are loosely coupled on a communication network.',
          'The rest are LOCAL and its own are REMOTE — the wire inverts the view, which is why remote login feels foreign.',
          'Everything is LOCAL — a distributed system is defined by transparency, so no node can even tell the network is there.',
          'The rest are VIRTUAL and its own are PHYSICAL — chapter 9’s hypervisors stand between every pair of nodes.',
          'The rest are CLIENTS and its own are SERVERS — every node in the census serves the others across the wire.',
        ],
        answer: 0,
        explain: 'The definition census is asymmetric on purpose. A distributed system is a collection of loosely coupled nodes interconnected by a communication network, and from any node’s point of view the rest of the nodes and their respective resources are remote while its own resources are local — the first option states exactly that. Option 1 inverts the asymmetry: the wire does not flip LOCAL and REMOTE, it creates the distinction. Option 2 confuses the definition with one of the design issues — transparency is the GOAL that the built system should look centralized, not a fact of the definition, and if everything were already local there would be nothing left to hide. Option 3 drags in chapter 9’s hypervisor ladder, which manages machines one level up on a single host — virtualization is not the coupling here, and the nodes are physical peers of a network. Option 4 confuses the view with one node configuration: client-server is one of the three arrangements (peer-to-peer and hybrid are the others), and even in it a server’s own resources are local to the server.',
      },
      {
        q: 'A shop promises you 99.99% availability. Priced against 525,600 minutes in a year, how much downtime does the promise buy?',
        options: [
          '5,256 minutes — about 3.65 days down a year.',
          '525.6 minutes — about 8.76 hours down a year.',
          '52,560 minutes — about five weeks down a year.',
          '525.6 seconds — a bit under nine minutes a year.',
          '52.56 minutes — under an hour down a year.',
        ],
        answer: 4,
        explain: 'Count the nines: the promise has four. Four nines leaves a 0.01% leftover, and 525,600 × 0.0001 = 52.56 minutes — under an hour — so the last option is right. Option 0 is the two-nines rung (1% → 5,256 minutes = 3.65 days), two nines short of the promise. Option 1 is the three-nines rung (0.1% → 525.6 minutes = 8.76 hours), one nine short. Option 2 slips the decimal the other way: 52,560 minutes would be a 10% leftover — a rung worse than even two nines, and not on the ladder at all. Option 3 keeps the digits of the three-nines rung but swaps the unit: 525.6 minutes is 8.76 hours, not 525.6 seconds — the ladder prices minutes, and a unit slip is the classic laundered wrong answer. The ladder’s law is the check: each added nine divides the downtime by ten — 5,256 → 525.6 → 52.56 → 5.256.',
      },
      {
        q: 'A shop builds a distributed system for THREE named reasons — the advantages census. What does it read?',
        options: [
          'Resource sharing, load balancing, and transparency.',
          'Resource sharing, computation speedup, and reliability.',
          'Transparency, scalability, and robustness.',
          'Data migration, computation migration, and process migration.',
          'Naming, routing, and connection management.',
        ],
        answer: 1,
        explain: 'The advantages census is three named items: resource sharing (remote files, distributed databases, remote specialized hardware), computation speedup (partitioned subcomputations running concurrently, with load balancing moving work off overloaded sites), and reliability (one site fails, the rest continue, on redundancy in hardware and data) — the second option. Option 0 promotes mechanisms to headings: load balancing is the named cousin INSIDE computation speedup, and transparency is a design issue, not an advantage. Option 2 lists the design-issue family — transparency and scalability are two of the five design issues, and robustness is the umbrella over the first three of them. Those are goals the built system is judged against, not the reasons for building. Option 3 recites the migration trio — the three ways work crosses the wire once the system exists. Option 4 names the communication-structure jobs — naming and name resolution, routing, connections — the wire’s own plumbing rather than the system’s payoff.',
      },
      {
        q: 'The two transports each carry a character — one promises nothing, one promises everything. Which pairing is the right one?',
        options: [
          'TCP is the connectionless fire-and-forget; UDP is the connection-oriented reliable stream.',
          'Both are connection-oriented — UDP merely adds port numbers to the same guarantees.',
          'UDP is the connectionless fire-and-forget; TCP is the connection-oriented reliable stream.',
          'UDP is reliable because its checksum repairs losses; TCP is fast because its handshake is optional.',
          'Neither is connection-oriented — connections live down in the network layer, where IP routes the stream.',
        ],
        answer: 2,
        explain: 'The census: UDP is the connectionless, fire-and-forget transport — no setup, no teardown, no ACK; packets can be lost and can arrive out of order, and the application copes. TCP is the connection-oriented, reliable transport — a handshake opens state on both ends, ACKs and timers retransmit losses, sequence numbers restore order, and the result is an in-order, uninterrupted byte stream, with flow control and congestion control steadying it. TCP is the slower price of those guarantees — the third option. Option 0 simply swaps the two characters. Option 1 erases the distinction the census exists to draw: UDP’s whole character is that it guarantees nothing. Option 3 invents powers for both — a checksum can detect damage, not repair loss, and the handshake is never optional in TCP; it is what connection-oriented means. Option 4 pushes connections to the wrong layer: IP routes datagrams and promises nothing, and it is the transport layer above IP that makes and keeps the connection.',
      },
      {
        q: 'A distributed system must honor FIVE design issues — the census banked at 19.5. Which list is it?',
        options: [
          'Failure detection, reconfiguration, recovery, naming, and routing.',
          'Failure detection, transparency, scalability, load balancing, and redundancy.',
          'Transparency, scalability, robustness, migration, and resource sharing.',
          'Failure detection, reconfiguration, recovery from failure, transparency, and scalability.',
          'Reconfiguration, recovery, transparency, scalability, and portability.',
        ],
        answer: 3,
        explain: 'The census of five: failure detection (the heartbeat and its ceiling), reconfiguration (broadcast, route around, elect anew), recovery from failure (the repaired site rejoins and catches up), transparency (look like a conventional centralized system), and scalability (adapt to increased load) — the fourth option. Option 0 replaces the last two issues with naming and routing, which are communication-structure jobs the wire performs for the system, not design issues of the system itself. Option 1 substitutes mechanisms for issues: load balancing lives inside computation speedup, and redundancy in hardware and data is the CONDITION reliability rides on — both are how you honor the census, not items of it. Option 2 mixes two design issues (transparency, scalability) with the umbrella over the first three (robustness) and two censuses from other sections (migration, resource sharing). Option 4 keeps four of the five but sneaks in portability — a compiler’s virtue, not on this census — while silently dropping failure detection, the issue every other one answers.',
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
            q: 'Say the definition census and the node-configuration census from memory: what is a distributed system, how does one node see the rest, and in what three ways can the nodes arrange themselves? Then sort three scenes — a video call between two laptops, a file pulled from a departmental server, and a file-sharing swarm.',
            solution: [
              'Take the definition: a distributed system is a collection of loosely coupled nodes interconnected by a communication network — no shared memory, no shared clock, each node running its own complete manager.',
              'So, take the view from one node: the rest of the nodes and their resources are REMOTE, while its own resources are LOCAL — every later census hangs from that asymmetry.',
              'Now, the three configurations: client-server, where one node (the server) holds a resource another (the client) wants; peer-to-peer, where there are no servers and no clients and the nodes share equal responsibilities; and hybrid, the two mixed in one system.',
              'Check the three scenes: the two laptops are peers — each sends and receives, neither owns the call — so peer-to-peer; the departmental pull is client-server — the server holds the file, the client asks to use it; the swarm is peer-to-peer at heart with server-ish trackers helping — a hybrid.',
              'Hence the cold read: one definition, one LOCAL/REMOTE asymmetry, three configurations — and every real system is some blend of the three.',
            ],
            answer: 'loosely coupled nodes on a communication network · the rest REMOTE, its own LOCAL · client-server, peer-to-peer, hybrid',
          },
          {
            q: 'A shop quotes 99.9% availability. Work out the downtime per year from 525,600 minutes, say it in hours, and give the rule that ties each added nine to the downtime.',
            solution: [
              'Take the year in minutes: 365 × 24 × 60 = 525,600 — the denominator every availability promise is priced against.',
              'So, take the leftover: 100% − 99.9% = 0.1% — the fraction of the year the promise permits to be dark.',
              'Now, multiply: 525,600 × 0.001 = 525.6 minutes of downtime.',
              'Check the conversion: 525.6 ÷ 60 = 8.76 hours down per year — one working day of outage.',
              'Hence the ladder’s rule: each added nine divides the downtime by ten — 99% buys 5,256 minutes (3.65 days), 99.99% buys 52.56 minutes, 99.999% buys 5.256 minutes, and the span from two nines to five is 10 × 10 × 10 = a 1,000× difference.',
            ],
            answer: '525.6 minutes = 8.76 hours a year; each added nine divides the downtime by ten',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Pick the transport for two jobs — a live clock-tick feed that shrugs off an occasional lost tick, and a file transfer that must arrive whole and in order. Defend each pick with the transport census.',
            solution: [
              'Take the census: UDP is the connectionless, fire-and-forget transport — no setup, no teardown, no ACK, loss and reordering land on the application; TCP is the connection-oriented, reliable transport — handshake, ACKs, timers and sequence numbers deliver an in-order, uninterrupted byte stream, at a slower pace.',
              'So, take the clock feed: a lost tick is stale the moment it is lost — retransmitting it would waste the wire and arrive too late to matter — so fire-and-forget fits, and the application simply shrugs at the gap.',
              'Now, take the file: it must arrive complete and in order, so the guarantees must live somewhere; TCP’s machinery delivers them — every packet acknowledged, a lost packet’s timer expiring, the retransmit closing the hole, the sequence numbers keeping the stream straight.',
              'Check the price: TCP is slower than UDP — the handshake, the state, the retransmissions are the purchase price of the guarantees; a redundant tick stream would not pay it, a file transfer happily does.',
              'Hence the pairing: clock on UDP, file on TCP — reliability is a purchase, and only one of the two jobs is buying.',
            ],
            answer: 'the clock-tick feed rides UDP; the file rides TCP — reliability is a purchase, not a default',
            figures: [
              {
                caption: 'The transport panel for the pairing: UDP fires and forgets — the dropped datagram is never retransmitted; TCP handshakes, ACKs, times out and resends — the byte stream arrives in order and complete.',
                svg: os103TransportPanelSvg(),
              },
            ],
          },
          {
            q: 'A job at site A must summarize three large files that live at sites B, C and D. Walk the migration trio and price each crossing. Then pick one — and name the census rule that decides it.',
            solution: [
              'Take the trio: data migration moves the bytes; computation migration moves the request — an RPC, or a message that spawns a helper process Q beside the data; process migration moves the runner itself.',
              'So, price data migration: three large files cross the wire to A — every byte traveling so A can keep a few summary lines; this is the whole-file trade the Andrew file system found too inefficient, and even the portion method ships real bytes for a small-result job.',
              'Now, price computation migration: one small request to each site — an RPC to a predefined routine, or a message that spawns Q — and each summary crosses back as a small result; the census’s rule fires directly: when the time to transfer the data exceeds the time to execute the remote command, the remote command should be used.',
              'Check process migration: it would move the summarizer itself, justified by load balancing, computation speedup, hardware preference, software preference or data access — but the job needs none of the five reasons; the summaries can come to P.',
              'Hence the pick: computation migration — three requests out, three small results back, and the large files never leave home.',
            ],
            answer: 'computation migration — three requests out, three small results back, by the transfer-time rule',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The site serving as the system’s central deadlock-detection coordinator — chapter 5’s engine, gone fleet-wide — crashes. Walk the five design issues the survivors must now honor. Walk them in the order the failure walks them.',
            solution: [
              'Take the failure first: the coordinator’s site is down — and with no shared memory, the survivors cannot tell a site failure from a link failure or a lost message; the most they can detect is that something failed.',
              'So, failure detection: the heartbeat’s I-am-up beats stop arriving; an Are-you-up? probe is sent and times out; a probe by another route that goes unanswered leaves only the safe sentence — some type of failure has occurred.',
              'Now, reconfiguration: broadcast the failure so every site updates its routing tables and stops using the dead site’s services — and elect a new deadlock-detection coordinator, the crucial and dangerous step.',
              'Check the danger and the recovery: the crashed-looking site may be alive but partitioned, so two coordinators may reign at once and break mutual exclusion — and when the real repair happens, the recovered site must announce itself and catch up on routing tables, down-lists, undelivered messages, transaction logs and mail before it rejoins.',
              'Hence the two standing issues that flank the walk: transparency — the surviving users should still see one conventional, centralized system — and scalability — the election, the catch-up and the watch must all hold as sites are added, not only as they fail.',
            ],
            answer: 'detect (heartbeat, THAT not WHICH) → reconfigure (broadcast, stop using, elect — beware two coordinators) → recover (announce, catch up, rejoin), with transparency and scalability standing over the whole walk',
            figures: [
              {
                caption: 'The design-issue ring for the coordinator crash: detection (the heartbeat), reconfiguration (broadcast, route around, elect anew — beware two coordinators), recovery (rejoin and catch up), with transparency and scalability standing on either side.',
                svg: os103DesignIssuesRingSvg(),
              },
            ],
          },
          {
            q: 'A shop running at two nines wants five. Derive all four rungs of the ladder from 525,600 minutes and state the 1,000× span. Then name which advantage the promise prices — and what the census says the top rung is made of.',
            solution: [
              'Take the year: 525,600 minutes — 365 × 24 × 60 — and the leftover law: downtime = 525,600 × (1 − p), where p is the promise.',
              'So, price the bottom rungs: 99% leaves 1%, and 525,600 × 0.01 = 5,256 minutes = 3.65 days; 99.9% leaves 0.1%, and 525,600 × 0.001 = 525.6 minutes = 8.76 hours.',
              'Now, price the top rungs: 99.99% leaves 0.01% → 52.56 minutes; 99.999% leaves 0.001% → 5.256 minutes — barely five minutes of darkness a year.',
              'Check the span: each added nine divides the downtime by ten, so two nines to five is 10 × 10 × 10 = a 1,000× difference — 3.65 days against 5.256 minutes is not an improvement, it is three orders of magnitude.',
              'Hence the census reading: the promise prices RELIABILITY, the third advantage — one site fails, the rest continue — and the top rung is made of the condition the census names: redundancy in hardware and in data, three decades deep; five nines is not luck, it is a parts list.',
            ],
            answer: '5,256 min · 525.6 min · 52.56 min · 5.256 min — a 1,000× span; the promise prices reliability, bought with redundancy in hardware and data',
          },
          {
            q: 'Say the doorstep census from memory: what does Distributed Systems do with the manager, what does Cloud Computing do with it, where does the IaaS/PaaS/SaaS theory live, and where do the case studies continue?',
            solution: [
              'Take the first doorstep: Distributed Systems networks the managers — the one machine this book built becomes many machines that must cooperate, and the cooperating is a discipline of its own.',
              'So, take the second: Cloud Computing rents the managers at scale — machines by the hour, planetary fleets; everything this book held fixed, the cloud varies by the thousand.',
              'Now, draw the boundary honestly: the IaaS/PaaS/SaaS ladder — infrastructure, platform and software as a service — is the Cloud Computing book’s spine; this lesson DECLARES the cross-reference rather than duplicating the theory.',
              'Check the case studies: they continue on the Drive — the living-system discipline that walked one Linux system end to end now takes the distributed and cloud systems apart the same way.',
              'Hence the doorsteps in one line: network the managers, then rent them at scale — and the manager leaves this book as one node of a larger machine.',
            ],
            answer: 'Distributed Systems networks the managers · Cloud Computing rents them at scale · IaaS/PaaS/SaaS belongs to the Cloud Computing book (declared, not duplicated) · the case studies continue on the Drive',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// 10R part part-os10R-a.ts
// ---------------------------------------------------------------------------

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
    const fill = four ? '#e2e8f0' : '#e2e8f0'
    const stroke = four ? '#7c3aed' : '#2563eb'
    const ink = four ? '#7c3aed' : '#1e293b'
    cards += `
<rect x="${x}" y="96" width="90" height="158" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="${four ? 1.8 : 1.3}"/>
<text x="${x + 45}" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="${ink}" ${halo}>${ch.n}</text>`
    for (let j = 0; j < ch.c; j++) {
      cards += `\n<rect x="${x + 39}" y="${126 + j * 17}" width="12" height="12" rx="3" fill="${four ? '#7c3aed' : '#2563eb'}" fill-opacity="0.7"/>`
    }
    cards += `\n<text x="${x + 45}" y="243" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" ${halo}>${ch.c}</text>`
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
<rect x="${x}" y="312" width="240" height="118" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
<text x="${x + 120}" y="334" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${halo}>${seats[i].t}</text>`
    for (let j = 0; j < seats[i].l.length; j++) {
      seatCards += `\n<text x="${x + 120}" y="${356 + j * 17}" text-anchor="middle" font-size="10" fill="#1e293b" ${halo}>${seats[i].l[j]}</text>`
    }
  }
  return `<svg viewBox="0 0 1040 470" role="img" aria-label="The book-completion census: ten chapter cards, each carrying its lesson count as a column of pips — chapters 1 and 2 with five pips, chapter 3 with four, chapters 4 through 8 with five, chapters 9 and 10 with four, the three four-seat chapters edged orange. The summation strip reads 5 plus 5 plus 4 plus 5 plus 5 plus 5 plus 5 plus 5 plus 4 plus 4 equals 47 lessons on 10 of 10 chapters. Beneath it the unit census: seat 10.1 the one-page ladder, ten chapters with flagship mechanisms, the ten-station arc and the Linux census of 1991 and the 80386; seat 10.2 the craft census — the Gantt pair at 13.5 against 9.5, the Banker walk P2 then P3 then P1, the 140-nanosecond EAT and the 16-process fork count; seat 10.3 the doorsteps — the advantages census, the migration trio, the five design issues and the five-nines ladder; and seat 10.R, this review." ${font}>
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="180" cy="72" r="2"/><circle cx="560" cy="66" r="2"/><circle cx="900" cy="74" r="2"/>
    <circle cx="90" cy="290" r="2"/><circle cx="640" cy="296" r="2"/><circle cx="980" cy="288" r="2"/>
  </g>
  <text x="520" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE BOOK-COMPLETION CENSUS — the OS book closes complete</text>
  <text x="520" y="56" text-anchor="middle" font-size="11.5" fill="#059669" ${halo}>10 of 10 chapters · 47 lessons · the three four-seat chapters: ch.3, ch.9, ch.10</text>${cards}
  <text x="532" y="286" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" ${halo}>5 + 5 + <tspan fill="#7c3aed">4</tspan> + 5 + 5 + 5 + 5 + 5 + <tspan fill="#7c3aed">4</tspan> + <tspan fill="#7c3aed">4</tspan> = 47 lessons · 10 of 10 chapters</text>${seatCards}
  <text x="520" y="456" text-anchor="middle" font-size="10.5" fill="#059669" ${halo}>the orange edges are the four-seat chapters — every count engine-verified in the pin table; the review seat is a taught lesson, not a colophon</text>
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
    const fill = hot ? '#e2e8f0' : '#e2e8f0'
    const stroke = hot ? '#7c3aed' : '#2563eb'
    return `
<rect x="${x}" y="${y}" width="176" height="92" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${hot ? 1.8 : 1.3}"/>
<text x="${x + 10}" y="${y + 17}" font-size="9" font-weight="700" fill="#059669" ${halo}>${badge}</text>
<text x="${x + 10}" y="${y + 34}" font-size="12.5" font-weight="700" fill="#1e293b" ${halo}>${name}</text>
<text x="${x + 10}" y="${y + 51}" font-size="10" fill="#1e293b" ${halo}>${l1}</text>
<text x="${x + 10}" y="${y + 65}" font-size="10" fill="#1e293b" ${halo}>${l2}</text>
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
<rect x="24" y="400" width="984" height="112" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/>
<text x="516" y="422" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b" ${halo}>THE DOORSTEP — the manager’s arc ends where the network’s begins</text>
<rect x="44" y="434" width="460" height="52" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
<text x="274" y="452" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${halo}>DISTRIBUTED SYSTEMS — networks the managers</text>
<text x="274" y="470" text-anchor="middle" font-size="9.5" fill="#1e293b" ${halo}>loosely coupled nodes · the migration trio · the five design issues</text>
<rect x="528" y="434" width="464" height="52" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
<text x="760" y="452" text-anchor="middle" font-size="11" font-weight="700" fill="#334155" ${halo}>CLOUD COMPUTING — rents the managers at scale</text>
<text x="760" y="470" text-anchor="middle" font-size="9.5" fill="#1e293b" ${halo}>the IaaS/PaaS/SaaS theory lives in the Cloud Computing book</text>
<text x="516" y="502" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${halo}>the case studies continue on the Drive — ch.9’s virtual machines handed over at the door</text>`
  return `<svg viewBox="0 0 1040 560" role="img" aria-label="The book map: the whole arc as one route. Row one runs boot, station 1 with chapter 1’s mode bit and trap census; process, station 2 with chapter 2’s fork/exec/wait and PCB census; schedule, station 3 with chapter 3’s Gantt trace and criteria panel; synchronize, station 4 with chapter 4’s Peterson, semaphores and monitors; deadlock, station 5 with chapter 5’s four conditions and Banker walk. The route folds down to row two: memory, station 6 with chapter 6’s page walk and TLB arithmetic; file, station 7 with chapter 7’s inode ladder and journal replay; practice, station 8 with chapter 8’s single tree and permissions arithmetic; guard, station 9 with chapter 9’s access matrix and hypervisor ladder; synthesis, station 10, chapter 10’s one page, edged orange. Below, the doorstep strip: Distributed Systems, which networks the managers, and Cloud Computing, which rents them at scale, with the case studies continuing on the Drive." ${font}>
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="180" cy="72" r="2"/><circle cx="560" cy="66" r="2"/><circle cx="960" cy="74" r="2"/>
    <circle cx="60" cy="540" r="2"/><circle cx="520" cy="548" r="2"/><circle cx="980" cy="544" r="2"/>
  </g>
  <text x="520" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE BOOK MAP — the whole arc as one route: ten stations to the doorstep</text>
  <text x="520" y="56" text-anchor="middle" font-size="11" fill="#059669" ${halo}>boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis → the doorsteps</text>${body}
  <text x="520" y="540" text-anchor="middle" font-size="10.5" fill="#059669" ${halo}>the concept map in one picture: ten stations, eleven edges, one doorstep — every edge named in the walk below</text>
</svg>`
}

export const blocks10Ra: Block[] = [
  {
    kind: 'para',
    text: 'This lesson is the last one in the book. The very last one. Not the last lesson of a chapter — the last lesson of the whole operating-systems text. That text is the ninth book on the CS shelf. Think of a row of rooms. This book is the room from which every other room is visible. A unit review usually looks back over one chapter. This one looks back over ten. Why? Because the unit it reviews is the unit that closes the book. Chapter 10, ‘The Synthesis and the Doorstep’, was built in three seats. So the review’s first job is the unit census. A census is a careful count. It asks: what did each seat carry? What did it verify? And why are the three seats together the book’s argument, not just its appendix? Can you guess? You will see the answer in a moment.',
  },
  {
    kind: 'para',
    text: 'Seat 10.1, ‘The Manager on One Page’, carried the one-page ladder — ten chapters, each named with its flagship mechanism, from ch.1’s mode bit and trap census to ch.9’s access matrix and hypervisor ladder — and walked the ten-station arc, boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis, from the machine’s first tap to the manager managed. Beside it rode the Linux case study. The pinned story, cold: development began in 1991, Linus Torvalds, a small self-contained kernel for the 80386 — the first true 32-bit Intel processor — and the first release had no networking and ran only on 80386-compatible Intel processors. Seat 10.2, ‘The Craft Census’, repriced the book’s four numerical engines on fresh cousin numbers. Can you name them? The W/X/Y/Z Gantt pair at 13.5 against 9.5. The Banker’s walk P2 → P3 → P1. The 140-ns effective access time. The sixteen-process fork count. Seat 10.3, ‘The Doorsteps’, opened the map outward: the advantages census, the migration trio, the five design issues, the five-nines ladder — and the two named stops beyond the book.',
  },
  {
    kind: 'para',
    text: 'This lesson, 10.R, reviews the unit. Because the unit closes the book, it reviews the book too. One review, two jobs. The 10.R review doubles as the book-completion review, and its programme is fixed: the unit census above; the book-completion census below; the concept map walked edge by edge; the bloodlines recalled; a self-test ladder of eleven exercises across three levels spanning all three seats; a spaced-repetition week plan; and the shelf doorstep that names where you go next. Nothing here is new machinery. That is the point of a synthesis. Every mechanism was built in an earlier chapter. The review’s work is to prove you can still produce them cold. Recognition was never the standard this book accepted.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE LAST ROOM',
    text: 'A unit review asks: can you still run the chapter’s engines? A book-completion review asks something larger: can you still say what the whole building is for? The OS book’s answer was fixed in ch.1 and never changed — the manager sells convenience and efficiency at once, by manufacturing illusions: a machine of your own, endless memory, permanent named files, a guarded guard. In five-year-old words: the computer is a kind shopkeeper. It shows you one tidy little shop. Behind the curtain, many helpers race around to keep it tidy. Ten chapters built those illusions one mechanism at a time. This review checks that you can name every illusion. It checks the mechanism that manufactures it. And it checks the door each one opens onto the next.',
  },
  {
    kind: 'heading',
    text: 'The book-completion census — ten of ten, forty-seven lessons',
  },
  {
    kind: 'para',
    text: 'The final shape is engine-checked. So say it cold, the way a census says things: the OS book closes complete at 10 of 10 chapters and 47 lessons. The lesson ladder runs 5 + 5 + 4 + 5 + 5 + 5 + 5 + 5 + 4 + 4. Chapters 1 and 2 open the book at five seats each. Chapter 3 compresses to four. Chapters 4 through 8 run five apiece. Chapters 9 and 10 close at four each. Three chapters carry four seats. The three are not accidents. Ch.3 and ch.9 are four-seat chapters by design. Ch.10 is the third — its four seats being 10.1, 10.2, 10.3 and this review, the review that completes the count.',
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
    text: 'Read the table’s last column top to bottom. It says the arc aloud: boot, process, schedule, synchronize, deadlock, memory, file, practice, guard, synthesis — the ten stations of the one-page ladder, in the order a machine lives them. Read the fourth column and it names the mechanism that runs each station. Read the third column and it prices the book: five seats, five, four, five, five, five, five, five, four, four — forty-seven lessons, of which this one is the last. Now a small warning, kindly meant. A synthesis you can only recognise when you see it is not a synthesis you own. The completion standard is production, unaided: the chapters, the stations, the mechanisms, the seat counts, said cold. Can you say them? By the end of this lesson, yes.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The census, counted aloud',
    steps: [
      'Take the chapter ladder as the pin table banks it: 5, 5, 4, 5, 5, 5, 5, 5, 4, 4. Ten chapters. No chapter larger than five seats. None smaller than four.',
      'So, run the sum aloud, term by term: 5 + 5 = 10; 10 + 4 = 14; 14 + 5 = 19; 19 + 5 = 24; 24 + 5 = 29; 29 + 5 = 34; 34 + 5 = 39; 39 + 4 = 43; 43 + 4 = 47 — forty-seven lessons. Count on your fingers if it helps.',
      'Now, name the three four-seat chapters: ch.3 (CPU Scheduling), ch.9 (Protection, Security and Virtual Machines) and ch.10 (The Synthesis and the Doorstep) — ch.3 and ch.9 four-seat by design, ch.10 the third.',
      'Check the seats against the synthesis: ch.10’s four seats are 10.1 the one-page ladder, 10.2 the craft census, 10.3 the doorsteps and 10.R this review — the review doubles as the book-completion review and completes the count.',
      'Hence the final shape stated cold: 10 of 10 chapters, 47 lessons, three four-seat chapters — the book closes complete, nothing planned, nothing pending.',
    ],
    answer: 'The OS book stands complete: 10 of 10 chapters, 47 lessons — 5 + 5 + 4 + 5 + 5 + 5 + 5 + 5 + 4 + 4 = 47; the four-seat chapters are ch.3, ch.9 and ch.10, and 10.R is the seat that closes the count.',
  },
  {
    kind: 'figure',
    caption: 'The book-completion census: the ten chapter cards with their lesson pips — chapters 3, 9 and 10, the three four-seat chapters, edged orange — the summation strip 5 + 5 + 4 + 5 + 5 + 5 + 5 + 5 + 4 + 4 = 47 lessons on 10 of 10 chapters, and beneath it the unit census: 10.1’s one-page ladder, 10.2’s craft census (the Gantt pair at 13.5 against 9.5, the Banker walk P2 → P3 → P1, the 140-ns EAT, the sixteen-process fork count), 10.3’s doorsteps, and this review.',
    svg: os10RCensusSvg(),
  },
  {
    kind: 'para',
    text: 'A census is a count. A map is a count with the roads drawn. The book’s eleven edges — the dependencies between the chapters — are the real payload of the completion review. Why? Because they are what an examiner actually probes. Never ‘what is a semaphore’ all alone. Instead: ‘why does the ready queue exist at all?’ That is a question about an edge. The concept map below walks the whole book as one route, and the walk is the review’s second engine. The reader who can draw the route unaided has the book. The reader who can only admire it has a souvenir. Which reader do you want to be?',
  },
  {
    kind: 'heading',
    text: 'The concept map, walked edge by edge',
  },
  {
    kind: 'para',
    text: 'The map runs from the trap census to the doorsteps: the trap census → fork → the ready queue → the critical section → the four conditions → the page walk → the inode → the single tree → the access matrix → the hypervisor → the one page → the doorsteps. Count them. Twelve nodes, eleven edges. Every node is a mechanism some chapter built. Every edge is a reason the next chapter had to exist. Walked aloud, the map is the book’s argument in miniature. Each mechanism creates the problem the next mechanism solves. That is why the chapters had to come in this order. They could not have come in any other.',
  },
  {
    kind: 'para',
    text: 'Begin at the beginning. Ch.1’s trap census establishes a two-floor house — user below, kernel above, the trap the single door between, and every crossing counted. Edge 1 runs trap census → fork. The trap is the door. Fork is the first controlled program through it, because creating a process is a privileged act. Ch.2’s fork/exec/wait and the PCB census follow directly, and without the door no process could ever ask for anything. Edge 2 runs fork → the ready queue. The child a fork creates must be scheduled. The PCB walks out of ch.2’s census straight into ch.3’s ready queue, where the Gantt trace and the criteria panel price its waiting. Edge 3 runs the ready queue → the critical section. The moment two scheduled processes share one variable, the race begins. On a single-process machine that race was impossible. In ch.4 it becomes the central fact — Peterson’s protocol, the semaphore, the monitor.',
  },
  {
    kind: 'para',
    text: 'Edge 4 runs the critical section → the four conditions. Badly-ordered waits circle into a knot, and ch.5 names the knot with the four conditions — mutual exclusion, hold and wait, no preemption, circular wait — pricing the escape with the Banker’s walk. Edge 5 runs the four conditions → the page walk. The deadlock chapter treats resources as counts. And the largest resource of all is memory. Ch.6 hands it out page by page. The page-table walk and the TLB arithmetic give every process the illusion of an address space larger than the machine. Edge 6 runs the page walk → the inode. A virtual page can be file-backed. The file it is backed by is ch.7’s inode, reached down the ladder from directory name to inode to block, kept honest across crashes by the journal replay. The walk’s second half — the tree, the matrix, the hypervisor, the one page, the doorsteps — is where this review goes next.',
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
      'Take node 1, the trap census — ch.1’s flagship: the dual-mode manager, the mode bit splitting user from kernel, the counted doors between them. Every later chapter’s request passes through one of these doors.',
      'So, edge 1, trap census → fork: process creation is privileged, so ch.2’s fork, exec and wait ride the trap. The PCB census records what the fork produced: identity, state, program counter.',
      'Now, edge 2, fork → the ready queue: the forked child needs the CPU, so the PCB enters ch.3’s ready queue. The Gantt trace with the criteria panel — utilisation, turnaround, waiting, response — decides when it runs.',
      'Now, edge 3, the ready queue → the critical section: once two processes run, they share data. Ch.4’s tools — Peterson’s protocol, the semaphore, the monitor — fence the critical section.',
      'Now, edge 4, the critical section → the four conditions: waits ordered badly circle, and ch.5 names the knot with the four conditions, pricing the safe escape with the Banker walk.',
      'Hence the first half in one line: the trap makes fork possible, fork fills the queue, the queue creates the race, the race can deadlock — four edges, five chapters, one argument.',
    ],
    answer: 'Edges 1-4: trap census → fork (creation is privileged) → the ready queue (children need scheduling) → the critical section (scheduled processes share) → the four conditions (badly-ordered waits circle) — ch.1 → ch.2 → ch.3 → ch.4 → ch.5, every edge a reason the next chapter exists.',
  },
  {
    kind: 'para',
    text: 'The second half of the walk is where the book’s later style lives. From ch.8 on, the chapters stop building new machinery. They start compounding the machinery they already have. The inode mounts. The matrix fills. The guard turns on itself. And the whole is drawn on one page. That compounding, and the three bloodlines running beneath it, are the next section’s work.',
  },
]

// ---------------------------------------------------------------------------
// 10R part part-os10R-b.ts
// ---------------------------------------------------------------------------

// =====================================================================
// Seat 10.R — ‘Unit 10 and Book Completion Review’ — part B
// (builders for the two middle figures — THE BLOODLINES and THE WEEK
// PLAN — plus the MIDDLE third of the lesson: the concept map’s second
// half walked edge by edge (the single tree, the access matrix, the
// hypervisor, the one page, the doorsteps), the bloodlines recalled
// (convenience against efficiency, mechanism against policy, the
// manager as illusionist), the review glossary, the self-test ladder’s
// censuses restated cold with every pinned number, and the seven-day
// spaced-repetition week plan.)
// Pinned ground: pins-os10.txt sections A-D, quoted exactly.
// =====================================================================

// ---------------------------------------------------------------------
// BODY FIGURE 3 — THE BLOODLINES RECALLED. Three bands: ch.1’s two
// products (convenience sold against efficiency paid for); the
// mechanism-versus-policy split as it runs through the book’s flagship
// machinery (the semaphore, the page table, the inode, the access
// matrix against the decisions each leaves open); and the
// illusionist’s four manufactured illusions — the machine of your
// own, endless memory, permanent named files, the guarded guard.
// ---------------------------------------------------------------------
function os10RBloodlinesSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const panel = (x: number, y: number, w: number, title: string, l1: string, l2: string, teal: boolean): string => `
<rect x="${x}" y="${y}" width="${w}" height="62" rx="8" fill="#e2e8f0" stroke="${teal ? '#059669' : '#2563eb'}" stroke-width="1.3"/>
<text x="${x + w / 2}" y="${y + 19}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${teal ? '#334155' : '#1e293b'}" ${halo}>${title}</text>
<text x="${x + w / 2}" y="${y + 37}" text-anchor="middle" font-size="10" fill="#1e293b" ${halo}>${l1}</text>
<text x="${x + w / 2}" y="${y + 52}" text-anchor="middle" font-size="10" fill="#1e293b" ${halo}>${l2}</text>`
  const illusions = [
    { t: 'THE MACHINE OF YOUR OWN', l1: 'ch.2’s processes · ch.9’s', l2: 'virtual machines' },
    { t: 'ENDLESS MEMORY', l1: 'ch.6’s page walk and', l2: 'the TLB arithmetic' },
    { t: 'PERMANENT NAMED FILES', l1: 'ch.7’s inode · ch.8’s', l2: 'single tree' },
    { t: 'THE GUARDED GUARD', l1: 'ch.9’s matrix · the rings ·', l2: 'the hypervisor ladder' },
  ]
  let illusionCards = ''
  for (let i = 0; i < illusions.length; i++) {
    const x = 29 + i * 248
    illusionCards += `
<rect x="${x}" y="352" width="238" height="74" rx="9" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4"/>
<text x="${x + 119}" y="372" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" ${halo}>${illusions[i].t}</text>
<text x="${x + 119}" y="390" text-anchor="middle" font-size="10" fill="#1e293b" ${halo}>${illusions[i].l1}</text>
<text x="${x + 119}" y="405" text-anchor="middle" font-size="10" fill="#1e293b" ${halo}>${illusions[i].l2}</text>`
  }
  return `<svg viewBox="0 0 1040 470" role="img" aria-label="The bloodlines recalled, in three bands. Band one: bloodline 1, convenience against efficiency — chapter 1’s two products; convenience is a machine of your own, clean abstractions, named files, one keystroke at a time; efficiency is multiplexing the real machine, the CPU, memory and devices kept always busy. Band two: bloodline 2, mechanism against policy, the split through every chapter — the mechanisms the semaphore, the page table, the inode, the access matrix, the fixed machinery; the policies whom to wake, which page to replace, whom to admit, which rights to grant. Band three: bloodline 3, the manager as illusionist — four manufactured illusions: the machine of your own from chapter 2’s processes and chapter 9’s virtual machines; endless memory from chapter 6’s page walk and TLB arithmetic; permanent named files from chapter 7’s inode and chapter 8’s single tree; the guarded guard from chapter 9’s matrix, the rings and the hypervisor ladder." ${font}>
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="200" cy="68" r="2"/><circle cx="600" cy="62" r="2"/><circle cx="960" cy="70" r="2"/>
    <circle cx="80" cy="448" r="2"/><circle cx="520" cy="456" r="2"/><circle cx="980" cy="452" r="2"/>
  </g>
  <text x="520" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE BLOODLINES RECALLED — three lines running through all ten chapters</text>
  <text x="520" y="54" text-anchor="middle" font-size="11" fill="#059669" ${halo}>what ch.1 promised, the nine chapters after it kept paying — and the review now collects</text>
  <rect x="24" y="76" width="984" height="108" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="44" y="98" font-size="11.5" font-weight="700" fill="#334155" ${halo}>BLOODLINE 1 · CONVENIENCE against EFFICIENCY — ch.1’s two products</text>
  ${panel(44, 108, 450, 'CONVENIENCE — the product sold', 'a machine of your own: clean abstractions,', 'named files, one keystroke at a time', false)}
  ${panel(538, 108, 450, 'EFFICIENCY — the product paid for', 'multiplexing the real machine: the CPU,', 'memory and devices kept always busy', true)}
  <rect x="24" y="196" width="984" height="108" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="44" y="218" font-size="11.5" font-weight="700" fill="#334155" ${halo}>BLOODLINE 2 · MECHANISM against POLICY — the split through every chapter</text>
  ${panel(44, 228, 450, 'THE MECHANISMS — what the book built', 'the semaphore · the page table · the inode ·', 'the access matrix — the fixed machinery', false)}
  ${panel(538, 228, 450, 'THE POLICIES — what the book decided', 'whom to wake · which page to replace ·', 'whom to admit · which rights to grant', true)}
  <rect x="24" y="316" width="984" height="118" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="44" y="338" font-size="11.5" font-weight="700" fill="#334155" ${halo}>BLOODLINE 3 · THE MANAGER AS ILLUSIONIST — every illusion the book manufactured</text>${illusionCards}
  <text x="520" y="456" text-anchor="middle" font-size="10.5" fill="#059669" ${halo}>convenience sells the illusion, efficiency pays for it · the mechanism builds, the policy decides · the guard, in the end, guards the guard</text>
</svg>`
}

// ---------------------------------------------------------------------
// BODY FIGURE 4 — THE WEEK PLAN. The spaced-repetition grid: seven day
// cards from day 1 the ladder to day 7 the whole book cold, each
// carrying its station cluster and its pinned numbers — the fork
// count 2⁴ = 16, the Gantt pair 13.5 against 9.5, the 140-ns EAT,
// the nines ladder 8.76 hours → 5.256 minutes, the 10-of-10, 47-lesson
// shape — production over recognition, every day.
// ---------------------------------------------------------------------
function os10RWeekSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const days = [
    {
      n: 'DAY 1', t: 'THE LADDER',
      l: ['the one-page ladder cold:', 'ten chapters × the', 'flagship mechanisms ·', 'the ten-station arc,', 'boot → synthesis,', 'said aloud, unaided'],
    },
    {
      n: 'DAY 2', t: 'THE PROCESS STATION',
      l: ['ch.2 · fork/exec/wait', 'the PCB census', 'the fork arithmetic:', '2⁴ = 16 processes —', '15 children + 1 original'],
    },
    {
      n: 'DAY 3', t: 'THE SCHEDULING CRAFT',
      l: ['ch.3 · Gantt traces', 'the W/X/Y/Z cousin', 'priced both ways:', '13.5 vs 9.5 · SJF', 'saves 16 wait-seconds'],
    },
    {
      n: 'DAY 4', t: 'THE MEMORY CRAFT',
      l: ['ch.6 · the page walk', 'the TLB arithmetic:', 'TLB 20 ns · memory 100', 'hit rate 80%', 'EAT = 140 ns'],
    },
    {
      n: 'DAY 5', t: 'FILE + PRACTICE',
      l: ['ch.7 · the inode ladder', 'the journal replay', 'ch.8 · the single tree', '/etc and /dev', 'permissions arithmetic'],
    },
    {
      n: 'DAY 6', t: 'GUARD + DOORSTEPS',
      l: ['ch.9 · the access matrix', 'the hypervisor ladder', 'the migration trio ·', 'the five design issues', 'the nines ladder:', '8.76 h → 5.256 min'],
    },
    {
      n: 'DAY 7', t: 'THE WHOLE BOOK COLD',
      l: ['every census cold', '10 of 10 · 47 lessons', 'the concept map,', 'edge to edge', 'the quiz keys', 'the shelf doorstep'],
    },
  ]
  let cards = ''
  for (let i = 0; i < days.length; i++) {
    const d = days[i]
    const x = 24 + i * 142
    const hot = i === 6
    cards += `
<rect x="${x}" y="80" width="134" height="310" rx="10" fill="${hot ? '#e2e8f0' : '#e2e8f0'}" stroke="${hot ? '#7c3aed' : '#2563eb'}" stroke-width="${hot ? 1.8 : 1.3}"/>
<rect x="${x}" y="80" width="134" height="30" rx="10" fill="${hot ? '#7c3aed' : '#334155'}"/>
<rect x="${x}" y="96" width="134" height="14" fill="${hot ? '#7c3aed' : '#334155'}"/>
<text x="${x + 67}" y="100" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">${d.n}</text>
<text x="${x + 67}" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b" ${halo}>${d.t}</text>`
    for (let j = 0; j < d.l.length; j++) {
      cards += `\n<text x="${x + 67}" y="${156 + j * 16}" text-anchor="middle" font-size="9.5" fill="#1e293b" ${halo}>${d.l[j]}</text>`
    }
  }
  return `<svg viewBox="0 0 1040 480" role="img" aria-label="The spaced-repetition week plan: seven day cards. Day 1, the ladder — the one-page ladder cold, ten chapters with flagship mechanisms, the ten-station arc from boot to synthesis said aloud unaided. Day 2, the process station — chapter 2’s fork, exec, wait and the PCB census, the fork arithmetic 2 to the fourth equals 16 processes, 15 children plus the original. Day 3, the scheduling craft — chapter 3’s Gantt traces, the W X Y Z cousin priced both ways, 13.5 against 9.5, SJF saving 16 wait-seconds. Day 4, the memory craft — chapter 6’s page walk and TLB arithmetic, TLB 20 nanoseconds, memory 100, hit rate 80 percent, EAT 140 nanoseconds. Day 5, the file and practice stations — chapter 7’s inode ladder and journal replay, chapter 8’s single tree, /etc and /dev, the permissions arithmetic. Day 6, the guard and the doorsteps — chapter 9’s access matrix and hypervisor ladder, the migration trio, the five design issues, the nines ladder 8.76 hours down to 5.256 minutes. Day 7, the whole book cold — every census, the 10-of-10, 47-lesson shape, the concept map edge to edge, the quiz keys, the shelf doorstep." ${font}>
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="200" cy="68" r="2"/><circle cx="600" cy="62" r="2"/><circle cx="960" cy="70" r="2"/>
    <circle cx="80" cy="462" r="2"/><circle cx="520" cy="468" r="2"/><circle cx="980" cy="464" r="2"/>
  </g>
  <text x="520" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE SPACED-REPETITION WEEK PLAN — seven days from the ladder to the whole book cold</text>
  <text x="520" y="54" text-anchor="middle" font-size="11" fill="#059669" ${halo}>each day rehearses PRODUCTION: draw the trace, fill the table, run the arithmetic — never recognition</text>${cards}
  <text x="520" y="414" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" ${halo}>the pinned numbers reappear every day: 2⁴ = 16 · 13.5 vs 9.5 · 16 wait-seconds · EAT 140 ns · 525.6 min → 5.256 min · 47 lessons</text>
  <text x="520" y="436" text-anchor="middle" font-size="10.5" fill="#059669" ${halo}>day 7 is the book-completion rehearsal — the whole arc from boot to doorstep, unaided; then rest, and the shelf’s next stop</text>
</svg>`
}

export const blocks10Rb: Block[] = [
  {
    kind: 'para',
    text: 'Resume the walk at node 7. Edge 7 runs the page walk → the inode’s single tree. Ch.7’s inodes are names mounted. Ch.8 mounts them all on one tree — the single hierarchy rooted at /. /etc holds the configuration files. /dev holds the devices. Every file is reachable by one path. Every path is priced by the permissions arithmetic. Edge 8 runs the single tree → the access matrix. Once every object in the machine hangs from one tree, a natural question appears. Who may touch which object? Ch.9’s access matrix is that question made into a table. The tree’s objects become the matrix’s columns. The tree’s users become its rows. The permissions arithmetic of ch.8 is now one cell among a census.',
  },
  {
    kind: 'para',
    text: 'Edge 9 runs the access matrix → the hypervisor. The matrix’s domains are processes. But a domain can be a whole machine. Ch.9’s second half generalises the guard until it guards itself. The hypervisor ladder stands under entire operating systems, the way the kernel stands under processes. Edge 10 runs the hypervisor → the one page. Ch.10’s whole contribution is this: all nine chapters drawn as a single working machine, the manager managed. Edge 11 runs the one page → the doorsteps. The page is one machine, and the world is many. The networked and rented territories beyond the book are where the manager becomes one node among others. Twelve nodes, eleven edges, one book. The map is complete. You should now be able to draw it cold.',
  },
  {
    kind: 'para',
    text: 'A word on how to use the map. It is the review’s most portable possession. Draw it as a single line of twelve boxes with arrows between. Label each box with the mechanism and the chapter that built it. Then, for each arrow, say the reason aloud in one sentence: ‘creation is privileged’, ‘children need scheduling’, ‘scheduled processes share’, ‘badly-ordered waits circle’, ‘resources include memory’, ‘pages can be file-backed’, ‘names mount on one tree’, ‘objects need owners’, ‘the guard guards itself’, ‘the machine multiplies’, ‘one machine becomes many’. Eleven reasons, eleven sentences, the whole book in a breath. Can you say them without looking? Try. The self-test ladder at the end of this lesson asks for exactly this production.',
  },
  {
    kind: 'heading',
    text: 'The bloodlines recalled',
  },
  {
    kind: 'para',
    text: 'Beneath the map run three bloodlines. A bloodline is an argument that never belongs to one chapter, because it runs through all of them. The first is the oldest: convenience against efficiency, the two products ch.1 said the manager sells. Convenience is the illusion of a machine of your own. A clean interface. Named files. A keystroke answered as if the hardware cared about you personally. Efficiency is the bookkeeping underneath. It multiplexes the real CPU across processes. It multiplexes the real memory across address spaces. It multiplexes the real devices across users. Nothing expensive ever idles. Every chapter in the book struck this bargain again, and you have priced it yourself. The Gantt trace shows convenience and efficiency fighting over one CPU. Virtual memory grants a convenient endless address space precisely because it efficiently shares physical pages. The file system gives every user the convenience of permanent names by efficiently packing blocks on a shared disk.',
  },
  {
    kind: 'para',
    text: 'The second bloodline is the split that kept the bargain honest: mechanism against policy. What does that mean? The book built mechanisms — the semaphore, the page table, the inode, the access matrix. Each time, it left the decision deliberately open: whom to wake, which page to replace, whom to admit, which rights to grant. Ch.3’s criteria panel is the split made explicit. The Gantt trace is mechanism, a thing the manager runs. Which process to run next is policy, a choice the criteria only price. Why does the split matter? It is what makes the book’s machinery reusable. A scheduler that hid its policy inside its mechanism would have to be rewritten for every workload. A protection system that hid its rights inside its matrix could never be re-delegated. The migration trio at the doorstep inherits the split exactly. Moving bytes, calls or processes is mechanism. Deciding which to move is policy.',
  },
  {
    kind: 'para',
    text: 'The third bloodline is the manager as illusionist — the census of illusions this book manufactured. Four, and you should be able to name all four with their chapters. First, the machine of your own. Ch.2’s processes give every program its own apparent computer. Ch.9’s virtual machines run the same illusion one scale up — a whole operating system per customer. Second, endless memory. Ch.6’s page walk lets a process believe in an address space the machine never built. The TLB arithmetic keeps the belief cheap. Third, permanent named files. Ch.7’s inode decouples a file’s name and identity from any process’s lifetime. The name outlives the program that created it. Ch.8’s single tree mounts every such name on one hierarchy. Fourth, the guarded guard. Ch.9’s matrix, ring ladder and hypervisor — the protection system that protects the protection system. Convenience sold all four. Efficiency paid for them. The mechanism built them. The policy priced them.',
  },
  {
    kind: 'figure',
    caption: 'The three bloodlines: ch.1’s two products — convenience sold against efficiency paid for; the mechanism-versus-policy split as it runs through the semaphore, the page table, the inode and the access matrix against the decisions each leaves open; and the illusionist’s four manufactured illusions — the machine of your own, endless memory, permanent named files, and the guarded guard.',
    svg: os10RBloodlinesSvg(),
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE ILLUSIONIST’S CONTRACT',
    text: 'Every illusion in this book honours a contract with three clauses. It must be cheap — the illusion may cost no more than the multiplexing it hides, or efficiency revokes it. It must be honest — the illusion can break (a fork fails, a page faults, a file system fills), but it must never lie when it breaks; the fault is the truth arriving on schedule. And it must be guarded — the guard is itself a mechanism, so it sits inside the matrix it administers: the ring ladder guards the kernel, the hypervisor guards the kernels, and nothing guards itself for free. In five-year-old words: a magic trick must not cost too much, must admit when the rabbit escapes, and needs a guard watching the magician too. Ten chapters, one contract, honoured at every station of the arc.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'the one-page ladder', def: '10.1’s ten-chapter census: each chapter named with its flagship mechanism, beside the ten-station arc from boot to synthesis — the mode bit, the PCB census, the Gantt trace, the semaphore, the four conditions, the page walk, the inode ladder, the single tree, the access matrix, the synthesis itself. It is the whole book drawn on one page.' },
      { term: 'the craft census', def: 'the book’s four numerical engines repriced cold on fresh cousin numbers: the Gantt trace, the banker’s table, the fault arithmetic, the fork count — the engines the GATE CSE paper actually asks. Cold means: page closed, no peeking.' },
      { term: 'the migration trio', def: 'the distributed operating system’s three levers: data migration (bytes cross the wire), computation migration (a call crosses), process migration (a whole process crosses) — alone or in combination. Ask what crosses the wire, and the answer names the lever.' },
      { term: 'the five design issues', def: 'the census a distributed system’s designers must answer: failure detection, reconfiguration, recovery from failure, transparency (the distributed system should look like a conventional centralized one) and scalability. Five questions, one list.' },
      { term: 'the five-nines ladder', def: 'availability priced on 525,600 minutes per year: 99% is 3.65 days down, 99.9% is 8.76 hours, 99.99% is 52.56 minutes, 99.999% is 5.256 minutes — a 1,000× span from two nines to five. Each added nine divides the downtime by ten.' },
      { term: 'mechanism versus policy', def: 'the book’s standing split: the fixed machinery a chapter builds (the semaphore, the page table, the inode, the access matrix) against the decision it deliberately leaves open (whom to wake, which page to replace, whom to admit, which rights to grant). The machinery is the how; the decision is the what-next.' },
      { term: 'the book-completion census', def: 'the final shape: 10 of 10 chapters, 47 lessons — 5+5+4+5+5+5+5+5+4+4 — with ch.3, ch.9 and ch.10 the three four-seat chapters. The whole book, counted and complete.' },
      { term: 'spaced repetition', def: 'the week-plan discipline: rehearse each station-cluster on its own day, production over recognition, ending with the whole book cold on day 7. A little each day; the memory keeps it.' },
    ],
  },
  {
    kind: 'heading',
    text: 'The self-test ladder — the censuses recalled cold',
  },
  {
    kind: 'para',
    text: 'The ladder at this lesson’s end is the review’s second engine: eleven exercises across three levels, spanning all three seats of the unit. The numbers they rehearse are the census numbers. They are restated here once, so that any solution can be checked against the pin. The scheduling cousin first. The workload is W 10, X 4, Y 16, Z 8, all arriving at 0. First come first served, order W, X, Y, Z: waits 0, 10, 14 and 30, turnarounds 10, 14, 30 and 38 — average wait 13.5, average turnaround 23. Shortest job first, order X, Z, W, Y: waits 0, 4, 12 and 22, turnarounds 4, 12, 22 and 38 — average wait 9.5, average turnaround 19. The short order saves 16 wait-seconds across the workload, and the average-wait gap is 4.0.',
  },
  {
    kind: 'para',
    text: 'The banker’s cousin next. Three processes, two resource types — Alloc P1 (0,1), P2 (2,0), P3 (3,3); Max P1 (7,5), P2 (3,2), P3 (4,4); Need P1 (7,4), P2 (1,2), P3 (1,1); Available (3,3). The safety walk runs P2 → P3 → P1: after P2 completes the available rises to (5,3), after P3 to (8,6), after P1 to (8,7) — the system total, (3,3) + (5,4), every process able to finish: SAFE. The unsafe cousin — Available (0,1) — leaves no first candidate: no Need fits, nothing can run, the stuck state. The fault arithmetic: TLB 20 ns, memory 100 ns, hit rate 80% — the hit path 20 + 100 = 120 ns, the miss path 20 + 2 × 100 = 220 ns, so EAT = 0.8 × 120 + 0.2 × 220 = 96 + 44 = 140 ns. And the fork count: four forks give $2^{4} = 16$ processes — 15 children plus the 1 original. Every number here has a home. The ladder at the end lets you prove each one.',
  },
  {
    kind: 'para',
    text: 'The doorstep numbers, restated with the same coldness. The advantages census: resource sharing (files at remote sites, distributed databases, remote specialised hardware), computation speedup (partitioned subcomputations running concurrently, with load balancing the named cousin), reliability (one site fails, the rest continue — redundancy in hardware and data). The migration trio: data, computation, process. The five design issues: failure detection, reconfiguration, recovery from failure, transparency, scalability. The five-nines ladder on its year of 525,600 minutes: 99% down 5,256 minutes — 3.65 days; 99.9% down 525.6 minutes — 8.76 hours; 99.99% down 52.56 minutes; 99.999% down 5.256 minutes; the whole ladder a 1,000× span from two nines to five. The network-versus-distributed census sits beside them: remote login by ssh, remote file transfer by FTP or scp, cloud storage by Dropbox or Google Drive — network-operating-system features, every one demanding a change of paradigm from the user. The distributed operating system exists to make the same reach seamless, with the migration trio as its toolkit. The DFS line: ch.7’s file systems meet the network — clients, servers and storage devices dispersed among the machines of a distributed system. And the one-page seat’s Linux census: 1991, Linus Torvalds, the small self-contained kernel for the 80386 — the first true 32-bit Intel processor — and a first release with no networking, running only on 80386-compatible Intel processors. Say them until they are yours.',
  },
  {
    kind: 'formula',
    name: 'The effective access time — ch.6’s engine, repriced in 10.2',
    latex: '\\text{EAT} = h\\,(t + m) + (1 - h)\\,(t + 2m)',
    note: 't the TLB lookup, m the memory access, h the hit rate. A hit pays one lookup plus one memory access. A miss walks the page table first, so it pays two memory accesses. The pinned cousin: t = 20 ns, m = 100 ns, h = 0.8 — EAT = 0.8 × 120 + 0.2 × 220 = 140 ns. Two prices, one fair average.',
  },
  {
    kind: 'formula',
    name: 'The annual downtime of an availability promise',
    latex: 'D = 525{,}600 \\times (1 - p)\\ \\text{minutes}',
    note: 'p the promised uptime, on a year the pin table prices at 525,600 minutes. Two nines: 5,256 minutes — 3.65 days; three nines: 525.6 minutes — 8.76 hours; four nines: 52.56 minutes; five nines: 5.256 minutes. Each added nine divides the downtime by ten — a 1,000× span from two to five. A promise you can price to the minute.',
  },
  {
    kind: 'para',
    text: 'How to drill, in one paragraph: take each engine with a timer and a blank sheet. A Gantt question deserves ninety seconds. Write both orders, both wait lists, both averages, then the savings. The check is always the same: each average turnaround equals the workload’s mean burst plus its average wait. A banker question deserves two minutes. Compute Need first. Then walk the candidates in order, releasing each allocation into Available. Never forget the check: the final Available must equal the system total, the allocation sum plus the opening Available. An EAT question deserves sixty seconds: the two paths, the two products, the sum. A fork count deserves thirty. The law is $2^{k}$, and the children are $2^{k} - 1$. A nines question deserves sixty: the year times the failure fraction, then the conversion. Production, timed, cold: that is the whole method.',
  },
  {
    kind: 'heading',
    text: 'The spaced-repetition week plan',
  },
  {
    kind: 'para',
    text: 'Why a week, and why spaced? Because the book’s own lesson on memory says so. Rehearsal massed into a single evening decays like any un-revisited page — the curve ch.6 never drew but every reader has experienced. Rehearsal spaced across days is re-encoded each time. Each pass is cheaper and more durable than the last. The plan below assigns each day one station-cluster of the book and one production standard. It is deliberately lighter than the self-test ladder. The ladder is the examination. The week is the training. And training that skips rest days is just a longer examination.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Day 1 — the ladder: the one-page ladder cold; ten chapters, ten flagship mechanisms, the ten-station arc from boot to synthesis, said aloud without the page.',
      'Day 2 — the process station: ch.2’s fork/exec/wait and the PCB census; the fork arithmetic re-run: 2⁴ = 16 processes — 15 children plus the 1 original.',
      'Day 3 — the scheduling craft: ch.3’s Gantt traces; the W/X/Y/Z cousin re-priced both ways — 13.5 against 9.5, 16 wait-seconds saved, the gap 4.0.',
      'Day 4 — the memory craft: ch.6’s page-table walk and TLB arithmetic; the EAT cousin re-computed — TLB 20 ns, memory 100 ns, hit 80%, EAT 140 ns.',
      'Day 5 — the file and practice stations: ch.7’s inode reach ladder and journal replay; ch.8’s single tree, /etc and /dev, the permissions arithmetic.',
      'Day 6 — the guard and the doorsteps: ch.9’s access matrix and hypervisor ladder; the migration trio; the five design issues; the nines ladder — 8.76 hours down to 5.256 minutes.',
      'Day 7 — the whole book cold: every census unaided — the 10-of-10, 47-lesson shape; the concept map edge to edge; the quiz keys; the shelf doorstep named.',
    ],
  },
  {
    kind: 'figure',
    caption: 'The spaced-repetition week plan: seven days from the one-page ladder to the whole book cold, each day carrying its station cluster and its pinned numbers — the fork count 2⁴ = 16, the Gantt pair 13.5 against 9.5 with its 16 saved wait-seconds, the 140-ns EAT, the nines ladder from 8.76 hours to 5.256 minutes, and the 10-of-10, 47-lesson shape on day 7.',
    svg: os10RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'Day 7 ends the plan exactly where the book ends: at the doorstep. What lies past it? The shelf’s next stops — and what each does with the manager this book built. That is the review’s final section. It is the book’s final page too.',
  },
]

// ---------------------------------------------------------------------------
// 10R part part-os10R-c.ts
// ---------------------------------------------------------------------------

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
  const colors = ['#2563eb', '#d97706', '#059669', '#7c3aed']
  const seg = (t1: number, t2: number, y: number, label: string, color: string): string => {
    const xa = x0 + t1 * sc
    const w = (t2 - t1) * sc
    return `
<rect x="${xa}" y="${y}" width="${w}" height="32" rx="4" fill="${color}" fill-opacity="0.16" stroke="${color}" stroke-width="1.4"/>
<text x="${xa + w / 2}" y="${y + 20}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b" ${halo}>${label}</text>`
  }
  const under = (t1: number, t2: number, y: number, w: string, ta: string): string => {
    const cx = x0 + ((t1 + t2) / 2) * sc
    return `\n<text x="${cx}" y="${y}" text-anchor="middle" font-size="9.5" fill="#1e293b" ${halo}>${w}</text>\n<text x="${cx}" y="${y + 15}" text-anchor="middle" font-size="9.5" fill="#059669" ${halo}>${ta}</text>`
  }
  const ticks = (y: number, ty: number): string => {
    let t = ''
    for (let v = 0; v <= 30; v += 6) {
      const x = x0 + v * sc
      t += `\n<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 6}" stroke="#059669" stroke-width="1.2"/><text x="${x}" y="${ty}" text-anchor="middle" font-size="9.5" fill="#334155" ${halo}>${v}</text>`
    }
    return t
  }
  let body = ''
  body += `\n<text x="70" y="84" font-size="10.5" font-weight="700" fill="#1e293b" ${halo}>FCFS — order M, N, O, P</text>`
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
  body += `\n<text x="70" y="208" font-size="10.5" font-weight="700" fill="#1e293b" ${halo}>SJF — order O, M, P, N</text>`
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
    ledgerText += `\n<text x="716" y="${130 + i * 24}" font-size="10.5" fill="#1e293b" ${halo}>${ledger[i]}</text>`
  }
  return `<svg viewBox="0 0 1040 456" role="img" aria-label="The Gantt cousin priced both ways on a common zero-to-thirty time axis. The FCFS trace runs M for 6, then N for 12, then O for 3, then P for 9 — waits 0, 6, 18 and 21, turnarounds 6, 18, 21 and 30, average wait 11.25 and average turnaround 18.75. The SJF trace runs O, M, P, N — waits 0, 3, 9 and 18, turnarounds 3, 9, 18 and 30, average wait 7.5 and average turnaround 15. The worked ledger at the right: FCFS waits 0 plus 6 plus 18 plus 21 equals 45, average 11.25; FCFS turnarounds sum 75, average 18.75; SJF waits sum 30, average 7.5; SJF turnarounds sum 60, average 15; saved 45 minus 30 equals 15 wait-seconds; the average gap 11.25 minus 7.5 equals 3.75; and the check — each average turnaround equals its average wait plus the 7.5 mean burst, 18.75 and 15 both closing." ${font}>
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="200" cy="70" r="2"/><circle cx="600" cy="64" r="2"/><circle cx="980" cy="72" r="2"/>
    <circle cx="80" cy="440" r="2"/><circle cx="520" cy="448" r="2"/><circle cx="960" cy="444" r="2"/>
  </g>
  <text x="520" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE GANTT COUSIN, PRICED BOTH WAYS — M 6 · N 12 · O 3 · P 9, all arrive 0</text>
  <text x="520" y="52" text-anchor="middle" font-size="11" fill="#059669" ${halo}>a fresh workload, our own — the method is the pinned W/X/Y/Z census’s, the operands are new</text>${body}
  <rect x="700" y="84" width="316" height="360" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="858" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#334155" ${halo}>THE LEDGER, WORKED</text>${ledgerText}
  <text x="716" y="332" font-size="11" font-weight="700" fill="#7c3aed" ${halo}>saved: 45 − 30 = 15 wait-seconds</text>
  <text x="716" y="356" font-size="11" font-weight="700" fill="#7c3aed" ${halo}>the gap: 11.25 − 7.5 = 3.75</text>
  <text x="716" y="384" font-size="10.5" fill="#1e293b" ${halo}>the check: each avg TA = its</text>
  <text x="716" y="400" font-size="10.5" fill="#1e293b" ${halo}>avg wait + 7.5, the mean burst —</text>
  <text x="716" y="416" font-size="10.5" fill="#1e293b" ${halo}>11.25 + 7.5 = 18.75 · 7.5 + 7.5 = 15</text>
  <text x="375" y="344" text-anchor="middle" font-size="10.5" fill="#059669" ${halo}>the same workload, two orders — the short job first is the whole trick</text>
  <text x="375" y="366" text-anchor="middle" font-size="10.5" fill="#059669" ${halo}>the pinned shape: 13.5 vs 9.5, 16 saved, gap 4.0 — the cousin: 11.25 vs 7.5, 15 saved, gap 3.75</text>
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
    const fill = r.hot ? '#e2e8f0' : '#e2e8f0'
    const stroke = r.hot ? '#7c3aed' : '#2563eb'
    const ink = r.hot ? '#7c3aed' : '#1e293b'
    body += `
<rect x="${bx}" y="${y}" width="${w}" height="30" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${r.hot ? 1.8 : 1.3}"/>
<text x="24" y="${y + 20}" font-size="11" font-weight="700" fill="${ink}" ${halo}>${r.label}</text>
<text x="${bx + w + 12}" y="${y + 20}" font-size="11" font-weight="700" fill="${ink}" ${halo}>${r.value}</text>`
  }
  return `<svg viewBox="0 0 1040 444" role="img" aria-label="The new rung priced on the five-nines ladder, bars log-scaled. Two nines, 99%, gives 5,256 minutes — 3.65 days down per year. Three nines, 99.9%, gives 525.6 minutes — 8.76 hours. The new rung, 99.95%, in orange: 525,600 times 0.0005 equals 262.8 minutes — 4.38 hours, exactly half the three-nines figure. Four nines, 99.99%, gives 52.56 minutes. Five nines, 99.999%, gives 5.256 minutes. The arithmetic strip beneath: the new rung worked as 525,600 times 0.0005 equals 262.8 minutes, converted 262.8 divided by 60 equals 4.38 hours; and the ladder still spans 5,256 divided by 5.256 equals a 1,000-fold difference from two nines to five — each added nine divides the downtime by ten." ${font}>
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="200" cy="70" r="2"/><circle cx="600" cy="64" r="2"/><circle cx="980" cy="72" r="2"/>
    <circle cx="60" cy="424" r="2"/><circle cx="520" cy="432" r="2"/><circle cx="960" cy="428" r="2"/>
  </g>
  <text x="520" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE NINES COUSIN — a new rung priced on the five-nines ladder</text>
  <text x="520" y="52" text-anchor="middle" font-size="11" fill="#059669" ${halo}>525,600 minutes per year · bar lengths log-scaled · the new rung in orange</text>${body}
  <rect x="24" y="364" width="984" height="54" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>
  <text x="516" y="386" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" ${halo}>the new rung worked: 525,600 × 0.0005 = 262.8 minutes → 262.8 ÷ 60 = 4.38 hours down per year</text>
  <text x="516" y="406" text-anchor="middle" font-size="10.5" fill="#059669" ${halo}>exactly half of three nines’ 525.6 minutes — and the ladder still spans 5,256 ÷ 5.256 = 1,000× from two nines to five</text>
  <text x="520" y="436" text-anchor="middle" font-size="10.5" fill="#059669" ${halo}>each added nine divides the downtime by ten — 3.65 days · 8.76 hours · 52.56 minutes · 5.256 minutes</text>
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
    rows += `\n<text x="40" y="${128 + i * 19}" font-size="10" fill="#1e293b" ${halo}>${chapters[i]}</text>`
  }
  return `<svg viewBox="0 0 1040 444" role="img" aria-label="The shelf doorstep: the OS book complete at left — ten chapter chips from chapter 1’s mode bit with 5 seats, chapter 2’s fork and PCB with 5, chapter 3’s Gantt trace with 4, chapter 4’s critical section with 5, chapter 5’s Banker walk with 5, chapter 6’s page walk with 5, chapter 7’s inode ladder with 5, chapter 8’s single tree with 5, chapter 9’s access matrix with 4, chapter 10’s synthesis with 4 — the badge reading 10 of 10 chapters, 47 lessons. Two arrows lead to the named next stops: Distributed Systems, which networks the managers — loosely coupled nodes on a communication network, the migration trio, the five design issues, the distributed file system line; and Cloud Computing, which rents the managers at scale — the IaaS, PaaS and SaaS theory belonging to the Cloud Computing book, declared here and not duplicated. Beneath, the chip: the case studies continue on the Drive — the Linux census of 1991 and the 80386 walks on beside the reader." ${font}>
  <g fill="#94a3b8" opacity="0.3">
    <circle cx="200" cy="68" r="2"/><circle cx="620" cy="62" r="2"/><circle cx="980" cy="70" r="2"/>
    <circle cx="60" cy="428" r="2"/><circle cx="520" cy="436" r="2"/><circle cx="960" cy="432" r="2"/>
  </g>
  <text x="520" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>THE SHELF DOORSTEP — the OS book closed, the next stops named</text>
  <text x="520" y="52" text-anchor="middle" font-size="11" fill="#059669" ${halo}>the manager’s arc ends where the network’s begins</text>
  <rect x="24" y="80" width="310" height="280" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
  <text x="179" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>THE OS BOOK — COMPLETE</text>${rows}
  <rect x="54" y="320" width="250" height="26" rx="10" fill="#94a3b8" fill-opacity="0.45" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="179" y="337" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" ${halo}>10 of 10 · 47 lessons</text>
  <line x1="338" y1="145" x2="592" y2="145" stroke="#d97706" stroke-width="1.6"/>
  <polygon points="600,145 592,140.5 592,149.5" fill="#d97706"/>
  <line x1="338" y1="295" x2="592" y2="295" stroke="#d97706" stroke-width="1.6"/>
  <polygon points="600,295 592,290.5 592,299.5" fill="#d97706"/>
  <rect x="600" y="80" width="416" height="130" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="808" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155" ${halo}>DISTRIBUTED SYSTEMS</text>
  <text x="808" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${halo}>networks the managers</text>
  <text x="808" y="140" text-anchor="middle" font-size="10" fill="#1e293b" ${halo}>loosely coupled nodes on a</text>
  <text x="808" y="156" text-anchor="middle" font-size="10" fill="#1e293b" ${halo}>communication network · the</text>
  <text x="808" y="172" text-anchor="middle" font-size="10" fill="#1e293b" ${halo}>migration trio · the five</text>
  <text x="808" y="188" text-anchor="middle" font-size="10" fill="#1e293b" ${halo}>design issues · the DFS line</text>
  <rect x="600" y="230" width="416" height="130" rx="10" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="808" y="254" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155" ${halo}>CLOUD COMPUTING</text>
  <text x="808" y="270" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706" ${halo}>rents the managers at scale</text>
  <text x="808" y="290" text-anchor="middle" font-size="10" fill="#1e293b" ${halo}>the IaaS/PaaS/SaaS theory</text>
  <text x="808" y="306" text-anchor="middle" font-size="10" fill="#1e293b" ${halo}>belongs to the Cloud</text>
  <text x="808" y="322" text-anchor="middle" font-size="10" fill="#1e293b" ${halo}>Computing book — declared,</text>
  <text x="808" y="338" text-anchor="middle" font-size="10" fill="#1e293b" ${halo}>not duplicated</text>
  <rect x="24" y="380" width="984" height="44" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="516" y="406" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" ${halo}>THE CASE STUDIES CONTINUE ON THE DRIVE — the Linux census (1991, the 80386) walks on beside you</text>
</svg>`
}

export const blocks10Rc: Block[] = [
  {
    kind: 'heading',
    text: 'The shelf doorstep',
  },
  {
    kind: 'para',
    text: 'The OS book closes complete: ten chapters, 47 lessons, one arc — the trap census to the doorsteps, boot to synthesis, the mode bit to the hypervisor. The reader who has walked every station owns the manager of one machine. Look at what you can now do. You can create processes and count them. You can schedule them and price the schedule. You can fence their races. You can declare their deadlocks safe or stuck. You can hand them memory that never runs out. You can name their files so the names outlive them. You can mount those files on one tree. You can guard the whole with a matrix. And when the machine itself must be multiplied, you can stand a hypervisor under it. That was the promise ch.1 made, and the book has now kept it: to explain the manager by building it, mechanism by mechanism, until the reader can produce every piece cold.',
  },
  {
    kind: 'para',
    text: 'Past the door, the shelf continues, and the index names the next stops. Distributed Systems networks the managers: the ground seat 10.3 walked becomes a book of its own. There the loosely coupled nodes, the client-server and peer-to-peer configurations, the migration trio, the five design issues and the distributed file systems are studied for their own sake. The manager of one machine becomes one node among many, and the questions change shape. Not ‘which page do I replace’ but ‘which site holds the page, and what happens when the wire to it breaks’. The definition this book banked stays pinned: a collection of loosely coupled nodes interconnected by a communication network, every node seeing the rest as remote and its own resources as local. That sentence is the first page of the next book, not the last page of this one.',
  },
  {
    kind: 'para',
    text: 'Cloud Computing rents the managers at scale, and the chapters on virtual machines pay off there. The hypervisor ladder of ch.9 is the machinery a cloud is built from. The five-nines arithmetic is the contract a cloud sells by. The renting theory itself — IaaS, PaaS, SaaS, the layers a provider stacks to sell a machine it never hands over — belongs to the Cloud Computing book. This book declares the cross-reference and does not duplicate it. It is the same courtesy the security work extended to the Cybersecurity book next door on the shelf. And the case studies continue on the Drive: the living systems this book’s censuses verified — Linux chief among them, with its 1991 origin and its 80386 first target — walk on beside the reader as they cross the threshold.',
  },
  {
    kind: 'para',
    text: 'So the arc ends, and it ends on purpose rather than exhaustion: the manager’s arc ends where the network’s begins. One machine, fully understood — handed to the many. Do you want more? The reader who wants to know what happens when two of these machines must agree on one file, or ten thousand of them must share one queue, or a continent of them must survive one datacentre’s night, has a shelf waiting with their name on the next spines. The review closes the book. It does not close the subject. Few subjects stay closed — that is what makes them subjects.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE EXAM LEDGER, ONE LAST TIME',
    text: 'The GATE CSE S8 and UGC NET U5 lines this book serves, named one final time: ‘Security: protection, access matrix, program threats, system and network threats, cryptography, user authentication’ and ‘Virtual machines: types and implementations, virtualization’ — ch.9’s ground, plus the hypervisor half of ch.10’s doorstep. This review serves both lines at once. The ladder names every mechanism the syllabus lists, and the self-test ladder below prices the four numerical types the OS section of the paper actually asks — Gantt traces, banker’s tables, fault arithmetic, fork counts. The five-nines ladder and the migration trio serve the distributed boundary the NET paper probes. In five-year-old words: the exam wants you to show the trick, not just nod at it. Produce them, timed, cold.',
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
        explain: 'Here is the pinned completion census. The book closes complete at 10 of 10 chapters and 47 lessons. The ladder runs 5 + 5 + 4 + 5 + 5 + 5 + 5 + 5 + 4 + 4, and the three four-seat chapters are ch.3 (the scheduling craft), ch.9 (the trust work) and ch.10 (the synthesis itself). Option 0 miscounts the chapters — all ten stand complete, and ch.10 contributes its own four seats: 10.1, 10.2, 10.3 and 10.R. Option 1 names ch.1 as four-seat, but ch.1 runs a full five seats, and it drops ch.10 from the list entirely. Option 3 swaps in ch.7, which runs five seats — the file work was never compressed. Option 4 misprices the review seat: 10.R is a taught lesson with its own census, quiz and ladder, so the census banks 47 lessons, not 46.',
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
        explain: 'Here is the pinned craft census. FCFS runs W, X, Y, Z — waits 0, 10, 14 and 30 (each process waits out everything ahead of it), turnarounds 10, 14, 30 and 38, so the waits sum 54 and average 13.5 while the turnarounds sum 92 and average 23. SJF runs X, Z, W, Y — waits 0, 4, 12 and 22, turnarounds 4, 12, 22 and 38, so the waits sum 38 and average 9.5 while the turnarounds sum 76 and average 19. The short order saves 54 − 38 = 16 wait-seconds across the workload, and the average-wait gap is 13.5 − 9.5 = 4.0. Option 0 reverses the winner — with simultaneous arrivals, shortest-job-first is provably optimal for average waiting, and first-come-first-served cannot beat it. Option 2 confuses the invariant: the total burst (38) is order-invariant, but a process’s wait counts the bursts scheduled ahead of it, which the order changes. Option 3 invents a turnaround loss — SJF wins both averages here. Option 4 mis-prices SJF’s waits (Z waits out X’s 4, W waits out 12, Y waits out 22) and halves both the gap and the saving.',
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
        explain: 'Here is the pinned Linux census. Development began in 1991, when Linus Torvalds set out to build a small but self-contained kernel for the 80386 — the first true 32-bit processor in Intel’s range of PC-compatible CPUs — and the first release had no networking and ran only on 80386-compatible Intel processors. Option 1 moves the date, demotes the chip to the 16-bit 80286 and gifts the first release the networking it did not have. Option 3 contradicts the licensing history — the kernel was free software under the GPL, not commercial — and again invents first-release networking. Option 2 gets the origin wrong: the Linux kernel was written from scratch, not inherited from Berkeley, whatever it later borrowed from the wider UNIX tradition. Option 4 is right about 1991 and the 80386 but invents multi-architecture support: the first release was Intel-only. The census is the payoff — the task_struct as the PCB echo, CFS as the scheduling echo, the ext family as the journaling echo: the book’s arc mapped onto the living system.',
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
        explain: 'Here is the pinned ladder, priced on 525,600 minutes a year. Two nines (99%) leaves 5,256 minutes down — 3.65 days; three nines (99.9%) leaves 525.6 minutes — 8.76 hours; four nines (99.99%) leaves 52.56 minutes; five nines (99.999%) leaves 5.256 minutes. The ladder spans a 1,000× difference between two and five nines, because each added nine divides the downtime by ten. Option 0 hands two nines the three-nines figure. Option 1 swaps two nines’ figure into three nines’ mouth. Option 2 gives four nines the five-nines figure. Option 4 gets a near-miss number by taking four nines’ 52.56 minutes as five nines’ own — and its ratio is wrong besides: each rung divides downtime by ten, not by two. Only option 3 prices its rung correctly and places it honestly between its neighbours.',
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
        explain: 'Here is the pinned doorstep census. The OS book is complete, and the shelf continues — Distributed Systems networks the managers (the OSC ch.19 ground seat 10.3 walked: the loosely coupled nodes, the migration trio, the five design issues), and Cloud Computing rents them at scale, with the IaaS/PaaS/SaaS theory belonging to the Cloud Computing book — the cross-reference declared, not duplicated — and the case studies continuing on the Drive; the manager’s arc ends where the network’s begins. Option 0 invents embedded stops the index never named. Option 1 confuses the declared cross-reference: the security theory is a neighbour book’s property, but the doorstep itself names exactly two stops. Option 2 puts a wire book first — Computer Networks is not among the named next stops, and the index’s order is the two systems books. Option 3 keeps the Drive but drops both named books: the case studies are the companion on the journey, not the destination.',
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
            q: 'The one-page cousin. A user presses a key and asks for a document to be shown on screen. Now walk that one request through the book’s ten stations — boot, process, schedule, synchronize, deadlock, memory, file, practice, guard, synthesis — naming at each station the chapter and the flagship mechanism that does the work. Ten stations, ten mechanisms, one journey. Ready? Take them one at a time.',
            solution: [
              'Take station 1, boot — ch.1’s ground: the mode bit splits the world into user and kernel, the trap census counts every door between them, and the keypress arrives as an interrupt — a trap into the manager.',
              'So, station 2, process — ch.2: the display task is forked and execed, fork/exec/wait giving it life. The PCB census records its identity, state and program counter.',
              'Now, station 3, schedule — ch.3: the new PCB joins the ready queue, the Gantt trace prices its wait, and the criteria panel — utilisation, turnaround, waiting, response — decides it is worth running.',
              'Now, station 4, synchronize — ch.4: the task shares the screen buffer with the compositor, and Peterson’s protocol, a semaphore or a monitor fences the race on that critical section.',
              'Now, station 5, deadlock — ch.5: the task holds the frame buffer and wants the scan-out engine. The four conditions are checked, and the Banker walk confirms the grant leaves a safe state.',
              'Now, station 6, memory — ch.6: the document’s page is not resident. The page-table walk translates the address, the TLB arithmetic prices the lookup, and demand paging brings the page in.',
              'Now, station 7, file — ch.7: the document itself is found by the inode reach ladder — directory to inode to block. The journal replay protects the write if the power fails mid-save.',
              'Now, station 8, practice — ch.8: the same walk in Linux’s clothes — the single tree rooted at /, the device node under /dev, the permissions arithmetic on the file’s mode bits.',
              'Now, station 9, guard — ch.9: the access matrix asks whether this domain may read that object. The ring ladder, and the hypervisor ladder if the task runs as a guest, guard the guard itself.',
              'Hence station 10, synthesis — ch.10: the whole journey drawn on one page, the manager managed — and past it the doorsteps, where the same request arrives from another machine.',
            ],
            answer: 'One request, ten stations: the trap (ch.1) admits it, fork/exec/wait (ch.2) embodies it, the Gantt trace (ch.3) schedules it, semaphores or monitors (ch.4) fence its sharing, the four conditions and the Banker walk (ch.5) keep it unstuck, the page walk and the TLB (ch.6) give it memory, the inode ladder and the journal (ch.7) persist it, the single tree and the permissions (ch.8) ground it in practice, the access matrix and the hypervisor ladder (ch.9) guard it — and ch.10 draws the whole as one page.',
          },
          {
            q: 'The completion census, produced cold. State the OS book’s final shape — chapters, lessons, the lesson ladder and its sum. Then name the three four-seat chapters. Say why the census counts the review seat at all. And work the sum aloud.',
            solution: [
              'Take the chapter count first: the book closes complete at 10 of 10 chapters — ch.1 ‘What an Operating System Is’ through ch.10 ‘The Synthesis and the Doorstep’, nothing planned, nothing pending.',
              'So, the lesson ladder as the pin table banks it: 5 + 5 + 4 + 5 + 5 + 5 + 5 + 5 + 4 + 4. Chapters 1 and 2 open at five seats, chapter 3 compresses to four, chapters 4 through 8 run five apiece, and chapters 9 and 10 close at four each.',
              'Now, the sum, run aloud: 5 + 5 = 10; 10 + 4 = 14; 14 + 5 = 19; 19 + 5 = 24; 24 + 5 = 29; 29 + 5 = 34; 34 + 5 = 39; 39 + 4 = 43; 43 + 4 = 47 — forty-seven lessons.',
              'Check the three four-seat chapters: ch.3 (CPU Scheduling), ch.9 (Protection, Security and Virtual Machines) and ch.10 (The Synthesis and the Doorstep) — ch.3 and ch.9 four-seat by design, ch.10 the third, its four seats being 10.1, 10.2, 10.3 and 10.R.',
              'Hence why the review counts: 10.R is a taught lesson with its own census, quiz and self-test ladder — a room, not a hallway — so the census banks 47 lessons, and the last room of the book is the one that completes the count.',
            ],
            answer: '10 of 10 chapters, 47 lessons — 5 + 5 + 4 + 5 + 5 + 5 + 5 + 5 + 4 + 4 = 47; the four-seat chapters are ch.3, ch.9 and ch.10; and the review seat counts because it is a taught lesson in its own right, not a colophon.',
          },
          {
            q: 'The doorstep census, verbatim. Define a distributed system as seat 10.3 pinned it. Name the three node configurations. Then give the three advantages with their named cousins — and say which advantage the five-nines ladder prices.',
            solution: [
              'Take the definition as pinned: a distributed system is a collection of loosely coupled nodes interconnected by a communication network — and from any node’s point of view the rest of the nodes and their resources are remote, while its own resources are local.',
              'So, the node-configuration census: client-server, peer-to-peer, and the hybrid of the two — one node serving, all nodes equal, or the deliberate mix.',
              'Now, the advantages census, three named subsections: resource sharing — files at remote sites, processing in distributed databases, and remote specialised hardware such as a supercomputer or a GPU. Computation speedup — a computation partitioned into subcomputations that run concurrently, with load balancing the named cousin when an overloaded site reroutes requests to lightly loaded ones. And reliability — one site fails and the rest continue, given enough redundancy in both hardware and data.',
              'Check the ladder’s home: the five-nines ladder prices reliability — 525,600 minutes a year, from two nines’ 3.65 days down to five nines’ 5.256 minutes, a 1,000× span.',
              'Hence the doorstep in one line: the manager of one machine becomes one node among many, and the three advantages are the reasons anyone builds it that way. Say them till they stick.',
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
            q: 'The Gantt cousin, priced both ways. A fresh workload — M 6, N 12, O 3, P 9, all arriving at 0 — runs first come first served, then shortest job first. Produce both orders, both wait lists, both turnaround lists and both averages. Then price what SJF saves across the workload and the average-wait gap. Check both turnaround averages against the workload’s mean burst. The solution figure draws both traces with the worked ledger.',
            solution: [
              'Take the workload first: bursts M 6, N 12, O 3, P 9 — total burst 6 + 12 + 3 + 9 = 30, mean burst 30 ÷ 4 = 7.5. That is the number every turnaround average must equal its wait average plus.',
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
            q: 'The Banker’s cousin, walked. A fresh system of three processes and two resource types runs: Alloc Q1 (1,2), Q2 (2,1), Q3 (1,1); Max Q1 (3,4), Q2 (5,3), Q3 (4,3); Available (3,2). Compute the Need matrix. Run the safety walk. State the verdict, with the final Available checked against the system total. Then re-price the system with Available (1,1) and say what changes.',
            solution: [
              'Take the Need matrix — Max minus Alloc, entry by entry: Q1 (3,4) − (1,2) = (2,2); Q2 (5,3) − (2,1) = (3,2); Q3 (4,3) − (1,1) = (3,2).',
              'So, the system total — the figure the walk must end at: the allocations sum to (1 + 2 + 1, 2 + 1 + 1) = (4,4), and the total is the allocation sum plus the opening Available: (4,4) + (3,2) = (7,6).',
              'Now, the safety walk with Available (3,2): Q1’s Need (2,2) fits — 2 ≤ 3 and 2 ≤ 2 — so Q1 may run; when it completes it releases its allocation, and Available becomes (3,2) + (1,2) = (4,4).',
              'Now, continue: Q2’s Need (3,2) fits (4,4), so Q2 runs — Available becomes (4,4) + (2,1) = (6,5); Q3’s Need (3,2) fits (6,5), so Q3 runs — Available becomes (6,5) + (1,1) = (7,6).',
              'Check the verdict: the final Available (7,6) equals the system total (7,6) — every process could complete in some order, so the state is SAFE, with the safe sequence Q1 → Q2 → Q3. The walk closed its loop.',
              'Hence the re-price: with Available (1,1) instead, no Need fits — Q1 needs (2,2), Q2 and Q3 need (3,2), and all exceed (1,1) in the first coordinate — so there is no first candidate and nothing can run: the stuck state, the same shape as the pinned unsafe cousin where Available (0,1) left no runner.',
            ],
            answer: 'Need: Q1 (2,2), Q2 (3,2), Q3 (3,2); the system total is (7,6); the walk Q1 → Q2 → Q3 takes Available (3,2) → (4,4) → (6,5) → (7,6), equalling the total — SAFE; with Available (1,1) no first candidate exists — the stuck state.',
          },
          {
            q: 'The fault-arithmetic cousin. A fresh machine prices its TLB at 15 ns and its memory at 90 ns, with a 90% TLB hit rate. Compute the effective access time — hit path, miss path, both products, the sum — then check it against the pinned cousin (TLB 20 ns, memory 100 ns, hit 80%, EAT 140 ns) and say which change bought what.',
            solution: [
              'Take the method before the numbers. On a hit the cost is one TLB lookup plus one memory access. On a miss the page table is read from memory first, so the cost is one TLB lookup plus two memory accesses.',
              'So, the two paths on this machine: hit 15 + 90 = 105 ns, taken 90% of the time; miss 15 + 2 × 90 = 15 + 180 = 195 ns, taken 10%.',
              'Now, the expectation: EAT = 0.9 × 105 + 0.1 × 195 = 94.5 + 19.5 = 114 ns.',
              'Check against the pinned cousin: there the paths were 20 + 100 = 120 ns and 20 + 200 = 220 ns, so EAT = 0.8 × 120 + 0.2 × 220 = 96 + 44 = 140 ns.',
              'Hence what the changes bought: the lookup got faster (15 against 20), the memory got faster (90 against 100) and the hit rate rose (90% against 80%) — the cousin pays 114 ns against the pin’s 140 ns, a 26-ns saving, and the hit rate is the biggest lever of the three, because on both machines the miss path costs nearly twice the hit path.',
            ],
            answer: 'Hit path 15 + 90 = 105 ns; miss path 15 + 2 × 90 = 195 ns; EAT = 0.9 × 105 + 0.1 × 195 = 94.5 + 19.5 = 114 ns — against the pinned 140 ns, the faster TLB, faster memory and higher hit rate buy 26 ns, with the hit rate the biggest lever.',
          },
          {
            q: 'The nines cousin, priced. A provider’s service level promises 99.95% uptime — a rung the pinned ladder never priced. Work the annual downtime in minutes. Convert it to hours. Place the rung between its neighbours on the ladder. Verify the placement against the pin’s four rungs. The solution figure draws the ladder with the new rung slotted in.',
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
            q: 'The fork-count cousin. A fresh program calls fork() five times in a row — no conditionals, no waiting. Count the processes that exist when the dust settles. Split them into children and original. Check the children count against the number of fork() calls executed. State the general law, check your count against the pinned cousin (four forks, $2^{4} = 16$ processes), and say what the count would be with only two calls.',
            solution: [
              'Take the law first. Every fork() call doubles the population. Each existing process produces one copy of itself, parent and child both continuing from the same point. So after k sequential forks the world holds $2^{k}$ processes.',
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
              'Now, (d) and (e): the process itself crosses — the build job moved to an idle node for load balancing, and the server’s small program shipped to the browser to run. Both are process migration, (d) hiding the move from the user, (e) the explicit variant where the move is the point.',
              'Hence the tell: ask what crosses the wire — bytes, a call, or a whole process; the answer names the migration.',
            ],
            answer: '(a) data migration, whole-file; (b) data migration, partial on demand — the demand-paging cousin; (c) computation migration by RPC; (d) process migration for load balancing; (e) process migration, explicit — the tell: what crosses the wire, bytes, a call or a process.',
          },
          {
            q: 'The shelf doorstep, named. The OS book is complete — 10 of 10 chapters, 47 lessons. State what the doorstep census says the shelf’s next stops are. State what each does with the manager this book built. State where the renting theory lives and where the case studies continue. Then close the book’s arc in one sentence. The solution figure draws the shelf-dependency graph.',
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

// ---------------------------------------------------------------------------
// Lesson 10.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson101: Lesson = {
  id: 'os-manager-on-one-page',
  number: '10.1',
  title: 'The Manager on One Page',
  concepts: [
        'the one-page ladder: ten chapters, each with its flagship mechanism',
    'the arc census: boot to synthesis, ten stations',
    'the Linux case study: 1991, the 80386, the LKM discipline',
    'the echoes: task_struct, the scheduler, the ext journal, the protection masks',
    'the synthesis honesty: the book’s machinery IS the living system’s',
  ],
  objectives: [
        'recite the ten-chapter ladder with its mechanisms',
    'walk one command through every station',
    'narrate the Linux history census',
    'map each book mechanism onto its Linux name',
    'state the payoff of the synthesis',
  ],
  prerequisites: [
        'os-unit-9-completion-review',
    'os-a-linux-boots-the-live-tour',
  ],
  sources: [
        'cs-os-osc10e-ch20',
    'cs-os-osc10e-ch16-18',
  ],
  blocks: [...blocks101a, ...blocks101b, ...blocks101c],
}

// ---------------------------------------------------------------------------
// Lesson 10.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson102: Lesson = {
  id: 'os-craft-census',
  number: '10.2',
  title: 'The Craft Census',
  concepts: [
        'the four GATE numerical types: Gantt traces, banker’s tables, fault arithmetic, fork counts',
    'the Gantt cousin: W/X/Y/Z at 13.5 vs 9.5 average wait',
    'the Banker cousin: the P2 -> P3 -> P1 safe walk and the stuck state',
    'the EAT cousin: 140 ns at the 80-percent hit',
    'the fork cousin: 4 forks, 16 processes, 15 children',
  ],
  objectives: [
        'price the four craft types cold, book closed',
    'walk a fresh Gantt pair both ways and average it',
    'walk a fresh Banker safety walk to its system total',
    'compute an EAT from its two paths and weights',
    'count a process tree from its forks, children and all',
  ],
  prerequisites: [
        'os-manager-on-one-page',
    'os-algorithm-census-gantt',
  ],
  sources: [
        'cs-os-osc10e-ch5-6',
    'cs-os-osc10e-ch16-18',
  ],
  blocks: [...blocks102a, ...blocks102b, ...blocks102c],
}

// ---------------------------------------------------------------------------
// Lesson 10.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson103: Lesson = {
  id: 'os-doorsteps-distributed-cloud',
  number: '10.3',
  title: 'The Doorsteps: Distributed and Cloud',
  concepts: [
        'the definition census: loosely coupled nodes, local against remote',
    'the advantages census: resource sharing, computation speedup, reliability',
    'the transport census: UDP against TCP; the migration trio',
    'the five design issues: failure detection, reconfiguration, recovery, transparency, scalability',
    'the five-nines ladder: 3.65 days to 5.256 minutes, the 1,000x span',
    'the doorsteps: Distributed Systems networks the managers, Cloud Computing rents them',
  ],
  objectives: [
        'define a distributed system and its node configurations',
    'recite the three advantages',
    'choose between UDP and TCP for a given need',
    'name the five design issues',
    'price a nines rung cold',
    'state the two doorsteps',
  ],
  prerequisites: [
        'os-craft-census',
    'os-virtual-machines-manager-managed',
  ],
  sources: [
        'cs-os-osc10e-ch19',
    'cs-os-osc10e-ch20',
  ],
  blocks: [...blocks103a, ...blocks103b, ...blocks103c],
}

// ---------------------------------------------------------------------------
// Lesson 10.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson10R: Lesson = {
  id: 'os-unit-10-book-completion-review',
  number: '10.R',
  title: 'Unit 10 and Book Completion Review',
  concepts: [
        'the unit census: three seats, three engines',
    'the book-completion census: 10 of 10 chapters, 47 lessons',
    'the concept map: the whole arc from trap census to doorstep',
    'the bloodlines recalled: convenience vs efficiency, mechanism vs policy, the illusionist',
    'the self-test ladder across all three seats',
    'the shelf doorstep: Distributed Systems and Cloud Computing next',
  ],
  objectives: [
        'say the unit census and the book census from memory',
    'walk the whole-book concept map edge by edge',
    'price the craft cousins cold',
    'recall the three bloodlines',
    'state the shelf doorsteps',
  ],
  prerequisites: [
        'os-manager-on-one-page',
    'os-craft-census',
    'os-doorsteps-distributed-cloud',
  ],
  sources: [
        'cs-os-osc10e-ch19',
    'cs-os-osc10e-ch20',
  ],
  blocks: [...blocks10Ra, ...blocks10Rb, ...blocks10Rc],
}

// ---------------------------------------------------------------------------
// Chapter 10 export
// ---------------------------------------------------------------------------

export const chapter10: Chapter = {
  number: 10,
  slug: 'the-synthesis-and-the-doorstep',
  title: 'The Synthesis and the Doorstep',
  summary: 'The whole book on one page, told small: the manager is a maker of illusions \u2014 the exclusive machine, endless memory, durable named files \u2014 kept alive over honest hardware. The craft census walks the whole toolkit one last time (processes, scheduling, locks, deadlock, memory, files, the practice pole, protection and virtual machines \u2014 each with its home-first picture: one swing, sand timers, one kitchen, the castle of round walls, the babysitter for computers), and the doorsteps name where the subject walks next \u2014 distributed systems and cloud computing \u2014 many machines pretending, once more, to be one.',
  status: 'complete',
  lessons: [
  lesson101,
  lesson102,
  lesson103,
  lesson10R
  ],
  plannedLessons: [],
}
