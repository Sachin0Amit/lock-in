import type { Block } from '../../../src/data/library/types'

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
<rect x="${x}" y="${y}" width="${w}" height="62" rx="8" fill="#fef3c7" stroke="${teal ? '#0d9488' : '#16a34a'}" stroke-width="1.3"/>
<text x="${x + w / 2}" y="${y + 19}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${teal ? '#0f766e' : '#166534'}" ${halo}>${title}</text>
<text x="${x + w / 2}" y="${y + 37}" text-anchor="middle" font-size="10" fill="#166534" ${halo}>${l1}</text>
<text x="${x + w / 2}" y="${y + 52}" text-anchor="middle" font-size="10" fill="#166534" ${halo}>${l2}</text>`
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
<rect x="${x}" y="352" width="238" height="74" rx="9" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/>
<text x="${x + 119}" y="372" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534" ${halo}>${illusions[i].t}</text>
<text x="${x + 119}" y="390" text-anchor="middle" font-size="10" fill="#166534" ${halo}>${illusions[i].l1}</text>
<text x="${x + 119}" y="405" text-anchor="middle" font-size="10" fill="#166534" ${halo}>${illusions[i].l2}</text>`
  }
  return `<svg viewBox="0 0 1040 470" role="img" aria-label="The bloodlines recalled, in three bands. Band one: bloodline 1, convenience against efficiency — chapter 1’s two products; convenience is a machine of your own, clean abstractions, named files, one keystroke at a time; efficiency is multiplexing the real machine, the CPU, memory and devices kept always busy. Band two: bloodline 2, mechanism against policy, the split through every chapter — the mechanisms the semaphore, the page table, the inode, the access matrix, the fixed machinery; the policies whom to wake, which page to replace, whom to admit, which rights to grant. Band three: bloodline 3, the manager as illusionist — four manufactured illusions: the machine of your own from chapter 2’s processes and chapter 9’s virtual machines; endless memory from chapter 6’s page walk and TLB arithmetic; permanent named files from chapter 7’s inode and chapter 8’s single tree; the guarded guard from chapter 9’s matrix, the rings and the hypervisor ladder." ${font}>
  <g fill="#5eead4" opacity="0.3">
    <circle cx="200" cy="68" r="2"/><circle cx="600" cy="62" r="2"/><circle cx="960" cy="70" r="2"/>
    <circle cx="80" cy="448" r="2"/><circle cx="520" cy="456" r="2"/><circle cx="980" cy="452" r="2"/>
  </g>
  <text x="520" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>THE BLOODLINES RECALLED — three lines running through all ten chapters</text>
  <text x="520" y="54" text-anchor="middle" font-size="11" fill="#0d9488" ${halo}>what ch.1 promised, the nine chapters after it kept paying — and the review now collects</text>
  <rect x="24" y="76" width="984" height="108" rx="10" fill="#ffedd5" stroke="#16a34a" stroke-width="1.4"/>
  <text x="44" y="98" font-size="11.5" font-weight="700" fill="#0f766e" ${halo}>BLOODLINE 1 · CONVENIENCE against EFFICIENCY — ch.1’s two products</text>
  ${panel(44, 108, 450, 'CONVENIENCE — the product sold', 'a machine of your own: clean abstractions,', 'named files, one keystroke at a time', false)}
  ${panel(538, 108, 450, 'EFFICIENCY — the product paid for', 'multiplexing the real machine: the CPU,', 'memory and devices kept always busy', true)}
  <rect x="24" y="196" width="984" height="108" rx="10" fill="#ffedd5" stroke="#16a34a" stroke-width="1.4"/>
  <text x="44" y="218" font-size="11.5" font-weight="700" fill="#0f766e" ${halo}>BLOODLINE 2 · MECHANISM against POLICY — the split through every chapter</text>
  ${panel(44, 228, 450, 'THE MECHANISMS — what the book built', 'the semaphore · the page table · the inode ·', 'the access matrix — the fixed machinery', false)}
  ${panel(538, 228, 450, 'THE POLICIES — what the book decided', 'whom to wake · which page to replace ·', 'whom to admit · which rights to grant', true)}
  <rect x="24" y="316" width="984" height="118" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/>
  <text x="44" y="338" font-size="11.5" font-weight="700" fill="#0f766e" ${halo}>BLOODLINE 3 · THE MANAGER AS ILLUSIONIST — every illusion the book manufactured</text>${illusionCards}
  <text x="520" y="456" text-anchor="middle" font-size="10.5" fill="#0d9488" ${halo}>convenience sells the illusion, efficiency pays for it · the mechanism builds, the policy decides · the guard, in the end, guards the guard</text>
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
<rect x="${x}" y="80" width="134" height="310" rx="10" fill="${hot ? '#ffedd5' : '#fef3c7'}" stroke="${hot ? '#ea580c' : '#16a34a'}" stroke-width="${hot ? 1.8 : 1.3}"/>
<rect x="${x}" y="80" width="134" height="30" rx="10" fill="${hot ? '#ea580c' : '#0f766e'}"/>
<rect x="${x}" y="96" width="134" height="14" fill="${hot ? '#ea580c' : '#0f766e'}"/>
<text x="${x + 67}" y="100" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">${d.n}</text>
<text x="${x + 67}" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#166534" ${halo}>${d.t}</text>`
    for (let j = 0; j < d.l.length; j++) {
      cards += `\n<text x="${x + 67}" y="${156 + j * 16}" text-anchor="middle" font-size="9.5" fill="#166534" ${halo}>${d.l[j]}</text>`
    }
  }
  return `<svg viewBox="0 0 1040 480" role="img" aria-label="The spaced-repetition week plan: seven day cards. Day 1, the ladder — the one-page ladder cold, ten chapters with flagship mechanisms, the ten-station arc from boot to synthesis said aloud unaided. Day 2, the process station — chapter 2’s fork, exec, wait and the PCB census, the fork arithmetic 2 to the fourth equals 16 processes, 15 children plus the original. Day 3, the scheduling craft — chapter 3’s Gantt traces, the W X Y Z cousin priced both ways, 13.5 against 9.5, SJF saving 16 wait-seconds. Day 4, the memory craft — chapter 6’s page walk and TLB arithmetic, TLB 20 nanoseconds, memory 100, hit rate 80 percent, EAT 140 nanoseconds. Day 5, the file and practice stations — chapter 7’s inode ladder and journal replay, chapter 8’s single tree, /etc and /dev, the permissions arithmetic. Day 6, the guard and the doorsteps — chapter 9’s access matrix and hypervisor ladder, the migration trio, the five design issues, the nines ladder 8.76 hours down to 5.256 minutes. Day 7, the whole book cold — every census, the 10-of-10, 47-lesson shape, the concept map edge to edge, the quiz keys, the shelf doorstep." ${font}>
  <g fill="#5eead4" opacity="0.3">
    <circle cx="200" cy="68" r="2"/><circle cx="600" cy="62" r="2"/><circle cx="960" cy="70" r="2"/>
    <circle cx="80" cy="462" r="2"/><circle cx="520" cy="468" r="2"/><circle cx="980" cy="464" r="2"/>
  </g>
  <text x="520" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="#166534" ${halo}>THE SPACED-REPETITION WEEK PLAN — seven days from the ladder to the whole book cold</text>
  <text x="520" y="54" text-anchor="middle" font-size="11" fill="#0d9488" ${halo}>each day rehearses PRODUCTION: draw the trace, fill the table, run the arithmetic — never recognition</text>${cards}
  <text x="520" y="414" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534" ${halo}>the pinned numbers reappear every day: 2⁴ = 16 · 13.5 vs 9.5 · 16 wait-seconds · EAT 140 ns · 525.6 min → 5.256 min · 47 lessons</text>
  <text x="520" y="436" text-anchor="middle" font-size="10.5" fill="#0d9488" ${halo}>day 7 is the book-completion rehearsal — the whole arc from boot to doorstep, unaided; then rest, and the shelf’s next stop</text>
</svg>`
}

export const blocks10Rb: Block[] = [
  {
    kind: 'para',
    text: 'Resume the walk at node 7. Edge 7 runs the page walk → the inode’s single tree: ch.7’s inodes are names mounted, and ch.8 mounts them all on one tree — the single hierarchy rooted at /, with /etc holding the configuration files and /dev holding the devices, every file reachable by one path and every path priced by the permissions arithmetic. Edge 8 runs the single tree → the access matrix: once every object in the machine hangs from one tree, the natural question is who may touch which object — and ch.9’s access matrix is that question made into a table, the tree’s objects becoming the matrix’s columns and the tree’s users its rows, the permissions arithmetic of ch.8 now one cell among a census.',
  },
  {
    kind: 'para',
    text: 'Edge 9 runs the access matrix → the hypervisor: the matrix’s domains are processes, but a domain can be a whole machine — ch.9’s second half generalises the guard until it guards itself, the hypervisor ladder standing under entire operating systems the way the kernel stands under processes. Edge 10 runs the hypervisor → the one page: ch.10’s whole contribution — all nine chapters drawn as a single working machine, the manager managed. Edge 11 runs the one page → the doorsteps: the page is one machine, and the world is many; the networked and rented territories beyond the book are where the manager becomes one node among others. Twelve nodes, eleven edges, one book: the map is complete, and the reader should now be able to draw it cold.',
  },
  {
    kind: 'para',
    text: 'A word on how to use the map, because it is the review’s most portable possession. Draw it as a single line of twelve boxes with arrows between; label each box with the mechanism and the chapter that built it; then, for each arrow, say the reason aloud in one sentence — ‘creation is privileged’, ‘children need scheduling’, ‘scheduled processes share’, ‘badly-ordered waits circle’, ‘resources include memory’, ‘pages can be file-backed’, ‘names mount on one tree’, ‘objects need owners’, ‘the guard guards itself’, ‘the machine multiplies’, ‘one machine becomes many’. Eleven reasons, eleven sentences, the whole book in a breath. The self-test ladder at the end of this lesson asks for exactly this production.',
  },
  {
    kind: 'heading',
    text: 'The bloodlines recalled',
  },
  {
    kind: 'para',
    text: 'Beneath the map run three bloodlines — arguments that never belong to a single chapter because they run through all of them. The first is the oldest: convenience against efficiency, the two products ch.1 said the manager sells. Convenience is the illusion of a machine of your own — a clean interface, named files, a keystroke answered as if the hardware cared about you personally. Efficiency is the bookkeeping underneath — multiplexing the real CPU across processes, the real memory across address spaces, the real devices across users, so that nothing expensive ever idles. Every chapter in the book struck this bargain again: the reader has priced it in the Gantt trace (whose criteria are convenience and efficiency fighting over one CPU), in virtual memory (which grants a convenient endless address space precisely because it efficiently shares physical pages), and in the file system (which gives every user the convenience of permanent names by efficiently packing blocks on a shared disk).',
  },
  {
    kind: 'para',
    text: 'The second bloodline is the split that kept the bargain honest: mechanism against policy. The book built mechanisms — the semaphore, the page table, the inode, the access matrix — and each time it left the decision deliberately open: whom to wake, which page to replace, whom to admit, which rights to grant. Ch.3’s criteria panel is the split made explicit: the Gantt trace is mechanism, a thing the manager runs; which process to run next is policy, a choice the criteria only price. The split matters because it is what makes the book’s machinery reusable — a scheduler that hid its policy inside its mechanism would have to be rewritten for every workload, and a protection system that hid its rights inside its matrix could never be re-delegated. The migration trio at the doorstep inherits the split exactly: moving bytes, calls or processes is mechanism; deciding which to move is policy.',
  },
  {
    kind: 'para',
    text: 'The third bloodline is the manager as illusionist — the census of illusions this book manufactured. Four, and the reader should be able to name all four with their chapters. The machine of your own: ch.2’s processes give every program its own apparent computer, and ch.9’s virtual machines run the same illusion one scale up — a whole operating system per customer. Endless memory: ch.6’s page walk lets a process believe in an address space the machine never built, backed by the TLB arithmetic that keeps the belief cheap. Permanent named files: ch.7’s inode decouples a file’s name and identity from any process’s lifetime — the name outlives the program that created it — and ch.8’s single tree mounts every such name on one hierarchy. And the guarded guard: ch.9’s matrix, ring ladder and hypervisor, the protection system that protects the protection system. Convenience sold all four; efficiency paid for them; the mechanism built them; the policy priced them.',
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
    text: 'Every illusion in this book honours a contract with three clauses. It must be cheap — the illusion may cost no more than the multiplexing it hides, or efficiency revokes it. It must be honest — the illusion can break (a fork fails, a page faults, a file system fills), but it must never lie when it breaks; the fault is the truth arriving on schedule. And it must be guarded — the guard is itself a mechanism, so it sits inside the matrix it administers: the ring ladder guards the kernel, the hypervisor guards the kernels, and nothing guards itself for free. Ten chapters, one contract, honoured at every station of the arc.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'the one-page ladder', def: 'the ten-chapter census of 10.1: each chapter named with its flagship mechanism, beside the ten-station arc from boot to synthesis — the mode bit, the PCB census, the Gantt trace, the semaphore, the four conditions, the page walk, the inode ladder, the single tree, the access matrix, the synthesis itself.' },
      { term: 'the craft census', def: 'the book’s four numerical engines repriced cold on fresh cousin numbers: the Gantt trace, the banker’s table, the fault arithmetic, the fork count — the engines the GATE CSE paper actually asks.' },
      { term: 'the migration trio', def: 'the distributed operating system’s three levers: data migration (bytes cross the wire), computation migration (a call crosses), process migration (a whole process crosses) — alone or in combination.' },
      { term: 'the five design issues', def: 'the census a distributed system’s designers must answer: failure detection, reconfiguration, recovery from failure, transparency (the distributed system should look like a conventional centralized one) and scalability.' },
      { term: 'the five-nines ladder', def: 'availability priced on 525,600 minutes per year: 99% is 3.65 days down, 99.9% is 8.76 hours, 99.99% is 52.56 minutes, 99.999% is 5.256 minutes — a 1,000× span from two nines to five.' },
      { term: 'mechanism versus policy', def: 'the book’s standing split: the fixed machinery a chapter builds (the semaphore, the page table, the inode, the access matrix) against the decision it deliberately leaves open (whom to wake, which page to replace, whom to admit, which rights to grant).' },
      { term: 'the book-completion census', def: 'the final shape: 10 of 10 chapters, 47 lessons — 5+5+4+5+5+5+5+5+4+4 — with ch.3, ch.9 and ch.10 the three four-seat chapters.' },
      { term: 'spaced repetition', def: 'the week-plan discipline: rehearse each station-cluster on its own day, production over recognition, ending with the whole book cold on day 7.' },
    ],
  },
  {
    kind: 'heading',
    text: 'The self-test ladder — the censuses recalled cold',
  },
  {
    kind: 'para',
    text: 'The ladder at this lesson’s end is the review’s second engine: eleven exercises across three levels, spanning all three seats of the unit. The numbers they rehearse are the census numbers, restated here once so that any solution can be checked against the pin. The scheduling cousin first — workload W 10, X 4, Y 16, Z 8, all arriving at 0. First come first served, order W, X, Y, Z: waits 0, 10, 14 and 30, turnarounds 10, 14, 30 and 38 — average wait 13.5, average turnaround 23. Shortest job first, order X, Z, W, Y: waits 0, 4, 12 and 22, turnarounds 4, 12, 22 and 38 — average wait 9.5, average turnaround 19. The short order saves 16 wait-seconds across the workload, and the average-wait gap is 4.0.',
  },
  {
    kind: 'para',
    text: 'The banker’s cousin: three processes, two resource types — Alloc P1 (0,1), P2 (2,0), P3 (3,3); Max P1 (7,5), P2 (3,2), P3 (4,4); Need P1 (7,4), P2 (1,2), P3 (1,1); Available (3,3). The safety walk runs P2 → P3 → P1: after P2 completes the available rises to (5,3), after P3 to (8,6), after P1 to (8,7) — the system total, (3,3) + (5,4), every process able to finish: SAFE. The unsafe cousin — Available (0,1) — leaves no first candidate: no Need fits, nothing can run, the stuck state. The fault arithmetic: TLB 20 ns, memory 100 ns, hit rate 80% — the hit path 20 + 100 = 120 ns, the miss path 20 + 2 × 100 = 220 ns, so EAT = 0.8 × 120 + 0.2 × 220 = 96 + 44 = 140 ns. And the fork count: four forks give $2^{4} = 16$ processes — 15 children plus the 1 original.',
  },
  {
    kind: 'para',
    text: 'The doorstep numbers, restated with the same coldness. The advantages census: resource sharing (files at remote sites, distributed databases, remote specialised hardware), computation speedup (partitioned subcomputations running concurrently, with load balancing the named cousin), reliability (one site fails, the rest continue — redundancy in hardware and data). The migration trio: data, computation, process. The five design issues: failure detection, reconfiguration, recovery from failure, transparency, scalability. The five-nines ladder on its year of 525,600 minutes: 99% down 5,256 minutes — 3.65 days; 99.9% down 525.6 minutes — 8.76 hours; 99.99% down 52.56 minutes; 99.999% down 5.256 minutes; the whole ladder a 1,000× span from two nines to five. The network-versus-distributed census beside them: remote login by ssh, remote file transfer by FTP or scp, cloud storage by Dropbox or Google Drive — network-operating-system features, every one demanding a change of paradigm from the user — while the distributed operating system exists to make the same reach seamless, with the migration trio as its toolkit. The DFS line: ch.7’s file systems meet the network — clients, servers and storage devices dispersed among the machines of a distributed system. And the one-page seat’s Linux census: 1991, Linus Torvalds, the small self-contained kernel for the 80386 — the first true 32-bit Intel processor — and a first release with no networking, running only on 80386-compatible Intel processors.',
  },
  {
    kind: 'formula',
    name: 'The effective access time — ch.6’s engine, repriced in 10.2',
    latex: '\\text{EAT} = h\\,(t + m) + (1 - h)\\,(t + 2m)',
    note: 't the TLB lookup, m the memory access, h the hit rate. A hit pays one lookup plus one memory access; a miss walks the page table first, so it pays two memory accesses. The pinned cousin: t = 20 ns, m = 100 ns, h = 0.8 — EAT = 0.8 × 120 + 0.2 × 220 = 140 ns.',
  },
  {
    kind: 'formula',
    name: 'The annual downtime of an availability promise',
    latex: 'D = 525{,}600 \\times (1 - p)\\ \\text{minutes}',
    note: 'p the promised uptime, on a year the pin table prices at 525,600 minutes. Two nines: 5,256 minutes — 3.65 days; three nines: 525.6 minutes — 8.76 hours; four nines: 52.56 minutes; five nines: 5.256 minutes. Each added nine divides the downtime by ten — a 1,000× span from two to five.',
  },
  {
    kind: 'para',
    text: 'How to drill, in one paragraph: take each engine with a timer and a blank sheet. A Gantt question deserves ninety seconds — write both orders, both wait lists, both averages, then the savings; the check is always that each average turnaround equals the workload’s mean burst plus its average wait. A banker question deserves two minutes — compute Need, then walk the candidates in order, releasing each allocation into Available, and never forget the check: the final Available must equal the system total, the allocation sum plus the opening Available. An EAT question deserves sixty seconds — the two paths, the two products, the sum. A fork count deserves thirty — the law is $2^{k}$, and the children are $2^{k} - 1$. A nines question deserves sixty — the year times the failure fraction, then the conversion. Production, timed, cold: that is the whole method.',
  },
  {
    kind: 'heading',
    text: 'The spaced-repetition week plan',
  },
  {
    kind: 'para',
    text: 'Why a week, and why spaced? Because the book’s own lesson on memory says so: rehearsal massed into a single evening decays like any un-revisited page — the curve ch.6 never drew but every reader has experienced — while rehearsal spaced across days is re-encoded each time, each pass cheaper and more durable than the last. The plan below assigns each day one station-cluster of the book and one production standard. It is deliberately lighter than the self-test ladder: the ladder is the examination, the week is the training, and training that skips rest days is just a longer examination.',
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
    text: 'Day 7 ends the plan exactly where the book ends: at the doorstep. What lies past it — the shelf’s next stops, and what each does with the manager this book built — is the review’s final section, and the book’s final page.',
  },
]
