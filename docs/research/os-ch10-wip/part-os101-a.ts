import type { Block } from '../../../src/data/library/types'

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
      return `<rect x="24" y="${y}" width="64" height="46" rx="6" fill="${last ? '#ea580c' : '#16a34a'}"/>
  <text x="56" y="${y + 28}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff" ${F}>ch.${c.n}</text>
  <rect x="98" y="${y}" width="448" height="46" rx="6" fill="${last ? '#ffedd5' : '#fef3c7'}" stroke="${last ? '#ea580c' : '#16a34a'}" stroke-width="${last ? 1.8 : 1.2}"/>
  <text x="112" y="${y + 19}" font-size="10" font-weight="600" fill="#0f766e" ${halo} ${F}>${c.title}</text>
  <text x="112" y="${y + 37}" font-size="10.5" font-weight="600" fill="#166534" ${halo} ${F}>${c.mech}</text>
  <rect x="558" y="${y}" width="178" height="46" rx="6" fill="#ffedd5" stroke="#d97706" stroke-width="1.4"/>
  <text x="647" y="${y + 18}" text-anchor="middle" font-size="8.5" font-weight="600" fill="#d97706" ${F}>arc station</text>
  <text x="647" y="${y + 36}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706" ${F}>${c.station}</text>`
    })
    .join('\n  ')
  return `<svg viewBox="0 0 760 660" role="img" aria-label="The one-page ladder: ten rungs, one per chapter, each with its flagship mechanism and its arc station. Chapter 1, What an Operating System Is — the mode bit and the trap census — at station boot. Chapter 2, Processes and Threads — fork, exec, wait and the PCB census — at station process. Chapter 3, CPU Scheduling — the Gantt trace and the criteria panel — at station schedule. Chapter 4, Synchronization — Peterson, semaphores and monitors — at station synchronize. Chapter 5, Deadlocks — the four conditions and the Banker walk — at station deadlock. Chapter 6, Memory Management — the page-table walk and the TLB arithmetic — at station memory. Chapter 7, File Systems and I/O — the inode reach ladder and the journal replay — at station file. Chapter 8, The Linux Practice Pole — the single tree and the permissions arithmetic — at station practice. Chapter 9, Protection, Security and Virtual Machines — the access matrix and the hypervisor ladder — at station guard. Chapter 10, The Synthesis and the Doorstep — the synthesis itself, highlighted — at station synthesis. The bottom band states the census: ten chapters, ten flagship mechanisms, ten arc stations." xmlns="http://www.w3.org/2000/svg">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE ONE-PAGE LADDER — TEN CHAPTERS, TEN FLAGSHIP MECHANISMS</text>

  <!-- the spine the rungs hang on -->
  <line x1="56" y1="48" x2="56" y2="544" stroke="#fcd34d" stroke-width="2"/>
  ${rows}

  <!-- the census band -->
  <rect x="24" y="560" width="712" height="76" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  <text x="380" y="584" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ea580c" ${halo} ${F}>THE CENSUS — ten chapters · ten flagship mechanisms · ten arc stations</text>
  <text x="380" y="606" text-anchor="middle" font-size="10" fill="#166534" ${F}>the order is the arc itself: boot → process → schedule → synchronize → deadlock →</text>
  <text x="380" y="624" text-anchor="middle" font-size="10" fill="#166534" ${F}>memory → file → practice → guard → synthesis — ten stations, one machine, one page</text>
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
    return `<rect x="${x}" y="${y}" width="128" height="92" rx="8" fill="${last ? '#ffedd5' : '#fef3c7'}" stroke="${last ? '#ea580c' : '#16a34a'}" stroke-width="${last ? 1.8 : 1.2}"/>
  <text x="${x + 10}" y="${y + 19}" font-size="11" font-weight="700" fill="${last ? '#ea580c' : '#0f766e'}" ${halo} ${F}>${head}</text>
  <text x="${x + 118}" y="${y + 19}" text-anchor="end" font-size="9" font-weight="600" fill="#d97706" ${F}>${s.ch}</text>
  <text x="${x + 10}" y="${y + 40}" font-size="9" fill="#166534" ${halo} ${F}>${s.lines[0]}</text>
  <text x="${x + 10}" y="${y + 54}" font-size="9" fill="#166534" ${halo} ${F}>${s.lines[1]}</text>
  <text x="${x + 10}" y="${y + 68}" font-size="9" fill="#166534" ${halo} ${F}>${s.lines[2]}</text>`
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
  <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#0d9488" ${F}>THE ARC WALK — ONE COMMAND, TEN STATIONS, KEYSTROKE TO DISK</text>

  <!-- the command being walked -->
  <rect x="24" y="34" width="712" height="32" rx="8" fill="#fef3c7" stroke="#0d9488" stroke-width="1.4"/>
  <text x="380" y="55" text-anchor="middle" font-size="10.5" font-weight="600" fill="#166534" ${F}>the command: note add "close the till" — one line must travel from the keyboard to the ledger on disk</text>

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
  <rect x="24" y="360" width="712" height="76" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>
  <text x="380" y="384" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ea580c" ${halo} ${F}>TEN STATIONS, ONE ARC — THE PINNED CENSUS</text>
  <text x="380" y="406" text-anchor="middle" font-size="10.5" fill="#166534" ${F}>boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis</text>
  <text x="380" y="424" text-anchor="middle" font-size="10" fill="#166534" ${F}>from the machine’s first tap to the manager managed — one command crossed every station</text>
</svg>`
}

export const blocks101a: Block[] = [
  { kind: 'heading', text: 'Nine Chapters, One Machine' },
  {
    kind: 'para',
    text: 'Nine chapters ago, the manager was a rumour. You pressed a power button; a screen lit; a prompt appeared — and somewhere between the button and the prompt a machine had been invented on your behalf. Since then this book has taken that machine apart in public, one station at a time. Chapter 1 pried open the mode bit and counted the traps. Chapter 2 taught processes to be born with fork(), dressed with exec() and reaped with wait(). Chapter 3 raced them across a Gantt trace and read the verdict off the criteria panel. Chapter 4 locked them with Peterson, semaphores and monitors. Chapter 5 named the four conditions and walked the Banker through his tables. Chapter 6 paged memory through the page-table walk and priced the TLB. Chapter 7 climbed the inode reach ladder and replayed the journal. Chapter 8 walked the single tree and did the permissions arithmetic. Chapter 9 drew the access matrix and stacked the hypervisor ladder. That was the dismantling; this chapter is the reassembly.',
  },
  {
    kind: 'para',
    text: 'This is the tenth and final chapter, and it has exactly one job: assembly. A final chapter can fail in two familiar ways — it can pad forward into material nobody needed, or it can wave vaguely at the past in a victory lap. This one does neither. The method is strict. First, take the nine machines the book built and bolt them together on one page, so the whole book can be seen in a single glance. Second, walk one command through the whole assembly — from keystroke to disk — so the machine is seen working, not posed. Third, prove the assembly is not a classroom mock-up: every mechanism this book built runs in production, this minute, inside a system you can install yourself. That proof is the Linux case study, and it is the spine of this lesson.',
  },
  {
    kind: 'para',
    text: 'The unit divides its labour three ways, and knowing the split helps you read this page. Lesson 10.1 — this lesson — assembles the machine: the one-page ladder, the arc walk, and the living-system mapping. Lesson 10.2 reprices the craft: the four numerical engines the examination loves — the Gantt trace, the Banker walk, the fault arithmetic, the fork counting — come back on fresh numbers, cold, under exam conditions. Lesson 10.3 opens the doorsteps: the manager meets the network, and the shelf continues into Distributed Systems and Cloud Computing. This lesson hands the baton to 10.2 at its close; the doorsteps remain 10.3’s to open. Nothing in the next three lessons will be new machinery — the machinery is finished; what remains is seeing it whole, pricing it cold, and pointing it at the world.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What a synthesis chapter owes you',
    text: 'A synthesis chapter owes you three things, and this one signs for all three. First, a MAP — one page you can hold in your head in the examination hall, where every chapter is a station and every station has a name. Second, PROOF OF COHERENCE — evidence that the nine stations were never nine machines but one machine revealed nine times. Third, A DOORSTEP — an honest statement of what this book does not cover, and which book on the shelf picks it up. A chapter that claims to synthesise but gives you none of the three has merely repeated itself with feeling.',
  },
  { kind: 'heading', text: 'The One-Page Ladder' },
  {
    kind: 'para',
    text: 'Every chapter of this book carried one flagship mechanism — the single engine that, if the chapter were taken from you tomorrow, you could still name in a breath. That was a discipline, not an accident: each chapter installed exactly one load-bearing beam, and everything else in the chapter — the definitions, the illustrations, the census tables — hung from that beam. So the ladder writes itself. Take the ten chapters in book order; write beside each its flagship mechanism; the whole book stands on one page. And because the chapter order turns out to be the machine’s own working order, the arc’s station stands beside each rung as well. That coincidence — pedagogy matching machinery — is the first quiet payoff of the synthesis, and the rest of the lesson stands on it.',
  },
  {
    kind: 'para',
    text: 'A word of honesty about the choice, because a census that names one flagship per chapter could be read as erasing the rest. Each chapter built more than one mechanism — chapter 4 built three lock families, chapter 7 built both the naming and the durability machinery — and the flagship is the one the census pinned: the beam the examination and the rest of the book lean on hardest. Naming Peterson does not delete the test-and-set; naming the journal does not delete the disk arm. The ladder is a recall device, not an inventory: it guarantees that the biggest thing in each chapter is never more than one breath away.',
  },
  {
    kind: 'figure',
    caption: 'The one-page ladder. Ten rungs in book order, each with its flagship mechanism and its arc station: ch.1 the mode bit and the trap census (boot); ch.2 fork/exec/wait and the PCB census (process); ch.3 the Gantt trace and the criteria panel (schedule); ch.4 Peterson/semaphores/monitors (synchronize); ch.5 the four conditions and the Banker walk (deadlock); ch.6 the page-table walk and the TLB arithmetic (memory); ch.7 the inode reach ladder and the journal replay (file); ch.8 the single tree and the permissions arithmetic (practice); ch.9 the access matrix and the hypervisor ladder (guard); ch.10 — highlighted — the synthesis itself (synthesis). The band beneath states the census: ten chapters, ten flagship mechanisms, ten arc stations.',
    svg: os101LadderSvg(),
  },
  {
    kind: 'para',
    text: 'Read the ladder as a spine, not a list, because each rung assumes the rung above it. There is nothing to protect until the mode bit exists — so ch.1 comes first and protection is a latecomer at ch.9. There is nothing to schedule until processes exist — ch.2 before ch.3 — and nothing to deadlock until processes hold locks — ch.4 before ch.5. Paging presumes processes to own the pages; files presume memory to cache their blocks in; the single tree and its permission bits presume files to arrange; the access matrix and the hypervisor presume objects and processes to relate. The order is logical necessity first and authorial chronology second.',
  },
  {
    kind: 'para',
    text: 'And the ladder reads in both directions. Downward it is construction: each station adds one capability to the machine beneath it. Upward it is justification: ask why the guard exists and the answer lives two rungs down — processes and objects to relate; ask why files journal and the answer lives a rung down — durable names need crash-safe writes; ask why processes exist at all and the answer lives at the bottom — the mode bit needs something to contain. A syllabus you can only read downward is a list; a syllabus that survives being read upward is a machine. Hold both readings — the examination tests both.',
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
      'Take the first rung and say it whole: ch.1, What an Operating System Is — the mode bit and the trap census — station boot. The machine comes up privileged, counts its traps, and drops the ladder behind it so nothing unprivileged can climb back up.',
      'So, rung two: ch.2, Processes and Threads — fork/exec/wait and the PCB census — station process. Birth with fork(), a change of clothes with exec(), and a reaping with wait(), with a control block holding the whole story.',
      'Now, rung three: ch.3, CPU Scheduling — the Gantt trace and the criteria panel — station schedule. The trace draws where the time went; the panel judges it — waiting time, turnaround time, response time.',
      'Now, rungs four and five together: ch.4, Synchronization — Peterson/semaphores/monitors — station synchronize; ch.5, Deadlocks — the four conditions and the Banker walk — station deadlock. First the lock, then the disease the lock can catch, then the physician who walks the tables.',
      'Check rungs six and seven: ch.6, Memory Management — the page-table walk and the TLB arithmetic — station memory; ch.7, File Systems and I/O — the inode reach ladder and the journal replay — station file. An address becomes a page, a page becomes a block, a block becomes a file — and the journal makes the file survive the crash.',
      'Hence the last three rungs: ch.8, The Linux Practice Pole — the single tree and the permissions arithmetic — station practice; ch.9, Protection, Security and Virtual Machines — the access matrix and the hypervisor ladder — station guard; ch.10, The Synthesis and the Doorstep — the synthesis itself — station synthesis. Said aloud, the ladder is the arc, and the arc is the book.',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the syllabus on one page',
    text: 'The examination ledger for this book names two live lines: "Security: protection, access matrix, program threats, system and network threats, cryptography, user authentication", and "Virtual machines: types and implementations, virtualization". This lesson serves both from inside the ladder — the guard station is the protection-and-access-matrix ground, and the hypervisor ladder is the virtual-machines ground; you crossed both in chapter 9, and the ladder keeps both reachable in one glance. The larger service is the whole rung set: an operating-systems paper can only ask about stations of this ladder, so the ladder is the syllabus on one page. Revision from here on is walking the ladder, not paging the book.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'synthesis', def: 'the assembly a final chapter performs — the previously built parts re-presented as one machine, delivering a map, a proof of coherence, and a doorstep.' },
      { term: 'flagship mechanism', def: 'the one load-bearing engine each chapter of this book installed — the mode bit, the PCB census, the Gantt trace, and so on — nameable in a breath.' },
      { term: 'the one-page ladder', def: 'the ten chapters in book order, each with its flagship mechanism and arc station beside it — the whole book on one page.' },
      { term: 'the arc', def: 'the machine’s own working order — ten stations: boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis.' },
      { term: 'echo', def: 'the case-study relation: a mechanism this book built appearing in a living system under a different name — the PCB echoing as the process descriptor task_struct.' },
      { term: 'case study', def: 'a complete, real system taken as the examination ground for concepts — here Linux, mapped station by station onto this book’s arc.' },
    ],
  },
  { kind: 'heading', text: 'The Arc Walked' },
  {
    kind: 'para',
    text: 'The ladder gives you the machine in book order; the arc gives you the machine in working order — and the census is pinned: TEN stations, boot → process → schedule → synchronize → deadlock → memory → file → practice → guard → synthesis, from the machine’s first tap to the manager managed. The two orders coincide, and that coincidence is the deepest structural fact this book has to teach. The chapter order that made pedagogical sense — each engine introduced exactly when it had something to work on — is the station order the machine itself follows when it comes alive and when it serves a command. The arc is not a metaphor laid over the book after the fact; it is the book’s own spine, walked instead of built.',
  },
  {
    kind: 'para',
    text: 'To make the arc breathe, walk one command through it, all the way, keystroke to disk. Keep our small transaction shop: a terminal by the till, a ledger the shop cannot afford to lose, and an operator who types one line at the prompt — note add "close the till" — and presses Enter. That single, unremarkable line will cross every station of the arc: the boot that made the prompt possible, the fork and exec that turned the keystroke into a process, the scheduler’s segment on the trace, the mutex on the ledger, the ordering discipline that keeps the locks safe, the pages that carry the code, the inode and journal that make the write durable, the tree and permission bits that admit it, the matrix row that bounds it — and, at the end, this page, the synthesis that names the whole walk.',
  },
  {
    kind: 'para',
    text: 'Treat the arc as an ownership map rather than a pipeline diagram. Every mechanism the walk touches belongs to exactly one station — the chapter that installed it — and the arc’s order says who owns what: the trap is boot’s, the control block is process’s, the trace is schedule’s, the mutex is synchronize’s, the four conditions are deadlock’s, the page walk is memory’s, the inode and journal are file’s, the tree and the permission bits are practice’s, the matrix row is guard’s, and the naming of the whole walk is synthesis’s. Ownership is what lets ten stations cover one command without gaps: if a mechanism is working, some station owns it; if no station owns it, the machine is not doing it.',
  },
  {
    kind: 'figure',
    caption: 'The arc walk. One command — note add "close the till" — travels the ten stations. Boot: firmware hands off, the kernel rises in kernel mode, the shell appears. Process: the shell forks a child, the child execs the note tool, a PCB is allocated. Schedule: the scheduler queues the child and the Gantt trace gains a segment. Synchronize: the child takes the ledger’s mutex before the append. Deadlock: lock ordering refuses the circular wait — the four conditions never close. Memory: demand paging pulls the tool’s pages in and the TLB shortens every walk. File: the append reaches the inode and the journal takes the transaction first. Practice: the single tree resolves the path and the permission bits admit the operator. Guard: the child’s domain — uid plus open files — is its row of the matrix. Synthesis: the line lands on disk — the manager managed. The closing band prints the pinned arc census.',
    svg: os101ArcWalkSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the first half. The prompt the operator types at exists because station one finished its work long ago: the firmware handed off, the kernel came up with the mode bit on the manager’s side, the daemons started, and the shell appeared. The keystroke itself is station one’s census in miniature — every key press is an interrupt, a trap across the mode boundary, one more crossing of the guarded path. At station two the shell forks a child, the child execs the note tool, and a PCB — identity, state, bookkeeping — is allocated to hold the story. At station three the scheduler accepts the child into the run queue and the Gantt trace gains one more segment, a segment the criteria panel will later judge. At station four the child takes the ledger’s mutex before appending — the semaphore’s discipline, the monitor’s house. At station five that discipline pays its quiet rent: because the locks are always taken in a fixed order, the circular-wait condition never closes, and the four conditions that constitute a deadlock never all hold at once.',
  },
]
