import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Operating Systems - chapter 1 "What an Operating System Is" (FULL CLOSE
 * by the CS RUN 23 swarm, 2026-12-04, under the whole-chapter cadence - the
 * book OPENS here by owner directive 2026-12-04 'put hold no digital logic
 * annd start operating system book'; DLD rides a HOLD with ch.4+ deferred).
 * All five seats shipped whole in one launch: 1.1 'The Manager Layer and
 * Its Illusions' (V-OS11, key [4,1,3,0,2]), 1.2 'System Calls: Kernel
 * versus User' (V-OS12, [0,4,3,1,2]), 1.3 'The Structures Census'
 * (V-OS13, [3,0,2,1,4]), 1.4 'A Linux Boots: the Live Tour' (V-OS14,
 * [1,0,4,2,3]) and 1.R 'Unit 1 Completion Review' (V-OS1R, [2,3,1,0,4]) -
 * quiz keys pairwise distinct full permutations of 0..4, disjoint from the
 * CF (29) + DLD ch.1/2/3 (18) banked censuses (engine-checked,
 * scripts/pins_os1.py 58 OK 0 FAIL).
 *
 * PROVENANCE: ground = the RUN 23 reference scans banked under citation
 * keys `cs-os-osc10e-ch1-2` (Silberschatz/Galvin/Gagne, Operating System
 * Concepts 10e, ch.1-2 - Drive cs-02, real book; extract
 * docs/research/os-ch01-wip/osc-ch1-2-ref.txt, PDF pp. 31-143),
 * `cs-os-hlw3e-ch1-5-6` (Ward, How Linux Works 3e, ch.1 + ch.5 + ch.6 -
 * Drive cs-21, real book; extracts hlw-ch1/5/6-ref.txt),
 * `cs-os-web-syscalls` (x86-64 Linux syscall table, rchapman.org mirror of
 * the kernel syscall_64.tbl) and `cs-os-web-the-systemd` (Dijkstra EWD196
 * THE system + the systemd.unit(5) 11-type census, freedesktop/Oracle) -
 * all logged in docs/project/SOURCE_LOG.md. STUDY-NEVER-REPRODUCE absolute:
 * every roster, figure, quiz item and exercise below is OUR OWN,
 * engine-pinned in scripts/pins_os1.py (the verify-first pin table) and
 * closed by the Z census (scripts/verify-cs-os-ch01.ts).
 */

// ---------------------------------------------------------------------------
// seat 1.1 — section A (part-os11-a.ts, authored by the 11 seat agent)
// ----------------------------------------------------------------===========

/* =====================================================================
   Seat 1.1 · The Manager Layer and Its Illusions — kit A
   (palette law: vivid warm hexes only; no blue/indigo anywhere)
   ===================================================================== */
const os11aC = {
  green: '#2563eb', ink: '#1e293b', mid: '#64748b', teal: '#059669',
  tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626',
  panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8',
  white: '#ffffff',
}
const os11aFont = 'ui-sans-serif, system-ui, sans-serif'

const os11aT = (
  x: number, y: number, s: string, size = 12.5, color = os11aC.ink,
  anchor: 'middle' | 'start' | 'end' = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${os11aFont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const os11aBox = (
  x: number, y: number, w: number, h: number, fill: string, stroke: string,
  r = 10, sw = 1.6, dash = '', fo = 1,
): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"${fo < 1 ? ` fill-opacity="${fo}"` : ''} stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const os11aLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = os11aC.sep, w = 2, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const os11aArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = os11aC.orange, w = 2,
): string => {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const hx = x2 - 8 * Math.cos(a)
  const hy = y2 - 8 * Math.sin(a)
  const s = 4.2
  return (
    `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>` +
    `<polygon points="${x2},${y2} ${hx + s * Math.sin(a)},${hy - s * Math.cos(a)} ${hx - s * Math.sin(a)},${hy + s * Math.cos(a)}" fill="${color}"/>`
  )
}

/* Body figure: the three-illusion bridge panel — beliefs | bridges | truths */
function os11aIllusionsSvg(): string {
  const rows: { yc: number; belief: string[]; bridge: string[]; badge: string; truth: string[] }[] = [
    {
      yc: 102,
      belief: ['\u201cthis CPU is mine alone\u201d', 'every cycle, forever, no rivals'],
      bridge: ['multiplexing', 'time slices for everyone'],
      badge: 'cashed in ch.2 + ch.3',
      truth: ['a handful of cores', 'hundreds of programs compete'],
    },
    {
      yc: 226,
      belief: ['\u201cmy memory is endless\u201d', 'a huge private space, all mine'],
      bridge: ['virtual memory', 'private maps on shared RAM'],
      badge: 'cashed in ch.6',
      truth: ['a few GiB of shared RAM', 'every byte already owned'],
    },
    {
      yc: 350,
      belief: ['\u201cmy files are named and safe\u201d', 'yesterday\u2019s bytes, found tomorrow'],
      bridge: ['file systems', 'blocks become named files'],
      badge: 'cashed in ch.7',
      truth: ['a disk of numbered blocks', 'no names, no promises, just blocks'],
    },
  ]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 780 440" role="img" aria-label="Bridge panel pairing three program beliefs with three hardware truths across the manager-built bridges, each bridge badged with the chapter that cashes it.">`)
  parts.push(os11aT(160, 26, 'what each program believes', 12.5, os11aC.tealInk, 'middle', '700'))
  parts.push(os11aT(400, 26, 'what the manager builds', 12.5, os11aC.tealInk, 'middle', '700'))
  parts.push(os11aT(630, 26, 'what the hardware delivers', 12.5, os11aC.tealInk, 'middle', '700'))
  for (const r of rows) {
    parts.push(os11aBox(30, r.yc - 46, 260, 92, os11aC.panel, os11aC.green, 12))
    parts.push(os11aT(160, r.yc - 6, r.belief[0], 12, os11aC.ink, 'middle', '600'))
    parts.push(os11aT(160, r.yc + 14, r.belief[1], 10.5, os11aC.mid, 'middle', '500'))
    parts.push(os11aArrow(292, r.yc, 316, r.yc, os11aC.orange, 2))
    parts.push(os11aBox(320, r.yc - 40, 160, 80, os11aC.panel2, os11aC.orange, 10, 1.8))
    parts.push(os11aT(400, r.yc - 14, r.bridge[0], 12.5, os11aC.ink, 'middle', '700'))
    parts.push(os11aT(400, r.yc + 4, r.bridge[1], 10.5, os11aC.mid, 'middle', '500'))
    parts.push(os11aBox(332, r.yc + 12, 136, 18, os11aC.panel, os11aC.amber, 6, 1.2))
    parts.push(os11aT(400, r.yc + 25, r.badge, 9.5, os11aC.amber, 'middle', '700'))
    parts.push(os11aArrow(482, r.yc, 506, r.yc, os11aC.orange, 2))
    parts.push(os11aBox(510, r.yc - 46, 260, 92, os11aC.faint, os11aC.teal, 12, 1.6, '', 0.18))
    parts.push(os11aT(640, r.yc - 6, r.truth[0], 12, os11aC.tealInk, 'middle', '600'))
    parts.push(os11aT(640, r.yc + 14, r.truth[1], 10.5, os11aC.teal, 'middle', '500'))
  }
  parts.push(os11aT(400, 424, 'three beliefs \u00b7 three bridges \u00b7 three chapters \u2014 the map of the whole book', 11.5, os11aC.amber, 'middle', '600'))
  parts.push('</svg>')
  return parts.join('')
}

export const blocks11a: Block[] = [
  { kind: 'heading', text: 'The Manager Layer, Named at Last' },
  { kind: 'para', text: 'Remember a box from an earlier course? It was drawn shut on purpose. The computer-fundamentals book, chapter 5, met the software world and split it into two shelves. One shelf: system software — the operating system plus utility programs plus device drivers. The other shelf: application software, the tools people actually use. The first shelf had a name: the **manager layer**. Then we walked right past it. A fundamentals course owes you the map, not the territory. This book is the territory. Its subject is the most elaborate single program you will ever study. It runs on your machine at every instant. Everything you have typed, clicked, swiped, streamed or saved passes through its hands. Naming it took one lesson. Opening it takes the next ten chapters.' },
  { kind: 'para', text: 'Here is a secret the standard textbooks admit up front: there is no completely adequate definition of an operating system. That is not sloppiness. It is a genuine boundary dispute about where one piece of software ends and the next begins. One simple viewpoint defines the operating system as everything a vendor ships when you order \u201cthe operating system.\u201d But boxes differ absurdly. Some systems occupy less than a megabyte and lack even a full-screen editor. Others demand gigabytes and arrive wrapped in a graphical world. The boundary has even been litigated. In 1998 the United States Department of Justice sued Microsoft — essentially for packing too much functionality into its operating systems, arguing that a web browser had no business being part of the manager. Where the boundary sits decides what the manager is allowed to own. So this book will not shrug the question off. It will price it.' },
  { kind: 'para', text: 'The clean escape is to name both readings and choose one deliberately. Under the *narrow* reading, the operating system is **the kernel**: the one program running at all times on the computer, the resident spine of the machine. Under the *inclusive* reading, the operating system is everything that ships between the hardware and the user. That is kernel plus system programs (shells, compilers, utilities), plus — on modern phones — the middleware frameworks that hand application developers databases, multimedia and graphics for free. Both readings are legitimate. They answer different questions, and a professional switches between them without apology. This book prices the kernel. Why? Your body has one spine. The kernel is the spine. The system programs are its court — distinguished, useful, even indispensable. You can replace a courtier without rebuilding the machine. You cannot replace the spine.' },
  { kind: 'callout', tone: 'definition', title: 'Two definitions, both honest', text: 'NARROW reading — \u201cthe operating system\u201d means the kernel: the one program running at all times. INCLUSIVE reading — \u201cthe operating system\u201d means everything between the hardware and the user: kernel + system programs + shells (+ middleware on mobile systems). This book writes \u201cthe operating system\u201d in the narrow sense and says \u201csystem programs\u201d explicitly when it means the court around the kernel. When an examination asks you to define an operating system, stating the kernel-first view and naming the dispute scores more than reciting either definition alone. In five-year-old words: \u201cthe operating system\u201d can mean just the never-sleeping boss program — the kernel — or the boss plus all its helpers. In this book it means the boss; the helpers are called by their own names.' },
  { kind: 'para', text: 'A definition settles the boundary. It does not yet tell you what the thing is *for*. The tempting answer — \u201cthe operating system runs my programs\u201d — is subtly wrong, and the wrongness is instructive. The manager does not run your programs at all. The CPU runs them. And the manager is itself a program, competing for the very hardware it administers. It is a government that lives inside the country it governs, paying taxes like everyone else. What the manager actually does is arrange the world so that many programs can share one CPU, one memory and one set of devices without colliding. And it must do all this while running on that hardware itself. So every honest answer about the manager arrives in two voices — the user\u2019s voice, asking for convenience, and the system\u2019s voice, asking for efficiency and control. The next section takes those two voices in turn.' },
  { kind: 'terms', items: [
    { term: 'manager layer', def: 'The software layer that owns the machine\u2019s resources and lends them out to programs — the layer the computer-fundamentals course named (system software = operating system + utility programs + device drivers), and the one this book takes apart.' },
    { term: 'kernel', def: 'The one program running at all times on the computer; the narrow reading of \u201coperating system\u201d — the machine\u2019s spine, awake from power-on to power-off.' },
    { term: 'system program', def: 'A program that works beside the operating system but lives outside the kernel — shells, compilers, utilities such as rm. The kernel\u2019s court, not the kernel itself.' },
    { term: 'application program', def: 'Any program that is not about operating the machine: browsers, spreadsheets, games — and the software you write yourself.' },
    { term: 'middleware', def: 'Software frameworks, prominent in mobile operating systems, that sit between the kernel and the apps and hand developers extra services for free — databases, multimedia, graphics.' },
  ] },
  { kind: 'heading', text: 'Two Views: the Passenger, the Driver, and the Mechanic' },
  { kind: 'para', text: 'What the computer feels like depends on which computer you are holding. A laptop or a desktop — monitor, keyboard, mouse — is built for one user to monopolize its resources. So its operating system is designed mostly for ease of use: some attention to performance, some to security, and almost none to **resource utilization** — the question of how hardware and software resources are shared. That neglect sounds strange until you meet the alternative. On a machine with one owner, nobody queues. The user experience is the product, and the manager\u2019s first job is to stay out of its way.' },
  { kind: 'para', text: 'Now hold a phone. The posture shifts; the goal does not. You press and swipe a touch screen, and often a voice listens beside it. The design still optimizes the individual user\u2019s convenience — battery life and responsiveness outrank any abstract fairness. Then there is the third computer, the one you never notice yourself holding: the embedded computer inside a car, a washer or a home appliance. It may offer nothing but a numeric keypad and a status light. Or no interface at all. These machines, and their operating systems, are designed primarily to run without user intervention. One discipline, three postures — which is the first hint that \u201coperating system\u201d names a role, not a shape.' },
  { kind: 'para', text: 'Now flip to the computer\u2019s own point of view, and the manager shows a harder face: the operating system as **resource allocator**. The machine owns CPU time, memory space, storage space and I/O devices. Numerous and possibly conflicting requests arrive for all of them. The manager must decide how to allocate the resources among programs and users so that the computer operates efficiently and fairly. A second phrase sharpens the same face from the other side: the operating system is also a **control program**, managing the execution of user programs to prevent errors and improper use of the computer, and especially concerned with the operation and control of I/O devices. Allocator and controller are the system view\u2019s two hands. One divides the pie. The other rests on the emergency brake.' },
  { kind: 'para', text: 'The classical metaphor for the system view is government, and its point is austerity: an operating system is like a government in that it performs no useful function by itself — it simply provides an environment within which other programs can do useful work. And like a government it must budget. Here is the honest arithmetic of processors. Adding CPUs raises expected throughput. But the speed-up with N processors is not N. It is less than N. Why? Keeping the cooperating parts working correctly costs overhead, and the parts contend for shared resources. The commonest arrangement, symmetric multiprocessing (SMP), makes every CPU a peer that performs all tasks — operating-system functions and user processes alike. The manager of such a machine is a parliament, not a king. And even parliaments cannot print time.' },
  { kind: 'table', caption: 'The two goal censuses: what each audience demands of the manager', head: ['audience', 'the census'], rows: [
    ['the user\u2019s goals', 'convenient to use \u00b7 easy to learn \u00b7 reliable \u00b7 safe \u00b7 fast'],
    ['the system\u2019s own goals (its designers and maintainers)', 'easy to design, implement and maintain \u00b7 flexible \u00b7 reliable \u00b7 correct (error-free) \u00b7 efficient'],
  ] },
  { kind: 'para', text: 'These two censuses are the discipline\u2019s permanent tension, and neither list is wrong. Users want a system that is convenient to use, easy to learn, reliable, safe and fast. The developers who must design, create, maintain and operate it want one that is easy to design, implement and maintain, flexible, reliable, error-free and efficient. No entry in either list automatically serves the other. One more animation is the enemy of the scheduler. One more abstraction layer is the enemy of latency. So every operating system ever shipped is a settlement of this dispute, priced differently for laptops, phones, cars and data centers. Memorize the censuses anyway. They are the scorecard for every design argument in the rest of this book, and examiners set them as distinguish questions precisely because the boundary between the two lists is real.' },
  { kind: 'callout', tone: 'warn', title: 'N CPUs do not buy N times the work', text: 'Vendors love to say: \u201ceight cores, eight times the throughput.\u201d That is the classic overpromise, and it fails twice. First, coordination overhead: keeping N cooperating processors correctly working costs processor time itself. Second, contention: the processors share memory, the system bus and the caches, and queueing on shared things scales badly. The phrase to reach for in an examination is \u201cless than N times, due to overhead and contention for shared resources\u201d — and the peer architecture in which every CPU runs both operating-system functions and user processes is symmetric multiprocessing, SMP. Later chapters return to the scheduling consequences. The honesty is needed now.' },
  { kind: 'para', text: 'How Linux Works — the field guide this book keeps on the desk — opens with the friendliest version of the two-views idea, and it is worth borrowing with credit. A passenger in a car ignores the mounting bolts that hold the motor and the crews that built the road. The passenger needs only what the car does, the door handle and the seat belt. That much abstraction is enough — that is the user view. A driver must break the world into three: the car\u2019s size and capabilities, the controls, and the features of the road — because a rough ride might be the tires, the driving, or the surface. That is the system view, diagnosing by layers. This book adds the third figure in the car: the mechanic. The mechanic opens the hood, traces the rattle to one bolt, and refuses to blame the road until the car is exonerated. After this chapter you are the mechanic. The rest of the book is the hood.' },
  { kind: 'heading', text: 'The Three Illusions' },
  { kind: 'para', text: 'Here is the framing this book will defend for ten chapters, and the one idea to keep if you keep nothing else: an operating system is a manufacturer of illusions — a factory whose product is a reality more usable than the hardware\u2019s own. Every program you will ever run believes at least three things that are not true. The beliefs are not bugs. They are the product, sold deliberately so that programs can be written at all. For each belief the manager builds one bridge of machinery to keep it solvent, and a later chapter of this book takes that bridge apart. Learn the three now and you hold the whole book\u2019s table of contents in miniature.' },
  { kind: 'para', text: 'The first illusion is **the exclusive machine**. Every program runs as though it alone owns the CPU — an unbroken procession of cycles, forever, with no rivals. The hardware truth is a handful of cores facing possibly hundreds of living programs — processes, in the vocabulary chapter 2 will formalize. On a one-core machine only one process can actually use the CPU at any instant, while all the others wait, paused mid-instruction-stream. The manager\u2019s bridge is multiplexing. It doles the CPU out in small time slices — each slice long enough for real work, yet short enough that no human perceives the switching. And it saves each interrupted program\u2019s complete state, so the program can resume exactly where it stopped, none the wiser. Chapters 2 (Processes and Threads) and 3 (CPU Scheduling) take this bridge apart: the saved state is the process, and the choosing policy is the scheduler.' },
  { kind: 'para', text: 'The second illusion is **endless memory**. Every process sees a huge, private address space — the range of memory locations it may refer to, its apparent machine — stretching as far as its addresses can reach. The truth is that RAM is small and shared: a few GiB on a laptop, every byte of it already spoken for, and the hardware underneath offers nothing but numbered physical locations with no sense of privacy. The bridge is virtual memory. The kernel, with help from the processor\u2019s memory-management hardware, translates each program\u2019s private addresses onto real, shared RAM. It parks lesser-used pieces on disk and fetches them back on demand — so that the sum of all the promises made to all the programs can vastly exceed the physical truth. Chapter 6 (Memory Management) dismantles this bridge, and Illustration 1, just below, prices how extravagant the promise can get.' },
  { kind: 'para', text: 'The third illusion is **durable named files**. Your programs read and write objects with names — report.txt, photo.jpg. The objects survive power-off, can be shared with other users, and can be protected from them. The hardware truth is that a disk is just blocks: numbered, uniform, mindless containers of bytes, with no names, no owners and no memory of yesterday. The bridge is the file system — a machinery of directories and metadata that maps names onto blocks, records which bytes belong to which name, and arranges for the mapping itself to survive the power cut. Chapter 7 (File Systems and I/O) takes this bridge apart — and by then the pattern will be unmistakable: every illusion is a mapping, and every mapping is a chapter.' },
  { kind: 'figure', caption: 'The three-illusion bridge panel: what each program believes (left), the bridge the manager builds to keep the belief alive (center), and what the hardware actually delivers (right). Each bridge carries the badge of the chapter that takes it apart — chapters 2 and 3, chapter 6, chapter 7.', svg: os11aIllusionsSvg() },
  { kind: 'para', text: 'Read the panel left to right and you have the whole book in one figure: belief, bridge, truth, with each badge naming where the machinery gets disassembled. Two honest footnotes belong beside it. First, the bridges are not independent. The file system\u2019s bridge leans on the memory bridge\u2019s tricks, and the scheduler\u2019s time slices expire on the interrupt machinery this lesson ends with — the illusions are sold as a bundle. Second, the beliefs really are false, and the falseness is operationally visible. When the manager overcommits, the exclusive machine stutters and endless memory runs out to disk. The user\u2019s complaint \u201cthe machine has become slow\u201d translates, in this book\u2019s vocabulary, to \u201cthe illusions are underfunded.\u201d A slow machine is an honest machine trying to keep too many promises at once.' },
]

// ---------------------------------------------------------------------------
// seat 1.1 — section B (part-os11-b.ts, authored by the 11 seat agent)
// ----------------------------------------------------------------===========

/* =====================================================================
   Seat 1.1 · kit B — the four-layer sandwich + five-level ladder figure
   (self-contained: palette law, thin-line law, warm hexes only)
   ===================================================================== */
const os11bC = {
  green: '#2563eb', ink: '#1e293b', mid: '#64748b', teal: '#059669',
  tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626',
  panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8',
  white: '#ffffff',
}
const os11bFont = 'ui-sans-serif, system-ui, sans-serif'

const os11bT = (
  x: number, y: number, s: string, size = 12.5, color = os11bC.ink,
  anchor: 'middle' | 'start' | 'end' = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${os11bFont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const os11bBox = (
  x: number, y: number, w: number, h: number, fill: string, stroke: string,
  r = 10, sw = 1.6, dash = '', fo = 1,
): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"${fo < 1 ? ` fill-opacity="${fo}"` : ''} stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const os11bLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = os11bC.sep, w = 2, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const os11bArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = os11bC.orange, w = 2,
): string => {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const hx = x2 - 8 * Math.cos(a)
  const hy = y2 - 8 * Math.sin(a)
  const s = 4.2
  return (
    `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>` +
    `<polygon points="${x2},${y2} ${hx + s * Math.sin(a)},${hy - s * Math.cos(a)} ${hx - s * Math.sin(a)},${hy + s * Math.cos(a)}" fill="${color}"/>`
  )
}

/* Body figure: the four-layer sandwich beside the five-level HLW ladder,
   with the system-call door on the kernel boundary. */
function os11bSandwichSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 780 420" role="img" aria-label="The four-layer sandwich, hardware to kernel to system programs to application programs, beside the five-level ladder, hardware to kernel to system calls to shell to user applications, with the system-call door drawn between kernel and system programs.">`)
  parts.push(os11bT(200, 22, 'the sandwich \u2014 four layers', 12.5, os11bC.tealInk, 'middle', '700'))
  parts.push(os11bT(200, 40, 'the OSC view of one machine', 10.5, os11bC.teal, 'middle', '500'))
  parts.push(os11bT(590, 22, 'the ladder \u2014 five levels', 12.5, os11bC.tealInk, 'middle', '700'))
  parts.push(os11bT(590, 40, 'the How Linux Works view', 10.5, os11bC.teal, 'middle', '500'))
  parts.push(os11bT(200, 54, 'you sit here \u2014 always on top, never inside', 11.5, os11bC.amber, 'middle', '700'))
  /* sandwich column */
  parts.push(os11bBox(50, 64, 300, 62, os11bC.panel, os11bC.green, 10))
  parts.push(os11bT(200, 88, 'application programs', 13, os11bC.ink, 'middle', '700'))
  parts.push(os11bT(200, 108, 'browsers \u00b7 spreadsheets \u00b7 games \u00b7 your code', 10.5, os11bC.mid, 'middle', '500'))
  parts.push(os11bBox(50, 150, 300, 62, os11bC.panel, os11bC.green, 10))
  parts.push(os11bT(200, 174, 'system programs', 13, os11bC.ink, 'middle', '700'))
  parts.push(os11bT(200, 194, 'shells \u00b7 compilers \u00b7 utilities like rm', 10.5, os11bC.mid, 'middle', '500'))
  parts.push(os11bBox(50, 236, 300, 62, os11bC.panel2, os11bC.orange, 10, 1.8))
  parts.push(os11bT(200, 260, 'operating system \u2014 the kernel', 13, os11bC.ink, 'middle', '700'))
  parts.push(os11bT(200, 280, 'the one program running at all times', 10.5, os11bC.orange, 'middle', '600'))
  parts.push(os11bBox(50, 322, 300, 62, os11bC.faint, os11bC.teal, 10, 1.6, '', 0.18))
  parts.push(os11bT(200, 346, 'hardware', 13, os11bC.tealInk, 'middle', '700'))
  parts.push(os11bT(200, 366, 'CPU \u00b7 memory \u00b7 I/O devices', 10.5, os11bC.tealInk, 'middle', '600'))
  /* the system-call door on the kernel boundary */
  parts.push(os11bLine(50, 224, 183, 224, os11bC.orange, 1.6, '6 5'))
  parts.push(os11bBox(185, 208, 30, 32, os11bC.panel, os11bC.orange, 4, 1.8))
  parts.push(`<circle cx="207" cy="224" r="1.8" fill="${os11bC.amber}"/>`)
  parts.push(os11bT(222, 228, 'system-call door', 10.5, os11bC.orange, 'start', '700'))
  /* ladder column */
  parts.push(os11bBox(450, 80, 280, 48, os11bC.panel, os11bC.green, 9))
  parts.push(os11bT(590, 109, 'user applications', 12, os11bC.ink, 'middle', '600'))
  parts.push(os11bBox(450, 140, 280, 48, os11bC.panel, os11bC.green, 9))
  parts.push(os11bT(590, 169, 'shell \u2014 and system programs', 12, os11bC.ink, 'middle', '600'))
  parts.push(os11bBox(450, 200, 280, 48, os11bC.panel2, os11bC.orange, 9, 1.8))
  parts.push(os11bT(590, 229, 'system calls \u2014 the guarded door', 12, os11bC.orange, 'middle', '700'))
  parts.push(os11bBox(450, 260, 280, 48, os11bC.panel, os11bC.green, 9))
  parts.push(os11bT(590, 289, 'kernel', 12, os11bC.ink, 'middle', '600'))
  parts.push(os11bBox(450, 320, 280, 48, os11bC.faint, os11bC.teal, 9, 1.6, '', 0.18))
  parts.push(os11bT(590, 349, 'hardware', 12, os11bC.tealInk, 'middle', '600'))
  /* connectors: sandwich row -> ladder level */
  parts.push(os11bLine(350, 95, 450, 104, os11bC.teal, 1.4, '5 4'))
  parts.push(os11bLine(350, 181, 450, 164, os11bC.teal, 1.4, '5 4'))
  parts.push(os11bArrow(352, 224, 448, 224, os11bC.orange, 2))
  parts.push(os11bLine(350, 267, 450, 284, os11bC.teal, 1.4, '5 4'))
  parts.push(os11bLine(350, 353, 450, 344, os11bC.teal, 1.4, '5 4'))
  parts.push(os11bT(200, 404, 'layer 0 \u2014 the machine DLD wired and COA owns', 10.5, os11bC.mid, 'middle', '600'))
  parts.push('</svg>')
  return parts.join('')
}

export const blocks11b: Block[] = [
  { kind: 'equation', latex: '1\\,\\text{KB} = 2^{10} = 1{,}024;\\quad 1\\,\\text{MB} = 2^{20} = 1{,}048{,}576;\\quad 1\\,\\text{GB} = 2^{30} = 1{,}073{,}741{,}824', note: 'The storage ladder, honest version: each rung is 1,024 \u00d7 the one below — 1,024 \u00b7 1,048,576 \u00b7 1,073,741,824 \u00b7 1,099,511,627,776 \u00b7 1,125,899,906,842,624 bytes from KB through MB, GB, TB to PB. Shops like to round (\u201ca gigabyte is a billion bytes\u201d). The manager does not — which is why the honest prefixes KiB \u00b7 MiB \u00b7 GiB exist for 1,024-based counting.' },
  { kind: 'example', title: 'Illustration 1. Price a laptop\u2019s memory honestly', steps: [
    'Take the ladder: one gigabyte is the 2\u00b3\u2070 rung — exactly 1,073,741,824 bytes, on the honest 1,024-based count.',
    'So, 8 GiB of RAM = 8 \u00d7 1,073,741,824 = 8,589,934,592 bytes, which is 2\u00b3\u00b3 bytes, since 8 = 2\u00b3.',
    'Now, the belief: on a modern 64-bit machine the manager can promise a single program an address space of 2\u2074\u2076 bytes — about 7 \u00d7 10\u00b9\u00b3, roughly 70,368,744,177,664 bytes.',
    'Compare the exponents: 2\u2074\u2076 / 2\u00b3\u00b3 = 2\u00b9\u00b3 = 8,192 — the program believes it owns 8,192 times the RAM that physically exists.',
    'Check the rungs: 2\u2074\u2076 sits six powers of two above the TB rung (2\u2074\u2070) and four below the PB rung (2\u2075\u2070) — the promise is petabyte-scaled while the machine is gigabyte-scaled.',
    'Hence the endless-memory illusion in numbers: a promise 8,192 \u00d7 the truth, kept solvent by chapter 6\u2019s virtual memory.',
  ], answer: '8 GiB = 8,589,934,592 bytes (2\u00b3\u00b3) of truth versus a 2\u2074\u2076-byte promise — 2\u00b9\u00b3 = 8,192 times more belief than RAM' },
  { kind: 'callout', tone: 'insight', title: 'One manager, two products', text: 'The exam-sized version of this whole lesson: an operating system exists for convenience AND for efficiency — the user\u2019s census and the system\u2019s census — and the illusions are how it delivers both at once. The friendly reality above (a machine of your own, endless memory, permanent named files) is manufactured out of the tight reality below (a few shared cores, scarce RAM, block-numbered disks). Convenience is what the user experiences. Efficiency is what the hardware experiences. The operating system is the factory between them. When a later design decision seems perverse, ask which census it serves — the answer is nearly always both, in tension.' },
  { kind: 'heading', text: 'The Four-Layer Sandwich and the Five-Level Ladder' },
  { kind: 'para', text: 'With the illusions named, every piece of software on the machine can be given an address, and the classic address system is a four-layer sandwich. At the bottom sits the hardware — CPU, memory and I/O devices — the basic computing resources. This is layer 0, the machine Digital Logic Design wired and Computer Organization & Architecture owns. Immediately above it sits the operating system, which in the sandwich picture means the kernel: the one program running at all times, controlling the hardware and coordinating its use among the application programs and the users. Above the kernel sit the system programs, associated with the operating system but not part of it — the shells, the compilers, the utilities. On top sit the application programs — word processors, spreadsheets, web browsers, your own code. They define the ways the resources are used to solve users\u2019 problems.' },
  { kind: 'para', text: 'The sandwich is honest about hierarchy: each layer serves the layers above it and commands the layers below it, and the user sits on top of the stack — never inside it, never at layer 0. Follow one command to see the discipline. You type rm file.txt and press enter. The shell — the command interpreter, the system program that prints your prompt and takes your commands — reads the words and goes looking for a program named rm. It finds it, loads it, and runs it with file.txt as the argument. And the actual deletion, when rm commits it, is performed by the kernel on the hardware\u2019s behalf — because user programs are not permitted to touch the disks directly. One finger moved. Four layers worked. And the only layer permitted anywhere near the disk\u2019s controls was the kernel.' },
  { kind: 'para', text: 'That \u201cnot permitted\u201d is the most important phrase in the sandwich, and it forces one more mark onto the picture: a door. Between the kernel and everything above it runs the **system-call interface** — the guarded door through which every request must pass, and the only passage there is. A program that wants a file read, a byte written, a process started, or the time of day must knock at this door with a system call. The kernel answers, performs the privileged work with the hardware, and hands the result back through the same door. The door exists because its two sides live under different law: kernel code may do anything, and user code may not. The hardware itself enforces that distinction, and lesson 1.2 turns it into a full census. The figure below draws the sandwich with the door marked, and then draws the same machine a second way.' },
  { kind: 'figure', caption: 'Two maps of one machine. Left: the four-layer sandwich, bottom-up hardware \u2192 kernel \u2192 system programs \u2192 application programs, with the guarded system-call door on the kernel boundary. Right: the five-level ladder — hardware \u2192 kernel \u2192 system calls \u2192 shell and system programs \u2192 user applications — which lifts the door into a level of its own. The user lives on top; layer 0 is never touched from above.', svg: os11bSandwichSvg() },
  { kind: 'para', text: 'The right-hand map is How Linux Works\u2019 ladder of abstraction, which cuts the same machine into five levels, bottom-up: hardware; kernel; system calls; shell — and the system programs; user applications. The ladder is the sandwich with one boundary promoted to a level. What the sandwich folds silently into the kernel\u2013system-programs border, the ladder names as the system-call level and draws as a floor in its own right. The ladder\u2019s honesty is the direction of traffic. Every request flowing down from user applications or the shell toward the kernel must cross the system-call level. And every result flowing back up crosses it again. Linux gives that level a double life: it is at once a boundary (user programs stop here) and a vocabulary (the numbered list of things one may ask for). Lesson 1.2 owns both halves.' },
  { kind: 'para', text: 'It is worth pausing inside the kernel level, because the rest of this book lives there. How Linux Works compresses the kernel\u2019s charge sheet into four areas. Process management: deciding which processes are allowed to use the CPU — the exclusive-machine bridge. Memory management: tracking what memory is allocated, what is shared between processes, and what is free — the endless-memory bridge. Device drivers: operating the hardware on behalf of processes, because devices are reachable only from kernel mode — the hardware\u2019s inner circle, named properly in lesson 1.2. And system calls and support: the machinery of the door itself. Hold the four areas against the three illusions and notice the overlap. The first two areas are the first two bridges. The third and fourth are the roadways the file-system bridge travels. The manager\u2019s job list and its product list are one list, read from opposite sides.' },
  { kind: 'callout', tone: 'historical', title: 'The door has a pedigree', text: 'MULTICS — the 1960s timesharing system whose dreams (and whose punning descendant UNIX) shaped nearly everything after it — generalized the layer idea into concentric rings of protection, with the most trusted code at the center. Today\u2019s x86 processors still carry that idea in silicon as four numbered protection rings, 0 through 3. Mainstream systems run on only two of them: ring 0 for the kernel and ring 3 for user programs. Lesson 1.2 picks the ring story up exactly here, and lesson 1.3 asks what actually lives inside ring 0. The point to carry forward: the boundary in the sandwich is not a convention. It is load-bearing hardware.' },
  { kind: 'example', title: 'Illustration 2. Walk one keystroke through all five levels', steps: [
    'Take the event: your finger presses the K key — at this instant nothing in the machine knows or cares except the hardware level.',
    'Hardware: the key press closes a switch; the keyboard\u2019s own tiny processor converts it to a code and raises an interrupt on the system bus — the hardware level tapping the kernel\u2019s shoulder, unannounced.',
    'Kernel: the CPU suspends its current work, uses the interrupt\u2019s number to index the interrupt vector, and lands in the kernel\u2019s keyboard handler — the kernel level, running because it was tapped.',
    'System calls: the handler deposits the character where the shell can receive it; the shell had asked for input through the system-call door, so the delivery completes a crossing of the system-call level.',
    'Shell: the shell — an ordinary user program, no more privileged than a text editor — now holds the K and decides to echo it; you have reached the shell and system programs level.',
    'Round trip: to echo, the shell must write to the screen, and the screen is hardware — so the request descends through the door again, through the kernel, out to the graphics hardware, and a K appears.',
    'Check the ledger: one keystroke, all five levels visited, the system-call level crossed at least twice, and not one moment in which a user program touched hardware directly.',
  ], answer: 'The K crosses hardware \u2192 kernel \u2192 system-call level \u2192 shell, then descends again to the screen — five levels, two door crossings, zero direct hardware touches by user code' },
  { kind: 'para', text: 'The walk\u2019s arithmetic deserves a second look, because it scales without mercy. One keystroke exercised all five levels. A busy machine performs that walk for every key, every packet, every audio buffer and every animation frame — and the census of services you are about to meet is precisely the traffic the door must survive. This is also why the kernel is described as event-driven rather than polling. It runs when tapped — by devices, by knocking programs, by timers — and the section after the census names the hardware reflex behind every tap. Nothing in the sandwich polls. Everything knocks.' },
]

// ---------------------------------------------------------------------------
// seat 1.1 — section C (part-os11-c.ts, authored by the 11 seat agent)
// ----------------------------------------------------------------===========

/* =====================================================================
   Seat 1.1 · kit C — services census panel + the three solution figures
   (self-contained: palette law, thin-line law, warm hexes only)
   ===================================================================== */
const os11cC = {
  green: '#2563eb', ink: '#1e293b', mid: '#64748b', teal: '#059669',
  tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626',
  panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8',
  white: '#ffffff',
}
const os11cFont = 'ui-sans-serif, system-ui, sans-serif'

const os11cT = (
  x: number, y: number, s: string, size = 12.5, color = os11cC.ink,
  anchor: 'middle' | 'start' | 'end' = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${os11cFont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const os11cBox = (
  x: number, y: number, w: number, h: number, fill: string, stroke: string,
  r = 10, sw = 1.6, dash = '', fo = 1,
): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"${fo < 1 ? ` fill-opacity="${fo}"` : ''} stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const os11cLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = os11cC.sep, w = 2, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/* Body figure: the services census — six user-facing, three system-facing */
function os11cServicesSvg(): string {
  const left: [string, string][] = [
    ['user interface', 'the face: CLI \u00b7 GUI \u00b7 touch'],
    ['program execution', 'load \u00b7 run \u00b7 end \u2014 normally or abnormally'],
    ['I/O operations', 'files and devices, moved on the program\u2019s behalf'],
    ['file-system manipulation', 'read \u00b7 write \u00b7 create \u00b7 delete \u00b7 list \u00b7 permissions'],
    ['communications', 'shared memory or message passing, local or networked'],
    ['error detection', 'errors everywhere \u2014 halt, terminate, or return a code'],
  ]
  const right: [string, string, string][] = [
    ['resource allocation', 'CPU time \u00b7 memory \u00b7 storage \u00b7 devices \u2014', 'divided when requests conflict'],
    ['logging', 'usage records \u2014 for accounting bills', 'or for statistics that guide tuning'],
    ['protection and security', 'authenticate users \u00b7 control access \u00b7', 'defend devices and connections'],
  ]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 780 470" role="img" aria-label="The nine-service census in two columns: six user-facing services on the left and three system-facing services on the right, one manager serving two audiences.">`)
  parts.push(os11cT(390, 26, 'the services census \u2014 9 = 6 + 3', 13.5, os11cC.ink, 'middle', '700'))
  parts.push(os11cT(390, 44, 'two audiences, one manager', 11, os11cC.teal, 'middle', '500'))
  parts.push(os11cT(205, 66, 'user-facing \u2014 helpful to the user (6)', 12, os11cC.tealInk, 'middle', '700'))
  parts.push(os11cT(595, 66, 'system-facing \u2014 the system\u2019s own efficiency (3)', 12, os11cC.tealInk, 'middle', '700'))
  left.forEach(([name, gloss], i) => {
    const y = 80 + i * 60
    parts.push(os11cBox(40, y, 330, 50, os11cC.panel, os11cC.green, 8, 1.5))
    parts.push(os11cT(56, y + 20, name, 12.5, os11cC.ink, 'start', '700'))
    parts.push(os11cT(56, y + 38, gloss, 10.5, os11cC.mid, 'start', '500'))
  })
  right.forEach(([name, l2, l3], i) => {
    const y = 125 + i * 92
    parts.push(os11cBox(430, y, 330, 76, os11cC.panel2, os11cC.amber, 8, 1.5))
    parts.push(os11cT(446, y + 24, name, 12.5, os11cC.ink, 'start', '700'))
    parts.push(os11cT(446, y + 44, l2, 10.5, os11cC.mid, 'start', '500'))
    parts.push(os11cT(446, y + 60, l3, 10.5, os11cC.mid, 'start', '500'))
  })
  parts.push(os11cLine(400, 78, 400, 436, os11cC.sep, 1.6, '6 5'))
  parts.push(os11cT(390, 456, 'one manager, two audiences \u2014 every service serves at least one of them', 11.5, os11cC.amber, 'middle', '600'))
  parts.push('</svg>')
  return parts.join('')
}

/* Solution figure: the storage ladder with RAM and belief marked (log scale) */
function os11cLadderSvg(): string {
  const rungs: [string, string, number][] = [
    ['PB \u00b7 2\u2075\u2070 bytes', '1,125,899,906,842,624', 64],
    ['TB \u00b7 2\u2074\u2070 bytes', '1,099,511,627,776', 104],
    ['GB \u00b7 2\u00b3\u2070 bytes', '1,073,741,824', 144],
    ['MB \u00b7 2\u00b2\u2070 bytes', '1,048,576', 184],
    ['KB \u00b7 2\u00b9\u2070 bytes', '1,024', 224],
  ]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 780 252" role="img" aria-label="The storage ladder from KB to PB drawn to a log scale, with the laptop's 8 GiB of RAM marked just above the GB rung and the 2 to the 46 believed address space marked between the TB and PB rungs, 8192 times higher.">`)
  parts.push(os11cT(390, 26, 'the storage ladder, honestly scaled \u2014 every rung 1,024 \u00d7 the last', 13, os11cC.ink, 'middle', '700'))
  parts.push(os11cT(390, 44, 'powers of two from 2\u00b9\u2070 to 2\u2075\u2070 \u2014 where the laptop sits, and where the belief sits', 10.5, os11cC.teal, 'middle', '500'))
  for (const [name, value, y] of rungs) {
    parts.push(os11cT(50, y, name, 12, os11cC.tealInk, 'start', '700'))
    parts.push(os11cT(50, y + 15, value, 11, os11cC.ink, 'start', '500'))
    parts.push(os11cLine(230, y, 555, y, os11cC.sep, 2))
    parts.push(os11cLine(555, y, 575, y, os11cC.teal, 1.4))
  }
  parts.push(os11cLine(575, 56, 575, 232, os11cC.teal, 1.6, '5 4'))
  parts.push(`<circle cx="575" cy="132" r="5" fill="${os11cC.orange}"/>`)
  parts.push(os11cT(588, 128, 'the laptop \u2014 8 GiB = 2\u00b3\u00b3', 11.5, os11cC.ink, 'start', '700'))
  parts.push(os11cT(588, 142, '8 \u00d7 2\u00b3\u2070 = 8,589,934,592 bytes', 10.5, os11cC.mid, 'start', '500'))
  parts.push(`<circle cx="575" cy="80" r="5" fill="${os11cC.orange}"/>`)
  parts.push(os11cT(588, 76, 'the belief \u2014 2\u2074\u2076 bytes', 11.5, os11cC.ink, 'start', '700'))
  parts.push(os11cT(588, 90, '\u2248 7 \u00d7 10\u00b9\u00b3 bytes \u2248 70 trillion', 10.5, os11cC.mid, 'start', '500'))
  parts.push(os11cLine(581, 86, 581, 126, os11cC.amber, 1.6))
  parts.push(os11cT(588, 109, 'gap: 2\u2074\u2076 / 2\u00b3\u00b3 = 8,192 \u00d7', 10.5, os11cC.amber, 'start', '600'))
  parts.push('</svg>')
  return parts.join('')
}

/* Solution figure: illusion -> chapter mapping grid */
function os11cGridSvg(): string {
  const cols: [string, string][] = [
    ['ch.2 + ch.3', 'processes \u00b7 scheduling'],
    ['ch.6', 'memory management'],
    ['ch.7', 'file systems and I/O'],
  ]
  const rows: [string, string, number][] = [
    ['the exclusive machine', 'many programs, few cores', 0],
    ['endless memory', 'huge promise, small RAM', 1],
    ['durable named files', 'named bytes, raw blocks', 2],
  ]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 700 310" role="img" aria-label="A three by three grid mapping each illusion to the chapter that cashes it: exclusive machine to chapters 2 and 3, endless memory to chapter 6, durable named files to chapter 7.">`)
  parts.push(os11cT(350, 24, 'which chapter cashes which promise', 13, os11cC.ink, 'middle', '700'))
  parts.push(os11cBox(40, 44, 210, 40, os11cC.panel, os11cC.green, 6, 1.3))
  parts.push(os11cT(145, 62, 'the illusion', 12, os11cC.tealInk, 'middle', '700'))
  parts.push(os11cT(145, 77, 'belief vs truth', 10, os11cC.teal, 'middle', '500'))
  cols.forEach(([h, s], i) => {
    const x = 260 + i * 140
    parts.push(os11cBox(x, 44, 130, 40, os11cC.panel, os11cC.green, 6, 1.3))
    parts.push(os11cT(x + 65, 62, h, 12, os11cC.tealInk, 'middle', '700'))
    parts.push(os11cT(x + 65, 77, s, 9.5, os11cC.teal, 'middle', '500'))
  })
  rows.forEach(([name, sub, mark], r) => {
    const y = 92 + r * 72
    parts.push(os11cBox(40, y, 210, 64, os11cC.panel2, os11cC.green, 6, 1.3))
    parts.push(os11cT(145, y + 26, name, 12, os11cC.ink, 'middle', '700'))
    parts.push(os11cT(145, y + 44, sub, 10, os11cC.mid, 'middle', '500'))
    for (let c = 0; c < 3; c++) {
      const x = 260 + c * 140
      if (c === mark) {
        parts.push(os11cBox(x, y, 130, 64, os11cC.panel, os11cC.orange, 6, 2))
        const cx = x + 65
        const cy = y + 32
        parts.push(`<polyline points="${cx - 12},${cy - 1} ${cx - 4},${cy + 8} ${cx + 13},${cy - 9}" fill="none" stroke="${os11cC.orange}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`)
      } else {
        parts.push(os11cBox(x, y, 130, 64, 'none', os11cC.green, 6, 1.3))
        parts.push(`<circle cx="${x + 65}" cy="${y + 32}" r="2.5" fill="${os11cC.faint}"/>`)
      }
    }
  })
  parts.push('</svg>')
  return parts.join('')
}

/* Solution figure: the sandwich rebuilt bottom-up, door marked */
function os11cOrderSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 700 340" role="img" aria-label="The four-layer sandwich rebuilt bottom-up: hardware, kernel, system programs, application programs, with the system-call door drawn between kernel and system programs and the user on top.">`)
  parts.push(os11cT(350, 24, 'the sandwich rebuilt, bottom-up', 13, os11cC.ink, 'middle', '700'))
  const stack: [string, string, number][] = [
    ['application programs', 'the user\u2019s tools', 36],
    ['system programs', 'shells \u00b7 compilers \u00b7 rm', 108],
    ['operating system \u2014 kernel', 'runs at all times', 180],
    ['hardware', 'CPU \u00b7 memory \u00b7 devices', 252],
  ]
  for (const [label, note, y] of stack) {
    const isKernel = label.startsWith('operating')
    const isHw = label === 'hardware'
    parts.push(os11cBox(180, y, 340, 56, isKernel ? os11cC.panel2 : isHw ? os11cC.faint : os11cC.panel, isKernel ? os11cC.orange : isHw ? os11cC.teal : os11cC.green, 9, isKernel ? 1.8 : 1.5, '', isHw ? 0.18 : 1))
    parts.push(os11cT(350, y + 33, label, 12.5, isHw ? os11cC.tealInk : os11cC.ink, 'middle', '700'))
    parts.push(os11cT(532, y + 33, note, 10.5, os11cC.mid, 'start', '500'))
  }
  parts.push(os11cLine(180, 172, 520, 172, os11cC.orange, 1.6, '6 5'))
  parts.push(os11cBox(330, 160, 40, 24, os11cC.panel, os11cC.orange, 4, 1.8))
  parts.push(os11cT(532, 176, 'the system-call door', 10.5, os11cC.orange, 'start', '700'))
  parts.push(os11cT(350, 326, 'every request crosses the door \u2014 no program touches layer 0 directly', 11, os11cC.amber, 'middle', '600'))
  parts.push('</svg>')
  return parts.join('')
}

export const blocks11c: Block[] = [
  { kind: 'heading', text: 'The Services Census: Nine Things the Manager Does' },
  { kind: 'para', text: 'Definitions and illusions say what the manager is. A census says what it does. And the classical census — nine services in two halves — is the most examinable paragraph in this chapter. Six services face the user: they exist to be helpful to the people and programs who use the machine. Three services face the system: they exist not for the user\u2019s convenience but for the machine\u2019s own efficient operation. Memorize the split before the items. Examiners love the boundary as much as the list: 9 = 6 + 3, and which half a service belongs to is itself an answer.' },
  { kind: 'table', caption: 'The services census — six user-facing services, three system-facing (OSC 2.1)', head: ['service', 'half', 'what the manager actually does'], rows: [
    ['user interface', 'user-facing', 'the face of the machine: CLI, GUI or touch screen'],
    ['program execution', 'user-facing', 'load a program into memory, run it, let it end — normally or abnormally'],
    ['I/O operations', 'user-facing', 'move bytes to and from files and devices on the program\u2019s behalf'],
    ['file-system manipulation', 'user-facing', 'read, write, create, delete, search and list files and directories; manage permissions'],
    ['communications', 'user-facing', 'exchange data between processes — shared memory or message passing, local or networked'],
    ['error detection', 'user-facing', 'watch CPU, memory, devices and programs; halt, terminate or report on failure'],
    ['resource allocation', 'system-facing', 'assign CPU time, memory, storage and devices among competing processes'],
    ['logging', 'system-facing', 'record who used how much — for accounting bills or usage statistics'],
    ['protection and security', 'system-facing', 'authenticate users, control every access, defend devices and connections'],
  ] },
  { kind: 'figure', caption: 'The services census in two columns: the six user-facing services (cream, left) exist to be helpful to the user; the three system-facing services (amber, right) exist for the machine\u2019s own efficiency. One manager, two audiences — 9 = 6 + 3.', svg: os11cServicesSvg() },
  { kind: 'para', text: 'The census panel\u2019s first service is the one on your desk right now: the user interface, in one of three classical forms. A command-line interface (CLI) takes text commands typed in a specific format with specific options — you type exactly what you want, like reading out a shopping list. A graphical user interface (GUI) is a window system with a pointing device to direct I/O, choose from menus and make selections, plus a keyboard for text — you point, you click, you choose. A touch-screen interface — the mobile form — lets users slide fingers and press on-screen buttons. Some systems provide two or all three at once; a desktop Linux machine routinely runs a GUI with terminal windows full of CLI inside it. The interface is where the convenience census is won or lost, and it is the only service whose absence you notice in the first second.' },
  { kind: 'para', text: 'Program execution is the second service, and the quietest — three verbs hiding three machineries. The system must be able to load a program into memory and run it, and the program must be able to end its execution, either normally or abnormally, indicating an error. Loading means finding the program\u2019s bytes on the disk — that is the file-system service working. Running means granting memory and a share of the CPU — that is resource allocation working. Ending normally means the exit status is collected and the memory reclaimed. Ending abnormally means the failure is trapped and contained without felling the machine — error detection working. No service in the census stands alone: they call one another, which is exactly why the manager is one program and not nine contractors.' },
  { kind: 'para', text: 'The third and fourth services carry your data. I/O operations exist because a running program may need to involve a file or a device. And — for reasons of efficiency and protection — users cannot control I/O devices directly, so the manager must provide the means. File-system manipulation is the named-object machinery layered on top: programs read and write files and directories, create and delete them by name, search for a given file, and list file information. Systems with permissions management additionally allow or deny access based on file ownership. The pair\u2019s division of labor deserves one crisp sentence. The third service moves bytes; the fourth maintains names — courier service and address book, and both live behind the same door.' },
  { kind: 'para', text: 'The fifth service lets programs talk. There are many circumstances in which one process must exchange information with another — on the same computer, or between processes on different machines tied together by a network. The census allows exactly two mechanisms. In **shared memory**, two or more processes read and write a common section of memory — fast, informal, but confined to one machine, like two cooks sharing one counter. In **message passing**, packets of information in predefined formats move between processes by way of the operating system itself — costlier per byte, but safe across machines, like the cooks passing sealed notes through a waiter who checks addresses. Which mechanism fits which problem is an engineering trade that later chapters will price. The census here fixes only the vocabulary, and both of its terms are examination staples.' },
  { kind: 'para', text: 'The sixth service is the night watchman. Error detection runs constantly, because errors occur in three places: in the CPU and memory hardware (a memory error, a power failure), in the I/O devices (a parity error on a disk, a connection failure on a network, a printer out of paper), and in the user programs themselves (an arithmetic overflow, an attempt to reach an illegal memory location). For each error the watchman has three possible actions, in ascending severity: return an error code and let the process cope; terminate the offending process and let everyone else continue; or halt the entire system because nothing else is safe. Choosing the action is a judgment call. And judgment calls are what illustrations are for.' },
  { kind: 'example', title: 'Illustration 3. Five failure reports, three possible actions', steps: [
    'Take the reports in the order a support queue would deliver them: a disk reports a parity error; a spreadsheet hits arithmetic overflow; a network connection fails mid-transfer; a process reaches into another process\u2019s memory; the power fails.',
    'Parity error on a disk: an I/O-device error — the drive read a block back and its check bits disagreed. Action: return an error code (or retry the read); the machine is healthy, one block flaked.',
    'Arithmetic overflow: a user-program error — the program demanded a number bigger than its format holds. Action: report to the offender with an error code it may catch; if it does not, the offender is terminated.',
    'Network connection failure: an I/O-device error of the connection kind. Action: return an error code to the process, which may retry — no halt, no termination.',
    'Illegal memory access: a user-program error of the dangerous kind — one program inside another\u2019s state. Action: terminate the offender; everyone else must be protected.',
    'Power failure: the CPU-and-memory hardware class — volatile memory is dying as we speak. Action: halt the system; there is nothing left to protect.',
  ], answer: 'Error code: disk parity, network failure, and overflow when handled; terminate: overflow unhandled and illegal access; halt: power failure' },
  { kind: 'para', text: 'The right-hand column of the census is shorter but harder-nosed, and none of its three services exists to please you. **Resource allocation**: when multiple processes run at once, resources must be assigned among them — CPU cycles, main memory and file storage get special allocation code, I/O devices get general request-and-release code, and the CPU question is hard enough that systems carry dedicated CPU-scheduling routines weighing CPU speed, the waiting processes, the number of cores and more. **Logging**: keep track of which programs used how much and what kinds of resources — for accounting, so users can be billed, or for accumulating usage statistics that help administrators reconfigure the machine. **Protection and security**: ensure that all access to system resources is controlled; make users authenticate themselves, usually with a password; defend external I/O devices, network adapters included, from invalid access attempts; and record connections so break-ins can be detected. The textbook\u2019s proverb deserves the last word: a chain is only as strong as its weakest link.' },
  { kind: 'callout', tone: 'exam', title: 'This census is a syllabus line', text: 'The GATE CSE syllabus (section S8) and the UGC NET computer-science syllabus (unit U5) both carry the line \u201cBasics of operating systems: structure, operations and services, system calls, system boot.\u201d The 6 + 3 census you just learned IS the \u201coperations and services\u201d clause of that line — lesson 1.2 supplies \u201csystem calls,\u201d lesson 1.3 supplies \u201cstructure,\u201d lesson 1.4 supplies \u201csystem boot,\u201d and the unit review 1.R wires them together. When an examination asks \u201cwhich of the following is an operating-system service,\u201d it is asking you to recite this census and respect its two halves; the classic distractors are things the manager enables but does not provide (a compiler, an application\u2019s undo stack) and hardware functions it rides but does not perform (caches, DMA).' },
  { kind: 'heading', text: 'The Manager\u2019s Reflex: Interrupts and DMA' },
  { kind: 'para', text: 'Everything in this lesson — the census, the illusions, the door — rides one hardware reflex that the manager did not build but cannot live without: the **interrupt**. Hardware may trigger an interrupt at any time by signalling the CPU across the system bus. The CPU stops what it is doing, saves just enough state, and jumps to a fixed location where the servicing routine lives — and when the routine returns, it resumes the interrupted computation as though nothing happened. This is how a device controller taps the kernel\u2019s shoulder: the disk is ready, the network has a packet, the keyboard has a character. Without interrupts the manager would have to poll — ask every device in turn, forever, \u201canything yet?\u201d — and burn the very cycles it is paid to allocate. With interrupts the manager can be event-driven: silent until tapped, then exactly as busy as reality requires. Computer Organization & Architecture owns the electronics of the reflex. Operating systems merely ride it, everywhere, always.' },
  { kind: 'para', text: 'Two refinements make the reflex industrial. First, dispatch must be fast, so the hardware keeps a table — the **interrupt vector** — of handler addresses indexed by the number a device sends with its request. On x86 machines the vector census splits cleanly: events 0\u201331 serve exceptions and nonmaskable error conditions, and events 32\u2013255 serve the maskable device interrupts the CPU may briefly ignore during critical work. Second, bulk data must not interrupt per byte. For small transfers, interrupt-driven I/O is fine, but for blocks it drowns the CPU — so **direct memory access (DMA)** hands the whole job to the device controller, which moves an entire block between the device and memory with no CPU intervention and raises exactly one interrupt per block, where byte-at-a-time I/O would have raised one interrupt per byte. While the controller works, the CPU is free to run anything else. That single sentence is the electronics behind multitasking, and behind the manager\u2019s calm.' },
  { kind: 'callout', tone: 'insight', title: 'When does the kernel ever run?', text: 'Students rarely ask this aloud, and the answer reframes everything above: the kernel runs between the cracks. When a device taps (an interrupt). When a program knocks (a system call). When a computation breaks (an exception). When a timer ends a time slice. The kernel is not a loop spinning forever at the bottom of the machine; it is a parliament of handlers that events summon. That is why the trap census — the three ways the CPU enters the kernel — opens lesson 1.2, and why the boot tour of lesson 1.4 is really the story of the machine\u2019s first taps. The manager\u2019s entire life is a response to being knocked on.' },
  { kind: 'para', text: 'So return to the opening question with the manager priced honestly. What is an operating system? It is the one program running at all times — the kernel — surrounded by its court of system programs, governing hardware it does not own on behalf of programs it did not write. It sells three illusions — the exclusive machine, endless memory, durable named files. It runs a nine-service census: six services for your convenience and three for the machine\u2019s efficiency. It rules through a door it guards, and it stays solvent on a reflex — the interrupt — that the hardware provides for free. None of this is magic. All of it is manufactured, inspectable machinery, and the rest of this book is the factory tour, one bridge per chapter. One question this lesson has deliberately dodged: if the manager owns everything and every program owns nothing, how does an ordinary program ask for anything — one file, one byte, one process? Through the door with the guard: the system call. Lesson 1.2 opens it.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'When this book says the operating system is \u201cthe one program running at all times,\u201d it is naming', options: [
      'the shell that prints your prompt and reads your commands',
      'every utility in the system toolbox, rm included',
      'everything the vendor ships when you order \u201cthe operating system\u201d',
      'the middleware frameworks that ship under a mobile application',
      'the kernel — and only the kernel',
    ], answer: 4, explain: 'That phrase is the narrow reading, and it names the kernel: the one program running at all times, the resident spine of the machine. The shell (first option) is a system program that happens to run early — the kernel\u2019s court, not the kernel; utilities like rm (second option) are system programs too. \u201cEverything the vendor ships\u201d (third option) is the inclusive reading — a real definition, but not this one; middleware (fourth option) is the mobile frameworks layer, likewise outside the narrow reading. This book prices the kernel, and this question tests that you know it.' },
    { q: 'The classical metaphor compares the operating system to a government. The precise point of the metaphor is that the OS', options: [
      'passes laws the hardware is obliged to obey',
      'performs no useful function by itself — it provides the environment in which other programs do useful work',
      'is elected by its users at every boot',
      'owns all the files and rents them out to users',
      'is written and maintained by a government standards body',
    ], answer: 1, explain: 'The metaphor\u2019s point is austerity: like a government, the operating system performs no useful function by itself — it simply provides an environment within which other programs can do useful work. Hardware obeys physics, not OS legislation (first option); nothing is elected at boot (third option); files are owned by users and groups, not rented by the kernel (fourth option). The last option mistakes a standard for a system: the POSIX family is indeed maintained by a standards body, but it specifies interfaces — it is not an operating system and writes none.' },
    { q: 'A spreadsheet is certain it owns a vast private address space; the machine really has 8 GiB of shared RAM. Which illusion is this, and which chapter of this book takes its bridge apart?', options: [
      'the exclusive machine — cashed in chapter 2',
      'durable named files — cashed in chapter 7',
      'the exclusive machine — cashed in chapter 6',
      'endless memory — cashed in chapter 6',
      'endless memory — cashed in chapter 7',
    ], answer: 3, explain: 'The belief in a huge, private address space is the endless-memory illusion, and chapter 6 (Memory Management) dismantles its bridge — virtual memory mapping private addresses onto scarce shared RAM. The exclusive machine (first and third options) is the CPU illusion, cashed in chapters 2 and 3, not 6; durable named files (second option) is the storage illusion, cashed in chapter 7; the last option mis-files the memory illusion under the files chapter. Every illusion has exactly one cashing chapter — the mapping is the point of the bridge panel.' },
    { q: 'Which one of the following belongs to the system-facing half of the 6 + 3 services census?', options: [
      'resource allocation',
      'user interface',
      'program execution',
      'file-system manipulation',
      'communications',
    ], answer: 0, explain: 'The system-facing half is exactly three services: resource allocation, logging, and protection and security — they exist to ensure the machine\u2019s own efficient operation, not to be helpful to the user. The user interface (second option), program execution (third option), file-system manipulation (fourth option) and communications (fifth option) are all members of the user-facing six. Remember the boundary as a rule: if the service would still matter with nobody logged in, it is probably system-facing.' },
    { q: 'Direct memory access (DMA) lets the manager stay event-driven during bulk transfers because', options: [
      'the CPU polls every byte until the device reports readiness',
      'interrupts are disabled for the whole duration of the transfer',
      'the controller moves an entire block and raises ONE interrupt per block — not one per byte',
      'the kernel copies each byte out of the controller\u2019s buffer itself',
      'the device writes its data straight into the CPU\u2019s registers',
    ], answer: 2, explain: 'Under DMA the device controller transfers an entire block between the device and memory with no CPU intervention, and raises one interrupt per block — where low-speed, byte-at-a-time interrupt-driven I/O would raise one interrupt per byte. So the manager learns of finished work with a single tap and stays event-driven. Polling every byte (first option) is precisely the busy-wait DMA abolishes; disabling interrupts (second option) would deafen the manager rather than calm it; the kernel copying bytes itself (fourth option) is the CPU work DMA exists to avoid; and devices reach memory over the bus, never into the CPU\u2019s registers (fifth option).' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Price your laptop\u2019s memory honestly. (a) How many bytes are in 8 GiB of RAM? (b) On which ladder rung — and as which power of two — does one gigabyte sit? (c) A 64-bit program is promised an address space of 2\u2074\u2076 bytes. How many times larger is the promise than the RAM, and which illusion is this?', solution: [
        'Take the ladder rung: one gigabyte is the 2\u00b3\u2070 rung — exactly 1,073,741,824 bytes on the honest 1,024-based count.',
        'So, 8 GiB = 8 \u00d7 1,073,741,824 = 8,589,934,592 bytes, which is 2\u00b3\u00b3 bytes since 8 = 2\u00b3.',
        'Now, the promise: 2\u2074\u2076 bytes \u2248 7 \u00d7 10\u00b9\u00b3 bytes — roughly 70,368,744,177,664 of them.',
        'Compare the exponents: 2\u2074\u2076 / 2\u00b3\u00b3 = 2\u00b9\u00b3 = 8,192, so the belief is 8,192 times the physical RAM — the ladder strip below marks both positions.',
        'Hence this is the endless-memory illusion — every process believes in a huge private address space — and chapter 6 (Memory Management) takes the bridge apart.',
      ], answer: '8,589,934,592 bytes (= 2\u00b3\u00b3); the gigabyte rung is 2\u00b3\u2070 = 1,073,741,824 bytes; the 2\u2074\u2076 promise is 2\u00b9\u00b3 = 8,192 \u00d7 the RAM — the endless-memory illusion, cashed in chapter 6', figures: [
        { caption: 'The storage ladder KB \u2192 PB on a power-of-two scale, with the laptop\u2019s 8 GiB (2\u00b3\u00b3) marked just above the GB rung and the 2\u2074\u2076-byte belief between the TB and PB rungs — a gap of 2\u00b9\u00b3 = 8,192 \u00d7.', svg: os11cLadderSvg() },
      ] },
      { q: 'A disk block of 4,096 bytes must travel from the drive into memory. Count the interrupts (a) under byte-at-a-time interrupt-driven I/O and (b) under DMA — and say in one clause why the manager prefers the second.', solution: [
        'Take the block: 4,096 bytes = 4 \u00d7 1,024 — four kilobytes on the honest count.',
        'So, byte-at-a-time interrupt-driven I/O raises one interrupt per byte: 4,096 interrupts for one block.',
        'Now, under DMA the device controller moves the whole block with no CPU intervention and raises one interrupt per block — exactly 1.',
        'Hence DMA turns 4,096 shoulder-taps into 1; the manager stays event-driven without drowning, and the CPU runs other programs while the controller works.',
      ], answer: '4,096 interrupts versus 1 — DMA moves the entire block and signals once per block' },
    ] },
    { level: 'L2', questions: [
      { q: 'Name the service. For each demand below, say which of the nine census services answers it, and which side of the census that service sits on: (i) \u201cload my program and start it running\u201d; (ii) \u201cbill this department for its share of CPU time\u201d; (iii) \u201cthese two processes on one machine must exchange data\u201d; (iv) \u201cmany processes are ready — who gets the CPU next?\u201d; (v) \u201ccheck this password before letting the login continue.\u201d', solution: [
        'Take the census halves first: six user-facing services (user interface, program execution, I/O operations, file-system manipulation, communications, error detection) and three system-facing (resource allocation, logging, protection and security).',
        'So, (i) loading and starting a program is program execution — user-facing.',
        'Now, (ii) billing for CPU time is the accounting use of logging — system-facing.',
        'Check (iii): two processes exchanging data on one machine is communications, by shared memory or message passing — user-facing.',
        'And (iv) choosing among ready processes is resource allocation — system-facing.',
        'Hence (v) checking a password is authentication, the front door of protection and security — system-facing.',
      ], answer: 'program execution (user-facing); logging (system-facing); communications (user-facing); resource allocation (system-facing); protection and security (system-facing)' },
      { q: 'Rebuild the sandwich. A friend lists the machine\u2019s layers as: compiler, hardware, web browser, kernel. Put them back in bottom-up order, say where the system-call door sits, and name the ladder level the web browser lives on.', solution: [
        'Take the census: bottom-up, the sandwich is hardware \u2192 operating system (kernel) \u2192 system programs \u2192 application programs.',
        'So, the compiler is a system program — the third layer up; the web browser is an application program — the top layer.',
        'Now, the door: the system-call interface is the guarded boundary between the kernel and the system programs, and every request from above crosses it — the strip below shows the rebuilt order with the door marked.',
        'Check the ladder: on the five-level ladder the browser lives in user applications, above the shell level and above the system-call level, with only requests traveling down.',
        'Hence the order is hardware, kernel, compiler, web browser — and the browser never touches layer 0 itself; it asks through the door.',
      ], answer: 'hardware \u2192 kernel \u2192 compiler (system programs) \u2192 web browser (application programs); the door sits on the kernel\u2013system-programs boundary; the browser lives in the user-applications level', figures: [
        { caption: 'The sandwich rebuilt bottom-up — hardware, kernel, system programs, application programs — with the system-call door on the kernel boundary and the user on top, never at layer 0.', svg: os11cOrderSvg() },
      ] },
      { q: 'Error triage, continued. Classify each report by its error class, and name the action the manager takes: (i) the printer is out of paper; (ii) an unrecoverable memory error is signalled; (iii) a process reaches into another process\u2019s memory; (iv) the network connection drops mid-transfer.', solution: [
        'Take the classes first: errors live in the CPU and memory hardware, in the I/O devices, and in the user programs — and the actions run from halting the system to terminating the offender to returning an error code.',
        'So, (i) a printer out of paper is an I/O-device error; the sane action is to report it — an error code or a retry — because the machine itself is healthy.',
        'Now, (ii) an unrecoverable memory error belongs to the CPU-and-memory-hardware class; the manager cannot compute on trust any more, so it halts the system.',
        'Check (iii): one process reading another\u2019s memory is a user-program error of the dangerous kind — terminate the offender, protect everyone else.',
        'Hence (iv) a dropped connection is an I/O-device error of the connection kind — return an error code to the process, which may retry; no halt, no termination.',
      ], answer: 'printer (I/O device, error code/retry); memory error (hardware, halt); illegal access (user program, terminate); dropped connection (I/O device, error code)' },
    ] },
    { level: 'L3', questions: [
      { q: 'A photo app on your phone makes three promises to its own code: my taps get serviced even with dozens of other apps alive; my giant edit buffer fits no matter what; my saved photos are there, by name, after a power cut. Map each promise to its illusion and to the chapter that cashes it.', solution: [
        'Take the census of illusions: the exclusive machine (every program believes the CPU is its own), endless memory (every process believes in a huge private address space), durable named files (bytes organized as named objects that survive power-off).',
        'So, taps serviced among dozens of living apps is the exclusive machine — multiplexing, cashed in chapter 2 (Processes and Threads) and chapter 3 (CPU Scheduling).',
        'Now, the giant buffer that \u201cfits\u201d no matter what is endless memory — virtual memory, cashed in chapter 6 (Memory Management).',
        'Check the photos: bytes that survive a power cut and are found by name are durable named files — cashed in chapter 7 (File Systems and I/O); the grid below marks the full mapping.',
        'Hence all three promises are manufactured — the phone really has a few cores, a few GiB, and a block-addressed flash chip.',
      ], answer: 'taps \u2192 the exclusive machine \u2192 chapters 2 and 3; the buffer \u2192 endless memory \u2192 chapter 6; the photos \u2192 durable named files \u2192 chapter 7', figures: [
        { caption: 'The illusion \u2192 chapter mapping grid: exclusive machine checked against chapters 2 + 3, endless memory against chapter 6, durable named files against chapter 7.', svg: os11cGridSvg() },
      ] },
      { q: 'A vendor slide reads: \u201c16 cores — 16\u00d7 the throughput!\u201d Price the claim honestly, name the two costs the slide hides, and give the term for the architecture in which every core is a peer running both operating-system functions and user processes.', solution: [
        'Take the pin: with N processors the speed-up is less than N — adding CPUs raises throughput, but not in proportion.',
        'So, for 16 cores the honest ceiling on the claim is \u201cless than 16\u00d7\u201d — directionally right, numerically generous.',
        'Now, the two hidden costs: coordination overhead — keeping the cooperating parts working correctly costs processor time itself — and contention for shared resources such as memory and the system bus.',
        'Check the term: peers that perform all tasks, operating-system functions and user processes alike, make the machine a symmetric multiprocessing (SMP) system.',
        'Hence the slide should read \u201c16 cores, less than 16\u00d7\u201d — the manager will schedule those cores well, but nobody multiplexes for free.',
      ], answer: 'Less than 16\u00d7 — the hidden costs are coordination overhead and contention for shared resources; the peer architecture is symmetric multiprocessing (SMP)' },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// seat 1.2 — section A (part-os12-a.ts, authored by the 12 seat agent)
// ----------------------------------------------------------------===========

// ---------------------------------------------------------------------------
// Seat 1.2 — System Calls: Kernel versus User — part a (of c)
// SVG kit for this part: the mode-transition diagram (Figure kit file a).
// House palette: the vivid warm figure law (no blue, no indigo).
// ---------------------------------------------------------------------------
const os12aInk = '#1e293b'
const os12aMid = '#64748b'
const os12aTeal = '#059669'
const os12aTealInk = '#334155'
const os12aAmber = '#d97706'
const os12aOrange = '#7c3aed'
const os12aRed = '#dc2626'
const os12aGreen = '#2563eb'
const os12aPanel = '#e2e8f0'
const os12aPanel2 = '#e2e8f0'
const os12aSep = '#94a3b8'
const os12aWhite = '#ffffff'
const os12aFont = 'ui-sans-serif, system-ui, sans-serif'

const os12aTxt = (
  x: number,
  y: number,
  s: string,
  size = 13,
  color = os12aInk,
  anchor = 'middle',
  weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${os12aFont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${os12aWhite}" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const os12aBox = (
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  stroke: string,
  sw = 1.8,
  r = 10,
): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const os12aLine = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  sw = 1.5,
  dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const os12aArrow = (x1: number, y1: number, x2: number, y2: number, color: string, sw = 2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hx = x2 - 9 * Math.cos(ang)
  const hy = y2 - 9 * Math.sin(ang)
  const s = 4.6
  const a1x = x2 + (s - 1) * Math.cos(ang)
  const a1y = y2 + (s - 1) * Math.sin(ang)
  const a2x = hx + s * Math.sin(ang)
  const a2y = hy - s * Math.cos(ang)
  const a3x = hx - s * Math.sin(ang)
  const a3y = hy + s * Math.cos(ang)
  return (
    os12aLine(x1, y1, hx, hy, color, sw) +
    `<polygon points="${a1x.toFixed(1)},${a1y.toFixed(1)} ${a2x.toFixed(1)},${a2y.toFixed(1)} ${a3x.toFixed(1)},${a3y.toFixed(1)}" fill="${color}"/>`
  )
}

// Body figure 1 — the mode transition, our own layout (OSC Fig 1.13 as arc reference):
// user process left, kernel right, the vertical trust boundary, the trap crossing
// down, the return crossing back, the mode bit flipping 1 → 0 → 1.
function os12ModeTransitionSvg(): string {
  const p: string[] = []
  p.push(os12aLine(360, 30, 360, 414, os12aAmber, 1.6, '7 5'))
  p.push(os12aTxt(360, 24, 'the trust boundary', 12.5, os12aTealInk))
  p.push(os12aTxt(190, 58, 'USER MODE · mode bit = 1', 13, os12aInk))
  p.push(os12aTxt(530, 58, 'KERNEL MODE · mode bit = 0', 13, os12aTealInk))
  p.push(os12aBox(60, 74, 260, 62, os12aPanel, os12aGreen))
  p.push(os12aTxt(190, 100, 'user process executing', 13, os12aInk))
  p.push(os12aTxt(190, 122, 'ordinary instructions only', 12, os12aMid))
  p.push(os12aBox(400, 172, 260, 62, os12aPanel2, os12aGreen))
  p.push(os12aTxt(530, 198, 'trap: the syscall instruction', 12.5, os12aInk))
  p.push(os12aTxt(530, 220, 'hardware flips the bit 1 → 0', 12, os12aOrange))
  p.push(os12aBox(400, 266, 260, 62, os12aPanel2, os12aGreen))
  p.push(os12aTxt(530, 292, 'kernel routine executes the call', 12.5, os12aInk))
  p.push(os12aTxt(530, 314, 'privileged instructions allowed', 12, os12aMid))
  p.push(os12aBox(60, 350, 260, 62, os12aPanel, os12aGreen))
  p.push(os12aTxt(190, 376, 'user process resumes', 13, os12aInk))
  p.push(os12aTxt(190, 398, 'the mode bit returns to 1', 12, os12aMid))
  p.push(os12aArrow(300, 136, 430, 172, os12aOrange))
  p.push(os12aTxt(470, 152, 'the trap · bit 1 → 0', 12.5, os12aOrange))
  p.push(os12aArrow(530, 234, 530, 266, os12aAmber))
  p.push(os12aArrow(420, 328, 290, 350, os12aTeal))
  p.push(os12aTxt(240, 332, 'the return · bit 0 → 1', 12.5, os12aTealInk))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 430" role="img" aria-label="Mode transition diagram: a user process executing in user mode with the mode bit at 1 traps into kernel mode where the bit is 0 and the system call executes, then returns to user mode with the bit back at 1">${p.join('')}</svg>`
}

export const blocks12a: Block[] = [
  { kind: 'heading', text: 'The Only Door in the Wall' },

  { kind: 'para', text: 'Lesson 1.1 ended with a closed door. Remember the picture from that lesson? The operating system is the manager layer. It owns the machine outright — every device, every block of memory, every tick of processor time. And it sells programs three illusions: the exclusive machine, endless memory, and durable named files. Now the picture leaves a big question hanging. If the manager owns everything, and an ordinary program owns nothing, how does the program ever get anything done? It cannot read a file. It cannot light a pixel. It cannot even end its own existence — not without touching hardware that belongs to the manager. So what is left for the program to do? It can ask. And asking is not a metaphor here. There is a literal instruction, a literal doorway in the processor, and a literal guard built into the hardware. That doorway is this whole lesson.' },

  { kind: 'para', text: 'Why not simply let programs touch the hardware directly? Because of the trust problem. And it has two faces. Face one is accidents. In this system, many programs are alive at once — that is the multiprogramming arrangement that makes the exclusive-machine illusion possible. One buggy program writes one wrong disk block, and another program’s file is destroyed. One stray pointer can scribble over a neighbour’s memory, like drawing all over a friend’s colouring book. Face two is meanness. A program that can read the disk and the memory directly can read another user’s secrets. And no software lock would stop it. Why not? Because the lock and the intruder would run the same instructions, on the same hardware, with the same reach. Protection enforced purely in software is protection by agreement. And agreements do not survive contact with bugs or with adversaries. So if the operating system is to protect programs from one another and from themselves, the help has to come from below the software. It has to come from the hardware itself.' },

  { kind: 'para', text: 'The hardware answer is disarmingly small. Give the processor a way to tell two situations apart: code executing on behalf of the operating system, and code executing on behalf of everybody else. That is all. With that one distinction wired into the CPU, the hardware can refuse what software could only forbid. When ordinary code reaches for a device register, the processor itself declines to run the instruction. Two execution modes. One bit to tell them apart. A short list of instructions reserved to the trusted side. This is the entire foundation — and everything else in this lesson, the traps, the system-call numbers, the six categories, the shell, is machinery built on top of it.' },

  { kind: 'para', text: 'A note on where this sits in your library. The computer-fundamentals shelf already named this territory in its lesson on system software. There, system software is the operating system plus utility programs plus device drivers — and this book’s job is to take that manager apart. Computer Organization and Architecture owns the machine beneath: the instruction set, the registers, the memory hierarchy. Digital Logic Design built the gates it all runs on. But none of those shelves does what we do here. We price the boundary itself: the exact line where trusted code ends and untrusted code begins, and the protocol the two sides use to talk across it. This lesson is that protocol.' },

  { kind: 'callout', tone: 'insight', title: 'The guard is made of hardware, not software', text: 'Any protection the operating system tries to enforce in software alone can be undone by a program with the same hardware access. The protector and the attacker would be equals. The mode bit works because it is not a variable a program can reach. It lives inside the CPU, and only a trap or a return ever changes it. Every secure operating-system design begins from this one hardware gift.' },

  { kind: 'heading', text: 'Two Modes and the Mode Bit' },

  { kind: 'para', text: 'At the very least, a system that intends to protect itself needs two modes of operation. Think of them as two name badges. The first is **user mode**, where applications, libraries and every ordinary program run. The second is **kernel mode**, which the literature also calls supervisor mode, system mode, or privileged mode. Learn all four names: textbooks, examinations and real documentation use them interchangeably. How does the CPU tell the two badges apart? A bit is built right into the processor hardware: the **mode bit**. A bit is the smallest thing a computer can remember — it holds only a 0 or a 1, like a light switch that is off or on. When the bit is 0, the processor is in kernel mode, executing on behalf of the operating system. When the bit is 1, the processor is in user mode, executing on behalf of a user program. One bit, two worlds. And the direction of authority is fixed: kernel code can do everything, and user code can do only what the kernel allows.' },

  { kind: 'para', text: 'The mode bit also has a life cycle worth memorising, because it tells you who is in charge at every moment of a machine’s uptime. At system boot, the hardware starts in kernel mode, bit at 0 — so the first code to run is trusted by default. Lesson 1.4 will watch that first code wake up, stage by stage. The operating system then loads and starts user applications. Before passing control to any of them, it sets the mode bit to 1. And whenever a trap or an interrupt occurs, the hardware switches the bit back to 0 — so the operating system always regains control in kernel mode. One last rule: the system always switches to user mode before handing the processor back to a user program. Around and around it goes. The kernel lends the machine out, and every event of significance returns it.' },

  { kind: 'table', caption: 'The mode bit’s two worlds: who runs where, and what the CPU permits on each side.', head: ['Mode bit', 'Name (all its names)', 'Who runs there', 'What the CPU allows'], rows: [
    ['0', 'kernel mode — also supervisor, system or privileged mode', 'the operating system kernel: the one program running at all times (lesson 1.1’s narrow definition)', 'every instruction, including the privileged families: I/O device control, timer management, interrupt management, halt, memory-mode switches'],
    ['1', 'user mode', 'applications, libraries, command interpreters — everything that is not the kernel', 'ordinary instructions only; a privileged attempt is refused and traps to the kernel'],
  ] },

  { kind: 'para', text: 'Inside kernel mode, the hardware designates a class of machine instructions as **privileged instructions** — instructions that could cause harm, and that therefore may run only when the mode bit is 0. Privileged means “saved for the boss”. The classic families are I/O device control, timer management, interrupt management, halt and restart, and the switches that reconfigure memory protection. One of them is the most special of all: the instruction that changes the mode bit itself. Now watch what happens when a program attempts a privileged instruction while the bit is 1. The hardware does not run it. The attempt is treated as illegal, and it traps to the operating system, exactly as any other fault would. Notice the clever shape of this arrangement. The hardware neither crashes nor silently ignores the request — it escalates. The refusal itself becomes an event the kernel can handle. That is why a protection violation ends in an orderly error message, not a burned machine.' },

  { kind: 'para', text: 'How many modes should a processor offer? The x86 family answers with protection rings. Picture four circles, one inside the other, numbered 0 through 3: ring 0 is the most privileged and ring 3 the least. Mainstream operating systems use exactly two of the four: the kernel lives in ring 0, and everything else lives in ring 3. What about rings 1 and 2? They were designed for operating-system services of intermediate trust — code that needs more than a user program but less than the kernel — yet in practice they are rarely used. The mainstream verdict, in other words, is that one hard boundary is the sweet spot. Where a driver or a subsystem lives relative to that boundary is a policy decision each system makes for itself. Lesson 1.3 will price the consequences of that decision when it surveys the kernel structures.' },

  { kind: 'para', text: 'Why do two levels suffice for mainstream systems? Because trust behaves as a threshold rather than a spectrum once you decide where the kernel’s job ends. A light switch, not a dimmer. Anything that must manipulate devices, the timer, or memory protection directly has to stand inside the trusted circle — there is no useful half-trusted instruction set for that work. Everything else — a compiler, a browser, a database, the shell you will meet at the end of this lesson — needs nothing more than ordinary arithmetic, ordinary memory access, and the ability to ask. Rings 1 and 2 would earn their keep only if a mainstream system parked a large population of services permanently in the middle. The industry’s repeated answer has been to move services either fully into the kernel, for speed, or fully out to user programs, for safety. The middle stayed empty.' },

  { kind: 'callout', tone: 'historical', title: 'MULTICS and the rings that surrounded it', text: 'The ring idea is older than the processors that sell it. MULTICS — the large, ambitious multiuser system — turned protection into many rings, one inside the other, like the layers of an onion. Its big question, “how much do you trust this code?”, got a number with many values as the answer. Each ring could call inward, but only under strict rules. Later, when protection rings were wired into real processor hardware, the designers built four. Mainstream practice, as we just saw, uses only the innermost and the outermost. A clever generalisation can live on in hardware long after practice has settled on its simplest case.' },

  { kind: 'para', text: 'Modes do not stop at two in the wider world, and two honest footnotes belong here. First: other processor architectures define additional modes of their own, so the count is a design decision, not a law of nature. Second: processors that support virtualization add a further mode for the virtual machine manager — the software that hosts whole operating systems as if they were ordinary programs. (Virtualization is one machine politely pretending to be many.) This extra mode sits on purpose between the two we know. It holds more privilege than a user program, so the virtual machine manager can create and manage virtual machines. It holds less than the kernel, so a guest operating system cannot touch the host’s real hardware. Chapter 9 cashes this idea in properly, when the manager itself gets managed.' },

  { kind: 'heading', text: 'Three Ways Across: the Trap Census' },

  { kind: 'para', text: 'A boundary is only useful if there is a safe way across it. So here is the census that organises everything else in this lesson — a census is a counted list, a careful count of what exists. There are exactly three ways the CPU crosses from user mode into kernel mode, and the hardware supervises every crossing. Door one is the **system call** — software asks. A program runs a special instruction, a generic trap instruction or a dedicated syscall instruction, that politely requests service from the kernel. This is the only crossing a program can choose to make. Door two is the **exception**, or error trap — the program faults. An illegal instruction. A reach into memory outside the program’s address space. A division that cannot finish. The hardware stops the program’s own execution and hands it to the kernel for judgement. Door three is the **interrupt** — hardware taps. A device controller finishes moving a block of data and signals the processor. The timer expires. The keyboard has a keystroke ready. None of these events asked the program’s permission, and none of them needed it.' },

  { kind: 'para', text: 'Lesson 1.1 met the interrupt machinery in detail, so one pointer across is enough here. The processor sorts these events through the **interrupt vector**, a table of routine addresses stored in low memory. Each event arrives carrying a number, and that number picks the table row. On x86 processors, vector numbers 0 through 31 carry the exceptions and nonmaskable events — the machine’s own error conditions. Vectors 32 through 255 carry the maskable device interrupts. The system call rides this same dispatch machinery. To the hardware, a system call is treated as a software interrupt: control passes through the vector into the kernel, with the mode bit set to 0. So what really separates the three doors? Not the plumbing. It is who chooses to open them — the program itself, the program’s own fault, or the hardware outside the program entirely.' },

  { kind: 'para', text: 'The exception door deserves one more look, because it is where protection violations arrive. When a user program attempts a privileged instruction, or touches memory it does not own, the hardware traps to the operating system — exactly as an interrupt would, through the same vector. The kernel examines the situation. For a genuine program error, its response is usually abnormal termination: an error message, and sometimes a dump of the program’s memory written to a file. Then a programmer can perform a post-mortem — an after-the-fact look at what went wrong. Or a debugger can do it; a debugger is a system program built for exactly this work. The same kernel code path also handles a program that asks to end itself. So errors are not special cases in this system’s design. They walk through the same door as everything else, and the kernel gets to judge every one.' },

  { kind: 'para', text: 'A word about words, because the terminology trips exam-takers every single year. Used carefully, an interrupt is asynchronous. That big word means: it arrives from outside the instruction stream — from a device or a timer — with no fixed relationship to whatever the program was executing. The system call and the error trap are the opposite. They are tied to the instruction stream, produced by the program’s own execution at a specific instruction. Casual usage blurs this. Some texts call the system call a software interrupt, since the hardware dispatches it through the same vector machinery. And the word exception is variously used for faults alone, or for every trap. When this book says **trap**, read it as the census defines it: a crossing of the boundary, of which there are three kinds. When an examination asks you to name the kinds, give the census answer — system call, exception, interrupt — not the word history.' },

  { kind: 'para', text: 'Now assemble the full walk — the mode-transition diagram below draws it for the system-call door. A user process is executing, mode bit at 1, running ordinary instructions. To get something done, it calls a system call — in practice through a library wrapper, a piece of ordinary user-mode code that we will take apart in the live walk later in this lesson. The wrapper executes the trap instruction. The hardware saves the program’s state, flips the mode bit from 1 to 0, and transfers control through the vector into the kernel. The kernel examines the request — a number identifies which service is being asked for — and dispatches to the right routine. The routine runs with every instruction available, does the work, and then the kernel executes a return: the mode bit flips back to 1, the saved state is restored, and the program resumes at the instruction after the trap. Two crossings per favour — one in, one out. And the mode bit tells you which world you are standing in at every step of the story.' },

  { kind: 'figure', caption: 'The mode transition, full cycle: a user process runs in user mode (mode bit 1), traps into the kernel (bit 0), the kernel routine runs with every instruction available, and the return flips the bit back to 1. There is no third state and no side door — the boundary is crossed only by a trap and repaid only by a return.', svg: os12ModeTransitionSvg() },

  { kind: 'para', text: 'One last piece of hardware must be named before the boundary story is complete, because dual mode by itself has a hole. What if a program simply never asks? An infinite loop can hog the whole processor and never call a system call at all. Then the kernel would never regain control, and the sharing that lesson 1.1 promised would exist only as a memory. The fix is the **timer**. Think of it as an alarm clock the kernel sets before it hands the room over. Before handing the processor to a user program, the kernel sets a timer to interrupt after a specified period. The classic implementation is a fixed-rate clock plus a counter that the operating system loads. Every tick decrements the counter, and when it reaches zero, an interrupt fires — through door number three. A ten-bit counter with a one-millisecond clock, for instance, gives the kernel a choice of intervals from 1 up to 1,024 milliseconds — the upper bound being $2^{10}$, the same power of two that lesson 1.1’s storage ladder uses to define a kilobyte. But the arithmetic is not the point. The point is this: the kernel’s control does not depend on any program’s goodwill.' },

  { kind: 'callout', tone: 'insight', title: 'Dual mode plus the timer: the honest pair', text: 'Dual mode means the kernel decides what untrusted code may do. The timer means the kernel decides how long untrusted code may run. Together they close both halves of the trust problem — the “what” and the “how long”. Everything in chapter 2 (Processes and Threads) and chapter 3 (CPU Scheduling) stands on this pair. When an examination asks why an infinite loop cannot capture the CPU forever, this pairing is the whole answer.' },

  { kind: 'para', text: 'Let us fix the census before moving on, because it is genuinely small and genuinely load-bearing. Two modes: user and kernel. One bit: 0 for kernel, 1 for user. A short list of privileged-instruction families — I/O device control, timer management, interrupt management, halt, memory-mode switches — that run only at 0. Three doors across the boundary: the system call, the exception, the interrupt. One dispatch mechanism: the vector and its numbered entries, with the timer making sure the kernel always comes back. What have we not answered yet? How a program asks politely. What does the asking look like from the programming side? What does the catalogue of favours contain? And what do the numbers underneath the names mean? That is the next section’s work: the application programming interface, the system-call table it fronts, and the six categories of asking.' },
]

// ---------------------------------------------------------------------------
// seat 1.2 — section B (part-os12-b.ts, authored by the 12 seat agent)
// ----------------------------------------------------------------===========

// ---------------------------------------------------------------------------
// Seat 1.2 — System Calls: Kernel versus User — part b (of c)
// SVG kit for this part: the six-category honeycomb and the write() walk.
// House palette: the vivid warm figure law (no blue, no indigo).
// ---------------------------------------------------------------------------
const os12bInk = '#1e293b'
const os12bMid = '#64748b'
const os12bTeal = '#059669'
const os12bTealInk = '#334155'
const os12bAmber = '#d97706'
const os12bOrange = '#7c3aed'
const os12bRed = '#dc2626'
const os12bGreen = '#2563eb'
const os12bPanel = '#e2e8f0'
const os12bPanel2 = '#e2e8f0'
const os12bSep = '#94a3b8'
const os12bWhite = '#ffffff'
const os12bFont = 'ui-sans-serif, system-ui, sans-serif'

const os12bTxt = (
  x: number,
  y: number,
  s: string,
  size = 13,
  color = os12bInk,
  anchor = 'middle',
  weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${os12bFont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${os12bWhite}" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const os12bBox = (
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  stroke: string,
  sw = 1.8,
  r = 10,
): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const os12bLine = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  sw = 1.5,
  dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const os12bArrow = (x1: number, y1: number, x2: number, y2: number, color: string, sw = 2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hx = x2 - 9 * Math.cos(ang)
  const hy = y2 - 9 * Math.sin(ang)
  const s = 4.6
  const a1x = x2 + (s - 1) * Math.cos(ang)
  const a1y = y2 + (s - 1) * Math.sin(ang)
  const a2x = hx + s * Math.sin(ang)
  const a2y = hy - s * Math.cos(ang)
  const a3x = hx - s * Math.sin(ang)
  const a3y = hy + s * Math.cos(ang)
  return (
    os12bLine(x1, y1, hx, hy, color, sw) +
    `<polygon points="${a1x.toFixed(1)},${a1y.toFixed(1)} ${a2x.toFixed(1)},${a2y.toFixed(1)} ${a3x.toFixed(1)},${a3y.toFixed(1)}" fill="${color}"/>`
  )
}

// One cell of the category honeycomb: name + roster lines + a pinned example.
const os12bCell = (
  x: number,
  y: number,
  name: string,
  roster1: string,
  roster2: string,
  roster3: string,
  example: string,
): string => {
  const p: string[] = []
  p.push(os12bBox(x, y, 225, 112, os12bPanel, os12bGreen, 1.8, 12))
  p.push(os12bTxt(x + 112, y + 26, name, 13, os12bInk, 'middle', '700'))
  p.push(os12bTxt(x + 112, y + 47, roster1, 12, os12bMid, 'middle', '500'))
  if (roster2) p.push(os12bTxt(x + 112, y + 65, roster2, 12, os12bMid, 'middle', '500'))
  if (roster3) p.push(os12bTxt(x + 112, y + 83, roster3, 12, os12bMid, 'middle', '500'))
  p.push(os12bTxt(x + 112, y + 101, example, 12.5, os12bAmber, 'middle', '700'))
  return p.join('')
}

// Body figure 2 — the six-category honeycomb: six cells around the one
// system-call interface, each cell with its roster and a pinned x86-64 example.
function os12CategoryHoneycombSvg(): string {
  const p: string[] = []
  p.push(os12bCell(40, 40, 'process control', 'end/abort · load/execute', 'wait/signal', 'allocate/free memory', 'execve = 59 · fork = 57'))
  p.push(os12bCell(495, 40, 'file management', 'create/delete · open/close', 'read/write/reposition', 'get/set attributes', 'read = 0 · write = 1'))
  p.push(os12bCell(40, 198, 'device management', 'request/release device', 'attach/detach', 'get/set device attributes', 'ioctl = 16'))
  p.push(os12bCell(495, 198, 'information maintenance', 'get/set time or date', 'get/set system data', '', 'getpid = 39'))
  p.push(os12bCell(40, 356, 'communications', 'create/delete pipe', 'get/set message attributes', 'send/receive message', 'pipe = 22'))
  p.push(os12bCell(495, 356, 'protection', 'get/set permissions', 'allow/deny user access', '', 'chmod = 90'))
  p.push(os12bLine(265, 96, 295, 234, os12bAmber, 1.4))
  p.push(os12bLine(265, 254, 290, 254, os12bAmber, 1.4))
  p.push(os12bLine(265, 412, 295, 274, os12bAmber, 1.4))
  p.push(os12bLine(495, 96, 465, 234, os12bAmber, 1.4))
  p.push(os12bLine(495, 254, 470, 254, os12bAmber, 1.4))
  p.push(os12bLine(495, 412, 465, 274, os12bAmber, 1.4))
  p.push(os12bBox(290, 208, 180, 92, os12bPanel2, os12bGreen, 2, 46))
  p.push(os12bTxt(380, 244, 'the system-call', 13.5, os12bInk))
  p.push(os12bTxt(380, 262, 'interface', 13.5, os12bInk))
  p.push(os12bTxt(380, 286, '— one trap door —', 12, os12bTealInk))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 500" role="img" aria-label="The six system call categories as a honeycomb around one system call interface: process control, file management, device management, information maintenance, communications and protection, each with its roster and an x86-64 example">${p.join('')}</svg>`
}

// Body figure 3 — the write() walk: a numbered chain from the C call through
// the libc wrapper, across the trap, to the kernel's dispatch and file-table
// walk, and back with the return value 6.
function os12WriteWalkSvg(): string {
  const p: string[] = []
  p.push(os12bBox(40, 40, 680, 160, os12bPanel, os12bSep, 1.5, 12))
  p.push(os12bBox(40, 270, 680, 160, os12bPanel2, os12bSep, 1.5, 12))
  p.push(os12bTxt(60, 64, 'USER MODE — mode bit = 1', 13, os12bInk, 'start'))
  p.push(os12bTxt(60, 294, 'KERNEL MODE — mode bit = 0', 13, os12bTealInk, 'start'))
  p.push(os12bLine(40, 235, 720, 235, os12bAmber, 1.5, '6 4'))
  p.push(os12bTxt(60, 231, 'the trust boundary', 12, os12bTealInk, 'start'))
  p.push(os12bBox(50, 84, 200, 70, os12bPanel2, os12bGreen))
  p.push(os12bTxt(150, 112, '① the C call', 13, os12bInk))
  p.push(os12bTxt(150, 136, 'write(1, "hello\\n", 6)', 12, os12bMid))
  p.push(os12bBox(300, 84, 200, 70, os12bPanel2, os12bGreen))
  p.push(os12bTxt(400, 110, '② the libc wrapper', 13, os12bInk))
  p.push(os12bTxt(400, 128, 'number 1 + args in regs', 12, os12bMid))
  p.push(os12bTxt(400, 144, 'runs the syscall insn', 12, os12bMid))
  p.push(os12bBox(550, 84, 160, 70, os12bPanel2, os12bGreen))
  p.push(os12bTxt(630, 112, '⑥ user code resumes', 12.5, os12bInk))
  p.push(os12bTxt(630, 134, 'return value: 6', 12, os12bMid))
  p.push(os12bBox(280, 300, 230, 70, os12bPanel, os12bGreen))
  p.push(os12bTxt(395, 328, '④ dispatch by number', 13, os12bInk))
  p.push(os12bTxt(395, 350, 'table entry 1 → sys_write', 12, os12bMid))
  p.push(os12bBox(540, 300, 170, 70, os12bPanel, os12bGreen))
  p.push(os12bTxt(625, 326, '⑤ the kernel routine', 12.5, os12bInk))
  p.push(os12bTxt(625, 344, 'fd 1 → file → device', 12, os12bMid))
  p.push(os12bTxt(625, 360, 'six bytes moved', 12, os12bMid))
  p.push(os12bArrow(250, 119, 300, 119, os12bAmber))
  p.push(os12bArrow(400, 154, 400, 300, os12bOrange, 2.2))
  p.push(os12bArrow(510, 335, 540, 335, os12bAmber))
  p.push(os12bArrow(625, 300, 630, 154, os12bTeal))
  p.push(os12bTxt(412, 218, '③ the trap · bit 1 → 0', 12.5, os12bOrange, 'start'))
  p.push(os12bTxt(612, 250, 'return 6 · bit 0 → 1', 12.5, os12bTealInk, 'end'))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 470" role="img" aria-label="The write system call walk: from the C call through the libc wrapper, across the trap into kernel mode, dispatch by syscall number 1 to sys_write, the file table walk to the device, and the return of 6 back to user mode">${p.join('')}</svg>`
}

export const blocks12b: Block[] = [
  { kind: 'heading', text: 'Asking Properly: the API and the Six Categories' },

  { kind: 'para', text: 'Here is a small surprise: almost no programmer ever writes a trap instruction, and no examination wants you to either. So how do programs ask? They code against an **application programming interface** — an **API**. Think of an API as a menu. It specifies the functions available to the application programmer, the parameters passed to each function, and the return values the programmer can expect. The three best-known APIs are the Windows API for Windows systems, the POSIX API for POSIX-based systems — which include virtually all versions of UNIX, Linux and macOS — and the Java API for programs that run on the Java virtual machine. For a C program on UNIX or Linux, the API is delivered through a library called libc. It is libc’s job to stand between your code and the kernel’s door.' },

  { kind: 'para', text: 'The API and the system call are different things, and that distinction is the first honest lesson of systems programming. An API function names what the caller needs. The system call is the numbered favour the kernel actually performs. Behind the scenes, the functions that make up an API typically invoke the actual system calls on the programmer’s behalf — sometimes several calls for one API function, sometimes a near one-to-one match, since many POSIX and Windows API functions look almost identical to the native system calls beneath them. But the mapping is a design decision, never an identity. For example, a Windows programmer writes CreateProcess(). The system call it invokes in the Windows kernel is NTCreateProcess(). The programmer writes the first name, and the kernel dispatches on the second. Why does this matter? Portability. A program designed against an API can be expected to compile and run on any system that supports the same API — which is exactly why a published standard for the interface exists at all.' },

  { kind: 'para', text: 'POSIX deserves its own paragraph, because its name appears on every syllabus that mentions system calls. POSIX is the IEEE 1003.1 standard family — a published, standardised API, not a set of system calls. The standard says what a function like read must do, what parameters it takes, and what it may return. It says nothing about trap instructions, syscall numbers or kernel routines — those belong to each implementation. Linux, the various UNIX systems and macOS all implement the POSIX API, each in its own way underneath. So build this habit: read a function name as a promise, not a mechanism. The read API takes a descriptor, a buffer and a count, and returns the number of bytes read. Two special values are worth memorising: 0 for end of file, and −1 for an error. That is the whole contract. And it is all the caller needs.' },

  { kind: 'para', text: 'What connects the API to the kernel? The **run-time environment** — the **RTE** for short. It is the full suite of software needed to execute applications written in a given programming language: compilers or interpreters, plus libraries and loaders. Think of the RTE as the program’s whole support crew. The RTE provides the **system-call interface**, the layer that catches calls to API functions and invokes the necessary system calls in the operating system. Its central notebook is the **system-call table**: a number is associated with each system call, and the interface maintains a table indexed by these numbers. When your program calls write, the interface looks up write’s number, places the number and the arguments where the kernel expects them, executes the trap, and hands you back the kernel’s answer as the function’s return value. The caller needs to know nothing about how the call is implemented — only what the API promises. And that ignorance is a feature: it is what lets a kernel rewrite its internals without rewriting every program in the world.' },

  { kind: 'callout', tone: 'definition', title: 'API, system-call interface, kernel routine — three layers of one request', text: 'A request crosses three layers on its way to the hardware: the API function the programmer writes (POSIX read, the Windows ReadFile); the run-time environment’s system-call interface, which maps that name onto a number and a table entry; and the kernel routine the number dispatches to. In five-year-old words: you order from a menu (the API), the waiter writes your order down as a numbered ticket and takes it to the kitchen (the system-call interface), and the cook makes the dish (the kernel routine). The phrase "system call" can honestly mean any of the three — the number, the trap, or the routine. When an examination uses the phrase, work out which of the three it means before you answer.' },

  { kind: 'para', text: 'What can a program ask for? The census that organises every operating-system course — and the placement question the GATE paper loves — divides system calls into six categories: process control, file management, device management, information maintenance, communications, and protection. Each category owns a roster — a list of the jobs it handles. And the roster is the placement rule: a call belongs to the category whose resource it touches. Process control owns the program itself — end and abort, load and execute, get and set process attributes, wait and signal events, allocate and free memory. File management owns named byte sequences — create and delete files, open and close, read, write and reposition, get and set file attributes. Device management owns the hardware behind the files — request and release a device, attach and detach, get and set device attributes. Information maintenance owns the system’s own data — get and set the time or date, get and set system data. Communications owns the channels between programs — create and delete pipes and connections, get and set message attributes, send and receive messages. Protection owns the permission structure — get and set permissions, allow and deny user access. The table below fixes the census with a real x86-64 example in each cell.' },

  { kind: 'table', caption: 'The six-category census with one pinned x86-64 example each: the category names the resource manipulated.', head: ['Category', 'Its roster — what it owns', 'A pinned x86-64 example'], rows: [
    ['process control', 'end/abort · load/execute · get/set process attributes · wait/signal · allocate/free memory', 'execve = 59 — load and execute a new program'],
    ['file management', 'create/delete file · open/close · read/write/reposition · get/set file attributes', 'open = 2 — open a file, get a descriptor'],
    ['device management', 'request/release device · attach/detach · get/set device attributes', 'ioctl = 16 — the device-control catch-all'],
    ['information maintenance', 'get/set time or date · get/set system data', 'getpid = 39 — ask for your own process ID'],
    ['communications', 'create/delete pipe · get/set message attributes · send/receive message', 'pipe = 22 — create a one-way channel'],
    ['protection', 'get/set permissions · allow/deny user access', 'chmod = 90 — change a file’s permission bits'],
  ] },

  { kind: 'para', text: 'The honeycomb diagram below draws the same census as a shape, and the shape is the honest picture. The six categories are not layers — none sits above another — and they are not six doors. They are six kinds of errand through the one and only trap door, told apart by what they touch: the program, the file, the device, the system’s data, the channel, the permission. Notice, too, what the diagram refuses to show. No syscall number encodes its category, because the numbers are just table positions, as the next section shows. So placement is always a question about the roster. Find what the call touches, and the category names itself.' },

  { kind: 'figure', caption: 'The six categories as a honeycomb around the one system-call interface: each cell holds its roster of operations and a pinned x86-64 example with its number — six flavours of asking, one trap door.', svg: os12CategoryHoneycombSvg() },

  { kind: 'example', title: 'Illustration 1. Place five calls in their categories', steps: [
    'Take the five calls and the one rule: a call belongs to the category whose resource it touches.',
    'So, ioctl = 16 commands devices. It is the catch-all for the request/release, attach/detach and device-attribute operations, and it lands in device management.',
    'Now, pipe = 22 creates a one-way channel between programs. That is the communications roster exactly.',
    'Check chmod = 90: it is handed a file name, yes, but what it changes is the file’s permission bits — the protection roster.',
    'Likewise getpid = 39 asks the system for data about a process — the system’s own data, which is information maintenance.',
    'Hence execve = 59, which loads and executes a new program into the calling process, is process control — the roster’s load/execute line.',
  ], answer: 'ioctl → device management · pipe → communications · chmod → protection · getpid → information maintenance · execve → process control.' },

  { kind: 'para', text: 'Two of those placements deserve a warning, because their arguments mislead. chmod takes a file name. ioctl takes a file descriptor. Yet neither lives in file management! The census is indexed by what the call touches, not by the types of its arguments: chmod touches permission bits, which is protection, and ioctl touches the device behind its descriptor, which is device management. A file-management call, by contrast, moves the file’s own bytes or metadata — create, open, read, write, close. This is precisely the placement trap the GATE paper sets with ioctl and chmod, and now you can walk past it: read the roster, never the signature.' },

  { kind: 'heading', text: 'The Numbers and the Parameter Roads' },

  { kind: 'para', text: 'Beneath every API name sits a number, and the number is the real request. On x86-64 Linux, the kernel keeps a table — syscall_64.tbl in the kernel’s own source tree. It assigns each system call its position, and the trap carries that position to the kernel so the dispatcher knows which routine to run. This lesson pins thirteen of those numbers, enough to make every idea in the chapter concrete: read = 0, write = 1, open = 2, close = 3, mmap = 9, ioctl = 16, pipe = 22, getpid = 39, clone = 56, fork = 57, execve = 59, chmod = 90, and exit_group = 231. The table below gives each number its category and its job. Learn the file quartet cold — 0, 1, 2, 3. And learn the pair of numbers that bookend a program’s life: fork at 57 and exit_group at 231. The rest can be looked up, but those six make the whole census feel like a place rather than a list.' },

  { kind: 'table', caption: 'The pinned x86-64 syscall census (from the kernel’s syscall_64.tbl): thirteen numbers, their categories, their jobs.', head: ['Syscall (x86-64)', 'Number', 'Category', 'What it does'], rows: [
    ['read', '0', 'file management', 'read bytes from an open file into a buffer'],
    ['write', '1', 'file management', 'write bytes from a buffer to an open file'],
    ['open', '2', 'file management', 'open a file and obtain a descriptor'],
    ['close', '3', 'file management', 'close a descriptor when the work is done'],
    ['mmap', '9', 'process control (memory)', 'map a file or device into memory — chapter 6 takes it apart'],
    ['ioctl', '16', 'device management', 'command the device behind a descriptor — the catch-all'],
    ['pipe', '22', 'communications', 'create a one-way channel between programs'],
    ['getpid', '39', 'information maintenance', 'ask the system for the calling process’s own ID'],
    ['clone', '56', 'process control', 'create a child process with fine-grained sharing — the workhorse'],
    ['fork', '57', 'process control', 'create a child copy of the caller — on x86-64 Linux, built on clone'],
    ['execve', '59', 'process control', 'load and execute a new program into the calling process'],
    ['chmod', '90', 'protection', 'change a file’s permission bits'],
    ['exit_group', '231', 'process control', 'end the calling process — the door every program exits through'],
  ] },

  { kind: 'para', text: 'The numbers are not philosophy. They are rows in a file, and rows were added in the order history wrote them — which is why the census tells a story when you read it sideways. clone = 56 sits just below fork = 57 because clone came first on this architecture: Linux’s general child-creation primitive, with its fine-grained sharing options, arrived on the scene, and the familiar fork was later implemented on top of it, as a special case of clone. Now look at the very top of the table. The file quartet — read = 0, write = 1, open = 2, close = 3 — occupies the first four rows, a quiet monument to how common file work is: the first four favours ever numbered are the four you would write first. And exit_group = 231, far from its friends, is the ending every program actually takes: when main returns, the process exits through exit_group, not through any compiler magic. In the live walk below, we will watch that ending happen on a real trace.' },

  { kind: 'para', text: 'A number names the favour, but most favours need details — which file, which buffer, how many bytes, what permissions. The details are the call’s parameters, and operating systems pass them to the kernel by three roads, a census worth memorising together with its boundary condition. Road one is registers: the parameters are placed in processor registers before the trap, which is the simplest and fastest method. But registers are few. So when a call needs more parameters than the registers can hold, road two applies — the block, or table, method: the parameters are written into a block in the process’s memory, and the address of that block is passed in a register, so the kernel can read the details out of memory after the trap. Road three is the stack: the parameters are pushed onto the stack by the program and popped off by the operating system. The block and stack roads share the property that matters most: neither limits the number or the length of parameters.' },

  { kind: 'para', text: 'Linux combines the first two roads with a clean rule, and the rule pins the boundary: five or fewer parameters, and they travel in registers; more than five, and the wrapper builds a parameter block in memory and passes the block’s address in one register. Why this split? It is an engineering compromise worth being able to defend. Registers are the fastest road across the trap — no extra memory traffic, no indirection — so the common calls, which take a handful of arguments, get the fast road. The block road costs one indirection but scales without limit, so the rare complex call pays a little to keep the whole design honest. The stack road scales just as well, but it asks the kernel to understand each caller’s stack layout — a tighter coupling than a kernel wants with arbitrary programs — which is why Linux favours the block. The table below lines the three roads up.' },

  { kind: 'table', caption: 'The three parameter roads, with Linux’s boundary rule pinned: registers up to five, the block method beyond.', head: ['Road', 'How it travels', 'Its limit', 'Where it fits'], rows: [
    ['registers', 'each parameter rides in a processor register', 'five parameters — the sixth forces another road', 'the fast road for the common calls'],
    ['block / table', 'parameters written into a memory block; the block’s address rides in one register', 'no limit on count or length', 'Linux’s road past five parameters'],
    ['stack', 'parameters pushed by the program, popped by the kernel', 'no limit on count or length', 'some systems’ preference; needs stack-layout agreement'],
  ] },

  { kind: 'example', title: 'Illustration 2. A system call with seven parameters', steps: [
    'Take a proposed call with seven parameters — say, a configuration call that names a device, a mode, four option words and a flag.',
    'Check the register road first: Linux passes at most five parameters in registers, so seven cannot ride there.',
    'So, the wrapper writes all seven parameters into a block in the program’s memory, laid out in an order the kernel agrees to.',
    'Now, the trap carries two things only: the syscall number, and — in one register — the address of that block.',
    'Hence the kernel, once inside the trap, reads the block from the caller’s memory and finds all seven details waiting. The parameter count never limited the design.',
  ], answer: 'seven parameters → the block method: one register carries the block’s address, and the kernel reads the details from memory.' },

  { kind: 'formula', name: 'The register boundary', latex: '\\text{parameters} \\le 5 \\Rightarrow \\text{registers}; \\qquad \\text{parameters} > 5 \\Rightarrow \\text{block method}', note: 'Linux’s rule from the three-road census: five or fewer parameters ride in registers; more than five ride in a memory block, whose address fits in one register.' },

  { kind: 'heading', text: 'The Live Walk and the Shell' },

  { kind: 'para', text: 'Everything so far has been machinery. Now watch the machinery run. Think of it as watching a letter travel: out of your hands, through the slot, into the boss’s office, and back with a reply. The smallest honest C program that does visible work makes exactly two system calls of its own: it writes a greeting, and it ends itself. The asking is one line — write(1, "hello\\n", 6) — followed by returning from main. We could have used printf, and most programs do. But printf is a convenience layer inside libc: it keeps your text in a waiting room in user-mode memory and decides for itself when a real write is worth trapping for. Using write directly keeps the census honest — one line of asking, one trap, one visible result. The three arguments are the whole request. The 1 names the file descriptor, and descriptor 1 is standard output — the stream your terminal reads. The "hello\\n" is the address in the program’s memory of six bytes: h, e, l, l, o and one newline. The 6 is the count. The algorithm block below walks the request from the C statement to the kernel and back.' },

  { kind: 'algorithm', title: 'The walk of write(1, "hello\\n", 6)', lines: [
    { code: 'call     the program executes write(1, "hello\\n", 6)', note: 'three arguments — descriptor 1, the buffer’s address, the count 6 — all still in user mode' },
    { code: 'wrap     the libc wrapper loads syscall number 1 and the three arguments into registers', note: 'the wrapper is ordinary user-mode code; no trap has happened yet' },
    { code: 'trap     the wrapper executes the syscall instruction', note: 'the CPU saves state and flips the mode bit 1 → 0: the crossing itself' },
    { code: 'dispatch the kernel indexes the syscall table at entry 1 and jumps to sys_write', note: 'the number, not the name, is the request' },
    { code: 'verify   sys_write checks that descriptor 1 is open and writable', note: 'the kernel trusts no argument — validation happens at bit 0' },
    { code: 'move     the kernel walks descriptor 1 to the open-file entry and on to the terminal driver, and copies the six bytes out', note: 'privileged device I/O — possible only on this side of the boundary' },
    { code: 'return   the kernel puts 6 in the return register and flips the mode bit 0 → 1', note: 'execution resumes at the instruction after the trap' },
    { code: 'exit     later, main returns 0; the run-time library calls exit_group — number 231', note: 'one more trap, and the process is gone: this one never returns' },
  ], note: 'Two crossings per favour — one in, one out — and the final exit is a crossing with no way back.' },

  { kind: 'para', text: 'The write-walk diagram draws the same chain as numbered boxes, and it is worth reading against the algorithm line by line. Notice where each world’s work happens: the program and its wrapper live in the user band with the bit at 1, and everything from the dispatch onward lives in the kernel band with the bit at 0. The diagram’s most important feature is the crossing itself. Two arrows pierce the boundary — one each way — and there is no third arrow. Programs never visit the kernel. They send requests through the door and stand outside for the answer. That is the whole relationship between your code and the manager layer that lesson 1.1 introduced.' },

  { kind: 'figure', caption: 'The write walk as a numbered chain: the C call and its libc wrapper run in user mode (bit 1); the trap crosses the boundary; the kernel dispatches on number 1, checks descriptor 1, walks to the device, moves the six bytes, and returns 6 with the bit back at 1.', svg: os12WriteWalkSvg() },

  { kind: 'para', text: 'The return value deserves its own paragraph, because it is the API’s answer to the request. write returns the number of bytes actually written, and the trace shows 6: every byte of the greeting landed. read returns the number of bytes read, with the two special values we pinned earlier — 0 for end of file, −1 for an error. When main returns 0, the C run-time library ends the program by calling exit. The call that actually ends a process on Linux is exit_group, number 231, and it terminates the whole process and never returns — there is nobody left to return to. That is why the trace of even this two-call program ends strangely, as the next paragraph shows.' },

  { kind: 'para', text: 'The microscope for all of this is **strace**, a Linux system program that lists each system call as a program executes it. Trace our two-call hello, and the program’s own logic prints as two lines: write(1, "hello\\n", 6) = 6, and then exit_group(0) = ?. Read each line the way you now can: the name of the call, its arguments in parentheses, an equals sign, and the kernel’s answer. The second line ends in a question mark, for the reason the last paragraph gave. exit_group never returns, so there is no return value for anyone to observe — and the process that would have received it no longer exists. One line on a trace equals one full round trip through the trap door. That equivalence is the entire skill of reading traces, and Illustration 3 practises it on a slightly richer fragment.' },

  { kind: 'para', text: 'Now the honesty paragraph, because the first real strace a student runs is always a shock. Trace that same hello on a normal, dynamically linked Linux system and you will see far more than two lines: before main ever runs, there are opens, reads, mmaps and closes — open = 2, read = 0, mmap = 9, close = 3, the file quartet plus the memory mapper, all busily at work. Those calls belong to the dynamic loader — the run-time-environment component that finds the program’s shared libraries, maps them into memory, and hands a fully furnished process to main. They ride the loader’s account, not the program’s. The census of the program’s own work is still two — write and exit_group — and learning to tell the two accounts apart is the first thing a confused trace-reader needs to know.' },

  { kind: 'callout', tone: 'warn', title: 'Your first trace will look crowded', text: 'Do not panic at the crowd of lines before main: the opens, reads, mmaps and closes from the dynamic loader are the loader’s own system calls, made while it assembles your process. The program’s own census begins at the first line its logic caused. Count the program’s calls by what its code asked for. In this lesson’s hello, that is exactly two: write and exit_group.' },

  { kind: 'example', title: 'Illustration 3. Read the trace fragment', steps: [
    'Take the fragment — the last three lines of a trace: write(1, "hello\\n", 6) = 6, then close(3) = 0, then exit_group(0) = ?.',
    'Check the first line: the program wrote six bytes — h, e, l, l, o and the newline — to standard output, and the return 6 says all six landed.',
    'Now, the middle line: a close on descriptor 3 returned 0, which is success — some file the process had open is now closed.',
    'So, why is the descriptor numbered 3? Because 0, 1 and 2 are the standard trio — input, output, error — so the first open in this process received the lowest free number, 3, whether that open was the loader’s or the program’s own.',
    'Hence the last line: exit_group(0) means the program ended itself with status 0, success — and the = ? marks the one call that has no caller left to answer.',
  ], answer: 'the program printed a six-byte greeting, closed the first file it had opened (descriptor 3), and exited cleanly with status 0.' },
]

// ---------------------------------------------------------------------------
// seat 1.2 — section C (part-os12-c.ts, authored by the 12 seat agent)
// ----------------------------------------------------------------===========

// ---------------------------------------------------------------------------
// Seat 1.2 — System Calls: Kernel versus User — part c (of c)
// SVG kit for this part: the three solution figures — the strace-line
// anatomy, the ioctl category-placement strip, the mode-bit timeline.
// House palette: the vivid warm figure law (no blue, no indigo).
// ---------------------------------------------------------------------------
const os12cInk = '#1e293b'
const os12cMid = '#64748b'
const os12cTeal = '#059669'
const os12cTealInk = '#334155'
const os12cAmber = '#d97706'
const os12cOrange = '#7c3aed'
const os12cRed = '#dc2626'
const os12cGreen = '#2563eb'
const os12cPanel = '#e2e8f0'
const os12cPanel2 = '#e2e8f0'
const os12cSep = '#94a3b8'
const os12cFaint = '#94a3b8'
const os12cWhite = '#ffffff'
const os12cFont = 'ui-sans-serif, system-ui, sans-serif'

const os12cTxt = (
  x: number,
  y: number,
  s: string,
  size = 13,
  color = os12cInk,
  anchor = 'middle',
  weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${os12cFont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${os12cWhite}" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const os12cBox = (
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  stroke: string,
  sw = 1.8,
  r = 10,
): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const os12cLine = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  sw = 1.5,
  dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const os12cArrow = (x1: number, y1: number, x2: number, y2: number, color: string, sw = 2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hx = x2 - 9 * Math.cos(ang)
  const hy = y2 - 9 * Math.sin(ang)
  const s = 4.6
  const a1x = x2 + (s - 1) * Math.cos(ang)
  const a1y = y2 + (s - 1) * Math.sin(ang)
  const a2x = hx + s * Math.sin(ang)
  const a2y = hy - s * Math.cos(ang)
  const a3x = hx - s * Math.sin(ang)
  const a3y = hy + s * Math.cos(ang)
  return (
    os12cLine(x1, y1, hx, hy, color, sw) +
    `<polygon points="${a1x.toFixed(1)},${a1y.toFixed(1)} ${a2x.toFixed(1)},${a2y.toFixed(1)} ${a3x.toFixed(1)},${a3y.toFixed(1)}" fill="${color}"/>`
  )
}

// Solution figure 1 — the strace-line anatomy: every field of
// write(1, "hello\n", 6) = 6 dissected and labelled.
function os12StraceAnatomySvg(): string {
  const p: string[] = []
  p.push(os12cTxt(380, 66, 'write(1, "hello\\n", 6) = 6', 14, os12cInk, 'middle', '700'))
  p.push(os12cArrow(380, 84, 380, 110, os12cAmber))
  p.push(os12cBox(40, 112, 680, 196, os12cPanel, os12cSep, 1.5, 12))
  p.push(os12cTxt(72, 142, 'write', 13, os12cAmber, 'start', '700'))
  p.push(os12cTxt(196, 142, 'the call — a libc wrapper standing on syscall number 1 (x86-64)', 12, os12cInk, 'start'))
  p.push(os12cTxt(72, 174, '1', 13, os12cAmber, 'start', '700'))
  p.push(os12cTxt(196, 174, 'argument one — the file descriptor: fd 1 is standard output', 12, os12cInk, 'start'))
  p.push(os12cTxt(72, 206, '"hello\\n"', 13, os12cAmber, 'start', '700'))
  p.push(os12cTxt(196, 206, 'argument two — the buffer’s address, where the six bytes live', 12, os12cInk, 'start'))
  p.push(os12cTxt(72, 238, '6', 13, os12cAmber, 'start', '700'))
  p.push(os12cTxt(196, 238, 'argument three — the count: h, e, l, l, o and the newline', 12, os12cInk, 'start'))
  p.push(os12cTxt(72, 270, '= 6', 13, os12cAmber, 'start', '700'))
  p.push(os12cTxt(196, 270, 'the return — six bytes actually written, one full round trip', 12, os12cInk, 'start'))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 340" role="img" aria-label="Anatomy of the strace line write of six bytes to descriptor 1 returning 6: the call name, the descriptor, the buffer, the count and the return value each labelled">${p.join('')}</svg>`
}

// Solution figure 2 — the category-placement strip: six categories in a row,
// with ioctl = 16 landing in the highlighted device-management cell.
function os12IoctlStripSvg(): string {
  const p: string[] = []
  p.push(os12cTxt(380, 44, 'ioctl = 16 — which category owns it?', 13, os12cInk))
  p.push(os12cArrow(350, 54, 322, 82, os12cOrange))
  const cell = (i: number, l1: string, l2: string, ex: string, hot: boolean): void => {
    const x = 18 + i * 122
    const cx = x + 57
    p.push(os12cBox(x, 88, 114, 104, hot ? os12cPanel2 : os12cPanel, hot ? os12cOrange : os12cGreen, hot ? 2.2 : 1.6, 10))
    if (l2) {
      p.push(os12cTxt(cx, 116, l1, 12, os12cInk))
      p.push(os12cTxt(cx, 136, l2, 12, os12cInk))
    } else {
      p.push(os12cTxt(cx, 128, l1, 12, os12cInk))
    }
    p.push(os12cTxt(cx, 170, ex, 12, hot ? os12cOrange : os12cAmber, 'middle', '700'))
  }
  cell(0, 'process', 'control', 'fork = 57', false)
  cell(1, 'file', 'management', 'open = 2', false)
  cell(2, 'device', 'management', 'ioctl = 16', true)
  cell(3, 'information', 'maintenance', 'getpid = 39', false)
  cell(4, 'communications', '', 'pipe = 22', false)
  cell(5, 'protection', '', 'chmod = 90', false)
  p.push(os12cTxt(380, 224, 'the answer: device management — ioctl is the device-control catch-all', 12.5, os12cInk))
  p.push(os12cTxt(380, 246, 'request/release · attach/detach · get/set device attributes', 12, os12cMid))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 258" role="img" aria-label="Category placement strip: the six system call categories in a row, with ioctl 16 placed into the highlighted device management cell">${p.join('')}</svg>`
}

// Solution figure 3 — the mode-bit timeline across write and exit_group:
// high at 1 in user code, down to 0 for sys_write, up again, down for
// exit_group with no rise after it.
function os12ModeBitTimelineSvg(): string {
  const p: string[] = []
  p.push(os12cTxt(56, 66, 'mode bit value', 12, os12cTealInk, 'start'))
  p.push(os12cLine(64, 100, 648, 100, os12cFaint, 1, '3 4'))
  p.push(os12cLine(64, 160, 648, 160, os12cFaint, 1, '3 4'))
  p.push(os12cTxt(56, 104, '1', 13, os12cAmber, 'middle', '700'))
  p.push(os12cTxt(56, 164, '0', 13, os12cAmber, 'middle', '700'))
  p.push('<polyline points="70,100 190,100 190,160 330,160 330,100 450,100 450,160 640,160" fill="none" stroke="#7c3aed" stroke-width="2" stroke-linejoin="round"/>')
  p.push('<circle cx="640" cy="160" r="4.5" fill="#dc2626"/>')
  p.push(os12cTxt(130, 92, 'user code', 12, os12cInk))
  p.push(os12cTxt(260, 182, 'sys_write runs', 12, os12cInk))
  p.push(os12cTxt(390, 92, 'user code resumes', 12, os12cInk))
  p.push(os12cTxt(545, 182, 'exit_group · no return', 12, os12cInk))
  p.push(os12cLine(50, 200, 700, 200, os12cMid, 1.6))
  p.push('<polygon points="708,200 698,195.5 698,204.5" fill="#64748b"/>')
  p.push(os12cTxt(700, 222, 'time', 12, os12cMid, 'end'))
  p.push(os12cLine(190, 168, 190, 200, os12cAmber, 1.2))
  p.push(os12cLine(330, 168, 330, 200, os12cAmber, 1.2))
  p.push(os12cLine(450, 168, 450, 200, os12cAmber, 1.2))
  p.push(os12cTxt(190, 222, 'trap · 1 → 0', 12, os12cAmber))
  p.push(os12cTxt(330, 222, 'return · 0 → 1', 12, os12cAmber))
  p.push(os12cTxt(450, 222, 'trap · 1 → 0', 12, os12cAmber))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 250" role="img" aria-label="Mode bit timeline across a write system call and exit_group: the bit starts at 1 in user code, drops to 0 on the write trap, rises to 1 on the return, drops to 0 on the exit_group trap and never rises again">${p.join('')}</svg>`
}

export const blocks12c: Block[] = [
  { kind: 'para', text: 'The last actor to demystify is the one you type at. When you log in to a Linux system and begin typing commands, the program reading your keystrokes is a command interpreter. It reads each command, one line at a time, like a helper taking dictation. And on systems that offer several interpreters to choose among, the interpreters are called **shells**. The census on UNIX and Linux systems: the Bourne-Again shell (bash), the C shell (csh), and the Korn shell (ksh), plus third-party shells and free user-written ones. Most shells provide similar functionality, and a user’s choice is mostly personal preference — the shell is furniture, not architecture. Chapter 8’s Linux practice pole returns to the shell as your lever into the system. But what this lesson needs is the one fact that changes how you see it: the shell is an ordinary user program.' },

  { kind: 'para', text: 'Ordinary means exactly what this lesson has spent three sections building. The shell runs in user mode, mode bit at 1, with no instructions the kernel has not lent it. It is started the way any program is started. It makes its living through the same trap door as a spreadsheet or a game. And from the kernel’s point of view it holds no special status — the operating system does not distinguish user programs from system programs. So why does the shell feel special? Its job description, and the description is small: get the next user-specified command and execute it. Everything we have built in this lesson — the door, the numbers, the categories, the parameter roads — is the machinery the shell uses to do that job. Nothing more.' },

  { kind: 'para', text: 'How does a command interpreter execute a command? Two designs exist, and they divide the operating-system world. Think of it this way: one cook learns every recipe by heart; the other keeps a shelf of recipe cards and fetches the right one. In the first design, the interpreter itself contains the code for each command: a delete-file command jumps to a section of the interpreter’s own code, which sets up the parameters and makes the appropriate system calls. The cost is structural — every command’s implementing code lives in the interpreter, so the more commands the system offers, the bigger the interpreter grows. In the second design, the one UNIX chose, most commands are separate system programs: the interpreter does not understand the command at all. It merely uses the command name to identify a file to load into memory and execute. rm, the UNIX command to remove a file, is a program, not a paragraph of the shell — and the table below sets the two designs side by side.' },

  { kind: 'table', caption: 'Two designs for the command interpreter: where the command code lives, and what grows as commands are added.', head: ['Design', 'Where the command lives', 'What grows with the command set', 'UNIX’s choice'], rows: [
    ['built into the interpreter', 'inside the interpreter itself — a code section per command', 'the interpreter — its size follows its command set', 'not the main road'],
    ['separate system programs', 'in program files, found by name and executed with the arguments', 'the set of program files — the interpreter stays small', 'yes — the rm design'],
  ] },

  { kind: 'para', text: 'Now walk rm file.txt through the machinery, naming what we now know. The shell reads the line and finds a command to run. It does not delete anything itself, because deleting a file is the rm program’s business, not the interpreter’s. Instead, the shell crosses the boundary to create a child process — fork, number 57, which on x86-64 Linux is built on clone, number 56 — and the child then replaces itself with the rm program — execve, number 59 — carrying file.txt along as an argument. The rm program, now running as the child in user mode, makes its own file-management calls through its own traps to delete the file, while the shell waits on the child from the process-control roster and then reads the next line. Creation and replacement — fork and exec — are the whole trick. Chapter 2 takes both apart down to the process states; here you need only the shape of it: the shell spawns, the child becomes the tool, and the tool does its own asking.' },

  { kind: 'para', text: 'The separate-program design carries one more gift, and it explains the entire UNIX ecosystem of small tools. If commands are program files, then a new command is a new file: anyone can write one, place it where the shell searches, and every shell on the system can run it — without the interpreter changing by a single byte. That is how the UNIX command set grew: not by revising the shell, but by shipping programs. The same idea scales up into shell scripts — sequences of commands recorded in a file, interpreted by the command line itself — which turn the shell into a programmable environment rather than a vending machine. When chapter 8 hands you the shell as a lever into the system, this design decision is the fulcrum underneath it.' },

  { kind: 'para', text: 'So here is the lesson’s whole picture, in one paragraph you could write on an exam card. The CPU has two modes, told apart by one bit — 0 for kernel, 1 for user — and the instructions that touch the machine’s shared resources run only at 0. Every crossing between the worlds is a trap, and there are exactly three doors: the system call, the exception, the interrupt. Programs ask through APIs — POSIX is the IEEE 1003.1 standard family — and the run-time environment maps each API name onto a number in the kernel’s table. The favours come in six categories — process control, file management, device management, information maintenance, communications, protection — and their parameters travel by registers up to five, by memory block beyond. A hello is two traps — write = 1 and exit_group = 231 — and the shell that ran it is just another user program, forking and exec’ing the tools it names. Everything a program does to the world crosses the one door. And the kernel is the only code that runs on the far side of it.' },

  { kind: 'para', text: 'One question remains, and it is the next lesson’s entire subject. The door is the same for every operating system — but what sits behind it? The kernel could be one vast program that services every request itself. It could be a tower of strict layers, each using only the layers beneath it. It could be a tiny core surrounded by user-space servers. It could be a set of loadable modules linked at run time. Or it could be a hybrid of these. Those five answers — monolithic, layered, microkernel, modules, hybrid — are the structures census of lesson 1.3, and each is a different bet about where the manager’s code should live and what each bet costs. You now know exactly what the boundary protects and how the asking works. The next lesson asks what shape the protected thing should take. After that, lesson 1.4 boots a real Linux through the whole story, and the unit review stitches it together.' },

  { kind: 'callout', tone: 'exam', title: 'Where the examinations knock on this door', text: 'The UGC NET Computer Science and Applications Unit 5 basics line names this territory outright — "structure, operations and services, system calls, system boot" — and this chapter covers that line completely; this lesson is its system-calls core. GATE CSE section 8 asks two shapes of question from here: category placement (which of the six owns ioctl, or chmod — read the roster, never the arguments) and mode-transition facts (the bit’s values, who flips it and when, and why an infinite loop cannot hold the CPU once the timer is named). Practise until the walk of write(1, "hello\\n", 6) is something you can recite — both examinations have drawn from exactly this material.' },

  { kind: 'terms', items: [
    { term: 'dual mode', def: 'the hardware arrangement of at least two execution modes — user and kernel — told apart by the mode bit, so the processor always knows operating-system code from user code.' },
    { term: 'mode bit', def: 'the CPU hardware bit that names the current mode: 0 = kernel (supervisor) mode, 1 = user mode; the hardware changes it on every trap and return — never a user program.' },
    { term: 'privileged instruction', def: 'an instruction the hardware runs only in kernel mode — the families are I/O device control, timer management, interrupt management, halt, and memory-mode switches; an attempt at bit 1 traps to the kernel.' },
    { term: 'trap', def: 'a crossing from user mode into kernel mode under hardware supervision; the census counts three doors — the system call, the exception, the interrupt.' },
    { term: 'exception (error trap)', def: 'the fault door: an illegal instruction, a bad memory reference, or an attempted privileged instruction in user mode; usually ends in abnormal termination of the program.' },
    { term: 'system call', def: 'the software-requested trap: a numbered service request from a user program to the kernel, made through a trap or syscall instruction and dispatched by number.' },
    { term: 'application programming interface (API)', def: 'the published set of functions, parameters and return values a programmer codes against — POSIX (the IEEE 1003.1 standard family), the Windows API, the Java API.' },
    { term: 'run-time environment (RTE)', def: 'the full suite of software that executes applications in a given language — compilers or interpreters, libraries, loaders — and hosts the system-call interface.' },
    { term: 'system-call interface', def: 'the run-time layer that catches calls to API functions and makes the necessary system calls, mapping each name onto a number and a table entry.' },
    { term: 'syscall table', def: 'the kernel’s number-indexed table that dispatches each trap to the right routine — on x86-64 Linux, read = 0 through exit_group = 231.' },
    { term: 'parameter block', def: 'the memory table used to pass more than five syscall parameters; its address rides in one register, and the kernel reads the details after the trap.' },
    { term: 'shell', def: 'a command interpreter — an ordinary user program (bash, csh, ksh) whose job is to read the next command and get it executed, usually by loading and running a separate system program.' },
    { term: 'strace', def: 'the Linux system program that lists each system call as a program executes it — the boundary’s microscope; one trace line is one full round trip through the trap door.' },
  ] },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A single mode bit sits in the CPU hardware. Which value means the kernel is in charge?',
      options: [
        '0 — the bit reads 0 in kernel (supervisor) mode',
        '1 — the bit reads 1 in kernel mode',
        '3 — kernel code runs in ring 3, so the bit reads 3',
        'whatever the running program last wrote into it',
        'there is no fixed meaning — each operating system assigns the values at install time',
      ],
      answer: 0,
      explain: 'The pin is 0 = kernel mode, 1 = user mode. Option B simply swaps the two worlds — the classic slip. Option C confuses the bit with the x86 ring census. There are four rings, 0 through 3: the kernel lives in ring 0, user code lives in ring 3, and the mode bit is a separate one-bit flag, not a ring number. Option D fails because a user program cannot write the mode bit at all — the instruction that switches modes is itself privileged, and trying it in user mode traps. Option E fails because the meanings are fixed in hardware, not chosen at install time.',
    },
    {
      q: 'chmod = 90 is pinned on the x86-64 syscall table. Which of the six categories owns it?',
      options: [
        'file management — it takes a file name',
        'information maintenance — permissions are system data',
        'communications — permissions control sharing',
        'device management — files live on devices',
        'protection — it sets the permission bits',
      ],
      answer: 4,
      explain: 'The roster rule decides: a call belongs to the category whose resource it touches, and chmod touches the permission bits — get/set permissions, allow/deny user access — the protection roster. The tempting wrong homes: file management owns the file’s contents and metadata (create/delete, open/close, read/write/reposition), not its permissions. Information maintenance owns time, date and system data. Communications owns pipes and messages. Device management owns request/release and attach/detach — that is ioctl’s home, not chmod’s. Read the roster, never the signature.',
    },
    {
      q: 'A disk controller finishes moving a block to memory and asserts the interrupt-request line. Which boundary crossing is this?',
      options: [
        'a system call — software asked for service',
        'an exception — the running program faulted',
        'a privileged instruction executing in user mode',
        'an interrupt — hardware tapped the kernel',
        'a mode-bit write — the controller flips the bit itself',
      ],
      answer: 3,
      explain: 'The trap census counts three doors: the system call (software asks), the exception or error trap (the program faults), and the interrupt (hardware taps). A device controller asserting the interrupt-request line is the textbook interrupt: the event arrives from outside the instruction stream, and the CPU dispatches it through the vector — on x86, the maskable device interrupts occupy vectors 32 through 255. Option A would need a program to have executed a trap or syscall instruction. Option B is the fault door — illegal instructions and bad memory references. Option C is doubly wrong: a privileged instruction cannot execute in user mode at all — the attempt itself becomes an exception, door two — and this event involves no instruction of the program’s. Option E fails because only the CPU changes the mode bit, and only on a trap or a return; no device does.',
    },
    {
      q: 'A proposed Linux x86-64 system call needs seven parameters. What does the parameter-passing census dictate?',
      options: [
        'all seven ride in registers — the register road has no limit',
        'the wrapper builds a parameter block in memory and passes the block’s address in a register',
        'the call is split into seven one-parameter system calls',
        'all seven are pushed onto the stack — the stack is Linux’s only road',
        'the kernel rejects any call with more than five parameters',
      ],
      answer: 1,
      explain: 'Three roads exist: registers (the simplest, and Linux’s road for five or fewer parameters), the block or table method (parameters written into a memory block, the block’s address carried in one register), and the stack method (pushed by the program, popped by the kernel). Seven is more than five, so Linux’s rule sends it down the block road — option B. Option A is false: registers are few, and that scarcity is the whole reason the other roads exist. Option C invents a mechanism that does not exist. Option D names a real road but gives it the wrong job — the stack method is some systems’ preference, not Linux’s answer past five. Option E is false: the block road exists precisely so that no call is ever rejected for having too many parameters.',
    },
    {
      q: 'strace on a minimal hello program prints write(1, "hello\\n", 6) = 6 and then exit_group(0) = ?. What is the census of the program’s own system calls?',
      options: [
        'zero — the lines belong to the kernel, not the program',
        'one — only write counts; exit_group is library cleanup',
        'two — write and exit_group',
        'three — write, exit_group and the loader’s open',
        'all of them — every line on the trace, loader included',
      ],
      answer: 2,
      explain: 'The program’s own logic is exactly two asks: write (number 1) delivers the six-byte greeting, and exit_group (number 231) is the door every program ends through when main returns. Option A misreads who owns the lines — the program’s own code caused them. Option B demotes exit_group wrongly: it is a genuine system call, the one the C run-time library makes to end the process, not cleanup noise. Options D and E mix the two accounts: the dynamic loader’s opens, reads, mmaps and closes before main ride the loader’s account, not the program’s — and the census counts the program’s own logic. The = ? on the last line marks the one call that has no caller left to answer.',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'A user program executes a raw I/O control instruction while the mode bit reads 1. Walk, step by step, what the hardware does, what the kernel does, and how the story ends.',
          solution: [
            'Take the state: the mode bit is 1, so the CPU is in user mode, and I/O device control is one of the privileged instruction families — the boss-only list.',
            'So, the hardware does not run the instruction — it treats the attempt as illegal and raises an error trap.',
            'Now, the trap is the second door of the census: the CPU saves state, flips the bit 1 → 0, and dispatches through the vector into the kernel.',
            'Check what the kernel finds: a protection violation — a program that tried a forbidden operation — handled by the same code path as a requested abnormal termination.',
            'Hence the kernel ends the program abnormally (an error message, sometimes a memory dump written to a file for post-mortem debugging) and returns control to the command interpreter, which reads the next command.',
          ],
          answer: 'the instruction is refused, the refusal traps, and the kernel terminates the program abnormally.',
        },
        {
          q: 'ioctl = 16 is often mistaken for a file-management call because its first argument is a file descriptor. Place it in its true category, and defend the placement against the two most tempting wrong homes.',
          solution: [
            'Take the census: six categories — process control, file management, device management, information maintenance, communications, protection.',
            'Now, match rosters: device management owns request/release device, attach/detach, and get/set device attributes — and ioctl is the catch-all that carries such device commands through a descriptor.',
            'Check the first tempting home, file management: its roster owns create/delete, open/close, read/write/reposition — the file’s contents and attributes. ioctl moves no file data; it commands the device behind the descriptor.',
            'So, check the second, information maintenance: that roster owns time, date and system data — not device commands.',
            'Hence ioctl belongs to device management: the descriptor is the door to the device, not a file being read — as the strip below shows.',
          ],
          answer: 'device management — its roster (request/release, attach/detach, get/set device attributes) is exactly what ioctl carries.',
          figures: [
            { caption: 'The placement strip: the six categories in a row, with ioctl = 16 landing in the highlighted device-management cell.', svg: os12IoctlStripSvg() },
          ],
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'Label every field of the trace line write(1, "hello\\n", 6) = 6, and say what each of the three arguments contributes to the request.',
          solution: [
            'Take the line from the left: write is the call itself — a libc wrapper standing on syscall number 1 of the x86-64 table.',
            'So, the first argument, 1, is the file descriptor: descriptor 1 is standard output, the stream the terminal reads.',
            'Now, the second argument, "hello\\n", is the buffer — the address where the six bytes live; strace prints the bytes it finds there: h, e, l, l, o and the newline.',
            'Check the third argument, 6: the count — how many bytes to write.',
            'Hence the tail, = 6, is the kernel’s answer: six bytes were actually written — one complete round trip through the trap door, dissected field by field below.',
          ],
          answer: 'call = write (number 1) · descriptor 1 (standard output) · buffer "hello\\n" · count 6 · return 6 bytes written.',
          figures: [
            { caption: 'The anatomy of one strace line: call, descriptor, buffer, count and return value — each field labelled.', svg: os12StraceAnatomySvg() },
          ],
        },
        {
          q: 'The last three lines of a trace read write(1, "hello\\n", 6) = 6, close(3) = 0, exit_group(0) = ?. Reconstruct what the program did, why the descriptor in the middle line is numbered 3, and why the final line ends in a question mark.',
          solution: [
            'Take the lines in order: the program first wrote six bytes — h, e, l, l, o and the newline — to standard output, and the return 6 says every byte landed.',
            'So, the middle line: a close on descriptor 3 returned 0, which is success — some file the process had open is now closed.',
            'Now, why 3: descriptors 0, 1 and 2 are the standard trio — input, output, error — so the first open in this process received the lowest free number, 3, whether that open was the loader’s or the program’s own.',
            'Check the honesty point: the fragment alone cannot say what descriptor 3 held — a library, a data file, anything opened and kept; only the earlier lines of the trace could tell you.',
            'Hence exit_group(0) = ?: the program ended itself with status 0, success — and the call never returns, because the caller that would receive the answer no longer exists, so strace prints ?.',
          ],
          answer: 'a six-byte greeting to standard output, a clean close of the first-opened descriptor, and a clean exit — with ? marking the call that has no one left to answer.',
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'During the execution of write(1, "hello\\n", 6) followed by exit_group(0), how many times does the mode bit change value, through which values, and why does the final crossing never come back?',
          solution: [
            'Take the write round trip: the trap flips the bit 1 → 0 on the way in, and the return flips it 0 → 1 on the way out — two changes so far.',
            'Now, the ending: exit_group (number 231) traps once more, flipping the bit 1 → 0 — the third change.',
            'Check why this one differs: exit_group’s whole purpose is that its caller ceases to exist — the kernel reclaims the process instead of resuming it.',
            'Hence three flips in total: 1 → 0 → 1 for the write, then 1 → 0 with no return — the timeline below draws exactly this.',
          ],
          answer: 'three flips — 1 → 0, then 0 → 1, then 1 → 0 with no return, because the process is gone.',
          figures: [
            { caption: 'The mode bit across the two asks: high at 1 in user code, dropping to 0 for sys_write, rising again, then dropping for exit_group with no rise after it.', svg: os12ModeBitTimelineSvg() },
          ],
        },
        {
          q: 'You type rm file.txt at a bash prompt. Which of these does the shell do — delete the file itself, contain the rm code, or run a program called rm? Walk the boundary crossings by number, and explain why this design lets new commands appear without changing the shell.',
          solution: [
            'Take the census of actors: bash, csh and ksh are command interpreters — ordinary user-mode programs whose job is to get the next command executed.',
            'So, the shell neither deletes the file nor contains rm: the UNIX design implements most commands as separate system programs, and the interpreter merely uses the command name to find the program file.',
            'Now, the walk by number: the shell forks a child (fork = 57, built on clone = 56 on x86-64 Linux), and the child execs the rm program (execve = 59) with file.txt as its argument.',
            'Check the child’s own asking: rm, now running in user mode, makes its own file-management calls — the delete-file line of that roster — through its own traps, while the shell waits on it from the process-control roster.',
            'Hence new commands are just new program files: place one where the shell searches and every shell can run it, with the interpreter unchanged — which is exactly how the UNIX tool set grew.',
          ],
          answer: 'the shell runs a program called rm: fork (57, on clone 56) plus execve (59) in the child; rm deletes through its own traps; the shell stays small and unchanged.',
        },
      ],
    },
  ] },
]

// ---------------------------------------------------------------------------
// seat 1.3 — section A (part-os13-a.ts, authored by the 13 seat agent)
// ----------------------------------------------------------------===========

/*
 * Seat 1.3 — The Structures Census (os-the-structures-census).
 * Section A: self-contained SVG builders (prefix os13…) + the FIRST third
 * of the lesson blocks (opening + the monolithic structure).
 * Palette law: structure strokes #2563eb · primary ink #1e293b · mid text
 * #64748b · captions/light strokes #059669 · teal text #334155 · connectors
 * #d97706 · accent #7c3aed · warning #dc2626 · panel fills #e2e8f0/#e2e8f0 ·
 * separators #94a3b8 · faint dots #94a3b8 · white only inside filled shapes.
 */

/* Figure 1 — THE's six-level ladder (Dijkstra 1968, EWD196). */
export function os13LadderSvg(): string {
  const band = (y: number, fill: string, stroke: string, sw: number, main: string, sub: string): string =>
    `<rect x="100" y="${y}" width="410" height="56" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>` +
    `<text x="305" y="${y + 23}" text-anchor="middle" font-size="13.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${main}</text>` +
    `<text x="305" y="${y + 42}" text-anchor="middle" font-size="11.5" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${sub}</text>`
  return `<svg viewBox="0 0 620 484" role="img" aria-label="THE multiprogramming system, Dijkstra 1968: six levels stacked above the hardware, from level 0 processor allocation at the bottom to level 5 the system operator at the top, with side rails noting that each level uses only the levels below and offers services upward.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="310" y="18" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">THE multiprogramming system · Dijkstra 1968 (EWD196)</text>
    ${band(32, '#e2e8f0', '#2563eb', 1.5, 'level 5 · the system operator', 'the human at the top — the machine&#8217;s most privileged caller')}
    ${band(96, '#e2e8f0', '#2563eb', 1.5, 'level 4 · user programs', 'user jobs — ALGOL programs among them — execute here')}
    ${band(160, '#e2e8f0', '#2563eb', 1.5, 'level 3 · I/O and buffering', 'drivers and buffers below; abstract devices offered above')}
    ${band(224, '#e2e8f0', '#2563eb', 1.5, 'level 2 · operator-console communication', 'orderly streams between the machine and the console')}
    ${band(288, '#e2e8f0', '#2563eb', 1.5, 'level 1 · memory management', 'allocation and protection, with the drum as backing store')}
    ${band(352, '#e2e8f0', '#7c3aed', 2, 'level 0 · processor allocation', 'the multiprogramming nucleus — the CPU switch itself')}
    <rect x="100" y="416" width="410" height="52" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
    <text x="305" y="437" text-anchor="middle" font-size="13" font-weight="600" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">hardware</text>
    <text x="305" y="456" text-anchor="middle" font-size="11.5" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">the machine beneath — DLD built the gates, COA maps it</text>
    <line x1="66" y1="100" x2="66" y2="428" stroke="#d97706" stroke-width="1.5"/>
    <polygon points="60,428 72,428 66,442" fill="#d97706"/>
    <text transform="rotate(-90 34 265)" x="34" y="265" text-anchor="middle" font-size="11.5" fill="#334155">each level uses only the levels below it</text>
    <line x1="560" y1="430" x2="560" y2="102" stroke="#d97706" stroke-width="1.5"/>
    <polygon points="554,102 566,102 560,88" fill="#d97706"/>
    <text transform="rotate(90 590 265)" x="590" y="265" text-anchor="middle" font-size="11.5" fill="#334155">each level offers services to the levels above</text>
  </g>
</svg>`
}

/* Figure 2 — the monolithic-versus-microkernel mirror panel. */
export function os13MirrorSvg(): string {
  return `<svg viewBox="0 0 640 360" role="img" aria-label="Mirror panel comparing structures: a monolithic kernel holds the file system, CPU scheduler, memory manager and device drivers in one kernel-space address space, entered by a single trap from user applications; a microkernel keeps only IPC, scheduling and basic memory inside, while file, driver and network servers run in user space and every service travels as messages that cross the boundary twice.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="164" y="24" text-anchor="middle" font-size="13" font-weight="600" letter-spacing="1" fill="#334155">MONOLITHIC</text>
    <rect x="28" y="40" width="272" height="64" rx="5" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="5 4"/>
    <text x="36" y="54" font-size="10.5" fill="#334155">user space</text>
    <rect x="40" y="58" width="116" height="34" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
    <text x="98" y="79" text-anchor="middle" font-size="11.5" fill="#1e293b">application</text>
    <rect x="172" y="58" width="116" height="34" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
    <text x="230" y="79" text-anchor="middle" font-size="11.5" fill="#1e293b">application</text>
    <line x1="28" y1="118" x2="300" y2="118" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/>
    <rect x="28" y="130" width="272" height="170" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>
    <text x="164" y="146" text-anchor="middle" font-size="10.5" fill="#334155">kernel space — one address space</text>
    <rect x="40" y="154" width="120" height="30" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
    <text x="100" y="173" text-anchor="middle" font-size="11" fill="#1e293b">file system</text>
    <rect x="172" y="154" width="120" height="30" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
    <text x="232" y="173" text-anchor="middle" font-size="11" fill="#1e293b">CPU scheduler</text>
    <rect x="40" y="192" width="120" height="30" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
    <text x="100" y="211" text-anchor="middle" font-size="11" fill="#1e293b">memory manager</text>
    <rect x="172" y="192" width="120" height="30" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>
    <text x="232" y="211" text-anchor="middle" font-size="11" fill="#1e293b">device drivers</text>
    <text x="164" y="238" text-anchor="middle" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">one trap — then plain function calls</text>
    <text x="164" y="256" text-anchor="middle" font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">a buggy driver can kill the whole machine</text>
    <text x="164" y="274" text-anchor="middle" font-size="10.5" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">≈ 40,000,000 lines in Linux</text>
    <text x="164" y="289" text-anchor="middle" font-size="10.5" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">(39,819,522 at end-2024)</text>
    <line x1="98" y1="96" x2="98" y2="122" stroke="#7c3aed" stroke-width="1.8"/>
    <polygon points="92,122 104,122 98,130" fill="#7c3aed"/>
    <text x="90" y="110" text-anchor="end" font-size="10.5" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">one trap</text>
    <rect x="28" y="318" width="272" height="30" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
    <text x="164" y="337" text-anchor="middle" font-size="11.5" fill="#334155">hardware</text>
    <line x1="164" y1="300" x2="164" y2="310" stroke="#d97706" stroke-width="1.5"/>
    <polygon points="158,310 170,310 164,318" fill="#d97706"/>
    <text x="476" y="24" text-anchor="middle" font-size="13" font-weight="600" letter-spacing="1" fill="#334155">MICROKERNEL</text>
    <rect x="340" y="40" width="272" height="144" rx="5" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="5 4"/>
    <text x="604" y="54" text-anchor="end" font-size="10.5" fill="#334155">user space</text>
    <rect x="352" y="58" width="116" height="34" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
    <text x="410" y="79" text-anchor="middle" font-size="11.5" fill="#1e293b">driver server</text>
    <rect x="352" y="112" width="116" height="34" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
    <text x="410" y="133" text-anchor="middle" font-size="11.5" fill="#1e293b">file server</text>
    <rect x="484" y="78" width="116" height="34" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.3"/>
    <text x="542" y="99" text-anchor="middle" font-size="11.5" fill="#1e293b">application</text>
    <line x1="340" y1="196" x2="612" y2="196" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/>
    <rect x="340" y="208" width="272" height="84" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>
    <text x="476" y="224" text-anchor="middle" font-size="10.5" fill="#334155">kernel space — the microkernel</text>
    <text x="476" y="250" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">IPC · scheduling · basic memory</text>
    <text x="476" y="270" text-anchor="middle" font-size="10.5" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">nothing else lives here</text>
    <line x1="410" y1="204" x2="410" y2="156" stroke="#7c3aed" stroke-width="1.8"/>
    <polygon points="404,156 416,156 410,147" fill="#7c3aed"/>
    <text x="396" y="172" text-anchor="end" font-size="11" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">message</text>
    <line x1="542" y1="116" x2="542" y2="200" stroke="#7c3aed" stroke-width="1.8"/>
    <polygon points="536,200 548,200 542,208" fill="#7c3aed"/>
    <text x="556" y="172" text-anchor="start" font-size="11" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">message</text>
    <rect x="340" y="318" width="272" height="30" rx="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/>
    <text x="476" y="337" text-anchor="middle" font-size="11.5" fill="#334155">hardware</text>
    <line x1="360" y1="294" x2="360" y2="310" stroke="#d97706" stroke-width="1.5"/>
    <polygon points="354,310 366,310 360,318" fill="#d97706"/>
    <text x="486" y="306" text-anchor="middle" font-size="10.5" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">messages: copies + context switches per hop</text>
  </g>
</svg>`
}

/* Figure 3 — the census map: kernel-side footprint spectrum. */
export function os13CensusMapSvg(): string {
  const marker = (cx: number, boxY: number, w: number, fill: string, name: string, tag: string): string => {
    const x = cx - w / 2
    return `<rect x="${x}" y="${boxY}" width="${w}" height="34" rx="5" fill="${fill}" stroke="#2563eb" stroke-width="1.4"/>` +
      `<text x="${cx}" y="${boxY + 14}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${name}</text>` +
      `<text x="${cx}" y="${boxY + 27}" text-anchor="middle" font-size="10.5" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${tag}</text>`
  }
  const stem = (cx: number, fromY: number): string =>
    `<line x1="${cx}" y1="${fromY}" x2="${cx}" y2="153" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    `<circle cx="${cx}" cy="160" r="5" fill="#7c3aed"/>`
  return `<svg viewBox="0 0 640 280" role="img" aria-label="The structures census as a spectrum of kernel-side footprint: Linux far left as a monolithic system with loadable modules, THE left of center as the layered system, Windows NT and macOS mid-spectrum as hybrids, and QNX far right as the microkernel; performance pulls systems left, reliability pushes them right.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="320" y="20" text-anchor="middle" font-size="12.5" font-weight="600" fill="#334155">the structures census — kernel-side footprint from left to right</text>
    ${marker(120, 44, 124, '#e2e8f0', 'Linux', 'monolithic · modules')}
    ${marker(340, 44, 104, '#e2e8f0', 'Windows NT', 'hybrid')}
    ${marker(545, 44, 92, '#e2e8f0', 'QNX', 'microkernel')}
    ${marker(215, 92, 128, '#e2e8f0', 'THE · 1968', 'layered · six levels')}
    ${marker(420, 92, 136, '#e2e8f0', 'macOS · XNU', 'hybrid · Mach inside')}
    ${stem(120, 78)}
    ${stem(340, 78)}
    ${stem(545, 78)}
    ${stem(215, 126)}
    ${stem(420, 126)}
    <line x1="68" y1="160" x2="572" y2="160" stroke="#2563eb" stroke-width="2"/>
    <polygon points="68,155 54,160 68,165" fill="#2563eb"/>
    <polygon points="572,155 586,160 572,165" fill="#2563eb"/>
    <text x="68" y="184" text-anchor="start" font-size="11.5" fill="#334155">everything in the kernel</text>
    <text x="572" y="184" text-anchor="end" font-size="11.5" fill="#334155">minimum kernel</text>
    <text x="68" y="202" text-anchor="start" font-size="10.5" fill="#64748b">the monolithic pole — one address space</text>
    <text x="572" y="202" text-anchor="end" font-size="10.5" fill="#64748b">the microkernel pole — servers in user space</text>
    <text x="320" y="232" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">performance pulls left · reliability pushes right</text>
    <text x="320" y="252" text-anchor="middle" font-size="11" fill="#64748b">every shipped system is a settlement between the poles</text>
  </g>
</svg>`
}

/* Solution figure — THE level-placement strip. */
export function os13LevelStripSvg(): string {
  const cell = (x: number, cx: number, fill: string, stroke: string, sw: number, lv: string, d1: string, d2: string): string =>
    `<rect x="${x}" y="96" width="92" height="52" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>` +
    `<text x="${cx}" y="112" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${lv}</text>` +
    `<text x="${cx}" y="129" text-anchor="middle" font-size="10.5" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${d1}</text>` +
    `<text x="${cx}" y="143" text-anchor="middle" font-size="10.5" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${d2}</text>`
  const tag = (cx: number, y: number, label: string): string =>
    `<text x="${cx}" y="${y}" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${label}</text>`
  const arrow = (cx: number, fromY: number): string =>
    `<line x1="${cx}" y1="${fromY}" x2="${cx}" y2="90" stroke="#7c3aed" stroke-width="1.4"/>` +
    `<polygon points="${cx - 6},90 ${cx + 6},90 ${cx},97" fill="#7c3aed"/>`
  return `<svg viewBox="0 0 640 200" role="img" aria-label="A placement strip for THE: six level cells from level 0 processor allocation to level 5 the system operator, with five duties mapped above them — page fault service to level 1, console read to level 2, disk buffering to level 3, an ALGOL program to level 4, and an operator command to level 5.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    ${tag(173, 44, 'page fault service')}
    ${tag(369, 44, 'disk buffering')}
    ${tag(565, 44, 'operator command')}
    ${tag(271, 72, 'console read')}
    ${tag(467, 72, 'ALGOL program')}
    ${arrow(173, 50)}
    ${arrow(369, 50)}
    ${arrow(565, 50)}
    ${arrow(271, 78)}
    ${arrow(467, 78)}
    ${cell(29, 75, '#e2e8f0', '#7c3aed', 1.8, 'level 0', 'processor', 'allocation')}
    ${cell(127, 173, '#e2e8f0', '#2563eb', 1.4, 'level 1', 'memory', 'management')}
    ${cell(225, 271, '#e2e8f0', '#2563eb', 1.4, 'level 2', 'operator-console', 'communication')}
    ${cell(323, 369, '#e2e8f0', '#2563eb', 1.4, 'level 3', 'I/O and', 'buffering')}
    ${cell(421, 467, '#e2e8f0', '#2563eb', 1.4, 'level 4', 'user', 'programs')}
    ${cell(519, 565, '#e2e8f0', '#2563eb', 1.4, 'level 5', 'the system', 'operator')}
    <text x="320" y="176" text-anchor="middle" font-size="11" fill="#334155">each duty rides at the level that owns its resources — the level law</text>
  </g>
</svg>`
}

/* Solution figure — the LKM lifecycle strip. */
export function os13LkmStripSvg(): string {
  const box = (x: number, cx: number, fill: string, title: string, l1: string, l2: string, l3: string): string =>
    `<rect x="${x}" y="60" width="112" height="88" rx="6" fill="${fill}" stroke="#2563eb" stroke-width="1.4"/>` +
    `<text x="${cx}" y="84" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${title}</text>` +
    `<text x="${cx}" y="104" text-anchor="middle" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${l1}</text>` +
    `<text x="${cx}" y="118" text-anchor="middle" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${l2}</text>` +
    `<text x="${cx}" y="132" text-anchor="middle" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${l3}</text>`
  const hop = (fromX: number, toX: number): string =>
    `<line x1="${fromX}" y1="104" x2="${toX - 6}" y2="104" stroke="#7c3aed" stroke-width="1.6"/>` +
    `<polygon points="${toX - 6},99 ${toX - 6},109 ${toX},104" fill="#7c3aed"/>`
  return `<svg viewBox="0 0 660 196" role="img" aria-label="The loadable kernel module lifecycle as five stages: a need arises when new hardware lacks a driver, modprobe resolves the module dependencies, insmod links the object code into the running kernel, lsmod lists the loaded modules, and the module can later be unloaded without a reboot.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="330" y="24" text-anchor="middle" font-size="12.5" font-weight="600" fill="#334155">the loadable-kernel-module lifecycle — Linux at run time</text>
    ${box(18, 74, '#e2e8f0', 'the need', 'new hardware,', 'no driver yet', 'in the kernel')}
    ${box(146, 202, '#e2e8f0', 'modprobe', 'resolves the', 'module&#8217;s', 'dependencies')}
    ${box(274, 330, '#e2e8f0', 'insmod', 'links object', 'code into the', 'running kernel')}
    ${box(402, 458, '#e2e8f0', 'lsmod', 'lists every', 'module now', 'loaded')}
    ${box(530, 586, '#e2e8f0', 'unload', 'module leaves', 'kernel space —', 'no reboot')}
    ${hop(130, 146)}
    ${hop(258, 274)}
    ${hop(386, 402)}
    ${hop(514, 530)}
    <text x="330" y="180" text-anchor="middle" font-size="11.5" fill="#334155">no kernel rebuild · no reboot · monolithic speed once loaded</text>
  </g>
</svg>`
}

export const blocks13a: Block[] = [
  {
    kind: 'heading',
    text: 'The floor plan: what lives behind the kernel door?',
  },
  {
    kind: 'para',
    text: 'Lesson 1.2 built a door. Picture a house with one very trusted room. The lock on that door is the mode bit: 0 for kernel mode, 1 for user mode. The trap family — system call, exception, interrupt — is the set of knocks the door understands. The numbered syscall census lists which knock gets which service. Together they built a trust boundary: **kernel space** on one side of the door, and **user space** on the other. But a door is not a floor plan. A door says who may come in. It does not say what the room holds. So the designer faces the question that has organized sixty years of operating-system argument: what, exactly, belongs on the kernel side of the door? Some services must live behind it. There a bug is fatal, and every change needs the care owed to the most trusted code on the machine. Other services can live outside. There a bug is merely an inconvenience, and a change is just a software update. Which services go where? That is this lesson.',
  },
  {
    kind: 'para',
    text: 'There are two extreme answers, and their tension never leaves this lesson. Picture a toy box. One answer says: put every toy inside one big locked box. The file system, the memory manager, the scheduler, every device driver — the whole operating system becomes one program running in kernel space. A service request is then nothing more than a function call inside a **single address space** — one shared playroom where everything is within reach. This buys raw speed, because the expensive boundary crossing is paid once per request and never again. But it welds the machine\'s fate to its least trustworthy component: one buggy driver, and the entire system dies. The other answer says: keep the box almost empty. The kernel shrinks to a bare minimum — interprocess communication, scheduling and basic memory management. The file systems and the drivers run outside, as ordinary user-space programs. This buys safety: a failed service can be restarted like any crashed program, like picking up a dropped toy. But every service request must now travel between separate address spaces, and travel costs time. The entire subject of operating-system structure is the territory between these poles. Performance pulls code into the kernel. Reliability pushes it out.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One axis, two pulls',
    text: 'Every structure in this lesson — monolithic, layered, microkernel, modules, hybrid — is a different spot in one tug-of-war. Picture the rope. Performance pulls one end: come inside, where a call is a plain call and nothing is ever copied. Reliability pulls the other end: stay outside, where a crash is a restart and not a funeral. No shipped system has ever chosen a pure side. By the end of this lesson you will be able to say precisely why.',
  },
  {
    kind: 'para',
    text: 'We meet the five answers in the order history met them. First the monolith, because that is where UNIX began. Then the layered approach, which first imposed discipline on the interior. Its founding monument — Dijkstra\'s THE system of 1968 — supplies this lesson\'s most quotable table. Then the microkernel, which inverted the question entirely and exiled the services to user space. Then the module discipline, which patched the monolith at run time. And finally the hybrids, which admitted what the industry had learned the hard way: purity loses. The lesson ends with a census table and a spectrum map. You should be able to rebuild both from memory. Why so much drill? Because the examination lines this book serves — GATE CSE section 8 and the UGC NET unit 5 phrase \'structure, operations and services\' — reward exactly these comparisons. By the end, Linux\'s roughly 40,000,000 lines, macOS\'s double ancestry and QNX\'s tiny kernel will each have an exact address on one map.',
  },
  {
    kind: 'para',
    text: 'A word about the neighbors before we go in. The computer-fundamentals shelf already named system software — the operating system plus utility programs plus device drivers — in its own chapter 5. This book\'s job is to take that manager apart. And this lesson is the moment the middle term acquires an interior. Digital logic design built the gates, and computer organization maps the machine beneath. Both are silently present in everything that follows, because every structure in the census is a strategy for governing exactly that machine. The standing prerequisite is lesson 1.2. Keep its door in view — the trap, the mode bit, the numbered syscalls. Every structure below is a different answer to one question: what stands behind that door?',
  },
  {
    kind: 'heading',
    text: 'The monolith: one big room, one shared fate',
  },
  {
    kind: 'para',
    text: 'A **monolithic structure** is the simplest answer to the floor-plan question — so simple that the reference texts describe it as no structure at all: all of the kernel\'s functionality is placed in a single static binary that runs in one address space. In five-year-old words: build one giant room, and put every kernel worker inside it, all sharing one shelf of toys. A **single address space** means one collection of memory regions visible to the kernel as a whole, with no internal protection walls between subsystems: the file-system code, the scheduler and the drivers all see one another\'s data directly. In five-year-old words: there are no walls inside the room, so anyone may reach anyone\'s things. The archetype is traditional UNIX, which separated cleanly into two parts — the kernel below, and the system programs (shells, compilers, the utilities whose behavior lesson 1.2 traced) running above it as ordinary user programs. Everything below the system-call interface and above the physical hardware is the kernel: file system, CPU scheduling, memory management, device drivers. That is an enormous amount of functionality to combine into a single address space. Linux inherited the UNIX design, and it is structured the same way. It runs entirely in kernel mode, in a single address space, with applications typically reaching the system-call interface through the glibc standard C library.',
  },
  {
    kind: 'para',
    text: 'It is worth pausing on how much \'everything\' means, because each subsystem inside the monolith is a full course topic later in this book. The file system (chapter 7) turns unnamed disk blocks into the durable, named, protected files of lesson 1.1\'s third illusion. The CPU scheduler (chapters 2 and 3) decides which runnable program receives the processor next. The memory manager (chapter 6) hands out physical memory and upholds the endless-memory illusion. The device drivers (chapter 7 again, with the rest of I/O) speak the private register dialects of a thousand controllers. The network stack ships bytes between machines. In a monolith, all of these share one address space and call one another directly, exactly as functions in one program do. That is not a defect of the design. It is the design\'s entire thesis.',
  },
  {
    kind: 'para',
    text: 'What does the monolith buy? Speed — and the reason is worth tracing through the trap walk from lesson 1.2. A user program requesting service executes a trap instruction. The hardware switches the CPU from user mode to kernel mode — the mode bit flipping from 1 to 0 — saves the return state, and enters the kernel at a numbered entry (on x86-64 Linux, read is syscall 0, write 1, open 2, close 3). That single boundary crossing is the only expensive step in the whole request. Once inside, the kernel\'s file-system code calls the buffer cache, which calls the driver, which programs the device. Every one of those hops is a plain function call operating on shared data structures. No further mode switches. No address-space changes. No message copies. The monolith therefore has very little overhead in its system-call interface, and communication within the kernel is fast. That speed is why, despite every cost about to be listed, monolithic evidence survives in every major bloodline — UNIX, Linux and Windows all carry it.',
  },
  {
    kind: 'para',
    text: 'What does the monolith cost? Maintainability and fault tolerance — and the verdict of the operating-system canon is blunt: such kernels are difficult to maintain. The technical name for the underlying disease is **tight coupling** — a design in which a change to one part can have wide-ranging effects on other parts. In five-year-old words: pull one block out of the bottom of the tower, and blocks you never touched come tumbling down too. Inside one address space, nothing enforces modularity: any code may touch any data structure. So a redesign of, say, the buffer cache can ripple through the file system, the drivers and the network stack in a single editing session. Worse, every line of kernel code shares one fate. A buggy driver running in kernel space can take the whole machine down — the event UNIX users call a **kernel panic**, the kernel\'s discovery of a state it cannot safely repair, ending in a deliberate halt of the entire system. In five-year-old words: the boss finds a mess it cannot fix, so it switches the whole house off. The monolith\'s mistake domain is the whole machine: whatever any subsystem gets wrong, every program running on the computer pays for it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A monolith is not a small thing',
    text: 'The Linux kernel crossed roughly 40,000,000 lines of source early in 2025 — the banked census figure is 39,819,522 lines at the end of 2024 — and every one of those lines runs in kernel mode, in one address space, with full privilege. Say that number slowly: forty million lines in one room. Monolithic does not mean miniature; it means undivided. The honest question about a structure that size is not \'why is it fast?\' — a call is a call — but \'how is it maintained at all?\' Hold that question. The module discipline later in this lesson is the beginning of the answer, and it is a discipline laid on top of the structure, not a replacement for it.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Monolithic is not an insult',
    text: 'Students often read \'monolithic\' as a criticism, as if the term meant badly built. It does not. The term names a property — one address space, everything kernel-side — and a brilliantly engineered system can hold that property, as Linux\'s scale and longevity prove. In five-year-old words: monolithic only says "all the workers share one room." It says nothing about how well the room was built. When an examination asks you to classify a kernel as monolithic, it is asking where the code runs, not how well it was written. Save your judgment for the trade-offs, which is where the marks live.',
  },
  {
    kind: 'para',
    text: 'Why, with costs like these, does the monolith survive everywhere? Because the costs and the benefit are paid by different people. The costs land on the maintainers — a slow, human-scale tax of care, review and regression testing. The benefit is collected by users on every single request, at machine speed. Users feel speed every day. They feel architecture only on the day something breaks — and by then the choice was made decades ago. That asymmetry explains the shape of the counter-revolution that followed. The first serious alternative did not attack the monolith\'s speed at all, since speed was its virtue. It attacked the monolith\'s discipline. The layered approach kept everything in the kernel, and instead insisted that the interior be built as an ordered stack — the subject of the next section. Before we climb that stack, fix the vocabulary.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'monolithic structure',
        def: 'All of the kernel\'s work — file system, scheduling, memory management, drivers — compiled into a single static binary that runs in one kernel address space, with the system-call interface as its only published boundary. Traditional UNIX is the archetype.',
      },
      {
        term: 'single address space',
        def: 'One shared collection of memory regions, and no protection walls inside: every component can call and change every other directly, the way functions in one program do.',
      },
      {
        term: 'tight coupling',
        def: 'A design in which a change to one component forces changes in others. It is the monolith\'s signature cost: the system becomes difficult to maintain and extend.',
      },
      {
        term: 'kernel panic',
        def: 'The moment the kernel discovers an internal state it cannot safely repair, ending in a deliberate halt of the whole system. In a monolith, it is the shared fate of every buggy kernel-side component.',
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 1.3 — section B (part-os13-b.ts, authored by the 13 seat agent)
// ----------------------------------------------------------------===========

/*
 * Seat 1.3 — The Structures Census, section B (MIDDLE third):
 * the layered approach and THE system, then the microkernel inversion.
 */

export const blocks13b: Block[] = [
  {
    kind: 'heading',
    text: 'The layered answer: THE and the level law',
  },
  {
    kind: 'para',
    text: 'The **layered approach** keeps the monolith\'s decision to put everything in the kernel, but it imposes an interior architecture on it: the operating system is broken into a number of layers, or levels, stacked one upon another. The law of the stack is strict, and it is worth pinning verbatim because examinations quote it: the bottom layer (layer 0) is the hardware, the highest (layer N) is the user interface, and any given layer M may use only the services of lower-level layers — never the layers above, never sideways. In five-year-old words: build the kernel like a ladder of floors. Each floor may ask the floor below for help. It may never ask upstairs, and never across the hall. Each layer is an implementation of an abstract object: data plus the operations that manipulate it. A layer offers its services upward through a defined interface and hides its implementation from the layers above, exactly as a function\'s callers rely on its contract without ever reading its body.',
  },
  {
    kind: 'para',
    text: 'The payoff of that law is simplicity of construction and debugging — you get to check the tower one floor at a time. The lowest layer is debugged against nothing but the hardware, which is assumed correct. Once it works, its correctness is assumed while the next layer is debugged on top of it, and so on up the stack. If an error appears while debugging layer M, the bug must live in layer M, because everything beneath has already been proven. Debugging therefore has a direction, and system verification becomes a sequence of small arguments rather than one enormous one. The same discipline is why layered organization succeeded so spectacularly in computer networking — the TCP/IP protocol stack is the most famous layered construction in computing. And it is why layering remains a standard tool for reasoning about any complex system, even the ones that decline to ship it.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The first great layered system: THE',
    text: 'In 1968 Edsger W. Dijkstra published the design of the THE multiprogramming system — the paper is preserved in the EWD archive as EWD196 — and gave the layered approach its founding monument. THE organized the whole machine into six levels, numbered 0 through 5, from processor allocation at the base to the human system operator at the summit. Its construction was a proof of concept for disciplined system building: the levels were built and verified in order, one floor at a time. And the paper\'s lasting lesson is precisely that a large system can be reasoned about level by level. A cousin idea appeared in MULTICS, which generalized the layer concept into concentric protection rings — the ring 0 and ring 3 that lesson 1.2 identified as the x86 mainstream. Two readings, one idea: \'levels of privilege\' and \'levels of service\'.',
  },
  {
    kind: 'figure',
    caption: 'Figure 1. THE\'s six levels above the hardware, from Dijkstra\'s 1968 design (EWD196): level 0 processor allocation at the base up to level 5 the system operator at the top. The side rails mark the level law — each level uses only the levels below, and each offers its services upward.',
    svg: os13LadderSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 1 climbs the ladder from the bottom, and the bottom is where the philosophy lives. Level 0 is processor allocation — the multiprogramming nucleus — and it owns the single most consequential decision in the system: which program holds the CPU right now. When the nucleus decides the current program has had its turn, it performs the CPU switch and hands the processor to another. Every higher level simply asks level 0 for execution, and lets it multiplex. Level 1 is memory management: it allocates and protects memory for the levels above, using the drum — the magnetic drum store, the 1968 ancestor of the disk — as backing store for what does not fit in core. When a running program touches a memory page that is not resident, the resulting page fault is serviced here, at level 1; chapter 6 cashes that mechanism in full. Level 2 is operator-console communication: it owns the conversation between the machine and the human at the console, converting raw device traffic into orderly streams.',
  },
  {
    kind: 'para',
    text: 'The upper half of the ladder completes the design. Level 3 is I/O and buffering: here live the device drivers and the buffers — staging areas that hold data in transit between the fast CPU and the slow devices. And here the famous inversion happens, because above level 3 no program talks to a physical device at all. Level 3 offers abstract devices upward, sanitized and uniform in behavior, with the chaotic dialects of real hardware hidden below. Level 4 is the user programs\' own home: ALGOL programs, compilers and the jobs of ordinary users execute there, calling downward for everything they need. Level 5, the summit, is the system operator — the human being, whose commands enter at the very top precisely because they are the most privileged requests the machine accepts. The placement is not decoration. The operator sits above everything because the operator may ask for anything.',
  },
  {
    kind: 'table',
    caption: 'Table 1. THE\'s six levels, bottom to top, with the service each level offers upward.',
    head: ['Level', 'Pinned duty', 'What it offers upward'],
    rows: [
      ['0', 'Processor allocation — the multiprogramming nucleus', 'The CPU itself: level 0 multiplexes the processor among everyone above'],
      ['1', 'Memory management (allocation; the drum as backing store)', 'Private, protected memory and page-fault service for the levels above'],
      ['2', 'Operator-console communication', 'Orderly reading and writing of the operator-console streams'],
      ['3', 'I/O and buffering (drivers and buffers below)', 'Abstract devices — uniform, sanitized devices with real hardware hidden'],
      ['4', 'User programs', 'A home for user jobs — ALGOL programs among them — to execute'],
      ['5', 'The system operator', 'The command post: the human whose requests outrank every program'],
    ],
  },
  {
    kind: 'para',
    text: 'The layered approach\'s honesty cuts both ways, and the reference canon states both costs plainly. First, defining the layers is genuinely hard. Nothing in the hardware tells the designer where to cut, and a misjudged boundary — two levels that cannot stop talking, or a service that really belongs one level down — poisons the very discipline it was meant to create. Second, every layer crossing costs time. A user program\'s request for input may have to walk down through the I/O layer, into the memory layer, into the scheduling layer, before it finally reaches the hardware. Each hop is a disciplined, indirect call that a monolith would have made in one function call on shared data. The verdict matches the industry\'s behavior: relatively few operating systems use a pure layered approach, and the systems that borrow layering usually adopt fewer layers with more functionality in each. THE remains the proof that the approach can be done — and the census entry for how rarely it was done purely.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Place five duties in THE\'s levels',
    steps: [
      'Take a page fault. A program touches a memory page that is not resident. Memory is level 1\'s department — allocation and backing store included — so the fault is serviced at level 1.',
      'So, a console read. The operator\'s keystrokes arrive. That is level 2\'s whole business: operator-console communication, verbatim.',
      'Now, disk buffering. Data is staged between a slow drum transfer and a fast consumer. That belongs to level 3, the I/O and buffering level.',
      'Check the upper half. An ALGOL program is an ordinary user job, and it executes at level 4. An operator command is the human\'s instruction, and it is received at level 5 itself.',
      'Hence every duty lands on the level that owns its resources — memory at 1, the console at 2, devices at 3, jobs at 4, the human at 5. That is the level law read from the demand side.',
    ],
    answer: 'Page fault → level 1 · console read → level 2 · disk buffering → level 3 · ALGOL program → level 4 · operator command → level 5.',
  },
  {
    kind: 'heading',
    text: 'The microkernel inversion: servers outside the wall',
  },
  {
    kind: 'para',
    text: 'By the mid-1980s the UNIX kernel had grown so large and so difficult to manage that researchers at Carnegie Mellon University tried the opposite settlement of the floor-plan question. Their system, Mach, is the founding **microkernel**: the approach removes all nonessential components from the kernel and implements them as user-level programs residing in separate address spaces. In five-year-old words: keep the kernel tiny — one small helper at one small desk — and let the big workers, like the file keeper and the toy mender, move out to live in their own little houses. The inversion is total — file systems, device drivers, networking, all the heavyweight services a monolith keeps inside move out to user space, where they run as server processes like any other program. What remains in the kernel is deliberately minimal: interprocess communication (usually shortened to IPC — the machinery by which processes exchange data), CPU scheduling, and basic memory management. A microkernel\'s main function is not to provide services at all. It is to carry messages between the clients that request services and the servers that provide them.',
  },
  {
    kind: 'para',
    text: 'The mechanism of that carrying is **message passing**. A client program and a server never interact directly and never share memory. The client sends a message to the kernel. The kernel relays it to the server. The server computes a reply and sends it back through the kernel, and the kernel hands it to the waiting client. It works like passing notes through one helper: nobody talks directly, and every note goes through the middle. If a client wants a file, it must talk to the file server; if the file server needs the disk, it must talk to the driver server — each conversation relayed through the kernel like diplomatic notes through an embassy. Lesson 1.2\'s syscall census already met this machinery in its communications category (send message and receive message, create pipe and delete pipe among the catalogued calls). In a microkernel those calls stop being a convenience. They become the load-bearing wall of the entire system.',
  },
  {
    kind: 'figure',
    caption: 'Figure 2. The two poles of the census side by side: a monolithic kernel keeps the file system, scheduler, memory manager and drivers inside one kernel address space behind a single trap, while a microkernel keeps only IPC, scheduling and basic memory inside and runs file, driver and network servers in user space, reached by messages that cross the boundary twice.',
    svg: os13MirrorSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 2 sets the poles side by side, and reading it left to right is the whole argument of this section in one glance. On the left, the monolith: one kernel address space holding file system, scheduler, memory manager and drivers, entered by a single trap from the user applications above. After that trap, everything is a function call, and the kernel\'s roughly 40,000,000-line scale in Linux is visible as sheer interior volume. On the right, the microkernel: a small kernel keeping only IPC, scheduling and basic memory, with the file server, the driver server and the network server outside the boundary as ordinary user-space processes. Every service request crosses that boundary as messages — twice per conversation, there and back, with copies and context switches at every hop.',
  },
  {
    kind: 'para',
    text: 'What does the microkernel buy? Reliability, extensibility and portability. Reliability: since most services run as user processes rather than kernel code, a failed service leaves the rest of the operating system untouched. A crashed file server is restarted, not a reboot. The machine stays up, and the passengers riding the other servers never notice. Extensibility: new services are added to user space without modifying the kernel at all, and when the kernel does have to change, the changes tend to be few, because the kernel is small. Portability: a small kernel is a small amount of machine-dependent code to rewrite when the hardware changes. Security improves too, because the privileged attack surface shrinks to the microkernel itself — the servers, however buggy, no longer run with the machine\'s full authority behind them.',
  },
  {
    kind: 'para',
    text: 'What does the microkernel cost? Speed — and the mechanism deserves exact statement because examination questions ask for it by name. When two user-level services communicate, the message must be copied between them. They live in separate address spaces, so neither can simply read the other\'s memory. And the system may have to switch from one process to the next to deliver the exchange. A single client-to-server data move therefore costs message copies plus context switches (a **context switch** being the full saving and restoring of a running process\'s state, given its proper treatment in chapter 2). In five-year-old words: a context switch is pausing one game, packing all its pieces away, and setting up another player\'s game exactly as they left it. Multiply by every hop in a service chain — client to file server, file server to driver server — and the tax compounds. This message-passing overhead was the largest impediment to the growth of microkernel-based systems, and it is the specific reason the hybrid structures at the end of this lesson exist.',
  },
  {
    kind: 'para',
    text: 'The real census of microkernels has two famous residents. Mach itself became the ancestor at the heart of Apple\'s Darwin, the kernel environment of macOS, where it forms one of Darwin\'s two kernels — and we will trace exactly how it was hybridized when we reach XNU in the next section. The other resident is QNX, a real-time operating system for embedded systems. A **real-time system** is one that guarantees a response within fixed time bounds. QNX runs the infotainment and control systems of cars among its embedded duties — a car cannot wait, so its computer must promise an answer on time. QNX\'s Neutrino microkernel provides message passing and process scheduling and handles low-level network communication and hardware interrupts; every other service in QNX — drivers, file systems, the lot — runs outside the kernel as standard processes in user mode. It is the purest shipping example of the inversion, and it survives precisely where its determinism is worth more than the speed it gave up.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Price one file read two ways',
    steps: [
      'Take the monolithic side first. The application calls read — syscall 0 on x86-64. The trap crosses the boundary exactly once, inbound.',
      'Now, inside: the kernel\'s file-system code, its buffer cache and its driver all share the one address space. The entire service is a chain of plain function calls, with no further crossings.',
      'Check the bill: one boundary crossing in, one return out, no message copies forced by the structure, and no context switches beyond the trap itself.',
      'Take the microkernel side. The application\'s read becomes a message. A trap enters the kernel, which relays the request to the file server — a copy of the message plus a context switch to run the server.',
      'The file server may need the disk: another message relayed to a driver server, another copy and switch. Then the replies climb back up the same ladder.',
      'Check the bill: at least two boundary crossings each way, message copies at every hop, and a context switch per hop — the pinned mechanism of the tax, paid on every single read.',
    ],
    answer: 'The monolith pays one crossing each way and nothing else structural; the microkernel pays multiple crossings, a message copy and a context switch at every hop — that gap is the message-passing tax.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The tax is paid on the hot path',
    text: 'Notice which work suffers most in a microkernel. Not the rare, heavy operation — copying a file once a day does not care about two extra crossings. It is the hot path: graphics, disk I/O, the calls repeated thousands of times a second. Performance-critical services are exactly the ones a pure microkernel exiles to user space, and exactly the ones for which the tax compounds. Hold that observation. It is the entire motivation for hybrid structures, in which hot services move back inside the wall.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'layered approach',
        def: 'A structure that builds the operating system as ordered layers: layer 0 is the hardware, layer N the user interface, and any layer M uses only the services of lower layers while offering its own upward.',
      },
      {
        term: 'THE system',
        def: 'Dijkstra\'s 1968 multiprogramming system (paper EWD196), the founding layered operating system: six levels, from processor allocation (level 0) to the system operator (level 5).',
      },
      {
        term: 'abstract device',
        def: 'The tidy, uniform device image that THE\'s level 3 offers to higher levels, hiding the private dialects of the physical hardware below.',
      },
      {
        term: 'microkernel',
        def: 'A structure that removes all nonessential components from the kernel — leaving IPC, scheduling and basic memory management — and runs file systems, drivers and other services as user-space server processes.',
      },
      {
        term: 'message passing',
        def: 'The microkernel\'s load-bearing mechanism: clients and servers in separate address spaces never interact directly, but exchange messages relayed through the kernel — paying a copy and possibly a context switch per hop. Like passing every note through one helper.',
      },
      {
        term: 'context switch',
        def: 'The full saving of one running process\'s state and restoration of another\'s, performed by the scheduler. It is the per-hop cost that makes microkernel message chains expensive (chapter 2 owns the details).',
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 1.3 — section C (part-os13-c.ts, authored by the 13 seat agent)
// ----------------------------------------------------------------===========

/*
 * Seat 1.3 — The Structures Census, section C (LAST third):
 * loadable kernel modules, hybrids, the census table and map, the close,
 * the quiz (V-OS13 key [3, 0, 2, 1, 4]) and the exercises.
 */

export const blocks13c: Block[] = [
  {
    kind: 'heading',
    text: 'Modules and hybrids: discipline, then compromise',
  },
  {
    kind: 'para',
    text: 'The fourth structure is not really a floor plan at all — it is a renovation technique that every later floor plan adopted. A **loadable kernel module** (LKM) is object code that the kernel links into itself at run time: the kernel keeps a set of core components and can splice in additional services while the system is running, or at boot time, without being recompiled. In five-year-old words: the kernel is a Lego model that can snap on new pieces while you are still playing with it — no taking the whole thing apart, no rebuilding from the box. The idea answers a logistical agony of the monolith. If a new device appears and its driver is not in the kernel image, a purely static monolith must be rebuilt — recompiled, reinstalled, rebooted — before the device works at all. With modules, the missing driver is simply loaded into the running kernel, and the device works seconds later. Modern implementations of UNIX — Linux, macOS and Solaris — along with Windows, all use the technique.',
  },
  {
    kind: 'para',
    text: 'Linux\'s version of the discipline comes with a pinned trio of commands worth memorizing as a set. insmod loads a module: it takes the object file and links it into the running kernel. lsmod lists the modules currently loaded. modprobe is the clever one: given a module name, it resolves the module\'s dependencies — the other modules it requires — and loads the whole set in order. The technique was pioneered by Solaris, and Linux runs it at the largest scale in the census. Now watch it work. Plug a USB device into a running Linux machine. If the kernel lacks the driver, the module is dynamically loaded, right then and there. When hardware departs or a module is merely suspect, modules can be removed from the kernel during run time as well. Nothing about this dance requires a reboot. That is the entire point.',
  },
  {
    kind: 'para',
    text: 'What do modules buy? The best of both worlds — and the reason deserves care. A loaded module lives inside the kernel\'s address space. So once loaded, its calls are monolithic-speed function calls: no message passing, no copies, no context switches. Yet adding a service requires no rebuild and no reboot. That is the microkernel\'s logistical freedom, without the microkernel\'s tax. The design resembles a layered system in that each kernel section has defined, protected interfaces — but it is more flexible, because any module can call any other module, not only the levels below. It resembles a microkernel system in that the core keeps only central functions plus the knowledge of how to load and communicate with the rest — but it is more efficient, because modules talk by direct calls rather than by messages.',
  },
  {
    kind: 'para',
    text: 'The honest framing — and the one examination answers should state — is that modules are a discipline, not a structure. Linux remains monolithic in the strict sense: everything, all 39,819,522 lines of the end-2024 census, runs in kernel mode in a single address space, exactly as the monolith section described. What the module discipline changes is not where the code runs. It changes how the code arrives. A Linux kernel image can boot small and grow on demand. Drivers can be updated without a reboot. And the maintenance burden of an enormous code base is cut into loadable pieces small enough to reason about. Linux\'s census placement is therefore exactly two words long — monolithic, with modules — and both halves of that phrase are doing honest work: the structure is the monolith; the discipline is the modules.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. One buggy driver, three structures',
    steps: [
      'Take a disk driver with a wild pointer, and ship it three ways. In a purely monolithic system, the driver is compiled into the kernel image. When it corrupts kernel memory, the whole machine panics — and the repair means rebuilding the kernel and rebooting.',
      'Take the same driver as a loadable module. Honesty first: once loaded, the module shares the kernel\'s address space. The crash still takes the machine down — the module discipline is logistical, not a protection wall.',
      'Now the recovery differs. The fixed driver can be unloaded and reloaded into the running kernel — no rebuild, no reboot. And a merely suspect module can be pulled out before it crashes anything.',
      'Take the microkernel version: the driver runs as a user-space server. The wild write lands inside that server\'s own address space. The kernel survives, the file server keeps serving, and a supervisor simply restarts the dead driver server.',
      'Hence the blast radius shrinks monolith → module → microkernel: whole machine, whole machine with a far cheaper repair, one restartable process.',
    ],
    answer: 'Monolithic: kernel panic, repaired by a rebuild and a reboot. Modular: the same panic, but repaired by an unload and a reload. Microkernel: a crashed user-space server, restarted while the system runs on.',
  },
  {
    kind: 'para',
    text: 'The fifth structure is the industry\'s admission that purity loses. In practice very few operating systems adopt a single, strictly defined structure; they combine structures into **hybrid systems**, trading performance against security and usability case by case. In five-year-old words: a hybrid room borrows ideas from two different floor plans and keeps the best of each. The textbook specimen is Apple\'s macOS and its kernel environment, Darwin. Darwin consists of two kernels in one: the Mach microkernel — the Carnegie Mellon system of the previous section — and the BSD UNIX kernel, supplying monolithic services such as the POSIX file system and networking. Above the system-call interface Darwin offers two of them: Mach traps for Mach services, and BSD system calls for POSIX functionality. The I/O Kit is where drivers are built, and kernel extensions (kexts) are Darwin\'s loadable modules. The crucial engineering fact is the last one: Mach, BSD, the I/O Kit and the kexts all occupy a single address space. Message passing within Mach still occurs, but no copying is necessary, because sender and receiver share memory — the microkernel\'s architecture with the monolith\'s economics.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Windows NT: from microkernel to monolithic in three releases',
    text: 'Windows NT tells the same story from the other shore. Its first release shipped a layered microkernel organization and paid visibly for it: performance compared poorly with the consumer Windows of the day. Windows NT 4.0 partially corrected the problem by moving layers from user space into kernel space and integrating them closely. And by the time Windows XP was designed, the architecture had become more monolithic than microkernel. Today\'s Windows is described as largely monolithic — chosen for performance — while retaining microkernel behavior: it supports separate subsystems, known as operating-system personalities, that run as user-mode processes, and it loads kernel modules dynamically. The journey is this lesson\'s two pulls made corporate history: performance pulled NT\'s services in, and the reliability instinct keeps the personality subsystems out.',
  },
  {
    kind: 'para',
    text: 'So the hybrid is not a fence-sitting evasion; it is an engineering verdict with receipts. The microkernel tax is real and pinned: copies plus context switches per message hop. The hot paths that pay it most — graphics, disk I/O, the calls repeated thousands of times a second — are exactly the services whose slowness a user feels as a sluggish machine. The hybrids\' answer is to sort services by temperature. Performance-critical code moves inside the wall, where calls are free. The rest — personalities, restartable services, the long tail of drivers — stays outside, where failures are cheap. macOS XNU and Windows NT merely disagree about where to draw the temperature line, which is why both sit in the middle of the census map rather than at either pole.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'loadable kernel module (LKM)',
        def: 'Object code the kernel links into itself at run time (or at boot), adding a service — typically a driver or file system — with no kernel rebuild and no reboot. Linux\'s trio: insmod loads, lsmod lists, modprobe resolves dependencies. Solaris pioneered the discipline.',
      },
      {
        term: 'kernel extension (kext)',
        def: 'Darwin\'s name for its loadable kernel modules, developed alongside the I/O Kit driver framework inside macOS\'s kernel environment.',
      },
      {
        term: 'hybrid structure',
        def: 'A design that combines structures instead of choosing one: performance-critical services live in the kernel, and the rest run as user-space servers or modules. macOS XNU (Mach + BSD in one address space) and Windows NT are the canonical examples.',
      },
      {
        term: 'operating-system personality',
        def: 'A separate subsystem in Windows that runs as a user-mode process, presenting a particular operating-system interface — the microkernel habit Windows kept inside a largely monolithic design.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The census: five structures, one honest table',
  },
  {
    kind: 'para',
    text: 'Five structures, sixty years, one honest table. Table 2 prices each structure along the same axes — how much of the system lives in the kernel, how the parts talk to one another, which real system wears the structure, and what it buys and costs. Read it row by row and notice that no row wins every column. The fast structures are fragile. The safe structures are slow. The disciplined ones borrow their speed from the monolith. That pattern is not an accident of history. It is the two pulls of this lesson made permanent, and it is why the table ends with a hybrid row rather than a victor.',
  },
  {
    kind: 'table',
    caption: 'Table 2. The structures census: five answers to the floor-plan question, priced on five axes.',
    head: ['Structure', 'Kernel-side footprint', 'How parts talk', 'Real example', 'The buy', 'The cost'],
    rows: [
      [
        'Monolithic',
        'The whole OS — one static binary, one address space',
        'Plain function calls after a single trap',
        'Traditional UNIX; Linux beneath its modules',
        'Very low syscall overhead; raw speed',
        'Tightly coupled, difficult to maintain; one buggy driver can kill the machine',
      ],
      [
        'Layered',
        'The whole OS, stacked into an ordered hierarchy of levels',
        'Layer M calls only the layers below it',
        'THE (Dijkstra 1968, EWD196)',
        'Construction and debugging in slices; clean abstraction',
        'Defining the layers is hard; every crossing adds overhead',
      ],
      [
        'Microkernel',
        'Minimum — IPC, scheduling, basic memory; services in user space',
        'Message passing relayed by the kernel',
        'QNX Neutrino; Mach (inside Darwin)',
        'Failed services restart, no reboot; small kernel, small attack surface, portable',
        'The message tax — copies plus context switches on every service hop',
      ],
      [
        'Modules',
        'Everything once loaded — object code linked at run time',
        'Direct module-to-module calls, no messages',
        'Linux LKMs (insmod · lsmod · modprobe); Solaris pioneered',
        'Monolithic speed plus new services with no rebuild, no reboot',
        'A discipline, not a structure — loaded modules still share kernel space',
      ],
      [
        'Hybrid',
        'Mixed by design — critical services in, the rest out',
        'Both function calls and messages',
        'macOS XNU (Mach + BSD); Windows NT',
        'Hot-path speed with user-space flexibility where affordable',
        'Two architectures\' complexity carried inside one kernel',
      ],
    ],
  },
  {
    kind: 'figure',
    caption: 'Figure 3. The structures census as a spectrum of kernel-side footprint: Linux far left (monolithic with modules), THE left of center (layered), Windows NT and macOS mid-spectrum (hybrids), QNX far right (microkernel); performance pulls systems left, reliability pushes them right.',
    svg: os13CensusMapSvg(),
  },
  {
    kind: 'para',
    text: 'Figure 3 arranges the same census as a map, and the placement drill is the moment of truth for everything above. The horizontal axis is kernel-side footprint: everything in the kernel at the left pole, the minimum kernel at the right. Linux sits far left — monolithic with modules. The discipline is noted, but the footprint is undivided. THE sits left of center — everything kernel-side, as in any 1968 system, but ordered into six levels. Windows NT and macOS hold the middle as hybrids, each carrying a microkernel story in its ancestry. QNX holds the right end — the purest shipping microkernel, its message tax justified by the real-time determinism its customers are paying for. Practice the placement until it is reflex. Given any system and its history, you should be able to name its address on this spectrum and defend it in one sentence.',
  },
  {
    kind: 'para',
    text: 'Why does no pure structure ship? Because the two pulls never stop working. Performance keeps hauling hot paths into the kernel — Windows NT\'s layers moved in, XNU folded Mach and BSD into one address space so messages need no copies, Linux keeps everything inside for speed. Reliability keeps exiling what it can — personalities and servers run in user space, failed services restart instead of rebooting the machine, and the module discipline cuts the maintenance mountain into loadable hills. Every shipped system is a settlement, redrawn release after release as the forces shift. The census is not a taxonomy of extinct choices. It is the map of a live negotiation, and you have just read the minutes.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where this seat pays on the examination',
    text: 'The GATE CSE syllabus (section 8, operating systems) and the UGC NET code 87 unit 5 line — \'Basics of operating systems: structure, operations and services, system calls, system boot\' — both reward structure comparisons, and the unit 5 line names \'structure\' outright. Expect questions of the form \'which statement is true of microkernels versus monolithic kernels?\' or \'match the system to its structure.\' Your answer sheet is Table 2 plus three reflexes: THE is layered, QNX is a microkernel, and Linux is monolithic with modules — while macOS and Windows are hybrids because hot paths hate messages. Every one of those facts is pinned in this lesson. None of them requires a number beyond the 39,819,522-line honesty figure.',
  },
  {
    kind: 'para',
    text: 'So the floor plan is drawn. The door from lesson 1.2 admits callers; behind it, the census says, the interior may be one open hall (the monolith), a stack of floors (THE), a tiny vestibule with outbuildings (the microkernel), a hall that grows rooms at run time (modules), or any negotiated mixture of these (the hybrids). What the census cannot show you is the building waking up — and that is the next lesson\'s privilege. In lesson 1.4 we follow a real kernel, Linux, from the instant power applies through the firmware, the bootloader, and the PID 1 that gathers the user\'s world, stage by stage, until the machine you are reading this on is alive. Bring the census with you. You will recognize every structure in motion, and you will finally see the monolith assemble itself out of nothing.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'In THE, Dijkstra\'s 1968 layered system (EWD196), which level is the multiprogramming nucleus that owns processor allocation?',
        options: [
          'Level 5 — the system operator',
          'Level 2 — operator-console communication',
          'Level 3 — I/O and buffering',
          'Level 0 — processor allocation',
          'Level 1 — memory management',
        ],
        answer: 3,
        explain:
          'Level 0 is pinned verbatim as processor allocation — the multiprogramming nucleus that switches the CPU between programs. It is the foundation everything else builds on. Level 5 is the human system operator: the top of the stack, not its base. Level 2 owns the operator-console conversation. Level 3 owns device management and buffering. Level 1 owns memory management, with the drum as backing store.',
      },
      {
        q: 'Which statement places Linux honestly in the structures census?',
        options: [
          'Monolithic — everything in one kernel address space — but modular, via loadable kernel modules',
          'A pure microkernel — all services run as user-space servers',
          'A pure layered system — six levels from hardware to operator',
          'A hybrid of the Mach microkernel and BSD services inside one kernel',
          'Structureless — Linux has no kernel-side organization at all',
        ],
        answer: 0,
        explain:
          'Linux runs entirely in kernel mode in a single address space — the definition of monolithic. Its loadable kernel modules (insmod, lsmod, modprobe) make it a modular monolith: the modules are a discipline, not a different structure. Linux is not a microkernel, since its services do not run as user-space servers — which is exactly why a buggy kernel-side driver can still kill the machine. The six levels from hardware to operator describe THE, Dijkstra\'s 1968 system. The Mach-plus-BSD pairing in one kernel is Apple\'s Darwin/XNU. And \'structureless\' confuses the monolith\'s single address space with an absence of organization.',
      },
      {
        q: 'What exactly is the message-passing tax that hurt microkernel performance?',
        options: [
          'Messages must be encrypted before they may cross the kernel boundary',
          'Every message forces a kernel rebuild before it can be delivered',
          'Messages must be copied between separate address spaces, and delivering them may force process-to-process context switches',
          'Messages must traverse the network card even on a local machine',
          'Messages disable interrupts, freezing the scheduler until replies arrive',
        ],
        answer: 2,
        explain:
          'The pinned mechanism: client and server live in separate address spaces, so neither can read the other\'s memory. The message must be copied. And the system may have to switch from one process to the next to deliver the exchange. Copies plus context switches per hop, compounding across a service chain, were the largest impediment to microkernel growth. Encryption is a security measure, not a structural cost; the tax exists with or without it. A kernel rebuild is the static monolith\'s disease — the exact logistical pain that modules cure. Network hardware is irrelevant, because the tax is paid between local processes on one machine. And nothing about a message freezes the scheduler. The scheduler is precisely the machinery that performs the switches.',
      },
      {
        q: 'In Linux\'s module discipline, what does modprobe do that insmod alone does not?',
        options: [
          'It lists every module currently loaded in the kernel',
          'It resolves a module\'s dependencies and loads the whole set in order',
          'It converts object code into kernel source before linking',
          'It moves a module from kernel space to user space after loading',
          'It rebuilds the kernel image so the module becomes permanent',
        ],
        answer: 1,
        explain:
          'The pinned trio divides the labor. insmod loads a module. lsmod lists what is loaded. modprobe resolves the module\'s dependencies — the other modules it requires — and loads them in order. Listing is lsmod\'s job, not modprobe\'s. Modules are already object code, linked at run time, so no source conversion ever happens. Nothing moves a module to user space. Once loaded, it lives in the kernel\'s address space — which is exactly why modules keep monolithic speed. And no rebuild occurs: loading at run time, without rebuilding or rebooting, is the entire point of the discipline.',
      },
      {
        q: 'Why do macOS (XNU) and Windows NT keep performance-critical services inside the kernel rather than in user-space servers?',
        options: [
          'Because hardware forbids user-space device drivers on those platforms',
          'Because user-space servers cannot communicate at all once loaded',
          'Because POSIX requires a monolithic kernel for file operations',
          'Because the kernel would exceed the machine\'s memory if kept small',
          'Because the microkernel message tax on hot paths — graphics and I/O — was too high',
        ],
        answer: 4,
        explain:
          'The pinned motive: a client-to-server data move costs message copies plus context switches. The hot paths — graphics, disk I/O, calls repeated thousands of times a second — pay that tax most brutally. Darwin therefore folded Mach, BSD, the I/O Kit and the kexts into a single address space, so Mach\'s message passing survives without copying. And Windows NT moved layers into kernel space for the same reason. Hardware does not forbid user-space drivers; QNX runs them there happily. User-space servers can certainly communicate — the question is what each message costs, not whether it is possible. POSIX specifies an interface, never a kernel structure. And the memory claim is backwards: the microkernel\'s problem was speed, not size.',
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
            q: 'Name each of the five operating-system structures of this lesson and one real system that wears it.',
            solution: [
              'Take the census in the historical order of the lesson — one structure per decade of argument.',
              'Monolithic: traditional UNIX is the archetype. Everything below the system-call interface and above the hardware sits in one address space, with Linux as the modern inheritor.',
              'Layered: THE, Dijkstra\'s 1968 multiprogramming system (EWD196), with its six levels from processor allocation to the system operator.',
              'Microkernel: QNX. Its Neutrino kernel keeps message passing, scheduling and little else, while every other service runs as a user-space process. Mach is the other canonical example.',
              'Modules: Linux\'s loadable kernel modules — insmod, lsmod, modprobe — a discipline pioneered by Solaris and run at the largest scale by Linux.',
              'Hybrid: macOS. Its XNU combines the Mach microkernel with BSD\'s monolithic services in one address space. Windows NT is the other textbook hybrid.',
            ],
            answer:
              'Monolithic — traditional UNIX · layered — THE · microkernel — QNX (and Mach) · modules — Linux LKMs (pioneered by Solaris) · hybrid — macOS XNU (and Windows NT).',
          },
          {
            q: 'Assign each duty to its THE level: (a) servicing a page fault; (b) reading the operator\'s console input; (c) buffering a drum transfer; (d) running an ALGOL user program; (e) receiving the operator\'s command to start a job.',
            solution: [
              'Take (a): a page fault is a memory event. A program touched a page that is not resident. And memory management, with the drum as backing store, is pinned to level 1.',
              'So, (b): the operator console\'s traffic is level 2\'s whole department — operator-console communication, verbatim.',
              'Now, (c): buffering and device management are pinned to level 3, the level that offers abstract devices upward.',
              'Check the upper half. (d) User programs — ALGOL programs among them — execute at level 4. (e) The system operator is level 5 itself, so the operator\'s command is received at the top of the stack.',
              'Hence each duty lands on the level that owns its resources — memory at 1, the console at 2, devices at 3, jobs at 4, the human at 5 — as the placement strip below shows.',
            ],
            answer: '(a) level 1 · (b) level 2 · (c) level 3 · (d) level 4 · (e) level 5.',
            figures: [
              {
                caption:
                  'THE\'s six levels with the five duties placed: page-fault service at level 1, console read at level 2, disk buffering at level 3, the ALGOL program at level 4, and the operator command at level 5.',
                svg: os13LevelStripSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Price one read() of a file two ways — once in a monolithic kernel, once in a microkernel with a user-space file server. Count boundary crossings, forced message copies and context switches, and name the difference.',
            solution: [
              'Take the monolith: the application traps — read is syscall 0 on x86-64 — and the boundary is crossed exactly once, inbound.',
              'Now, inside: the file-system code, the buffer cache and the driver all share one address space. The entire service is a chain of plain function calls — no further crossings, no forced copies, no process switches.',
              'Check the monolithic bill: one crossing in, one return out, zero forced copies, zero context switches.',
              'Take the microkernel: the read becomes a message relayed by the kernel to the file server — a copy of the message plus a context switch to run the server.',
              'If the file server needs the disk, it messages a driver server — another copy and switch — and the reply climbs back up the same ladder of relays.',
              'Check the microkernel bill: at minimum two boundary crossings each way, a message copy at every hop, and a context switch per hop.',
              'Hence the difference is the message-passing tax itself — copies plus context switches per client-server hop — which the monolith never pays, because its parts share one memory.',
            ],
            answer:
              'Monolith: one crossing each way and nothing else structural. Microkernel: multiple crossings, a copy and a context switch at every hop — the tax, paid on every read.',
          },
          {
            q: 'A USB device is plugged into a running Linux machine whose kernel lacks the driver. Walk the module trio (modprobe, insmod, lsmod), and state honestly whether the module shrinks the crash blast radius if the driver turns out to be buggy.',
            solution: [
              'Take the need: new hardware, no matching driver in the running kernel — the exact pain a static monolith would answer with a rebuild and a reboot.',
              'Now, modprobe resolves the module\'s dependencies — the other modules it requires — and prepares the whole set for loading.',
              'So, insmod links the object code into the running kernel at run time. The driver begins serving the device immediately, with monolithic-speed calls inside the one address space.',
              'Check with lsmod: it lists every module now loaded, our driver among them — the confirmation step of the trio.',
              'Now the honesty. Once loaded, the module shares the kernel\'s address space. A buggy driver can still take the whole machine down — the module discipline is logistical, not a protection wall.',
              'Hence the blast radius is unchanged by modularity; what changes is the repair — unload and reload a fixed module, with no kernel rebuild and no reboot, as the lifecycle strip below traces.',
            ],
            answer:
              'modprobe resolves dependencies, insmod links the object code into the running kernel, lsmod confirms the load — and the crash blast radius is NOT reduced: the loaded module still lives in kernel space.',
            figures: [
              {
                caption:
                  'The loadable-kernel-module lifecycle: a need arises, modprobe resolves dependencies, insmod links object code into the running kernel, lsmod lists the loaded modules, and the module can be unloaded without a reboot.',
                svg: os13LkmStripSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The same buggy disk driver ships in three systems: a purely monolithic build, a modular Linux, and a microkernel running the driver as a user-space server. For each system, state what happens when the driver corrupts memory, and what the repair costs.',
            solution: [
              'Take the monolith: the driver was compiled into the kernel image, so the corruption strikes kernel memory. The machine panics, and the repair is a kernel rebuild plus a reboot.',
              'Take the modular kernel: the loaded module shares the kernel\'s address space. The crash still panics the machine — honestly, the blast radius at the moment of failure is the same.',
              'But the repair differs: the fixed driver is unloaded and reloaded into the running kernel — no rebuild, no reboot — and a merely suspect module can be pulled before it fails.',
              'Take the microkernel: the wild write lands in the driver server\'s own user-space address space. The server dies as an ordinary failed process. The kernel and the file server survive, and a supervisor restarts the driver server while the system runs.',
              'Check the pattern: the structure decides where the failure lands — whole machine, whole machine, one process — and therefore what the repair costs: rebuild-and-reboot, unload-and-reload, restart.',
              'Hence the census\'s quiet moral: modularity buys cheaper maintenance, only the microkernel buys containment, and the monolith buys neither — it buys speed, which is why anyone ever chose it.',
            ],
            answer:
              'Monolithic: kernel panic, repaired by a rebuild and a reboot. Modular: the same panic, but repaired by unloading and reloading the module. Microkernel: a dead user-space server, restarted while everything else runs on.',
          },
          {
            q: '"No pure structure ships today." Defend this claim from this lesson\'s census, naming at least three pieces of pinned evidence.',
            solution: [
              'Take the pulls as the frame: performance drags code into the kernel, where a call is a plain function call, while reliability pushes services out, where a crash is a restart and not a funeral.',
              'Now, the evidence from Windows NT. The first release\'s layered microkernel organization performed poorly. So NT 4.0 moved layers into kernel space, and by Windows XP the design was more monolithic than microkernel — performance won the hot paths.',
              'Next, the evidence from Apple. Darwin keeps Mach\'s microkernel architecture but folds Mach, BSD, the I/O Kit and the kexts into a single address space. Message passing survives without copying — the message tax engineered away rather than paid.',
              'And the evidence from Linux. The monolith kept everything kernel-side for speed — 39,819,522 lines at the end of 2024. But it adopted the module discipline of insmod, lsmod and modprobe, because a body that large cannot be maintained as one undifferentiated mass.',
              'Check the remaining census entry: QNX, the purest microkernel, ships only where real-time determinism justifies its tax — purity survives exactly where its customer base pays for it.',
              'Hence every widely shipped system is a settlement between the two pulls, redrawn as the forces shift — which is precisely what the word \'hybrid\' records in the census.',
            ],
            answer:
              'Performance pulls in and reliability pushes out; NT moved its layers in, XNU merged two kernels into one address space, and Linux modularized its monolith — every shipped kernel is a negotiated settlement, not a pure structure.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 1.4 — section A (part-os14-a.ts, authored by the 14 seat agent)
// ----------------------------------------------------------------===========

/* ------------------------------------------------------------------ */
/* SVG builders — seat 1.4, A Linux Boots: the Live Tour               */
/* Palette law: #2563eb #1e293b #64748b #059669 #334155 #d97706       */
/* #7c3aed #dc2626, fills #e2e8f0 #e2e8f0, #94a3b8 #94a3b8,           */
/* #ffffff only inside filled bars.                                    */
/* ------------------------------------------------------------------ */

export function os14LadderSvg(): string {
  return `<svg viewBox="0 0 740 632" role="img" aria-label="The six-stage Linux boot ladder: from firmware at the bottom through the bootloader, kernel startup, initramfs, init and PID 1, to login at the top, with each stage's blind spot on the left and each hand-off arrow on the right.">
  <defs>
    <marker id="os14arrA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="370" y="34" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">The six-stage boot ladder</text>
    <text x="235" y="54" text-anchor="end" font-size="11" font-style="italic" fill="#334155">what this stage does not know yet</text>

    <rect x="250" y="64" width="240" height="66" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="370" y="92" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">Stage 6 · Login</text>
    <text x="370" y="114" text-anchor="middle" font-size="11" fill="#334155">getty or a display manager logs you in</text>

    <rect x="250" y="156" width="240" height="66" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="370" y="184" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">Stage 5 · init (PID 1)</text>
    <text x="370" y="206" text-anchor="middle" font-size="11" fill="#334155">systemd walks the unit dependency graph</text>

    <rect x="250" y="248" width="240" height="66" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="370" y="276" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">Stage 4 · initramfs</text>
    <text x="370" y="298" text-anchor="middle" font-size="11" fill="#334155">early user space loads root drivers</text>

    <rect x="250" y="340" width="240" height="66" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="370" y="368" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">Stage 3 · Kernel startup</text>
    <text x="370" y="390" text-anchor="middle" font-size="11" fill="#334155">vmlinuz decompresses itself, probes</text>

    <rect x="250" y="432" width="240" height="66" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="370" y="460" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">Stage 2 · Bootloader</text>
    <text x="370" y="482" text-anchor="middle" font-size="11" fill="#334155">GRUB2 finds the kernel on /boot</text>

    <rect x="250" y="524" width="240" height="66" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="370" y="552" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">Stage 1 · Firmware</text>
    <text x="370" y="574" text-anchor="middle" font-size="11" fill="#334155">BIOS or UEFI — the first code</text>

    <text x="238" y="93" text-anchor="end" font-size="11" fill="#334155">nothing left to load —</text>
    <text x="238" y="109" text-anchor="end" font-size="11" fill="#334155">the session starts here</text>
    <text x="238" y="185" text-anchor="end" font-size="11" fill="#334155">no user yet — the machine</text>
    <text x="238" y="201" text-anchor="end" font-size="11" fill="#334155">is still being built</text>
    <text x="238" y="277" text-anchor="end" font-size="11" fill="#334155">a borrowed root — not</text>
    <text x="238" y="293" text-anchor="end" font-size="11" fill="#334155">yet THE real root</text>
    <text x="238" y="369" text-anchor="end" font-size="11" fill="#334155">its root-disk driver may</text>
    <text x="238" y="385" text-anchor="end" font-size="11" fill="#334155">live on the root itself</text>
    <text x="238" y="461" text-anchor="end" font-size="11" fill="#334155">no kernel drivers — it</text>
    <text x="238" y="477" text-anchor="end" font-size="11" fill="#334155">borrows firmware access</text>
    <text x="238" y="553" text-anchor="end" font-size="11" fill="#334155">no filesystem, no files,</text>
    <text x="238" y="569" text-anchor="end" font-size="11" fill="#334155">no kernel — run sector 0</text>

    <path d="M 490 557 L 512 557 L 512 465 L 498 465" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrA)"/>
    <path d="M 490 465 L 512 465 L 512 373 L 498 373" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrA)"/>
    <path d="M 490 373 L 512 373 L 512 281 L 498 281" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrA)"/>
    <path d="M 490 281 L 512 281 L 512 189 L 498 189" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrA)"/>
    <path d="M 490 189 L 512 189 L 512 97 L 498 97" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrA)"/>

    <text x="524" y="509" font-size="11" fill="#d97706">runs the loader's first piece —</text>
    <text x="524" y="525" font-size="11" fill="#d97706">sector 0, or a .efi program</text>
    <text x="524" y="417" font-size="11" fill="#d97706">loads vmlinuz + the initramfs</text>
    <text x="524" y="433" font-size="11" fill="#d97706">into memory, then jumps</text>
    <text x="524" y="325" font-size="11" fill="#d97706">unpacks the initramfs and</text>
    <text x="524" y="341" font-size="11" fill="#d97706">mounts it as the first root</text>
    <text x="524" y="233" font-size="11" fill="#d97706">pivot_root onto the real root,</text>
    <text x="524" y="249" font-size="11" fill="#d97706">then runs the real init</text>
    <text x="524" y="141" font-size="11" fill="#d97706">activates getty or the</text>
    <text x="524" y="157" font-size="11" fill="#d97706">display manager</text>

    <text x="370" y="614" text-anchor="middle" font-size="11" fill="#d97706">power enters at the bottom: RAM is empty, the CPU knows nothing</text>
  </g>
</svg>`
}

export function os14TwoRoadsSvg(): string {
  return `<svg viewBox="0 0 740 396" role="img" aria-label="Two roads to the same door: the BIOS road through the MBR, whose 512-byte sector splits into 446 bootstrap bytes, 64 bytes of partition table and a 2-byte signature, and the UEFI road through the GPT with 128 entries and a FAT32 EFI System Partition holding dot-efi loaders; both roads end at the same door where GRUB loads vmlinuz.">
  <defs>
    <marker id="os14arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="370" y="30" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">Two roads to the same door: BIOS → MBR, UEFI → GPT</text>

    <text x="190" y="58" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">ROAD A — BIOS + MBR</text>
    <text x="550" y="58" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">ROAD B — UEFI + GPT</text>

    <rect x="40" y="74" width="300" height="42" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="190" y="94" text-anchor="middle" font-size="11.5" fill="#1e293b">BIOS — the 1980s PC firmware</text>
    <text x="190" y="110" text-anchor="middle" font-size="10.5" fill="#334155">reaches disks through legacy services</text>

    <rect x="400" y="74" width="300" height="42" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="550" y="94" text-anchor="middle" font-size="11.5" fill="#1e293b">UEFI — a small firmware OS</text>
    <text x="550" y="110" text-anchor="middle" font-size="10.5" fill="#334155">navigates filesystems by itself</text>

    <path d="M 190 116 L 190 138" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrB)"/>
    <path d="M 550 116 L 550 138" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrB)"/>

    <rect x="40" y="142" width="300" height="126" rx="6" fill="none" stroke="#059669" stroke-width="1.5"/>
    <text x="190" y="160" text-anchor="middle" font-size="11" fill="#1e293b">BIOS reads sector 0 — the MBR</text>
    <rect x="54" y="170" width="216" height="26" fill="#2563eb"/>
    <rect x="270" y="170" width="42" height="26" fill="#d97706"/>
    <rect x="312" y="170" width="14" height="26" fill="#7c3aed"/>
    <text x="162" y="188" text-anchor="middle" font-size="11" fill="#ffffff">446</text>
    <text x="291" y="188" text-anchor="middle" font-size="11" fill="#ffffff">64</text>
    <text x="319" y="188" text-anchor="middle" font-size="10.5" fill="#ffffff">2</text>
    <text x="54" y="212" font-size="10.5" fill="#1e293b">446 B — bootstrap code (boot.img)</text>
    <text x="54" y="226" font-size="10.5" fill="#1e293b">64 B — partition table: 4 × 16 B</text>
    <text x="54" y="240" font-size="10.5" fill="#1e293b">2 B — signature 0x55AA</text>
    <text x="54" y="258" font-size="11.5" font-weight="600" fill="#7c3aed">446 + 64 + 2 = 512 bytes</text>

    <rect x="400" y="142" width="300" height="126" rx="6" fill="none" stroke="#059669" stroke-width="1.5"/>
    <text x="550" y="160" text-anchor="middle" font-size="11" fill="#1e293b">UEFI boots a .efi program from the ESP</text>
    <text x="550" y="179" text-anchor="middle" font-size="10.5" fill="#334155">the ESP is a FAT32 filesystem (grubx64.efi)</text>
    <text x="550" y="198" text-anchor="middle" font-size="11" fill="#1e293b">disk format GPT — 128 partition entries</text>
    <text x="550" y="214" text-anchor="middle" font-size="10.5" fill="#334155">entries of 128 bytes sit in LBA 2…33</text>
    <text x="550" y="231" text-anchor="middle" font-size="10.5" fill="#334155">a protective MBR at LBA 0 calms old tools</text>
    <text x="550" y="248" text-anchor="middle" font-size="10.5" fill="#64748b">Secure Boot checks signatures first</text>

    <path d="M 190 268 L 190 282 L 300 282 L 300 296" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrB)"/>
    <path d="M 550 268 L 550 282 L 440 282 L 440 296" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrB)"/>

    <rect x="200" y="296" width="340" height="58" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="370" y="318" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">the same door</text>
    <text x="370" y="338" text-anchor="middle" font-size="11" fill="#334155">GRUB loads vmlinuz and jumps — from either road</text>

    <text x="370" y="384" text-anchor="middle" font-size="11" fill="#d97706">efibootmgr lists boot entries — no EFI variables, no UEFI: you are on the BIOS road</text>
  </g>
</svg>`
}

export function os14PivotSvg(): string {
  return `<svg viewBox="0 0 740 344" role="img" aria-label="The pivot moment in two panels: before, the initramfs is mounted as the root and its init loads RAID, LVM, NVMe and filesystem drivers to reach the real root named by root=UUID; after the pivot_root call, the real root is mounted read-only first, systemd becomes the true PID 1, and the initramfs contents are freed to save memory.">
  <defs>
    <marker id="os14arrC" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="370" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">The pivot moment: a borrowed root hands / to the real root</text>

    <rect x="16" y="48" width="304" height="252" rx="6" fill="none" stroke="#059669" stroke-width="1.5"/>
    <text x="168" y="68" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">before — stage 4 runs on the initramfs</text>
    <rect x="36" y="80" width="264" height="60" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="168" y="103" text-anchor="middle" font-size="11.5" fill="#1e293b">mounted at /: the initramfs</text>
    <text x="168" y="123" text-anchor="middle" font-size="10.5" fill="#334155">a compressed cpio archive in RAM</text>
    <text x="168" y="158" text-anchor="middle" font-size="10.5" fill="#64748b">its /init is PID 1 — for now</text>
    <path d="M 52 168 L 52 204" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrC)"/>
    <text x="178" y="190" text-anchor="middle" font-size="10.5" fill="#1e293b">loads RAID · LVM · NVMe · fs modules</text>
    <rect x="36" y="210" width="264" height="62" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>
    <text x="168" y="234" text-anchor="middle" font-size="11" fill="#1e293b">the real root: root=UUID=…</text>
    <text x="168" y="254" text-anchor="middle" font-size="10.5" fill="#334155">on disk — not yet reachable</text>

    <rect x="420" y="48" width="304" height="252" rx="6" fill="none" stroke="#059669" stroke-width="1.5"/>
    <text x="572" y="68" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">after — the real root takes over</text>
    <rect x="440" y="80" width="264" height="60" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
    <text x="572" y="103" text-anchor="middle" font-size="11.5" fill="#1e293b">the real root is now /</text>
    <text x="572" y="123" text-anchor="middle" font-size="10.5" fill="#334155">mounted read-only first (ro)</text>
    <text x="572" y="158" text-anchor="middle" font-size="10.5" fill="#64748b">fsck checks it, then remounts read-write</text>
    <text x="572" y="182" text-anchor="middle" font-size="11" fill="#1e293b">the real init execs — systemd as PID 1</text>
    <rect x="440" y="210" width="264" height="62" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="572" y="234" text-anchor="middle" font-size="11" fill="#1e293b">the initramfs: pivoted away</text>
    <text x="572" y="254" text-anchor="middle" font-size="10.5" fill="#334155">contents freed to save memory</text>

    <text x="370" y="138" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">pivot_root</text>
    <path d="M 330 150 L 410 150" fill="none" stroke="#7c3aed" stroke-width="2.5" marker-end="url(#os14arrC)"/>

    <text x="370" y="330" text-anchor="middle" font-size="11" fill="#d97706">the kernel never mounts a modular machine's real root directly — the detour is the price</text>
  </g>
</svg>`
}

export function os14LogAnatomySvg(): string {
  return `<svg viewBox="0 0 740 300" role="img" aria-label="Anatomy of two boot-log lines: the kernel command line BOOT_IMAGE=/boot/vmlinuz-4.15.0-112-generic root=UUID=17f12d53-… ro quiet splash with its fields labelled, and the systemd line systemd[1]: Detected architecture x86-64 with its fields labelled.">
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="370" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Two boot-log lines, taken apart</text>

    <rect x="30" y="52" width="680" height="32" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
    <text x="44" y="72" font-size="11" fill="#1e293b">Command line: BOOT_IMAGE=/boot/vmlinuz-4.15.0-112-generic root=UUID=17f12d53-… ro quiet splash</text>

    <path d="M 250 84 L 250 98" stroke="#059669" stroke-width="1.5"/>
    <path d="M 425 84 L 425 98" stroke="#059669" stroke-width="1.5"/>
    <path d="M 560 84 L 560 98" stroke="#059669" stroke-width="1.5"/>
    <text x="250" y="112" text-anchor="middle" font-size="10.5" fill="#1e293b">BOOT_IMAGE — GRUB's file</text>
    <text x="425" y="112" text-anchor="middle" font-size="10.5" fill="#1e293b">root=UUID — the real root</text>
    <text x="585" y="112" text-anchor="middle" font-size="10.5" fill="#1e293b">ro · quiet · splash</text>
    <text x="250" y="134" text-anchor="middle" font-size="10.5" fill="#64748b">the kernel image path</text>
    <text x="425" y="134" text-anchor="middle" font-size="10.5" fill="#64748b">UUIDs never shuffle; /dev names can</text>
    <text x="600" y="134" text-anchor="middle" font-size="10.5" fill="#64748b">read-only until fsck passes</text>

    <rect x="30" y="168" width="680" height="32" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
    <text x="44" y="188" font-size="11" fill="#1e293b">systemd[1]: Detected architecture x86-64.</text>

    <path d="M 68 200 L 68 212" stroke="#059669" stroke-width="1.5"/>
    <path d="M 108 200 L 108 212" stroke="#059669" stroke-width="1.5"/>
    <path d="M 240 200 L 240 212" stroke="#059669" stroke-width="1.5"/>
    <text x="68" y="228" text-anchor="middle" font-size="10.5" fill="#1e293b">systemd speaks</text>
    <text x="160" y="228" text-anchor="middle" font-size="10.5" fill="#1e293b">[1] — PID 1</text>
    <text x="400" y="228" text-anchor="middle" font-size="10.5" fill="#1e293b">user space builds itself</text>
    <text x="155" y="250" text-anchor="middle" font-size="10.5" fill="#64748b">every orphan is re-parented to it</text>
    <text x="400" y="250" text-anchor="middle" font-size="10.5" fill="#64748b">this is init — systemd on this machine</text>

    <text x="370" y="284" text-anchor="middle" font-size="11" fill="#d97706">read the tour yourself: journalctl -b (this boot) · dmesg (the live kernel ring buffer)</text>
  </g>
</svg>`
}

export function os14StageStripSvg(): string {
  return `<svg viewBox="0 0 780 232" role="img" aria-label="The six boot stages in order as a horizontal strip: firmware, bootloader, kernel startup, initramfs, init and PID 1, then login; arrows show each stage loading only the next.">
  <defs>
    <marker id="os14arrD" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <g font-family="ui-sans-serif, system-ui, sans-serif">
    <text x="390" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The order, settled: what runs before what</text>
    <text x="25" y="50" font-size="10.5" fill="#64748b">time flows →</text>

    <g>
      <rect x="25" y="62" width="110" height="120" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
      <rect x="25" y="62" width="110" height="20" rx="6" fill="#2563eb"/>
      <text x="80" y="76" text-anchor="middle" font-size="10.5" fill="#ffffff">stage 1</text>
      <text x="80" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">firmware</text>
      <text x="80" y="118" text-anchor="middle" font-size="10.5" fill="#334155">BIOS or UEFI runs</text>
      <text x="80" y="132" text-anchor="middle" font-size="10.5" fill="#334155">the first boot code</text>
      <text x="80" y="146" text-anchor="middle" font-size="10.5" fill="#334155">(sector 0 or .efi)</text>
    </g>
    <g>
      <rect x="149" y="62" width="110" height="120" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
      <rect x="149" y="62" width="110" height="20" rx="6" fill="#2563eb"/>
      <text x="204" y="76" text-anchor="middle" font-size="10.5" fill="#ffffff">stage 2</text>
      <text x="204" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">bootloader</text>
      <text x="204" y="118" text-anchor="middle" font-size="10.5" fill="#334155">GRUB2 finds /boot,</text>
      <text x="204" y="132" text-anchor="middle" font-size="10.5" fill="#334155">loads vmlinuz +</text>
      <text x="204" y="146" text-anchor="middle" font-size="10.5" fill="#334155">initramfs, jumps</text>
    </g>
    <g>
      <rect x="273" y="62" width="110" height="120" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
      <rect x="273" y="62" width="110" height="20" rx="6" fill="#2563eb"/>
      <text x="328" y="76" text-anchor="middle" font-size="10.5" fill="#ffffff">stage 3</text>
      <text x="328" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">kernel startup</text>
      <text x="328" y="118" text-anchor="middle" font-size="10.5" fill="#334155">self-decompresses,</text>
      <text x="328" y="132" text-anchor="middle" font-size="10.5" fill="#334155">initializes,</text>
      <text x="328" y="146" text-anchor="middle" font-size="10.5" fill="#334155">probes devices</text>
    </g>
    <g>
      <rect x="397" y="62" width="110" height="120" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
      <rect x="397" y="62" width="110" height="20" rx="6" fill="#2563eb"/>
      <text x="452" y="76" text-anchor="middle" font-size="10.5" fill="#ffffff">stage 4</text>
      <text x="452" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">initramfs</text>
      <text x="452" y="118" text-anchor="middle" font-size="10.5" fill="#334155">the initramfs is</text>
      <text x="452" y="132" text-anchor="middle" font-size="10.5" fill="#334155">first root; loads</text>
      <text x="452" y="146" text-anchor="middle" font-size="10.5" fill="#334155">drivers, pivot_root</text>
    </g>
    <g>
      <rect x="521" y="62" width="110" height="120" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
      <rect x="521" y="62" width="110" height="20" rx="6" fill="#2563eb"/>
      <text x="576" y="76" text-anchor="middle" font-size="10.5" fill="#ffffff">stage 5</text>
      <text x="576" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">init · PID 1</text>
      <text x="576" y="118" text-anchor="middle" font-size="10.5" fill="#334155">systemd walks the</text>
      <text x="576" y="132" text-anchor="middle" font-size="10.5" fill="#334155">unit dependency</text>
      <text x="576" y="146" text-anchor="middle" font-size="10.5" fill="#334155">graph to the target</text>
    </g>
    <g>
      <rect x="645" y="62" width="110" height="120" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
      <rect x="645" y="62" width="110" height="20" rx="6" fill="#2563eb"/>
      <text x="700" y="76" text-anchor="middle" font-size="10.5" fill="#ffffff">stage 6</text>
      <text x="700" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">login</text>
      <text x="700" y="118" text-anchor="middle" font-size="10.5" fill="#334155">getty or a display</text>
      <text x="700" y="132" text-anchor="middle" font-size="10.5" fill="#334155">manager starts the</text>
      <text x="700" y="146" text-anchor="middle" font-size="10.5" fill="#334155">login session</text>
    </g>

    <path d="M 137 122 L 145 122" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrD)"/>
    <path d="M 261 122 L 269 122" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrD)"/>
    <path d="M 385 122 L 393 122" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrD)"/>
    <path d="M 509 122 L 517 122" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrD)"/>
    <path d="M 633 122 L 641 122" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#os14arrD)"/>

    <text x="390" y="210" text-anchor="middle" font-size="11" fill="#d97706">each stage is only smart enough to load the next — nothing skips ahead</text>
  </g>
</svg>`
}

/* ------------------------------------------------------------------ */
/* Seat 1.4 — part A: the boot problem, the ladder, stage 1 firmware   */
/* ------------------------------------------------------------------ */

export const blocks14a: Block[] = [
  { kind: 'heading', text: 'The Boot Problem and the Ladder of Six Helpers' },

  { kind: 'para', text: 'Try a tiny game. Press the power button on a laptop. In less time than it takes you to lift your finger off the key, a small miracle has happened. But the start is the coldest moment in computing. Why? The CPU is a very obedient machine. It does one thing only: it fetches an instruction from memory and executes it, then fetches the next. Now look inside at power-on. The RAM holds nothing. RAM — **random-access memory** — is the fast working store, like the desk you keep your crayons on; its contents evaporate the instant power is removed. No kernel, no shell, no program of any kind. The disk is full of programs. But a disk is a passive slab of metal and flash: something must already be running in order to read it. So here is the question this entire lesson answers: where does the first instruction come from?' },

  { kind: 'para', text: 'Try to see the trap. To run an operating system, some program must load it from disk into memory. But reading a disk is itself the work of a program — one that understands the disk controller, the partition table and the filesystem layout. So a program must be loaded before it can run. And something must run before anything can be loaded. Round and round! This is the **boot problem**. It is like a key locked inside its own box. The problem cannot be solved by loading at all. It is solved by construction: a small body of code must exist that never needed loading in the first place. That code is the **firmware** — instructions permanently burned into a flash chip on the motherboard, wired so that the CPU\'s very first fetch lands inside them. Firmware is not the operating system. It is the hardware\'s own starter code, and everything else in this chapter grows out of it.' },

  { kind: 'para', text: 'But firmware is tiny. It knows almost nothing. It cannot read filesystems, it has no driver framework worth the name, and it was never meant to have them. So what can it do? Here is one of the oldest patterns in systems design: a relay of ever-larger loaders. Each runner is just smart enough to bring in the next, bigger runner — like friends passing a heavy bucket up a ladder, one pair of hands at a time. The firmware loads a **boot loader**; the boot loader understands just enough of one filesystem to find the kernel; the kernel understands everything else and never looks back. No single program solves the boot problem. A chain of six increasingly capable stages does. Each stage hands the machine to a slightly cleverer successor, and then steps out of the story.' },

  { kind: 'para', text: 'This lesson walks a real Linux machine through that chain, stage by stage, and the census we keep is pinned to six stages. Memorize them as a ladder. The order is not decoration: each rung exists only because the rung below it loaded the way. Can you guess what the ladder gives us? A map. When a machine refuses to start, the map tells us exactly which rung fell.' },

  { kind: 'list', marker: 'decimal', items: [
    'Stage 1 — firmware (BIOS or UEFI): the first code the CPU runs.',
    'Stage 2 — the bootloader (GRUB2): finds and loads the kernel.',
    'Stage 3 — kernel startup: decompress, initialize, probe devices.',
    'Stage 4 — early user space (initramfs): drivers for the real root.',
    'Stage 5 — init, running as PID 1 (systemd): the dependency-graph bring-up.',
    'Stage 6 — login (getty or a display manager): the user session.',
  ] },

  { kind: 'para', text: 'Figure 1 draws the ladder, and the way to read it is bottom-up, the way power itself enters. Look at the left column first. It is the honest part: what each stage does not yet know. The firmware has no filesystem. The bootloader has no drivers. The kernel may not even be able to reach its own root directory yet. Now the right column. It names each hand-off — the one service each stage performs before it disappears forever. Every operating system solves this problem in its own dialect. Windows and macOS each have their own firmware expectations, their own loaders, their own first user process. But Linux is the tour we can take apart with free tools and open logs. And it is the tour the examination syllabus means when it says *system boot*.' },

  { kind: 'figure', caption: 'The six-stage boot ladder. Power enters at the bottom, where firmware is the only code that exists without being loaded. Each left-hand note names what that stage cannot yet do. Each right-hand arrow names the single hand-off that lifts the machine one rung up: firmware to bootloader to kernel to initramfs to PID 1 to login.', svg: os14LadderSvg() },

  { kind: 'callout', tone: 'historical', title: 'Why we say boot', text: 'The word *boot* is short for *bootstrap* — the tall tale of lifting yourself off the ground by pulling your own bootstraps. Can a person really do that? No! But a computer really does it at power-on: a little fixed code loads bigger code, which loads bigger code still. The 446 bytes of sector 0 on an MBR disk are called the **bootstrap** to this day — a small monument to the impossible feat they begin.' },

  { kind: 'callout', tone: 'exam', title: 'The exam line this seat serves', text: 'Here is the exam line this seat serves. The GATE CSE section-8 and UGC NET unit-5 syllabi both name the same basics line: "Basics of operating systems: structure, operations and services, system calls, system boot." Seats 1.1 through 1.3 covered the services, the system calls and the structure. The phrase *system boot* is this lesson, and nothing else in the unit substitutes for it. So when an examiner asks where the first instruction after power-on comes from, what PID 1 does, or why an initramfs exists, the answers are the six-stage census of this tour. Learn the ladder, and you own the line.' },

  { kind: 'para', text: 'A word on where this sits in the book. Lesson 1.1 defined the operating system as the manager layer and priced its three great illusions. Lesson 1.2 drew the trust boundary — kernel mode versus user mode — and the system-call gate between them. Lesson 1.3 counted the five ways to build a kernel and found Linux monolithic but modular. Here the manager wakes up. Notice, though, what the ladder implies about the four-layer sandwich from lesson 1.1: firmware sits below the operating system entirely, inside the hardware layer. The computer-fundamentals course called the layer above hardware *system software: operating system + utility programs + device drivers*. Firmware is none of those three. It is the machine\'s own first breath, present before the manager is alive. COA owns the circuits beneath it and DLD built their gates; the boot tour begins where their story ends.' },

  { kind: 'heading', text: 'Stage 1 · Firmware: Two Generations, Two Disk Roads' },

  { kind: 'para', text: 'The firmware\'s home is the motherboard. It lives in **flash memory** — the same kind of non-volatile chip that holds a USB stick\'s contents — so it survives every power-off. Non-volatile just means: it keeps its things even with the power off, like a sticker book that never empties. And the hardware is arranged so that the CPU\'s first instruction fetch lands inside it. On personal computers this firmware comes in two generations, and telling them apart explains most of the vocabulary of booting. The older generation is the **BIOS**, the Basic Input/Output System of the 1980s PC: a genuine survivor that still ships for compatibility. After power-on it runs its Power-On Self-Test — the **POST**, the beep-and-check pass over memory and basic devices, like a quick doctor\'s check-up before play. Then it does one disk-related thing well: through its legacy software-interrupt services it can read raw sectors from the first disks. That is all it needs. It reads the first sector of the first boot disk and jumps to it.' },

  { kind: 'para', text: 'The modern generation is **UEFI**, the Unified Extensible Firmware Interface — and the honest description is that it is a small firmware operating system of its own. Where the BIOS could only fetch raw sectors, UEFI can read partition tables and navigate filesystems. It boots programs — files with the .efi extension — from the **EFI System Partition**, or **ESP**: a dedicated FAT32 filesystem, usually mounted at /boot/efi once Linux is up, holding a subdirectory per operating system. GRUB installs on a UEFI machine as a .efi application (grubx64.efi) rather than by squeezing into a boot sector. Two further names belong here. **Secure Boot** is the UEFI mechanism that checks a boot loader\'s digital signature before running it — an unsigned loader is simply rejected. That is why the major distributions ship signed loaders (usually a small signed shim that runs GRUB). And **efibootmgr** is the Linux command that lists the firmware\'s boot entries. Run it, and a printed list means your machine is on the UEFI road. An "EFI variables are not supported" complaint means it is on the BIOS road.' },

  { kind: 'para', text: 'Each firmware generation pairs with a disk-partitioning format, and the pairing is worth memorizing as two roads: BIOS → MBR and UEFI → GPT. The **MBR**, or Master Boot Record, is the first 512-byte sector of the disk, and its arithmetic is pinned by the tour. Count it like cookies: 446 bytes of bootstrap code, plus 64 bytes of partition table — four entries of 16 bytes each, which is why an MBR disk stops at four primary partitions — plus a 2-byte signature, 0x55AA, by which the firmware recognizes the sector as bootable. The **GPT**, or GUID Partition Table, is UEFI\'s format: it keeps 128 partition entries of 128 bytes, stored in the sectors at LBA 2 through 33, and it begins with a protective MBR at LBA 0 — a modest old-style record whose only job is to make MBR-era tools see one big unknown partition and decline to destroy the disk. And **LBA**? Logical block addressing — simply the scheme by which both firmwares name disk sectors by number. It is slow and universal, which is exactly the right trade for code that reads a few hundred kilobytes precisely once.' },

  { kind: 'example', title: 'Illustration 1. Split the 512-byte sector', steps: [
    'Take the sector as a budget: one MBR sector is exactly 512 bytes, and three claimants want space inside it — like three friends sharing one small lunchbox.',
    'Subtract the table first: four primary partitions at 16 bytes each cost 4 × 16 = 64 bytes.',
    'Now, subtract the signature: the final 2 bytes hold 0x55AA, the mark a firmware looks for before it trusts the sector as bootable.',
    'Check what remains: 512 − 64 − 2 = 446 bytes — the bootstrap range, where the first leg of a boot loader must live.',
    'Hence the pinned identity: 446 + 64 + 2 = 512 — code, table, signature, with nothing left over.',
  ], answer: 'The bootstrap owns bytes 0…445 — 446 bytes. The partition table owns bytes 446…509 — 64 bytes, four 16-byte entries. And the signature owns bytes 510…511 — the 2 bytes 0x55AA.' },

  { kind: 'para', text: 'Sit with the number 446 for a moment, because it explains the entire architecture of the next stage. Four hundred and forty-six bytes is less text than this paragraph. Really! A kernel image is tens of megabytes; even a menu with a background image overflows it. Nothing useful fits in the MBR\'s code space — except the one thing that must: the first few instructions of a loader whose only talent is loading the next, larger piece. The whole GRUB design you will meet in stage 2 is a consequence of this byte budget. It is also worth asking why two roads exist at all. The BIOS is a creature of the 1980s, and its sector arithmetic runs out of describable disk near the 2-terabyte mark, while disks kept growing. GPT\'s 128-entry table was built for the disks the MBR could not describe. Large modern disks therefore arrive GPT-formatted, which in practice means UEFI booting — the two roads are really two eras.' },

  { kind: 'para', text: 'Figure 2 draws the two roads side by side, and the destination is the same door. On the left, the BIOS road: sector 0 split into its 446 + 64 + 2 bytes, the tiny bootstrap range doing the only work it can. On the right, the UEFI road: the FAT32 ESP with its .efi loaders, Secure Boot standing guard, the GPT with its 128 entries underneath. Either way, the road ends with GRUB in memory, the kernel image located, and the machine one hand-off from stage 3. When you troubleshoot a real machine, which road it is on is the first fact worth establishing. That is why the efibootmgr test is written under the door in the figure.' },

  { kind: 'figure', caption: 'Two roads to the same door. The BIOS road runs through the MBR, whose 512-byte sector splits into 446 bytes of bootstrap code, 64 bytes of partition table (4 × 16-byte entries) and a 2-byte signature 0x55AA. The segment widths in the strip are schematic; the numbers are exact. The UEFI road runs through the GPT (128 entries of 128 bytes in LBA 2…33) and the FAT32 ESP holding .efi loaders, with Secure Boot checking signatures. Both roads deliver GRUB to the kernel.', svg: os14TwoRoadsSvg() },

  { kind: 'terms', items: [
    { term: 'firmware', def: 'code burned into the motherboard\'s flash memory — the first instructions the CPU executes at power-on, present without ever being loaded. Like a name tag sewn into your coat: it is there before you ever go out.' },
    { term: 'BIOS', def: 'Basic Input/Output System — the 1980s PC firmware generation; reaches disks through legacy services and boots by reading sector 0 and jumping to it.' },
    { term: 'POST', def: 'Power-On Self-Test — the BIOS\'s check-up of memory and basic devices before it goes looking for boot code.' },
    { term: 'UEFI', def: 'Unified Extensible Firmware Interface — the modern firmware: a small OS of its own that reads partition tables and filesystems and runs .efi programs.' },
    { term: 'EFI System Partition (ESP)', def: 'the FAT32 filesystem from which UEFI boots its .efi loaders; mounted at /boot/efi once Linux is running.' },
    { term: 'Secure Boot', def: 'the UEFI feature that checks a boot loader\'s digital signature before running it; unsigned loaders are rejected outright — no name tag, no entry.' },
    { term: 'MBR', def: 'Master Boot Record — sector 0 of a BIOS-booted disk: 446 bytes of bootstrap + 64 bytes of partition table (4 × 16) + the 2-byte signature 0x55AA. All together: 512 bytes.' },
    { term: 'GPT', def: 'GUID Partition Table — UEFI\'s format: 128 partition entries of 128 bytes in LBA 2…33, guarded by a protective MBR at LBA 0.' },
    { term: 'boot loader', def: 'the program that finds the kernel image on disk, loads it into memory, and starts it with a set of parameters.' },
    { term: 'efibootmgr', def: 'the Linux command that lists UEFI boot entries; a printed list means UEFI, an "EFI variables are not supported" error means BIOS.' },
  ] },
]

// ---------------------------------------------------------------------------
// seat 1.4 — section B (part-os14-b.ts, authored by the 14 seat agent)
// ----------------------------------------------------------------===========

/* ------------------------------------------------------------------ */
/* Seat 1.4 — part B: the bootloader relay, kernel startup, the        */
/* initramfs detour and the pivot                                      */
/* ------------------------------------------------------------------ */

export const blocks14b: Block[] = [
  { kind: 'heading', text: 'Stage 2 · The Bootloader: GRUB2\'s Relay Race' },

  { kind: 'para', text: 'Stage 2 begins the instant the firmware jumps, and its job description sounds deceptively simple: find the kernel image on disk, load it into memory, and start it with a set of parameters. But two questions hide inside that job. *Where is the kernel?* Usually somewhere on a filesystem — often on the very root filesystem the kernel will later mount. *What parameters should it get?* A line of text that also lives on that filesystem. Now the trouble: traversing a filesystem is kernel work, and the kernel is not running yet. The disk drivers the finished system will use are kernel things too. It is the boot problem one level up, and the loader answers it the same way the firmware did — by being a little smarter than looks possible. Modern boot loaders carry their own minimal disk access and read-only filesystem support: they can read partition tables and enough of the ext-family filesystems to find and read files. For the raw sector reads they lean on the firmware\'s LBA interface, which is slow but perfectly adequate for a few megabytes read exactly once.' },

  { kind: 'para', text: 'On Linux the loader you will almost certainly meet is GRUB2. GRUB stands for Grand Unified Boot Loader, and the 2 matters — an older GRUB Legacy is no longer in active use. GRUB2 cannot fit anywhere in one piece (remember the 446-byte budget from Illustration 1), so it runs as a relay whose legs are worth naming. Each leg is exactly as smart as it needs to be, and no smarter. The first leg, **boot.img**, occupies the 446 bootstrap bytes of the MBR on the BIOS road — on the UEFI road the firmware simply runs grubx64.efi from the ESP instead. boot.img is too small for anything but loading the next piece: **core.img**, which typically hides in the space between the MBR and the first partition. core.img carries enough of a filesystem driver to reach /boot, and from /boot it loads **normal.mod** — the menu, with its entries, its timeout, and the editor that opens when you press e. When you choose an entry, two GRUB commands do the real work. The *linux* command loads /boot/vmlinuz-<version> into memory together with the kernel command line. The *initrd* command loads /boot/initrd.img-<version> — the initramfs archive — alongside it. Then GRUB jumps, and stage 3 begins.' },

  { kind: 'algorithm', title: 'The GRUB2 relay (BIOS/MBR road)', lines: [
    { code: 'boot.img — occupy the 446 bootstrap bytes of sector 0', note: 'its only talent: load the next piece' },
    { code: 'boot.img — load core.img from the gap after the MBR', note: 'the spare space between the MBR and the first partition' },
    { code: 'core.img — mount enough of the filesystem to read /boot', note: 'it carries its own read-only filesystem driver' },
    { code: 'core.img — load normal.mod: the menu appears', note: 'entries, timeout, the e-key editor' },
    { code: 'menu — linux /boot/vmlinuz-<version> …', note: 'the kernel image into memory, command line attached' },
    { code: 'menu — initrd /boot/initrd.img-<version>', note: 'the initramfs archive into memory alongside it' },
    { code: 'menu — boot', note: 'jump into vmlinuz: stage 3 begins' },
  ], note: 'On the UEFI road the first leg is carried by grubx64.efi on the ESP — the firmware runs it directly, and the rest of the relay is the same.' },

  { kind: 'para', text: 'The kernel command line deserves an honest reading, because it is the actual contract between stage 2 and everything that follows. Here is a real one, from a machine booting an Ubuntu 4.15 kernel: BOOT_IMAGE=/boot/vmlinuz-4.15.0-112-generic root=UUID=17f12d53-… ro quiet splash. Read it field by field, like a note passed from runner to runner. BOOT_IMAGE names the file GRUB loaded — the kernel image path. The root= parameter names the real root filesystem, the one stage 4 will eventually pivot to; without it the kernel cannot perform the user-space start at all. It can be written root=/dev/sda1, but device names depend on the order in which the kernel happens to enumerate devices. So two more robust spellings dominate modern systems: a logical volume such as root=/dev/mapper/my-system-root, or a UUID such as root=UUID=17f12d53-… — identifiers that never shuffle when disks are re-plugged. The ro parameter is deliberate policy, not an accident. It tells the kernel to mount the real root read-only at first, so that fsck can check the filesystem safely before anything writes to it. Only after the check does the boot process remount the root read-write. The trailing quiet and splash are cosmetics — they hush the very messages stage 6 will teach you to read. And any parameter the kernel does not recognize is saved and handed to init at the user-space start: add -s, for instance, and init comes up in single-user mode — rescue.target on a systemd machine. After boot you can read the line your own machine used, verbatim, in /proc/cmdline.' },

  { kind: 'para', text: 'Where do you meet GRUB yourself? The menu is hidden by default on most distributions — hold SHIFT during the firmware\'s self-test on a BIOS machine, or press ESC at the firmware splash on UEFI, and it appears. Press e and the entry opens in an editor showing the linux and initrd lines exactly as the relay issued them. A fix typed there lasts for exactly one boot, which makes it the safest place to experiment. A permanent fix is different business. The file grub.cfg in /boot/grub is generated — never edit it by hand. It is produced by grub-mkconfig (grub2-mkconfig on Fedora), which runs the scripts in /etc/grub.d in order. Your customizations belong there, and the regenerated configuration is written out with grub-mkconfig -o /boot/grub/grub.cfg.' },

  { kind: 'callout', tone: 'warn', title: 'Two ways to lose an afternoon', text: 'Never hand-edit grub.cfg — it is generated, and the next kernel upgrade or grub-mkconfig run will overwrite your changes. Put custom entries in /etc/grub.d (or a custom.cfg) and regenerate. And when you experiment, prefer the one-boot menu editor (press e) to permanent edits — a typo in the linux line is a machine that will not start. The same caution applies to grub-install: writing a boot loader to the wrong disk breaks that disk\'s boot sequence. So back up the MBR and keep a rescue USB handy before you touch it.' },

  { kind: 'heading', text: 'Stages 3 and 4 · The Kernel Wakes, and Takes a Detour' },

  { kind: 'para', text: 'Stage 3 begins at the jump. The file GRUB loaded, **vmlinuz**, is a compressed kernel image — it ships squeezed, like a sleeping bag rolled tight, and its first act is to decompress itself in memory and expand into the full kernel. Then it initializes, and the order it works in is worth knowing because it explains the shapes you will see in the boot log: CPU inspection first, then memory inspection, then device-bus discovery, then device discovery. A disk driver, for instance, may depend on the bus support and the SCSI subsystem beneath it. Then come the auxiliary subsystems such as networking, then the root filesystem mount, and finally the user-space start. Every probe prints a line to the kernel log, so by the end of stage 3 the log already names your disks, their sizes and their partitions. Linux distributions do their best to hide this chatter behind splash screens, but the record is kept, and stage 6 will open it.' },

  { kind: 'para', text: 'The user-space start is a moment worth a census. The kernel brings up the first processes, and their identity numbers are pinned. **PID 0** is the kernel\'s own idle thread — the swapper, the code that executes when no process may (chapter 3\'s CPU scheduler will have much more to say about it). **PID 1** is init, the first user-space program, and on all current releases of the major distributions that program is systemd. PID 1 is an ordinary user-space program — you will find it in /sbin alongside the other system binaries. But it holds two constitutional duties nothing else may hold. First, adoption: every process whose parent dies is re-parented to PID 1, so orphans always have someone to wait for them; chapter 2 tells the full parent–child story. Second, gravity: if PID 1 itself dies, the kernel panics. The machine cannot outlive its adoptive parent, and it knows it.' },

  { kind: 'callout', tone: 'definition', title: 'PID 1 — the constitutional process', text: 'PID 1 is init: an ordinary user-space program (systemd on mainstream distributions) whose death the kernel treats as fatal — the panic message reads "not syncing: attempted to kill init". In five-year-old words: PID 1 is the head babysitter of the whole computer. Every child whose parent goes away becomes its child. And if the babysitter leaves, the whole house ends — the kernel panics. It owns every orphan: any process whose parent exits is re-parented to it. PID 0, by contrast, is the kernel\'s idle/swapper thread — what executes when no process may. The pair is the whole census: 0 and 1, swapper and init.' },

  { kind: 'para', text: 'But before the real init can run, the kernel must mount a root filesystem for it to live on — and here lesson 1.3\'s design choice comes home to roost. Linux is monolithic but modular: many drivers ship as loadable kernel modules — files, linked into the kernel at run time with the insmod and modprobe you met in the structures census — precisely because a distribution cannot compile every storage controller on earth into one kernel image. Now ask: what happens when the root filesystem lives on, say, a RAID array behind a third-party controller, or an LVM volume on an NVMe disk? The drivers needed to read that root are modules. Modules are files. And the files live on the root! To mount the root you need the drivers, and to load the drivers you need the root mounted. It is the boot problem a third time — a chicken-and-egg the kernel, on its own, cannot break. Illustration 2 traces the loop for one concrete machine whose root hides behind NVMe and LVM.' },

  { kind: 'para', text: 'The egg-breaker is the **initramfs**, and it is stage 4\'s entire reason to exist. GRUB\'s initrd command has already loaded /boot/initrd.img-<version> into memory: a compressed cpio archive holding exactly the drivers this machine\'s root needs, plus a tiny early user space to wield them — a small backpack, packed just for this one machine. The kernel unpacks the archive into a RAM filesystem, mounts it as its **first root**, and hands the machine to the archive\'s own /init — the first PID 1, deliberately temporary. This early init loads the required modules, finds the real root by the UUID from the kernel command line, mounts it read-only, and then performs the pivot. **pivot_root** slides the real root into position at /, moves the initramfs out of the way, frees its contents to save memory, and execs the real init as PID 1 — systemd, from this instant until shutdown. Implementations vary (some early inits are small shell scripts that start a udevd to load drivers; on systemd distributions you will typically find a whole stripped-down systemd living in the archive), but the pivot at the end is the invariant — the part that never changes.' },

  { kind: 'para', text: 'Figure 3 draws the pivot in two panels. Read the left panel first: the initramfs is /, its /init is PID 1 "for now", and the real root — present, named by UUID, and still unreachable — waits at the bottom. The arrow in the middle is the whole of stage 4: pivot_root. The right panel is the machine you actually log into: the real root at / (read-only until fsck passes), systemd as the true PID 1, and the emptied initramfs fading out of the picture with its contents freed.' },

  { kind: 'figure', caption: 'The pivot moment of stage 4. Before: the initramfs is the root, its /init is PID 1 for now, and it loads RAID, LVM, NVMe and filesystem modules to reach the real root named by root=UUID — which sits on disk, unreachable. Then pivot_root fires. After: the real root is mounted at / (read-only first, so fsck can check it), systemd execs as the true PID 1, and the initramfs is emptied to save memory.', svg: os14PivotSvg() },

  { kind: 'example', title: 'Illustration 2. Why an NVMe + LVM root forces the detour', steps: [
    'Take the machine: its real root is an ext4 filesystem sitting on an LVM logical volume, which itself sits on an NVMe disk. Three floors, one on top of another.',
    'So, reaching that root needs at least three pieces of kernel code: the NVMe driver, the LVM driver, and the ext4 filesystem module.',
    'Now, where do those pieces live on a modular kernel? As loadable modules — files stored under the real root itself. Inside the very thing you need them to open!',
    'Check the loop: mounting the root requires the modules, and loading the modules requires the root. No ordering of the two operations breaks it.',
    'Hence the detour: GRUB loads the initramfs alongside vmlinuz; the kernel mounts it as the first root; its init loads the NVMe, LVM and ext4 modules, finds the real root by its UUID, mounts it read-only, and fires pivot_root — the real root slides into place, and only then does the true init exec as PID 1.',
  ], answer: 'The loop is unbreakable from inside the kernel. The initramfs breaks it from outside, and pivot_root fires at the very end of stage 4 — after the drivers load, before the real init becomes PID 1.' },

  { kind: 'callout', tone: 'insight', title: 'The pattern: ignorance all the way up', text: 'Every stage of the boot exists because the previous stage could not know enough. Firmware cannot read filesystems, so there is a boot loader. The boot loader cannot run drivers, so there is a kernel. The kernel cannot reach the drivers its own root needs — the price of the modular design from lesson 1.3 — so there is an initramfs. The chain is not an accident of history. It is the boot problem being solved three times, at three levels, each time with a bigger helper. And when you can name what each stage does not know, you can diagnose any boot failure — the last message on screen names the stage whose ignorance finally mattered.' },

  { kind: 'terms', items: [
    { term: 'GRUB2', def: 'the Grand Unified Boot Loader, version 2 — the standard Linux boot loader; a relay of pieces that begins in the MBR (or as grubx64.efi on the ESP) and ends by loading vmlinuz and the initramfs into memory.' },
    { term: 'boot.img', def: 'GRUB2\'s first leg — the 446 bytes of MBR bootstrap code. Too small for anything but loading the next piece.' },
    { term: 'core.img', def: 'GRUB2\'s second leg — carries enough filesystem driver to reach /boot and load the menu and its modules.' },
    { term: 'vmlinuz', def: 'the compressed Linux kernel image; its first act after being loaded is to decompress itself in memory — the sleeping bag unrolls.' },
    { term: 'kernel command line', def: 'the text parameters GRUB attaches to the kernel — BOOT_IMAGE, root=, ro, quiet, splash and friends; readable after boot in /proc/cmdline.' },
    { term: 'initramfs', def: 'the initial RAM filesystem — a compressed cpio archive of root-disk drivers plus a tiny early user space, mounted by the kernel as its first root.' },
    { term: 'pivot_root', def: 'the early init\'s closing move — slide the real root into /, move the initramfs aside, free its contents, and exec the real init.' },
    { term: 'PID', def: 'process identifier — the number the kernel assigns to each process; the boot census cares about exactly two of them, 0 and 1.' },
    { term: 'PID 0', def: 'the kernel\'s idle (swapper) thread — the code that executes when no process may run.' },
    { term: 'PID 1', def: 'init — the first user-space process (systemd on mainstream distros); it adopts every orphan, and its death panics the kernel.' },
  ] },
]

// ---------------------------------------------------------------------------
// seat 1.4 — section C (part-os14-c.ts, authored by the 14 seat agent)
// ----------------------------------------------------------------===========

/* ------------------------------------------------------------------ */
/* Seat 1.4 — part C: systemd, login, the boot log, the close,         */
/* the quiz (key V-OS14) and the exercises                             */
/* ------------------------------------------------------------------ */

export const blocks14c: Block[] = [
  { kind: 'heading', text: 'Stage 5 · PID 1 and the systemd Dependency Machine' },

  { kind: 'para', text: 'Stage 5 begins when the pivot has finished and the real init execs as PID 1. **init** is a user-space program like any other — it lives in /sbin alongside the other system binaries — and its main purpose is to start and stop the essential service processes of the machine. Two older varieties are worth naming because you will meet them on older systems and in exam papers. One is System V init, the traditional sequenced init, with its origins in Unix System V — standard before RHEL 7.0 and Debian 8. The other is Upstart, the init on Ubuntu before 15.04. Others exist, especially on embedded platforms — Android runs its own init, and runit is popular on lightweight systems. But on all current releases of the major distributions, the standard implementation is **systemd**, and the rest of this section is about how it thinks.' },

  { kind: 'para', text: 'First, the world systemd replaced, because systemd\'s design only makes sense against it. System V init ran a series of scripts, one at a time, in sequence — each script starting one service or configuring one piece of the machine, moving through numbered runlevels 0 through 6 on the way. The scheme was simple and flexible, and it had four honest costs. Performance suffered, because two parts of the boot sequence could not normally run at once. Managing the running system was hard: to find a service daemon\'s PID you needed ps, some service-specific trick, or a semi-standardized PID file such as /var/run/myservice.pid — supervision by sticky note. The scripts carried heavy boilerplate. And there was little notion of on-demand startup: nearly everything fired at boot, whether or not anyone ever used it.' },

  { kind: 'para', text: 'systemd\'s answer is the **unit**: a named goal for a system task, with instructions for carrying it out and dependencies on other units. When you activate a unit, systemd first activates its dependencies, then the unit itself — and crucially, it does not follow a rigid sequence. Units activate whenever they are ready, in parallel. After boot, systemd can keep activating units in response to system events. Units come in eleven types, and the census is pinned: service, socket, target, device, mount, automount, timer, path, slice, scope and swap. Four of those do the boot-time work on a typical machine — service units controlling the daemons, target units grouping other units, socket units representing incoming connection points, and mount units representing filesystem attachments. Table 1 lays out all eleven for revision.' },

  { kind: 'table', caption: 'Table 1. systemd\'s eleven unit types — the full census — with the four that carry a typical boot flagged.', head: ['unit type', 'what it names', 'boot-significant?'], rows: [
    ['service', 'a daemon: how to start, stop and reload it', 'yes — the boot\'s workhorse'],
    ['socket', 'an incoming network connection request point', 'yes'],
    ['target', 'a group of other units, activated together', 'yes'],
    ['mount', 'a filesystem attachment', 'yes'],
    ['device', 'a kernel device, exposed as a unit', 'no'],
    ['automount', 'a mount that fires on first access', 'no'],
    ['timer', 'a clock trigger — cron\'s systemd successor', 'no'],
    ['path', 'a watch on a filesystem path', 'no'],
    ['slice', 'a resource-allocation grouping of processes', 'no'],
    ['scope', 'externally created processes, grouped for supervision', 'no'],
    ['swap', 'a swap device or file', 'no'],
  ] },

  { kind: 'para', text: 'The boot itself is triggered by activating one special unit: **default.target**, normally a target unit that groups a crowd of service, socket and mount units as dependencies (on most systems it is a link to some higher-level target — the one that brings up your graphical desktop, for instance). You might expect the dependencies to form a tree, one unit branching into the next stage of the boot. They actually form a graph, because a unit that comes late in the boot can depend on several earlier units, joining branches back together. So the honest mental model is the one worth taking into the exam: the boot is a dependency-graph walk, not a line. Nothing steps through a numbered sequence. Units become ready, and systemd activates whatever their readiness unlocks — which is exactly where the parallel speed-up over System V init comes from.' },

  { kind: 'para', text: 'The second half of systemd\'s victory is supervision, and it rests on **cgroups** — control groups, a kernel feature for grouping processes. Every unit systemd starts lands in its own control group, and membership is inherited. A daemon may fork a dozen workers and detach itself from its original process, but none of the children can escape the service\'s cgroup — the group is a family home with no back door. That is the end of the PID-file era. A service can never lose its children; status commands show the real processes; and stop actually stops everything in the group, not just the one process a script happened to launch. Chapter 2 will give you the process machinery to read this precisely — for now, hold the one sentence: systemd tracks what it starts, because the kernel groups it, and so stopping is total.' },

  { kind: 'callout', tone: 'insight', title: 'Why systemd won', text: 'Not one feature but a pair. The dependency graph replaced the sequential script line: units activate in parallel as they become ready, and with Wants-style dependencies a single failed service does not cascade into a dead boot. And cgroups replaced the sticky note: every started unit\'s processes stay in a control group, so supervision is real and stopping is total. Speed and control, together, are why every major distribution adopted it — and why "the boot is a graph walk, not a line" is the sentence to carry into the exam hall.' },

  { kind: 'heading', text: 'Stage 6 · Login, the Boot Log, and the End of the Tour' },

  { kind: 'para', text: 'The last hand-off belongs to the user — to you. As the dependency graph fills in, activation reaches the login units. On a text console, **getty** is the program that prints the login prompt — one per virtual console, /dev/tty1 under your fingers at ALT-F1, /dev/tty2 one keystroke away — and it is respawned: log out, and the prompt comes back, because the unit system restarts it. On a graphical desktop, a **display manager** plays the same role with pictures: the login screen is stage 6. Either way, remember the rough order in which user space fills in. Init first. Then essential low-level services such as udevd and the logging daemon. Then network configuration. Then the mid- and high-level services such as cron and printing. And only at the end, the login prompts, GUIs and high-level applications. Your session starts on top of everything the five stages built — the top of the graph, not its center.' },

  { kind: 'para', text: 'Now the black box, opened. Splash screens hide the boot, but the machine keeps a complete record, and two commands read it. **dmesg** prints the kernel ring buffer — the kernel\'s own rolling in-memory log, written from the first instruction of stage 3. **journalctl -b** replays the current boot from the journal — kernel messages plus every service\'s messages, in order; on a systemd machine the boot-time kernel messages live in the journal, and older systems keep theirs in /var/log files such as kern.log. Read a real boot and the tour unrolls in front of you, stage by stage. A microcode line and a Linux version line. The Command line echo of stage 2\'s contract. The device probes of stage 3, where a disk announces itself — sd 2:0:0:0: [sda] 468862128 512-byte logical blocks, a 240 GB disk introducing its sectors. The freeing of unused kernel memory as the kernel tidies up. Run /init as init process — stage 3 handing the machine to stage 4. EXT4-fs (sda1): mounted filesystem — the real root arriving. And then the systemd[1] lines, whose [1] is the PID census made visible: systemd running in system mode, detecting the architecture, setting the hostname, and Reached target after Reached target as the graph of stage 5 fills in toward the door.' },

  { kind: 'para', text: 'That last observation is the practical payoff of the whole lesson: the last log line names the stage that died. A boot failure is never a mystery once you can read backward from the final message through the ladder. Can you guess which rung fell? That is exactly what Illustration 3 practises.' },

  { kind: 'example', title: 'Illustration 3. Three failures, three stages', steps: [
    'Take failure A: a blinking cursor right after the firmware logo — no menu, no messages, nothing. The logo proves the firmware ran, so stage 1 completed; but nothing it loaded ever answered, so stage 2 never came up. On the BIOS road, suspect a wiped MBR bootstrap. On the UEFI road, suspect Secure Boot rejecting an unsigned loader.',
    'Take failure B: a burst of kernel messages, then a halt on a panic reading "not syncing: attempted to kill init". The kernel itself ran, so stages 1 through 3 worked. The message names the crime — init, PID 1, died — and by the constitutional rule the kernel panicked in response. The death belongs to stage 5.',
    'Take failure C: services flash by, then the boot stalls after Reached target Local File Systems, and no login prompt ever appears. Targets are being reached, so stage 5\'s graph walk is running; what is stuck is a unit that the login target waits on — the failure lives at the tail of stage 5, before stage 6 can open the door.',
    'Hence the diagnostic rule: read the last line, name its stage, and work backward through the ladder from there.',
  ], answer: 'A = stage 2 (no boot loader answered the firmware); B = stage 5 (PID 1 died and the kernel panicked); C = the tail of stage 5 into stage 6 (a waited-on unit never finished).' },

  { kind: 'para', text: 'The tour compresses into one sentence, and it is worth memorizing exactly: firmware finds a loader, the loader finds a kernel, the kernel finds its drivers, the drivers find the root, systemd builds the machine, login opens the door. Six stages, six hand-offs, one machine awake. Now notice what the sentence does not contain. No stage trusts the next. No stage could do the next one\'s job. And no stage survives its own success — the firmware is jumped away from, GRUB is abandoned mid-air, the initramfs is deleted. Booting is not a program. It is a relay of expendables, each runner built to hand the baton on and vanish.' },

  { kind: 'para', text: 'And with the door open, this book changes gear. Every illusion lesson 1.1 priced — the exclusive machine, endless memory, durable named files — is about to be sold to real customers. Why? Because the manager is finally running and the machine is finally idle: PID 0 is looping, PID 1 is supervising, and no workload exists yet. The process is chapter 2\'s subject, and it is the very next thing that happens on your machine. The moment you log in, the manager meets its first workload. The next time you watch a machine boot, count the stages — and when the prompt appears, you will know exactly which six miracles just ran to put it there.' },

  { kind: 'terms', items: [
    { term: 'init', def: 'the kernel\'s first user-space process, PID 1 — starts and stops the essential service processes; systemd on all current major distributions.' },
    { term: 'systemd', def: 'the modern init: a goal-oriented service manager that activates units along a dependency graph and supervises them through cgroups.' },
    { term: 'unit', def: 'a named system task in systemd — configuration plus instructions plus dependencies; activating a unit first activates its dependencies.' },
    { term: 'target', def: 'the unit type that groups other units and activates them together — the successor of the System V runlevel idea.' },
    { term: 'default.target', def: 'the unit the boot activates first — usually a link to a high-level target such as the graphical one — grouping the boot\'s dependencies.' },
    { term: 'cgroup', def: 'control group — a kernel feature that groups processes; systemd lands every unit in one, so a service can never lose its children.' },
    { term: 'getty', def: 'the program that prints a login prompt on a text console; respawned, so the prompt returns after every logout.' },
    { term: 'display manager', def: 'the graphical counterpart of getty — the login screen on desktop systems.' },
    { term: 'dmesg', def: 'prints the kernel ring buffer — the kernel\'s live in-memory log, written from the first moments of stage 3.' },
    { term: 'journalctl -b', def: 'replays this boot\'s full record — kernel and service messages in order — from systemd\'s journal.' },
  ] },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'At power-on the RAM is empty — like an empty lunchbox. Even so, the CPU runs its first instruction. Where does that instruction come from?',
      options: [
        'The boot loader copies it from /boot into RAM a moment before the CPU starts.',
        'Firmware burned into the motherboard\'s flash — the CPU\'s first fetch is wired to land there.',
        'The kernel\'s self-decompressor, present in the first sector of every disk.',
        'The EFI System Partition, which the CPU can read without any code running.',
        'An interrupt raised by the disk controller, as in interrupt-driven I/O.',
      ],
      answer: 1,
      explain: 'Correct is option 1: stage 1 is firmware — the only code that exists without being loaded. It lives in flash on the motherboard. It survives power-off. And the hardware is arranged so the first fetch lands inside it. Option 0 reverses the chain: nothing has loaded the boot loader yet, because loading it is precisely the firmware\'s job. Option 2 confuses the legs of the relay: the kernel arrives only at stage 3, carried by GRUB. Option 3 forgets that reading a FAT32 filesystem is itself work done by code — the UEFI firmware reads the ESP; a bare CPU cannot. Option 4 misapplies the device-interrupt idea from lesson 1.2: an interrupt needs a handler, and no handler exists until firmware runs.',
    },
    {
      q: 'An MBR disk\'s sector 0 is 512 bytes. Who owns them?',
      options: [
        '446 bytes of bootstrap code, 64 bytes of partition table (4 × 16-byte entries), and a 2-byte signature 0x55AA.',
        '512 bytes of pure bootstrap code — the partition table lives elsewhere, on GPT disks.',
        '64 bytes of bootstrap code, 446 bytes of partition table, and a 2-byte signature.',
        '446 bytes of bootstrap code, 2 bytes of partition table, and 64 bytes of signature.',
        'A single 512-byte GRUB2 core image, with no table or signature at all.',
      ],
      answer: 0,
      explain: 'Option 0 is the pinned arithmetic: 446 + 64 + 2 = 512. The 64 table bytes hold exactly four 16-byte primary-partition entries, and the final two bytes hold 0x55AA. Option 1 abandons the table — an MBR disk could not then describe its own four primary partitions. Options 2 and 3 are the classic swapped-number traps. Keep the three sizes ordered small to large — 2, 64, 446 — and the pairs cannot swap. Option 4 misses the point of the relay: 512 bytes cannot hold GRUB2. That is exactly why boot.img\'s only talent is loading the next, larger piece.',
    },
    {
      q: 'Why does the Linux boot take the initramfs detour? Why not mount the real root immediately during kernel startup?',
      options: [
        'To run fsck on the root before the kernel initializes its memory structures.',
        'Because the real root must always be mounted read-only, and the kernel cannot do that alone.',
        'Because GRUB cannot load a full kernel image without an archive beside it.',
        'To give Secure Boot a second chance to verify the kernel\'s signature.',
        'The driver needed to reach the real root (RAID, LVM, NVMe, a filesystem module) may be a loadable module stored on that very root — the initramfs breaks the loop.',
      ],
      answer: 4,
      explain: 'Option 4 states the chicken-and-egg: on a modular kernel the root-disk drivers are files, and the files live on the root. So the kernel mounts the initramfs — a compressed cpio archive carrying those drivers plus a tiny early user space — as its first root. It pivots to the real root only after the drivers load. Option 0 gets the timing wrong: fsck runs later, on the real root, and the ro flag exists to make that check safe, not to cause the detour. Option 1 confuses effect with cause — read-only mounting is policy applied once the root is reachable. Option 2 is backwards: GRUB loads vmlinuz perfectly well on its own; the initrd command loads the archive as cargo. Option 3 misplaces Secure Boot entirely: signature checking happens in firmware, before any loader runs.',
    },
    {
      q: 'How many unit types does systemd define, and which four does a typical boot actually lean on?',
      options: [
        'Four unit types — service, socket, target and device — and the boot uses all four equally.',
        'Six unit types, of which service and mount are the only boot-significant pair.',
        'Eleven unit types — service, socket, target, device, mount, automount, timer, path, slice, scope and swap — with service, socket, target and mount doing the boot-time work.',
        'Eleven unit types, and all eleven must reach the active state before a login prompt can appear.',
        'Seven unit types, one per runlevel numbered 0 through 6.',
      ],
      answer: 2,
      explain: 'Option 2 is the census: eleven types — service, socket, target, device, mount, automount, timer, path, slice, scope, swap. The boot-significant four are service, socket, target and mount: the daemons, the connection points, the groupings and the filesystem attachments. Option 0 swaps device into the big four and drops mount; device units exist, but they are not the boot\'s workhorses. Option 1 invents a count of six. Option 3 begins honestly and then overreaches: units activate along the dependency graph, and plenty of them — timers, paths — happily wait until after you have logged in. Option 4 confuses systemd units with System V runlevels. Runlevels are the old init\'s states, which systemd treats as legacy compatibility, not as unit types.',
    },
    {
      q: 'Which statement about PID 1 is true on a mainstream Linux distribution?',
      options: [
        'PID 1 is the kernel\'s idle thread, and the kernel simply picks another one if it dies.',
        'PID 1 is GRUB\'s resident process, kept alive to hand control to the kernel.',
        'Any process can become PID 1 by requesting it through a system call.',
        'PID 1 is init — systemd on mainstream distros — and every orphan is re-parented to it; if it dies, the kernel panics.',
        'PID 1 is the first user\'s login shell, and each new user\'s shell inherits the number.',
      ],
      answer: 3,
      explain: 'Option 3 gives the census and both constitutional duties. PID 1 is init — systemd on the current major distributions. Every process whose parent dies is re-parented to it. And its own death is fatal to the machine: the panic reads "not syncing: attempted to kill init". Option 0 describes PID 0, the kernel\'s idle/swapper thread — the other half of the census. Option 1 keeps a ghost alive: GRUB is abandoned the instant the kernel starts, and nothing of stage 2 survives into the running system. Option 2 invents a privilege that does not exist — PID 1 is created once, by the kernel, at the user-space start. Option 4 mistakes the top of a session for the root of the tree: your shell is an ordinary descendant process with an ordinary PID.',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'A Linux machine boots. Put these six events in the order the machine performs them: (a) systemd walks the unit dependency graph; (b) firmware runs the first boot code; (c) getty prints a login prompt; (d) vmlinuz self-decompresses and probes devices; (e) pivot_root slides the real root into place; (f) GRUB loads vmlinuz and the initramfs into memory.',
          solution: [
            'Take the ladder: each stage exists because the stage below it loaded it. Order the events by asking which stage owns each one.',
            'Stage 1 owns (b): firmware is the first code the CPU runs.',
            'Stage 2 owns (f): GRUB finds the kernel on /boot and loads it — and the initramfs — into memory.',
            'Stage 3 owns (d): the kernel decompresses itself, initializes and probes devices.',
            'Stage 4 owns (e): early user space loads the root drivers, then pivot_root fires.',
            'Stage 5 owns (a): systemd, as PID 1, walks the unit dependency graph.',
            'Stage 6 owns (c): getty prints the prompt last, on top of everything.',
            'Hence the order, checked rung by rung against the ladder below.',
          ],
          answer: 'b → f → d → e → a → c — firmware, bootloader, kernel startup, initramfs, init and PID 1, login.',
          figures: [
            { caption: 'The settled order as a horizontal strip: firmware, bootloader, kernel startup, initramfs, init and PID 1, then login — each stage loading only the next.', svg: os14StageStripSvg() },
          ],
        },
        {
          q: 'A disk\'s sector 0 is 512 bytes. The partition table needs four 16-byte entries, and the boot signature 0x55AA takes the final 2 bytes. How many bytes remain for bootstrap code — and why does that number force GRUB into a relay race?',
          solution: [
            'Take the sector as a budget: 512 bytes in total. One sector, three claimants.',
            'Subtract the table: 4 × 16 = 64 bytes.',
            'Now, subtract the signature: 2 bytes.',
            'Check what remains: 512 − 64 − 2 = 446 bytes of bootstrap code — the pinned identity reads 446 + 64 + 2 = 512.',
            'So, ask what 446 bytes can hold: not a kernel, not a filesystem driver, not even a menu — room for exactly one talent, loading the next piece.',
            'Hence the relay: boot.img lives in the 446 bytes and loads core.img; core.img carries the filesystem driver that reaches /boot; the menu and the kernel follow.',
          ],
          answer: '446 bytes — and that is why GRUB2\'s first leg does nothing but load the second.',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'After boot you run journalctl -b, and among the first lines you find: Command line: BOOT_IMAGE=/boot/vmlinuz-4.15.0-112-generic root=UUID=17f12d53-… ro quiet splash — and, a little later: systemd[1]: Detected architecture x86-64. Which stages have you just witnessed, and what does each field tell you?',
          solution: [
            'Take the first line: it is the kernel command line — the exact contract GRUB handed over at the end of stage 2, echoed by the kernel for the record. The labelled anatomy below takes it apart field by field.',
            'Read BOOT_IMAGE: it names the file GRUB loaded, /boot/vmlinuz-4.15.0-112-generic, so stage 2 found the kernel image on /boot and loaded it.',
            'Now, read root=UUID: it names the real root for stage 4 to find — by UUID, an identifier that never shuffles when devices are enumerated in a different order.',
            'Read the trailing knobs: ro mounts that root read-only first so fsck can check it safely before the remount read-write; quiet and splash merely hush the messages.',
            'Take the second line: the speaker is systemd and its bracketed number is 1 — the PID census made visible, so user space has started and stage 5 is walking the graph.',
            'Check the order: the stage-2 contract appears before the stage-5 message, exactly as the ladder demands.',
            'Hence the two lines bracket the middle of the boot — the hand-off in, the manager at work.',
          ],
          answer: 'Stage 2\'s hand-off (the command line) and the start of stage 5 (systemd running as PID 1) — with root= naming the real root and ro deferring writes until fsck passes.',
          figures: [
            { caption: 'The two log lines taken apart: the kernel command line GRUB handed over at stage 2, and systemd\'s first messages at stage 5, with every field labelled.', svg: os14LogAnatomySvg() },
          ],
        },
        {
          q: 'You run efibootmgr on three machines. Machine A prints a list of boot entries; machine B reports that EFI variables are not supported; machine C has no /sys/firmware/efi directory. Which road — BIOS → MBR or UEFI → GPT — is each machine on, and where does each machine\'s boot loader live?',
          solution: [
            'Take the test from the tour: efibootmgr lists entries only on UEFI machines, so machine A is on the UEFI road.',
            'So, machine A\'s loader is a .efi program — for GRUB, grubx64.efi — on the EFI System Partition, a FAT32 filesystem the firmware can navigate by itself; its disk is GPT, with the 128-entry table.',
            'Now, machine B\'s complaint means no EFI variables: the firmware is BIOS, so B is on the BIOS → MBR road, with the loader\'s first leg in the 446 bootstrap bytes of sector 0.',
            'Check machine C: a missing /sys/firmware/efi agrees with B — no UEFI, so C takes the BIOS → MBR road too.',
            'Hence the pairing to state per machine, exactly as Figure 2 drew it.',
          ],
          answer: 'A: UEFI → GPT, with grubx64.efi on the FAT32 ESP; B and C: BIOS → MBR, with boot.img starting in sector 0\'s 446 bootstrap bytes and core.img after it.',
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'Explain the claim that a systemd boot is a dependency-graph walk, not a line. Why does systemd\'s documentation prefer the Wants dependency to Requires for most boot-time units, and what does that preference buy at boot?',
          solution: [
            'Take the starting point: at boot systemd activates default.target — a target unit grouping service, socket and mount units as dependencies.',
            'So, the walk is a graph, not a line: a unit late in the boot can depend on several earlier units, joining branches back together, and units activate whenever their dependencies are ready — in parallel, not in a numbered sequence.',
            'Now, contrast the dependency kinds: Requires propagates failure — if a required unit fails, the dependent unit is deactivated too. Wants is activation-only — the dependency is started, but its failure does not drag the dependent down.',
            'Check the cost of strictness with the classic case: a login prompt with a strict Requires on a database server means one failed database leaves you unable to log in — no way into the machine to fix it.',
            'Hence the preference: Wants keeps the boot fault-tolerant, so one broken service does not cascade into a dead system — the robustness the old sequential init could not offer.',
          ],
          answer: 'Units activate along a dependency graph as they become ready; Wants is preferred because it starts dependencies without propagating their failures, so one broken service cannot cascade into an unbootable machine.',
        },
        {
          q: 'A service daemon forks twelve worker processes, and then the original daemon process exits. What did a classic System V init administrator lose track of, what do the PID-file conventions of that era say about it, and what does systemd\'s cgroup guarantee change? Why does stop now actually stop everything?',
          solution: [
            'Take the classic world: init ran a script. The script started a daemon. The daemon forked workers and detached — and init\'s knowledge ended when the script returned.',
            'So, finding the daemon later meant ps, a service-specific mechanism, or a semi-standardized PID note such as /var/run/myservice.pid — supervision by sticky note, with the twelve workers invisible either way.',
            'Now, the systemd world: every unit\'s processes land in a control group — a cgroup owned by that unit.',
            'Check the key property: forking does not escape a cgroup — the daemon and all twelve workers remain in the service\'s group even after the original process exits.',
            'So, stop becomes total: systemd can enumerate the group\'s members and signal every one of them, and status lists the true processes.',
            'Hence the supervision trick that helped systemd win: a service can never lose its children.',
          ],
          answer: 'The PID-file era lost the forked workers; cgroups keep every descendant in the unit\'s control group, so stopping the unit really stops all of it.',
        },
      ],
    },
  ] },
]

// ---------------------------------------------------------------------------
// seat 1.R — section A (part-os1R-a.ts, authored by the 1R seat agent)
// ----------------------------------------------------------------===========

// part-os1R-a.ts — seat 1.R 'Unit 1 Completion Review', chunk a (CS RUN 23).
// FIRST THIRD: the compression discipline — the whole unit in four load-bearing
// sentences (one per seat), Illustration 1 (the mixed census quiz-walk that
// files seven scattered facts into their seats), then the census harvest: the
// terms block, the full revision table (every count the unit pinned, side by
// side) and the census-bar dashboard figure. Body figure 1 of 2 lives here
// (the census bar); the concept map, Illustration 2, the exam map, the quiz
// (key [2, 3, 1, 0, 4] per the pin census) and the three mixed exercise sets
// live in chunks b and c. Every number below is pinned in pins-os1.txt or
// derived from it in one step.

/* ------------------------------------------------------------------ */
/* Body figure builder: the census bar (the unit's one-glance dashboard) */
/* ------------------------------------------------------------------ */

function os1RCensusBarSvg(): string {
  const ink = '#1e293b', lime = '#64748b', teal = '#334155', tealLine = '#059669',
    green = '#2563eb', orange = '#7c3aed'
  const halo = `stroke="#ffffff" stroke-width="3" paint-order="stroke"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 11, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(T(14, 24, 'The unit in numbers — every census, one glance', teal, '700', 13, 'start'))
  p.push(T(746, 24, 'one segment = one member', lime, '600', 10.5, 'end'))
  const rows = [
    { label: '1.1 · the three illusions', n: 3 },
    { label: '1.1 · the nine services (6 + 3)', n: 9 },
    { label: '1.2 · syscall categories', n: 6 },
    { label: '1.3 · THE\'s levels (0-5)', n: 6 },
    { label: '1.3 · kernel structures', n: 5 },
    { label: '1.4 · systemd unit types', n: 11 },
    { label: '1.4 · boot stages', n: 6 },
  ]
  rows.forEach((r, i) => {
    const y = 42 + i * 38
    p.push(T(200, y + 17, r.label, ink, '600', 11, 'end'))
    const fill = i % 2 === 0 ? '#e2e8f0' : '#e2e8f0'
    for (let k = 0; k < r.n; k++) {
      const x = 212 + k * 39
      p.push(`<rect x="${x}" y="${y}" width="36" height="26" rx="4" fill="${fill}" stroke="${green}" stroke-width="1"/>`)
    }
    const endX = 212 + r.n * 39 - 3
    p.push(`<circle cx="${endX + 24}" cy="${y + 13}" r="13" fill="${orange}"/>`)
    p.push(T(endX + 24, y + 17.5, String(r.n), '#ffffff', '700', 13))
  })
  p.push(T(14, 330, 'also pinned: 2 modes · 3 traps · 3 parameter methods · 13 syscall numbers', tealLine, '600', 10.5, 'start'))
  p.push(T(14, 347, '4 sandwich layers · 5 HLW levels · 512 = 446 + 64 + 2', tealLine, '600', 10.5, 'start'))
  return `<svg viewBox="0 0 760 362" role="img" aria-label="Census bar dashboard: seven horizontal bands, one segment per member, counts in orange badges — three illusions, nine services, six syscall categories, six THE levels, five kernel structures, eleven systemd unit types, six boot stages." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks1Ra: Block[] = [
  { kind: 'heading', text: 'The whole unit in four sentences' },
  {
    kind: 'para',
    text: 'This lesson is a review. Think of it as tidying a toy shelf after four big play days. Four lessons ago, this book asked a question that looked disarmingly simple: what is an operating system? Seat 1.1 answered it with a manager — the layer that stands between you and the hardware. It juggles the real machine, and while it works it sells you three friendly pretend-games: the three illusions. Seat 1.2 found the door every program must use to reach that manager. The door is the trust boundary of dual mode, crossed only through the trap. Seat 1.2 also priced the crossing: six syscall categories and thirteen pinned numbers. Seat 1.3 asked how the thing behind the door is built, and counted five honest answers, from the monolith to the hybrid. Seat 1.4 then rode a real Linux machine from cold power to a login prompt through a six-stage relay. At the end of the ride it watched systemd walk a dependency graph of eleven unit types. This review seat compresses all of that into four sentences, one table, one map, and a set of mixed problems that deliberately shuffle the four seats together.',
  },
  {
    kind: 'para',
    text: 'What is a completion review in this house? It is a compression test, not a highlight reel. A highlight reel shows pretty clips. A compression test asks you to carry the whole toy box in two small hands. Here is the rule we have used since the mathematics shelf: if you cannot restate a lesson in one **load-bearing sentence** — one sentence whose removal would collapse the lesson — you do not own it yet. A load-bearing sentence is the block that holds the tower up. Pull it out, and everything falls. Compression is also exactly what the examination lines reward. A GATE-style operating-systems item or a UGC NET unit-5 question on the basics of operating systems is rarely a whole-essay prompt. It is a one-sentence fact. Or a count. Or an ordering. Or a comparison delivered fast. So we begin by shrinking Unit 1 to its four sentences, one per seat. Everything after that is the proof that the sentences are true.',
  },
  {
    kind: 'para',
    text: '**Seat 1.1 — the manager.** Picture a busy toy room. One grown-up knows where every toy lives, lends them out fairly, and keeps the whole room safe. In a computer that grown-up is the **operating system**: it is the manager of the machine. It sells three **illusions** — friendly pretend-games every program gets to believe: the exclusive machine, endless memory, durable named files. It hands them out through nine **services** — six aimed at the user (user interface, program execution, I/O operations, file-system manipulation, communications, error detection) and three aimed at the system itself (resource allocation, logging, protection and security). That is the sentence. Around it sit the two stack pictures the seat drew. One is the four-layer sandwich (hardware, the operating system kernel, system programs, application programs). The other is How Linux Works\' five levels of abstraction (hardware, kernel, system calls, the shell and system programs, user applications). Beneath the manager the seat also met the hardware being managed: device controllers with DMA, which move a whole block per interrupt instead of one interrupt per byte. It met the storage ladder, whose every rung is $2^{10}$ times the one below it. And it met the multiprocessing honesty that N CPUs deliver less than N times the throughput. The computer-fundamentals shelf already named the middle of that sandwich system software — operating system plus utilities plus device drivers. So this book\'s job is to take the manager apart, not to re-introduce it.',
  },
  {
    kind: 'para',
    text: '**Seat 1.2 — the trust boundary.** Now picture a house with one big rule. Visitors play in the playroom. Only the housekeeper may touch the mains switch. A computer has that rule too, and it is built into the hardware, not into good manners. The line between user and kernel is the **trust boundary**. A tiny hardware flag called the **mode bit** reads 0 in kernel mode and 1 in user mode. Privileged instructions (I/O control, timer and interrupt management, halt and restart) run only at 0. The only doors through the boundary are **traps** — exactly three kinds: the system call a program asks for, the exception it stumbles into, and the interrupt a device raises. Every request a program makes crosses as one of six **syscall categories** (process control, file management, device management, information maintenance, communications, protection), carrying at most five parameters in registers before the block method takes over. The seat pinned thirteen real x86-64 numbers, from the file quartet read = 0, write = 1, open = 2 and close = 3 up to exit_group = 231, the door every program finally exits through. And the seat drew the API line as well: POSIX, the IEEE 1003.1 family, names what a caller needs, while the run-time environment maps those names onto the numbered traps. The shell fronting the whole show is an ordinary user program — bash is not the kernel\'s cousin. It is a client.',
  },
  {
    kind: 'para',
    text: '**Seat 1.3 — the structures census.** Behind the door sits the kernel itself, and someone had to build it. How? Five ways — **monolithic**, **layered**, **microkernel**, **modules**, **hybrid** — and every shipped system is a compromise between performance and reliability. The monolith runs everything in one kernel-mode address space and pays with fragility, since a buggy driver can take the whole machine down. The microkernel keeps only IPC, scheduling and basic memory inside and pays with message passing, at two context switches plus copies per exchange. The layered design buys debuggability with per-crossing overhead. Modules buy the monolith\'s speed plus run-time extensibility. And hybrids such as macOS XNU and Windows NT keep performance-critical services inside the kernel for precisely the microkernel\'s reason. Dijkstra\'s THE system proved the layered faith in 1968 with six levels, numbered 0 to 5 from the hardware up: processor allocation at 0, memory management at 1, operator-console communication at 2, device management and buffering at 3, user programs at 4, the human operator at 5. Linux chose monolithic-plus-modules and grew to roughly forty million lines — maintainable only because the insmod, lsmod and modprobe discipline keeps the sprawl governable.',
  },
  {
    kind: 'para',
    text: '**Seat 1.4 — the live tour.** A real Linux boot is a **six-stage relay** — firmware (BIOS or UEFI), the bootloader (GRUB2), kernel startup, the initramfs detour, init as PID 1 (systemd on mainstream distros), and login — and the relay\'s rule is sweet and simple: each stage is just smart enough to load the next. The BIOS road reads a 512-byte master boot record that splits 446 + 64 + 2: bootstrap code, four 16-byte partition entries, and the 0x55AA signature. The UEFI road instead launches .efi programs from a FAT32 EFI System Partition on a GPT disk holding 128 partition entries. Either way vmlinuz lands in memory with a command line such as root=UUID=… ro quiet splash. The kernel mounts the initramfs first, pivots to the real root, and hands PID 1 to systemd, which walks its dependency graph of units. And PID 1 reaps orphans and adopts everything whose parent dies — the manager\'s first act after waking is to accept custody of everything that will ever run. Can you see why the first runner cannot be the strongest one? A runner can only carry what it is smart enough to lift.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The operating system is a manager that sells three illusions — the exclusive machine, endless memory, durable named files — through nine services, six user-facing and three system-facing.',
      'The trust boundary is hardware: dual mode with a mode bit (kernel 0, user 1), crossed only by traps, and every request a program makes enters as one of six syscall categories. A wall, not a politeness rule.',
      'Behind the boundary the kernel can be built five ways — monolithic, layered, microkernel, modules, hybrid — and every shipped kernel is a performance-versus-reliability compromise.',
      'A Linux boot is a six-stage relay — firmware, bootloader, kernel startup, initramfs, systemd as PID 1, login — in which each stage is smart enough to load the next.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why one sentence per seat',
    text: 'These four sentences are deliberately load-bearing. Each one names its seat\'s census counts (3 and 9, then 2 and 6, then 5, then 6), so that reciting the sentence recites the numbers. The rule stands: if you cannot restate a lesson in one load-bearing sentence — one sentence whose removal would collapse the lesson — you do not own it yet. In five-year-old words: a load-bearing sentence is the one block under the tower. Pull it out and the tower falls; keep it and every count on it stays put. In the examination hall the sentence is the retrievable unit — a GATE-style item asking which of five listed items is not an operating-system service is really asking whether you own sentence one. Say all four out loud once now. Can you recite each with its numbers? The census table below will keep them honest.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Sort seven scattered facts into their seats',
    steps: [
      'Take the seven facts first, shuffled like an examiner\'s deck — no seat order at all: a mode bit reading 0, a partition count of 128 entries, a timer unit, a 64-byte range that follows 446 bytes of bootstrap code, the syscall number 57, THE level 2, and the phrase "endless memory".',
      'Now, the mode bit reading 0 is the kernel-side value of the dual-mode hardware switch — seat 1.2, where 0 means kernel (supervisor) mode and 1 means user mode. A flag, not a feeling.',
      'So, the 128 partition entries belong to GPT, the GUID Partition Table of the UEFI road — seat 1.4, which contrasts MBR\'s 4 primary partitions with GPT\'s 128. Count the pockets: 4 against 128.',
      'The timer unit is one of systemd\'s eleven unit types — seat 1.4 again, from the census service, socket, target, device, mount, automount, timer, path, slice, scope, swap. Eleven goals, each with its own name.',
      'Now, the 64 bytes that follow 446 bytes of bootstrap code are the MBR\'s partition table, four entries of 16 bytes each — seat 1.4\'s arithmetic 446 + 64 + 2 = 512. Do the sum on your fingers if it helps.',
      'The syscall number 57 is fork on x86-64 — seat 1.2, whose pinned table runs read 0, write 1, open 2, close 3, mmap 9, ioctl 16, pipe 22, getpid 39, clone 56, fork 57, execve 59, chmod 90, exit_group 231.',
      'THE level 2 is operator-console communication in Dijkstra\'s 1968 layered system — seat 1.3, whose six levels run from processor allocation at 0 up to the human operator at 5. Count from the floor up, like stairs.',
      'Check the last one: "endless memory" is the second illusion — seat 1.1, the manager\'s promise of a private, huge address space, cashed later in ch.6 Memory Management. A pretend-game now, a real machine later.',
      'Hence the filing: three facts to seat 1.4 (the GPT count, the timer unit, the MBR byte range), two to seat 1.2 (the mode bit, fork = 57), one to seat 1.3 (THE level 2), one to seat 1.1 (endless memory). Seven facts, four homes, nothing left on the floor.',
    ],
    answer: 'Seven facts, four seats: 1.1 endless memory; 1.2 mode bit 0 and fork = 57; 1.3 THE level 2; 1.4 GPT 128, the timer unit, and the 64-byte table after the 446-byte code.',
  },
  { kind: 'heading', text: 'The census harvest' },
  {
    kind: 'para',
    text: 'The four sentences carry the shape of the unit; the table below carries its inventory. This unit was deliberately built as a set of censuses — countable lists with pinned members. Why count things? Because the examination lines ask countable questions: how many services, which six categories, what order the stages run in, how the 512 bytes split. A countable fact is a drillable fact. And a drillable fact is one you can verify cold at nine in the morning, in a hall with a clock on the wall. Drill the table in both directions: cover the members column and recite it from the count, then cover the count and total the members yourself. Every count in the table was verified against the two real books this unit banks — Silberschatz, Galvin and Gagne\'s *Operating System Concepts* (10e, ch.1-2) for the services, syscall and structures censuses, and Ward\'s *How Linux Works* (3e, ch.1, 5 and 6) for the levels, boot and systemd censuses — with the thirteen x86-64 numbers checked against the kernel\'s own syscall table. Study the sources, never reproduce them.',
  },
  {
    kind: 'para',
    text: 'The table also settles the vocabulary fight the unit opened early. The **narrow** kernel is the one program running at all times. The **inclusive** operating system adds the system programs and shells around it — the everything-between-hardware-and-user view. This book prices the kernel while naming both. That is why the four-layer sandwich and the five HLW levels coexist without contradicting each other: the sandwich splits system programs from application programs, while HLW\'s ladder adds the system-call interface as its own visible rung between kernel and shell. Keep the two pictures separate in your head, and the counts (4 versus 5) stop colliding.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'census', def: 'A deliberately counted list — a counting game with fixed answers. The unit stores its facts as censuses — 3 illusions, 9 services, 6 syscall categories — so each can be recited, checked and examined.' },
      { term: 'load-bearing sentence', def: 'The one-sentence compression of a seat; remove it and the seat collapses, keep it and every census count hangs off it — like the one block that holds up a tower of blocks.' },
      { term: 'illusion', def: 'A convenient falsehood the manager sells so programs can be written simply: the exclusive machine, endless memory, durable named files. Each program gets a friendly pretend-game to believe.' },
      { term: 'trust boundary', def: 'The hardware-enforced line between user programs and the kernel, implemented as dual mode with a mode bit (0 kernel, 1 user). It is a wall, not a politeness rule.' },
      { term: 'trap', def: 'The hardware door through the trust boundary; exactly three kinds exist — the requested system call, the exception, the interrupt. A knock, a stumble, a bell.' },
      { term: 'syscall category', def: 'One of six filing drawers for every request a program makes: process control, file management, device management, information maintenance, communications, protection.' },
      { term: 'kernel structure', def: 'One of the five answers to how a kernel is built: monolithic, layered, microkernel, modules, hybrid. Five blueprints, one question.' },
      { term: 'boot stage', def: 'One leg of the six-stage relay that wakes a Linux machine: firmware, bootloader, kernel startup, initramfs, init (systemd as PID 1), login.' },
      { term: 'systemd unit', def: 'One of systemd\'s eleven named goals — service, socket, target, device, mount, automount, timer, path, slice, scope, swap — activated by walking a dependency graph.' },
    ],
  },
  {
    kind: 'table',
    caption: 'The census harvest — every count the unit built, side by side. The numbers are the unit. Count them like a song, and the song stays in your head.',
    head: ['Seat', 'Census', 'Count', 'The members, as the unit pinned them'],
    rows: [
      ['1.1', 'the illusions', '3', 'exclusive machine → ch.2 + ch.3 · endless memory → ch.6 · durable named files → ch.7'],
      ['1.1', 'services, user-facing', '6', 'user interface · program execution · I/O operations · file-system manipulation · communications · error detection'],
      ['1.1', 'services, system-facing', '3', 'resource allocation · logging (accounting) · protection and security'],
      ['1.1', 'the goals', '2 lists', 'user goals: convenient, easy to learn, reliable, safe, fast · system goals: easy to design, implement and maintain, flexible, reliable, correct, efficient'],
      ['1.1', 'the sandwich', '4', 'hardware → operating system (kernel) → system programs → application programs'],
      ['1.1', 'HLW levels', '5', 'hardware → kernel → system calls → shell and system programs → user applications'],
      ['1.2', 'modes', '2', 'mode bit 0 = kernel (supervisor) mode · mode bit 1 = user mode'],
      ['1.2', 'the traps', '3', 'system call (requested) · exception (error) · interrupt (device or hardware)'],
      ['1.2', 'syscall categories', '6', 'process control · file management · device management · information maintenance · communications · protection'],
      ['1.2', 'parameter methods', '3', 'registers · block or table in memory · stack — more than 5 parameters forces the block method'],
      ['1.2', 'pinned syscall numbers (x86-64)', '13', 'read 0 · write 1 · open 2 · close 3 · mmap 9 · ioctl 16 · pipe 22 · getpid 39 · clone 56 · fork 57 · execve 59 · chmod 90 · exit_group 231'],
      ['1.3', 'kernel structures', '5', 'monolithic · layered · microkernel · modules · hybrid'],
      ['1.3', 'THE levels (Dijkstra, 1968)', '6', '0 processor allocation · 1 memory management · 2 operator console · 3 I/O and buffering · 4 user programs · 5 the operator'],
      ['1.4', 'systemd unit types', '11', 'service · socket · target · device · mount · automount · timer · path · slice · scope · swap'],
      ['1.4', 'boot stages', '6', 'firmware → bootloader (GRUB2) → kernel startup → initramfs → init, PID 1 (systemd) → login'],
      ['1.4', 'the MBR split', '512', '446 bytes bootstrap code + 64 bytes partition table (4 × 16) + 2 bytes signature (0x55AA)'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The census bar — the unit\'s one-glance dashboard. One band per headline census, one segment per member, the count in the badge: 3 illusions, 9 services, 6 syscall categories, 6 THE levels, 5 kernel structures, 11 systemd unit types, 6 boot stages.',
    svg: os1RCensusBarSvg(),
  },
  {
    kind: 'para',
    text: 'The bar makes the unit\'s shape visible: seat 1.1 contributes the two promise-censuses (illusions, services), seat 1.2 the interface census (categories), seat 1.3 the build censuses (THE\'s levels, the five structures), and seat 1.4 the bring-up censuses (unit types, boot stages). The counts the bar omits for space are pinned in the table above and echoed in the note beneath it: 2 modes, 3 traps, 3 parameter methods, 4 sandwich layers, 5 HLW levels, 13 syscall numbers, 4 protection rings with only 0 and 3 in mainstream use, and the 512-byte MBR split. Nothing in this unit is uncountable, and that is a design decision. A countable syllabus is a finite syllabus. And a finite syllabus can be owned in an evening.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The confusable counts',
    text: 'Watch out: three censuses in this unit equal 6, and examiners love that. They are the 6 syscall categories, THE\'s 6 levels, and the 6 boot stages. Three more pairs get swapped under pressure: 4 sandwich layers versus 5 HLW levels (the sandwich splits system programs from applications; HLW adds the system-call rung), 9 total services versus the 6 user-facing ones (the 3 system-facing services are the difference), and MBR\'s 446 bytes of code versus its 64 bytes of table (code first, table second, 2-byte signature last). When a count feels shaky, do not guess the number. Rebuild it from the members instead — that is exactly what the harvest table is for. In five-year-old words: never trust a wobbly memory. Tip the toy box out and count the toys again, slowly.',
  },
]

// ---------------------------------------------------------------------------
// seat 1.R — section B (part-os1R-b.ts, authored by the 1R seat agent)
// ----------------------------------------------------------------===========

// part-os1R-b.ts — seat 1.R 'Unit 1 Completion Review', chunk b (CS RUN 23).
// MIDDLE THIRD: the concept map — the seat's centerpiece body figure (the four
// seat-boxes chained manager -> trust boundary -> structures -> boot tour,
// supplies from CF ch.5 and the COA/DLD seats above, the three illusion badges
// fanned down to their cashing chapters, the teal loop from the boot tour to
// ch.2's first workload) with the read-the-map walkthrough; Illustration 2 (one
// command, rm file.txt, traced from cold power to the returned prompt — the
// unit's whole story in one arc); then the exam map (the UGC NET U5 line's
// four sub-lines landing one per seat, the GATE CSE S8 area, and the door
// ahead to ch.2). Every number below is pinned in pins-os1.txt or derived from
// it in one step.

/* ------------------------------------------------------------------ */
/* Body figure builder: the unit concept map (the centerpiece)        */
/* ------------------------------------------------------------------ */

function os1RConceptMapSvg(): string {
  const ink = '#1e293b', lime = '#64748b', teal = '#334155', tealLine = '#059669',
    green = '#2563eb', amber = '#d97706', orange = '#7c3aed'
  const halo = `stroke="#ffffff" stroke-width="3" paint-order="stroke"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 11, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const head = (x1: number, y1: number, x2: number, y2: number, color: string, s = 7): string => {
    const a = Math.atan2(y2 - y1, x2 - x1)
    const b = `${x2 - s * Math.cos(a - 0.42)},${y2 - s * Math.sin(a - 0.42)}`
    const c = `${x2 - s * Math.cos(a + 0.42)},${y2 - s * Math.sin(a + 0.42)}`
    return `<polygon points="${x2},${y2} ${b} ${c}" fill="${color}"/>`
  }
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string, w = 1.8): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>` + head(x1, y1, x2, y2, color)
  const box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw: number, rx: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
  const p: string[] = []
  // banner
  p.push(T(500, 26, 'UNIT 1 · WHAT AN OPERATING SYSTEM IS', teal, '700', 12))
  // supply row
  p.push(box(50, 40, 280, 60, '#e2e8f0', amber, 1.5, 6))
  p.push(T(190, 62, 'computer-fundamentals ch.5', teal, '600', 11))
  p.push(T(190, 78, 'system software = operating system +', ink, 'normal', 10.5))
  p.push(T(190, 91, 'utilities + device drivers', ink, 'normal', 10.5))
  p.push(box(640, 40, 310, 60, '#e2e8f0', amber, 1.5, 6))
  p.push(T(795, 62, 'COA · DLD — the shelf\'s machine seats', teal, '600', 11))
  p.push(T(795, 78, 'COA owns the processor, memory, buses', ink, 'normal', 10.5))
  p.push(T(795, 91, 'DLD built the gates beneath', ink, 'normal', 10.5))
  p.push(arrow(190, 100, 140, 148, amber))
  p.push(arrow(830, 100, 880, 148, amber))
  // the four seat boxes, chained left to right
  const seats = [
    { x: 30, tag: 'SEAT 1.1', name: 'The Manager Layer', l1: '3 illusions · 9 services', l2: 'the 4-layer sandwich' },
    { x: 280, tag: 'SEAT 1.2', name: 'Kernel versus User', l1: 'mode bit 0/1 · the trap', l2: '6 categories · 13 numbers' },
    { x: 530, tag: 'SEAT 1.3', name: 'The Structures Census', l1: '5 ways to build', l2: 'THE\'s 6 levels' },
    { x: 780, tag: 'SEAT 1.4', name: 'A Linux Boots', l1: '6-stage relay · 11 units', l2: 'MBR 446+64+2 = 512' },
  ]
  seats.forEach((s) => {
    const c = s.x + 105
    p.push(box(s.x, 150, 210, 80, '#e2e8f0', green, 2, 8))
    p.push(T(c, 172, s.tag, amber, '600', 10))
    p.push(T(c, 190, s.name, ink, '700', 13))
    p.push(T(c, 207, s.l1, ink, 'normal', 11))
    p.push(T(c, 221, s.l2, lime, 'normal', 10.5))
  })
  p.push(arrow(242, 190, 276, 190, orange, 2))
  p.push(arrow(492, 190, 526, 190, orange, 2))
  p.push(arrow(742, 190, 776, 190, orange, 2))
  // the illusion pills hang from seat 1.1 on a spine
  p.push(`<line x1="135" y1="230" x2="135" y2="424" stroke="${amber}" stroke-width="1.2"/>`)
  const pills = [
    { y: 300, a: 'durable named files', b: 'cashed in ch.7 · file systems' },
    { y: 344, a: 'endless memory', b: 'cashed in ch.6 · memory management' },
    { y: 388, a: 'the exclusive machine', b: 'cashed in ch.2 + ch.3 · the shared CPU' },
  ]
  pills.forEach((pl) => {
    p.push(box(30, pl.y, 210, 36, '#e2e8f0', amber, 1.5, 17))
    p.push(T(135, pl.y + 14, pl.a, ink, '600', 11.5))
    p.push(T(135, pl.y + 28, pl.b, teal, 'normal', 9.5))
  })
  // the fan: each pill to its cashing chapter
  p.push(arrow(200, 336, 735, 540, amber))
  p.push(arrow(190, 380, 535, 540, amber))
  p.push(arrow(150, 424, 345, 540, amber))
  p.push(arrow(110, 424, 110, 540, amber))
  // the chapters row
  const chs = [
    { x: 60, w: 170, tag: 'ch.2', name: 'Processes & Threads', l1: 'the first workload', l2: 'fork · exec · threads · IPC' },
    { x: 270, w: 150, tag: 'ch.3', name: 'CPU Scheduling', l1: 'the CPU shared', l2: 'fairly and fast' },
    { x: 460, w: 150, tag: 'ch.6', name: 'Memory Management', l1: 'address spaces', l2: 'made real' },
    { x: 650, w: 170, tag: 'ch.7', name: 'File Systems & I/O', l1: 'names that survive', l2: 'power-offs' },
  ]
  chs.forEach((c) => {
    const m = c.x + c.w / 2
    p.push(box(c.x, 540, c.w, 80, '#e2e8f0', tealLine, 2, 8))
    p.push(T(m, 562, c.tag, tealLine, '600', 10))
    p.push(T(m, 580, c.name, ink, '700', 12.5))
    p.push(T(m, 597, c.l1, lime, 'normal', 10))
    p.push(T(m, 611, c.l2, ink, 'normal', 9.5))
  })
  // the loop: the booted manager takes its first workload
  p.push(`<polyline points="950,230 950,658 145,658 145,628" fill="none" stroke="${tealLine}" stroke-width="1.8"/>`)
  p.push(head(145, 658, 145, 622, tealLine))
  p.push(T(550, 648, 'after the tour, the booted manager takes its first real workload — the process (ch.2)', teal, '600', 11))
  return `<svg viewBox="0 0 1000 680" role="img" aria-label="Unit 1 concept map. Four seat boxes chain left to right: the manager layer with three illusions and nine services; kernel versus user with the mode bit and six syscall categories; the structures census with five kernel builds and THE's six levels; a Linux boots with the six-stage relay and eleven systemd unit types. Supply arrows descend from computer-fundamentals chapter 5 and from the COA and DLD machine seats. Three illusion badges fan down to their cashing chapters: durable named files to chapter 7, endless memory to chapter 6, the exclusive machine to chapters 2 and 3. A teal loop runs from the boot tour around to chapter 2, processes and threads, the manager's first workload." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks1Rb: Block[] = [
  { kind: 'heading', text: 'The concept map' },
  {
    kind: 'para',
    text: 'Sentences compress each seat; a map compresses the wiring between them. The figure below is the whole unit in one drawing, and it is built to be read in three passes. Read the middle row left to right, and you get the unit\'s argument: the manager sells its illusions, the trust boundary is *how* the manager stays in charge, the structures census is the five ways to *build* the manager, and the boot tour is a real manager — Linux — *waking up*, stage by stage. Read the top row and you get the unit\'s inheritance: the computer-fundamentals shelf supplied the naming (system software = operating system + utilities + device drivers), and the shelf\'s machine seats supply the ground — COA owns the processor, memory and buses the manager allocates, and DLD built the gates those circuits ride. Read the bottom row and you get the unit\'s promises: each illusion badge is pinned to the later chapter that cashes it, and the teal loop carries the booted machine straight into ch.2, where the manager receives its first real workload.',
  },
  {
    kind: 'figure',
    caption: 'The Unit 1 concept map. The four seats chain left to right — manager, trust boundary, structures, boot tour — with supplies from computer-fundamentals ch.5 and the COA/DLD seats above; the three illusion badges fan down to the chapters that cash them (ch.7, ch.6, ch.2 + ch.3), and the boot tour loops forward to ch.2, the manager\'s first workload.',
    svg: os1RConceptMapSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the chain once more, slowly, because the arrows are doing real work. The arrow from seat 1.1 to seat 1.2 says that selling illusions *requires* an enforcement mechanism: you cannot promise a hundred programs one exclusive machine unless something with hardware authority decides who runs next. That authority is the mode bit and the trap. The arrow from seat 1.2 to seat 1.3 says that everything crossing the boundary has to live somewhere — and the somewhere is a design decision with five canonical answers. The arrow from seat 1.3 to seat 1.4 says that talking about designs is one thing and shipping one is another, so the unit ends by watching a real, shipped kernel (a monolithic-plus-modules Linux) come alive. And the fan of amber arrows underneath carries the unit\'s economics: every illusion is a debt, issued in seat 1.1 and redeemed by a later chapter — the exclusive machine by ch.2 Processes and Threads together with ch.3 CPU Scheduling, endless memory by ch.6 Memory Management, durable named files by ch.7 File Systems and I/O.',
  },
  {
    kind: 'para',
    text: 'The map also shows what this review owes the rest of the book. The teal loop is the hinge: the boot tour ends at a login prompt, the first thing a logged-in user does is run a program, and running programs is precisely ch.2\'s subject — fork, exec, process states, threads, IPC. Notice that you already own ch.2\'s opening numbers: fork is syscall 57 on x86-64 (the alias layered on clone, 56), execve is 59, and exit_group is 231. When the next unit takes the process apart, it will not be introducing strangers. It will be giving names to numbers you have already pinned.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Redraw the map cold',
    text: 'The map is a revision instrument, not decoration. Take a blank sheet and play the redraw game. Draw four boxes and connect them with three arrows. Hang the three illusion badges under the first box and fan them to their cashing chapters. Write each box\'s census counts (3 and 9; 2 and 6; 5 and 6; 6 and 11 and 512) from memory. Close the loop to ch.2. Can you reproduce this figure in ninety seconds? If you can, you hold the unit\'s skeleton, and the harvest table puts the flesh on it. This is exactly the connected mental model the UGC NET unit-5 line on structure, operations and services, system calls and system boot is asking you to carry into the hall.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. One command, from cold power to the prompt',
    steps: [
      'Take a machine that is fully off, and press power. The firmware — BIOS or UEFI — is the first code the CPU runs: stage 1 of the six-stage relay.',
      'So, the firmware hands off to the bootloader, stage 2. On the BIOS road it loads the 512-byte master boot record, where GRUB2\'s boot.img begins within the 446 code bytes. On the UEFI road it launches a signed .efi program from the FAT32 EFI System Partition instead.',
      'Now, GRUB2 loads its core image, reads its configuration, shows its menu (normal.mod), and runs the linux command to load vmlinuz plus the initrd command to load the initramfs — kernel and first root land in memory together.',
      'Kernel startup is stage 3: decompress, initialize, probe devices — CPU, memory, buses, then devices. Why this order? Only a running kernel can mount anything at all.',
      'The initramfs detour is stage 4. The kernel mounts that compressed cpio archive as its first root. Why first? The drivers for the real root are files, and files need a filesystem. The embedded init loads those modules, then pivots (pivot_root) to the real root named by root=UUID=… on the command line.',
      'Now, user space starts, stage 5. The kernel runs PID 1 — systemd on mainstream distros — which walks its dependency graph from default.target, activating units (eleven types; the four boot-significant ones: service, target, socket, mount). Every started process lands in a control group, so no service can lose its children.',
      'Stage 6: systemd starts a login — getty or a display manager. You authenticate, and a shell greets you: an ordinary user program, bash perhaps, not a kernel cousin.',
      'Now type rm file.txt. The shell does not know rm by itself: UNIX implements most commands as separate system programs. So the shell searches the path for a file named rm, then forks (syscall 57 on x86-64, the alias layered on clone, 56) and execs it (execve, 59).',
      'So, the rm process runs in user mode — mode bit 1 — and asks the kernel to unlink file.txt: a file-management request through the trap. The hardware flips the bit to 0. The kernel\'s file-system code walks the file tables and removes the name. Control returns with the bit back at 1.',
      'Hence the close: rm ends through exit_group (syscall 231, returning 0), the shell\'s wait collects it, and the prompt returns. Cold power to returned prompt — the whole unit in one arc.',
    ],
    answer: 'From cold power to a returned prompt, one command touches all four seats: the six-stage relay (seat 1.4) wakes the machine, the manager\'s services (seat 1.1) name the file system that answers, the trust boundary (seat 1.2) is crossed at fork 57, execve 59, the unlink and exit_group 231 — and the machine doing it all is a monolithic-plus-modules Linux kernel (seat 1.3).',
  },
  { kind: 'heading', text: 'The exam map' },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where this unit lands on the syllabi',
    text: 'The UGC NET computer-science syllabus (code 87, unit 5) lists "Basics of operating systems: structure, operations and services, system calls, system boot". Read the four sub-lines again and notice that each one is a seat of this unit: structure is seat 1.3, operations and services are seat 1.1, system calls are seat 1.2, and system boot is seat 1.4 — the chapter covers the line completely, and this review is its revision pass. The GATE CSE operating-systems area (S8 in the exam\'s own ordering) leans on the same ground for its basics and its structure-comparison questions. The shelf\'s exam-topic ledger routes every operating-systems line in both syllabi to this book, so treat the table below as your checklist. If a row\'s "what to recite" column is cold, the seat above it is your next stop.',
  },
  {
    kind: 'table',
    caption: 'The exam map — the unit\'s four seats against the syllabus lines they serve.',
    head: ['Exam sub-line', 'The unit\'s coverage', 'What to recite under pressure'],
    rows: [
      ['structure', 'seat 1.3 The Structures Census', 'the 5 builds with one honest cost each · THE\'s 6 levels · Linux as monolithic + modules at roughly 40,000,000 lines'],
      ['operations and services', 'seat 1.1 The Manager Layer and Its Illusions', 'the 3 illusions with their cashing chapters · the 9 services as 6 + 3 · the 4-layer sandwich and the 5 HLW levels'],
      ['system calls', 'seat 1.2 System Calls: Kernel versus User', 'mode bit 0/1 · the 3 traps · the 6 categories · the 3 parameter methods with the more-than-5 boundary · the 13 pinned numbers'],
      ['system boot', 'seat 1.4 A Linux Boots: the Live Tour', 'the 6 stages in order · the MBR split 446 + 64 + 2 = 512 · GPT\'s 128 entries · the 11 unit types · PID 0 the idle thread and PID 1 init'],
    ],
  },
  {
    kind: 'para',
    text: 'One door remains open, and it is the next chapter. The book ahead holds 10 chapters and 35 planned lessons, and ch.2 Processes and Threads is the first of them: it takes the manager\'s first workload apart — fork, exec, the process states, threads, and the IPC channels seat 1.2 filed under communications. Every later chapter named on this page is a promise being kept: ch.3 CPU Scheduling cashes the exclusive machine, ch.6 Memory Management cashes endless memory, and ch.7 File Systems and I/O cashes durable named files. Walk into ch.2 the way this unit ends — with a booted machine, a shell, and four syscall numbers already in your pocket. Then the process will look less like a new topic and more like the bill for the illusions you have been enjoying.',
  },
  {
    kind: 'para',
    text: 'The rest of this seat is the proof of work. First a five-item check at one-mark depth, shuffling all four seats. Then three sets of mixed problems — L1 to identify and order, L2 to apply the censuses to concrete artefacts, and L3 to argue the design choices the way the structures and boot seats argued them. Every number that appears in a solution is pinned in the unit\'s pin table or derived from it in one step, and every solution is a step chain you should be able to re-walk. Attempt each set cold before reading its solution. The census harvest table is the only reference you should need open.',
  },
]

// ---------------------------------------------------------------------------
// seat 1.R — section C (part-os1R-c.ts, authored by the 1R seat agent)
// ----------------------------------------------------------------===========

// part-os1R-c.ts — seat 1.R 'Unit 1 Completion Review', chunk c (CS RUN 23).
// LAST THIRD: the mixed retrieval pass — the five-item check (quiz key
// [2, 3, 1, 0, 4] exactly as the pin census pins V-OS1R), then the three
// worked mixed sets that are the review's bulk: L1 identify/census (place five
// syscalls in their categories, order the six boot stages, name the three
// illusions, fix the fork/clone flashcard), L2 apply (walk write(1, "hello\n", 6)
// through the trap, split the MBR, place five duties in THE's levels, classify
// five failure reports, read the boot record), L3 synthesize (why Linux chose
// monolithic + modules, why the initramfs detour exists, why two modes suffice
// on a 4-ring CPU). Three solution figures: the category grid, the boot
// ladder, the mode-transition strip. Every number below is pinned in
// pins-os1.txt or derived from it in one step.

/* ------------------------------------------------------------------ */
/* Solution-figure builders (house palette, thin lines, halo text)     */
/* ------------------------------------------------------------------ */

/** L1 solution figure: the six syscall categories with all 13 pinned numbers filed. */
function os1RCategoryGridSvg(): string {
  const ink = '#1e293b', lime = '#64748b', teal = '#334155', tealLine = '#059669', green = '#2563eb', orange = '#7c3aed'
  const halo = `stroke="#ffffff" stroke-width="3" paint-order="stroke"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 10.5, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(T(16, 24, 'The six syscall categories — thirteen pinned numbers, filed', teal, '700', 12.5, 'start'))
  const cells = [
    {
      title: 'process control', items: ['fork = 57 · clone = 56', 'execve = 59 · exit_group = 231', 'mmap = 9 · alloc-free memory'], note: 'end · abort · load · wait · signal',
    },
    {
      title: 'file management', items: ['read = 0 · write = 1', 'open = 2 · close = 3', 'create-delete · get-set attrs'], note: 'chmod = 90 files under protection',
    },
    {
      title: 'device management', items: ['ioctl = 16', 'request-release device', 'attach-detach device'], note: 'the thinnest drawer — one pinned call',
    },
    {
      title: 'information maintenance', items: ['getpid = 39', 'get-set time or date', 'get-set system data'], note: 'the system\'s own vital signs',
    },
    {
      title: 'communications', items: ['pipe = 22', 'create-delete pipe', 'send-receive messages'], note: 'message attributes get-set',
    },
    {
      title: 'protection', items: ['chmod = 90', 'get-set permissions', 'allow-deny user access'], note: 'the security drawer',
    },
  ]
  cells.forEach((c, i) => {
    const x = 16 + (i % 3) * 250
    const y = 40 + Math.floor(i / 3) * 134
    const fill = (i + Math.floor(i / 3)) % 2 === 0 ? '#e2e8f0' : '#e2e8f0'
    p.push(`<rect x="${x}" y="${y}" width="236" height="120" rx="7" fill="${fill}" stroke="${green}" stroke-width="1.5"/>`)
    const m = x + 118
    p.push(T(m, y + 24, c.title, ink, '700', 11.5))
    c.items.forEach((it, k) => p.push(T(m, y + 48 + k * 20, it, ink, k === 0 ? '600' : 'normal', 10.5)))
    p.push(T(m, y + 106, c.note, lime, 'normal', 9.5))
  })
  p.push(T(390, 316, 'clone = 56 came first — fork = 57 is the alias on top · every program ends through exit_group = 231', tealLine, '600', 10.5))
  return `<svg viewBox="0 0 780 330" role="img" aria-label="Syscall category grid: six boxes — process control holding fork 57, clone 56, execve 59, exit_group 231 and mmap 9; file management holding read 0, write 1, open 2, close 3; device management holding ioctl 16; information maintenance holding getpid 39; communications holding pipe 22; protection holding chmod 90." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

/** L1 solution figure: the six boot stages in relay order. */
function os1RBootLadderSvg(): string {
  const ink = '#1e293b', lime = '#64748b', teal = '#334155', tealLine = '#059669', green = '#2563eb', orange = '#7c3aed'
  const halo = `stroke="#ffffff" stroke-width="3" paint-order="stroke"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 10.5, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(T(16, 24, 'The six-stage relay — each stage is smart enough to load the next', teal, '700', 12.5, 'start'))
  const stages = [
    { name: 'firmware', d1: 'BIOS or UEFI', d2: 'first code the CPU runs' },
    { name: 'bootloader', d1: 'GRUB2', d2: 'finds + loads the kernel' },
    { name: 'kernel start', d1: 'decompress · probe', d2: 'devices wake up' },
    { name: 'initramfs', d1: 'early user space', d2: 'drivers for the real root' },
    { name: 'init · PID 1', d1: 'systemd', d2: 'dependency-graph bring-up' },
    { name: 'login', d1: 'getty / display mgr', d2: 'the user session' },
  ]
  stages.forEach((s, i) => {
    const x = 16 + i * 162
    const fill = i % 2 === 0 ? '#e2e8f0' : '#e2e8f0'
    p.push(`<rect x="${x}" y="40" width="138" height="78" rx="7" fill="${fill}" stroke="${green}" stroke-width="1.8"/>`)
    p.push(`<circle cx="${x + 20}" cy="60" r="11" fill="${orange}"/>`)
    p.push(T(x + 20, 64, String(i + 1), '#ffffff', '700', 11))
    p.push(T(x + 79, 64, s.name, ink, '700', 11.5))
    p.push(T(x + 69, 81, s.d1, ink, 'normal', 9.5))
    p.push(T(x + 69, 93, s.d2, lime, 'normal', 9))
    if (i < 5) {
      const ax = x + 138
      p.push(`<line x1="${ax}" y1="79" x2="${ax + 18}" y2="79" stroke="${orange}" stroke-width="2"/>`)
      p.push(`<polygon points="${ax + 24},79 ${ax + 16},75.5 ${ax + 16},82.5" fill="${orange}"/>`)
    }
  })
  p.push(T(490, 138, 'the relay rule — firmware → bootloader → kernel → initramfs → systemd → login', tealLine, '600', 10.5))
  p.push(T(490, 153, 'two roads to the same door: BIOS + MBR (446 + 64 + 2 = 512) or UEFI + GPT (128 entries) — either way vmlinuz lands in memory', tealLine, 'normal', 10.5))
  return `<svg viewBox="0 0 980 164" role="img" aria-label="Boot ladder: the six boot stages in relay order — firmware, bootloader GRUB2, kernel startup, initramfs early user space, init as PID 1 running systemd, and login — with the relay rule and the BIOS-MBR and UEFI-GPT roads noted beneath." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

/** L2 solution figure: the mode-transition strip for write(1, "hello\n", 6). */
function os1RModeStripSvg(): string {
  const ink = '#1e293b', lime = '#64748b', teal = '#334155', tealLine = '#059669', green = '#2563eb', amber = '#d97706', orange = '#7c3aed'
  const halo = `stroke="#ffffff" stroke-width="3" paint-order="stroke"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 10.5, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const badge = (x: number, y: number, n: number): string =>
    `<circle cx="${x}" cy="${y}" r="11" fill="${orange}"/>` + T(x, y + 4, String(n), '#ffffff', '700', 11)
  const p: string[] = []
  p.push(T(16, 24, 'write(1, "hello\\n", 6) through the trap', teal, '700', 12.5, 'start'))
  // user band
  p.push(`<rect x="16" y="40" width="768" height="60" rx="6" fill="#e2e8f0" stroke="${amber}" stroke-width="1.5"/>`)
  p.push(T(28, 62, 'USER MODE · mode bit = 1', ink, '700', 11.5, 'start'))
  p.push(badge(250, 62, 1))
  p.push(T(270, 66, 'hello calls write(1, "hello\\n", 6)', ink, '600', 10.5, 'start'))
  p.push(T(270, 84, 'three parameters — few enough for the register method', lime, 'normal', 9.5, 'start'))
  // trap door
  p.push(`<line x1="420" y1="100" x2="420" y2="152" stroke="${orange}" stroke-width="2.2"/>`)
  p.push(`<polygon points="420,160 416,151 424,151" fill="${orange}"/>`)
  p.push(badge(396, 130, 2))
  p.push(T(432, 126, 'the trap — number 1 in a register', orange, '600', 10.5, 'start'))
  p.push(T(432, 142, 'hardware flips the bit 1 → 0', ink, 'normal', 10.5, 'start'))
  // kernel band
  p.push(`<rect x="16" y="160" width="768" height="60" rx="6" fill="#e2e8f0" stroke="${green}" stroke-width="1.5"/>`)
  p.push(T(28, 182, 'KERNEL MODE · mode bit = 0', ink, '700', 11.5, 'start'))
  p.push(badge(250, 178, 3))
  p.push(T(270, 182, 'dispatch — the table\'s entry 1 runs sys_write', ink, '600', 10.5, 'start'))
  p.push(badge(250, 202, 4))
  p.push(T(270, 206, 'the work — 6 bytes reach fd 1\'s device · 6 returns', ink, 'normal', 10.5, 'start'))
  // return
  p.push(`<line x1="700" y1="160" x2="700" y2="108" stroke="${tealLine}" stroke-width="2.2"/>`)
  p.push(`<polygon points="700,100 696,109 704,109" fill="${tealLine}"/>`)
  p.push(badge(676, 130, 5))
  p.push(T(712, 126, 'bit 0 → 1', tealLine, '600', 10.5, 'start'))
  p.push(T(712, 142, 'back to hello', tealLine, 'normal', 10.5, 'start'))
  p.push(T(16, 246, 'the census view: 2 modes · 3 trap kinds (syscall, exception, interrupt) · after the write, hello ends through exit_group = 231', tealLine, '600', 10.5, 'start'))
  return `<svg viewBox="0 0 800 258" role="img" aria-label="Mode-transition strip: the user-mode band with mode bit 1 where hello calls write with three register parameters, the orange trap arrow flipping the bit to 0, the kernel-mode band dispatching entry 1 to sys_write and writing 6 bytes to file descriptor 1's device, and the teal return arrow restoring bit 1." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks1Rc: Block[] = [
  {
    kind: 'para',
    text: 'How do you prove you own a unit? By mixed retrieval. The five checks below shuffle the four seats at one-mark depth; the three sets after them climb the house ladder — L1 to identify and order, L2 to apply the censuses to concrete artefacts, L3 to argue design choices the way the structures and boot seats argued them. Every number that appears in a solution is pinned in the unit\'s pin table or derived from it in one step, and every solution is written as a step chain you should be able to re-walk without notes. Do each set cold before reading its solution. The census harvest table is the only reference you should need open.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A one-mark census item asks for the unit\'s total count of operating-system services. What is the number? And how does it split?',
        options: [
          '6 — the user-facing services only, from user interface down to error detection',
          '3 — the system-facing services only: resource allocation, logging, protection',
          '9 — six user-facing services plus three system-facing services',
          '13 — the count of pinned x86-64 syscall numbers',
          '11 — the count of systemd unit types',
        ],
        answer: 2,
        explain: 'The services census is 9: the six user-facing services (user interface, program execution, I/O operations, file-system manipulation, communications, error detection) plus the three system-facing ones (resource allocation, logging, protection and security). Option 0 quotes only the user half, and option 1 only the system half — each is a real list, which is exactly what makes them tempting. Option 3 confuses services with the thirteen pinned syscall numbers (read = 0 through exit_group = 231). Option 4 confuses them with systemd\'s eleven unit types. Both are genuine unit censuses, but neither counts services.',
      },
      {
        q: 'A BIOS machine reads sector 0 of its boot disk — 512 bytes. How do those bytes split?',
        options: [
          '446 bytes of partition table, 64 bytes of bootstrap code, then the 2-byte signature',
          '512 bytes of bootloader code, with the partition table living in the second sector',
          '440 bytes of code, 62 bytes of table, 10 bytes of flags',
          '446 bytes of bootstrap code, 64 bytes of partition table (four entries of 16 bytes), then the 2-byte 0x55AA signature',
          '446 + 64 + 4 = 514 bytes, with a two-byte gap before the first partition',
        ],
        answer: 3,
        explain: 'The pinned arithmetic is 446 + 64 + 2 = 512: bootstrap code first, then four 16-byte partition entries (4 × 16 = 64 bytes), then the 0x55AA signature. Option 0 swaps the first two fields — the code leads and the table follows. Option 2 invents a split the unit never pinned. Option 1 evicts the partition table from sector 0, where it actually lives. Option 4\'s total is 514, not 512. A sector is exactly 512 bytes — that is the whole reason a BIOS bootloader must be tiny and multistage.',
      },
      {
        q: 'A Linux syscall needs seven parameters. How are they passed to the kernel?',
        options: [
          'All seven travel in registers — registers are always the method',
          'By the block method: the parameters are placed in a block or table in memory, and the block\'s address travels in a register',
          'By pushing all seven onto the stack — the only method with no parameter limit',
          'By splitting the call into seven separate one-parameter syscalls',
          'Through the POSIX API, which passes parameters directly to the hardware',
        ],
        answer: 1,
        explain: 'Linux uses registers while the parameter count is five or fewer; past that boundary the block method takes over — parameters in a memory block or table, its address in a register — which is exactly the seven-parameter case. Option 0 ignores the five-register boundary. Options 2 and 4 each name a real idea but misapply it: the stack is one of the three parameter methods and, like the block, does not limit count or length, but it is not what Linux switches to at the boundary. And POSIX is an API standard (the IEEE 1003.1 family) naming what callers need, not a parameter-transport mechanism. Option 3 misunderstands interfaces — one request, one trap.',
      },
      {
        q: 'In Dijkstra\'s THE system (1968), what lives at level 0, the bottom of the six-level stack?',
        options: [
          'Processor allocation — the multiprogramming nucleus that switches the CPU between processes',
          'Memory management, with the drum as backing store',
          'Operator-console communication',
          'I/O device management and buffering, above which sit abstract devices',
          'The user programs',
        ],
        answer: 0,
        explain: 'THE\'s levels run 0 to 5, with processor allocation — the multiprogramming nucleus that hands the CPU from one process to the next — at the very bottom. Why so low? Every level above it needs a CPU to run on. Level 1 is memory management with the drum as backing store (option 1), level 2 is operator-console communication (option 2), level 3 is device management and buffering (option 3), and level 4 is the user programs (option 4); level 5 is the human operator. Note the layer law this embodies: a layer uses only lower layers\' services — which is exactly why allocation must sit at 0.',
      },
      {
        q: 'A disk controller finishes moving a block into memory and raises an interrupt. What happens to the mode bit?',
        options: [
          'Nothing — interrupts are serviced in user mode, so the bit stays at 1',
          'It flips from 0 to 1 so the handler can run, then back to 0',
          'The mode bit exists only for system calls, so it is untouched',
          'It flips to 0 only if the interrupted program had called read first',
          'The hardware flips it from 1 to 0 on the interrupt, the handler runs in kernel mode, and the saved state restores user mode — bit 1 — when the handler finishes',
        ],
        answer: 4,
        explain: 'Whenever a trap or interrupt occurs, the hardware switches to kernel mode — the bit goes to 0 — and the saved return state puts the CPU back in user mode (bit 1) after servicing. Option 0 has the direction of privilege exactly backwards: handlers need kernel mode to touch devices. Option 1 inverts the flip. Option 2 forgets the trap census — interrupts are one of the three ways through the boundary, alongside the requested system call and the exception. Option 3 invents a condition: the flip happens because a device signalled, no matter what the interrupted program was doing.',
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
            q: 'File these five x86-64 syscalls into their categories. Name each category from the six-drawer census: getpid (39), pipe (22), ioctl (16), chmod (90), exit_group (231).',
            solution: [
              'Take each call and ask what it manages, not what it is called. The category census runs process control, file management, device management, information maintenance, communications, protection.',
              'So, getpid (39) reports a process\'s own identifier — data about the system\'s state — so it files under information maintenance, the drawer of get-set time-or-date and get-set system data.',
              'pipe (22) builds the channel two processes talk through — communications, alongside message passing and the create-delete pipe calls.',
              'Now, ioctl (16) is the general device-control request — device management, the request-release-device drawer.',
              'chmod (90) changes a file\'s permission bits — protection, whose OSC examples are get-set permissions and allow-deny user access.',
              'And exit_group (231) ends the calling process and its thread group — process control, the drawer holding end, abort, load, execute, wait and signal.',
              'Check the count: five calls filed into five different drawers, leaving file management to keep its quartet read 0, write 1, open 2, close 3 to itself.',
            ],
            answer: 'getpid 39 → information maintenance · pipe 22 → communications · ioctl 16 → device management · chmod 90 → protection · exit_group 231 → process control.',
            figures: [
              {
                caption: 'The category grid — all thirteen pinned numbers filed into the six drawers. The five placed here land one to a drawer, and the file quartet keeps file management to itself.',
                svg: os1RCategoryGridSvg(),
              },
            ],
          },
          {
            q: 'A scrambled revision card reads: login, firmware, kernel startup, initramfs, systemd as PID 1, bootloader. Put the six boot stages back in relay order. Then give each stage\'s one-line job.',
            solution: [
              'Take the relay rule as the sorting key: each stage exists because it is just smart enough to load the next. So the least capable stage must come first.',
              'So, firmware (BIOS or UEFI) is stage 1 — the first code the CPU runs, which can only find and hand off to boot code.',
              'The bootloader (GRUB2) is stage 2 — it can read filesystems well enough to find vmlinuz and the initramfs, which firmware cannot.',
              'Now, kernel startup is stage 3 — decompress, initialize, probe devices — because only a running kernel can mount anything.',
              'The initramfs is stage 4 — the early user space carrying the drivers the real root needs, pivoting to that root once they load.',
              'systemd as PID 1 is stage 5 — the dependency-graph bring-up that activates units. And login is stage 6 — the user session, getty or a display manager.',
              'Check against the two roads: BIOS + MBR (446 + 64 + 2 = 512) or UEFI + GPT (128 entries). Both roads deliver stages 2 onward identically — that is why the order is road-independent.',
            ],
            answer: 'firmware → bootloader (GRUB2) → kernel startup → initramfs → init, PID 1 (systemd) → login.',
            figures: [
              {
                caption: 'The boot ladder — the six stages in relay order, each box carrying its one-line job, with the MBR and GPT roads noted beneath.',
                svg: os1RBootLadderSvg(),
              },
            ],
          },
          {
            q: 'Name the manager\'s three illusions. For each one, name the later chapter that cashes the promise.',
            solution: [
              'Take the illusions as promises the manager makes to every program it runs.',
              'So, the exclusive machine: each program is told it owns a whole CPU — cashed in ch.2 Processes and Threads, where the process is the fake private machine, and ch.3 CPU Scheduling, which keeps the lie running by sharing fairly.',
              'Endless memory: each process believes it owns a private, huge address space — cashed in ch.6 Memory Management.',
              'Durable named files: bytes are promised to survive power-offs, with names, sharing and protection — cashed in ch.7 File Systems and I/O.',
              'Check the direction of the cashing: the illusion is sold in seat 1.1, but the machinery that honours it is the back half of this book. That is why the concept map draws amber arrows from each badge down to its chapter.',
            ],
            answer: 'the exclusive machine → ch.2 + ch.3 · endless memory → ch.6 · durable named files → ch.7.',
          },
          {
            q: 'A friend\'s flashcard says fork = 56 and clone = 57 on x86-64. Correct the card. Then tell the story the numbers encode.',
            solution: [
              'Take the pinned table first: clone = 56 and fork = 57 — the card has the pair swapped.',
              'So, the story: clone (56) entered the x86-64 table first, as the richer call that says exactly which parts of a process to copy or share.',
              'Now, fork (57) arrived as an alias layered on top of clone — a plain fork is a clone with copy-everything, share-nothing defaults. So the kernel keeps one implementation under two numbers.',
              'Check the neighbourhood in the pinned table: getpid 39 and execve 59 sandwich the pair, and every program\'s story ends through exit_group 231 — thirteen numbers in total, of which these are two.',
            ],
            answer: 'clone = 56 came first; fork = 57 is the alias built on it — the flashcard swapped the two.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk write(1, "hello\\n", 6) through the trap, and name every hop. This is the strace census from seat 1.2: a two-syscall hello.',
            solution: [
              'Take the program hello running in user mode — the mode bit reads 1 — with its six-byte string "hello\\n" sitting in its buffer.',
              'So, main calls write through the C library. The wrapper places syscall number 1 in a register, then the parameters — fd 1, the buffer address, the count 6 — in more registers. Three parameters sit well under the five-register boundary, so neither the block method nor the stack is needed.',
              'Now, the wrapper executes the trap instruction: the hardware saves the program\'s state, flips the mode bit from 1 to 0, and vectors into the kernel.',
              'The kernel dispatches through the syscall table — entry 1 is write. The routine asks which file descriptor 1 is attached to, then hands the six bytes to that device\'s driver.',
              'Check the return path: the driver reports 6 bytes written, and write returns 6 — the string\'s length. The kernel restores the saved state, and the mode bit returns to 1 with control back in hello.',
              'Hence the census: the trip was user → trap → kernel (dispatch, work) → return. And the program\'s next and last call is exit_group(0) — syscall 231 — the door every program exits through.',
            ],
            answer: 'The hops: the call in user mode (bit 1) → the trap (bit flips 1 → 0) → table dispatch to write → the driver writes 6 bytes → return 6 with the bit back to 1 → and hello finally ends through exit_group = 231.',
            figures: [
              {
                caption: 'The mode-transition strip — write\'s five hops across the trust boundary. The mode bit\'s value shows on each side, and the register method carries the three parameters.',
                svg: os1RModeStripSvg(),
              },
            ],
          },
          {
            q: 'Split the master boot record: 512 bytes must account for the bootstrap code, the partition table and the signature. Give the arithmetic. Give the entry count it implies. And give the GPT contrast.',
            solution: [
              'Take the sector size as fixed: the MBR is exactly one 512-byte sector — sector 0 — and everything boot-related must fit inside it.',
              'So, the split: 446 bytes of bootstrap code (where GRUB2\'s boot.img begins), 64 bytes of partition table, and a 2-byte signature, 0x55AA, that marks the record as a real boot record.',
              'Now, the 64 table bytes hold 4 entries of 16 bytes each — the famous MBR limit of 4 primary partitions.',
              'Check the arithmetic: 446 + 64 + 2 = 512. And the signature is what the firmware reads to trust the sector.',
              'Hence the GPT contrast: UEFI\'s GUID Partition Table keeps a protective MBR at LBA 0 but stores its real entries in LBA 2-33 — 128 entries of 128 bytes. That is how the modern road dropped the 4-partition ceiling.',
            ],
            answer: '446 + 64 + 2 = 512 bytes; the 64 table bytes = 4 × 16-byte entries (4 primary partitions); GPT answers with 128 entries of 128 bytes in LBA 2-33 behind a protective MBR.',
          },
          {
            q: 'Place each duty in its THE level (0-5): (a) switch the CPU away from a finished quantum; (b) allocate memory and log its backing store on the drum; (c) echo a line to the operator\'s console; (d) buffer a disk device behind an abstract device interface; (e) run a payroll program; (f) the human who mounts tapes.',
            solution: [
              'Take the layer law as the sorting key: a level uses only lower levels. So ask what each duty needs beneath it.',
              'So, (a) switching the CPU is the multiprogramming nucleus itself — level 0, processor allocation — since everything else presumes a CPU that can be handed over.',
              '(b) Allocating memory with its drum backing store sits at level 1, above the nucleus that runs it.',
              'Now, (c) the operator console is level 2 — communication with the human appears only once memory exists to buffer it.',
              '(d) Device management and buffering is level 3, the level that turns real devices into abstract ones; (e) the payroll program is level 4, the user programs; and (f) the tape-mounting human is level 5, the operator.',
              'Check the ordering logic: 0 processor allocation, 1 memory, 2 console, 3 devices, 4 user programs, 5 operator — six levels, each trusting only the ones below it.',
            ],
            answer: '(a) 0 · (b) 1 · (c) 2 · (d) 3 · (e) 4 · (f) 5.',
          },
          {
            q: 'Classify each report by the services census — user-facing or system-facing, and which service: (a) "parity error reading block 4411"; (b) "permission denied — file owned by another user"; (c) "the scheduler picked process 17 next"; (d) "user aparna burned 3 hours of CPU this month"; (e) "the program asked the OS to read scores.dat".',
            solution: [
              'Take the census as the sorter: six user-facing services (user interface, program execution, I/O operations, file-system manipulation, communications, error detection) and three system-facing ones (resource allocation, logging, protection and security).',
              'So, (a) the parity error is error detection — a user-facing service, the one that watches CPU, memory, devices and programs for faults.',
              '(b) "Permission denied" is protection and security — a system-facing service: controlled access to stored information.',
              'Now, (c) the scheduler\'s pick is resource allocation, system-facing — CPU time is the resource being assigned. And (d) the CPU-hours tally is logging (accounting), the record-keeping service.',
              '(e) Reading a named file is file-system manipulation, user-facing — the service of reading, writing and managing files and directories by name.',
              'Check the split across the five reports: two user-facing (a, e) and three system-facing (b, c, d) — the 6 + 3 census in miniature.',
            ],
            answer: '(a) error detection, user-facing · (b) protection and security, system-facing · (c) resource allocation, system-facing · (d) logging (accounting), system-facing · (e) file-system manipulation, user-facing.',
          },
          {
            q: 'A machine boots to a black screen. Name the three boot-record sources from the unit\'s census. Then say what each one shows you.',
            solution: [
              'Take the census first: the boot record lives in dmesg (the kernel ring buffer), journalctl -b (systemd\'s log of the current boot) and /var/log/ (the classic log files).',
              'So, journalctl -b replays the current boot\'s messages — kernel and units together. That makes it the first stop on a systemd machine: it stitches the whole bring-up into one ordered stream.',
              'Now, dmesg prints the live kernel ring buffer — what the kernel itself said while inspecting the CPU, memory, buses and devices. It is the right tool when the question is "did my hardware even register?".',
              '/var/log/ holds the classic per-service logs, the older convention that predates the journal, still useful for user-space pieces that never reach either stream.',
              'Check the reading order this unit recommends: journalctl -b first on systemd systems, dmesg for the kernel\'s own ring, /var/log/ for the classics. And remember that the kernel command line (root=UUID=… ro quiet splash) is itself visible at /proc/cmdline if you suspect the boot arguments.',
            ],
            answer: 'journalctl -b — systemd\'s boot log for the current boot; dmesg — the live kernel ring buffer; /var/log/ — the classic logs; read them in that order on a systemd machine.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Design essay (seat 1.3). Linux runs monolithic with loadable kernel modules rather than a pure microkernel, at roughly forty million lines. Argue the trade in both directions. Then name the mechanism that keeps the monolith maintainable.',
            solution: [
              'Take the two honest costs from the structures census. The monolith runs everything in one kernel-mode address space — fast calls, no message tax — but one buggy driver can take the whole machine down. The microkernel keeps only IPC, scheduling and basic memory inside and runs the rest as user-space servers — a crashed server cannot sink the kernel — but every exchange costs message passing: copies plus two context switches.',
              'So, the performance argument: a syscall on a monolith is one boundary crossing. The same request served from user space crosses the boundary repeatedly (client to kernel to server to kernel to client) — which is why Windows NT moved performance-critical services back into the kernel over its history, and why macOS XNU keeps BSD services beside the Mach microkernel.',
              'Now, the Linux position: it chose the monolith\'s single address space for speed — the count crossed early 2025 at roughly 40,000,000 lines (39,819,522 at end-2024) — and paid down the maintenance debt with loadable kernel modules: object code linked at run time, so device drivers and file systems can be added with no rebuild and no reboot.',
              'The management mechanism is the module tooling: insmod loads a module, lsmod lists what is loaded, and modprobe resolves a module\'s dependencies before loading it. That discipline is what keeps one address space of that size governable.',
              'Hence the honest close: Linux is not a pure anything — it is the census\'s hybrid answer in spirit, monolithic speed with modular extensibility. And the exam-safe sentence is "monolithic, with modules".',
            ],
            answer: 'Monolithic for single-address-space speed; modules (insmod, lsmod, modprobe) for run-time extensibility without rebuild or reboot; the microkernel\'s reliability win was traded away because message passing taxes every service call.',
          },
          {
            q: 'Design essay (seat 1.4). Why does the boot need the initramfs detour at all — why can the kernel not simply mount its real root immediately? Explain the circularity. Then explain how the archive breaks it.',
            solution: [
              'Take the circularity head-on: mounting the real root may require a driver. On many machines that driver ships as a loadable kernel module. A module is a file. Reading a file requires a filesystem. Mounting that filesystem requires the driver. The loop is pinned shut.',
              'So, the precondition: distributions cannot bake every storage driver into one kernel — there are too many controllers — so many drivers ship as modules. And that shipping decision is what opens the loop.',
              'Now, the break: GRUB2\'s initrd command loads the initramfs — a compressed cpio archive of drivers plus a tiny early user space — into memory beside vmlinuz. The kernel mounts this archive as its first root with no storage driver at all, because the "disk" is already in memory.',
              'Inside, the embedded init loads exactly the modules the real root needs — finding it by the root=UUID=… argument from the kernel command line. It mounts the real root read-only first (the ro argument), and pivots: pivot_root swaps the temporary root for the permanent one.',
              'Check the escape hatch: a kernel that genuinely has every driver it needs built in can boot with no initramfs at all, shortening the boot. The detour is a contingency, not a law.',
              'Hence the one-sentence answer an examiner wants: the initramfs exists because root-disk drivers are files, and files need the very root they are needed to mount.',
            ],
            answer: 'The circularity: root-disk drivers are loadable modules (files), and files need a mounted filesystem. The initramfs breaks it as a first, memory-resident root carrying the drivers, then pivots (pivot_root) to the real root.',
          },
          {
            q: 'Synthesis essay (seats 1.2 + 1.3). The x86 CPU offers four protection rings, yet mainstream systems use only ring 0 and ring 3, matching the two-mode story. Why do two levels suffice? What would intermediate rings buy — and what would they cost?',
            solution: [
              'Take the hardware census first: x86 provides 4 protection rings, 0 through 3, and mainstream systems map kernel mode to ring 0 and user mode to ring 3. The middle rings 1 and 2 exist (MULTICS generalized layers into concentric rings, which is where the idea comes from) but are rarely used.',
              'So, why two suffice: the trust boundary the unit drew is binary — a program either acts for the kernel, with privileged instructions legal (I/O control, timer and interrupt management, halt and restart), or acts for the user, with everything privileged refused and trapped. And the mode bit expresses exactly that one bit of trust.',
              'Now, what intermediate rings could buy: a home for drivers or subsystem services more privileged than applications but less than the kernel — fault isolation without full user-space exile. It is the microkernel\'s middle ground.',
              'And the cost: every extra boundary is a crossing — the layered approach\'s honest tax, where each crossing adds overhead and a single syscall may walk several layers. Plus a portability problem: a two-mode kernel maps onto any hardware with a mode bit, while a middle-ring design binds itself to ring-bearing machines.',
              'Check the industry evidence: Windows NT began closer to a layered microkernel organization and moved layers into the kernel for speed, and macOS XNU sits Mach beside BSD for the same reason. When the middle ground was tried, performance pushed it out — and rings 1 and 2 stayed empty.',
              'Hence the design lesson the unit keeps teaching: boundaries buy reliability and cost crossings, and mainstream practice buys speed back by keeping the boundary count at one.',
            ],
            answer: 'Two levels suffice because the trust decision is binary (privileged or not) and the mode bit is portable hardware; intermediate rings would isolate drivers but add per-crossing overhead and hardware coupling — which is why rings 1 and 2 stay empty in mainstream systems.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 1.1 — The Manager Layer and Its Illusions (seat 1.1, the CS RUN 23 swarm)
// ---------------------------------------------------------------------------

export const lesson11: Lesson = {
  id: 'os-the-manager-layer-and-its-illusions',
  number: '1.1',
  title: 'The Manager Layer and Its Illusions',
  concepts: ['the manager layer', 'the three illusions', 'kernel versus operating system', 'the four-layer sandwich', 'the services census', 'resource management', 'user view and system view', 'control program'],
  objectives: ['say what an operating system is without hand-waving', 'list the nine services in the two censuses', 'map each illusion to the chapter that cashes it', 'price the OS as both government and illusionist'],
  sources: ['cs-os-osc10e-ch1-2', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks11a, ...blocks11b, ...blocks11c],
}

// ---------------------------------------------------------------------------
// Lesson 1.2 — System Calls: Kernel versus User (seat 1.2, the CS RUN 23 swarm)
// ---------------------------------------------------------------------------

export const lesson12: Lesson = {
  id: 'os-system-calls-kernel-versus-user',
  number: '1.2',
  title: 'System Calls: Kernel versus User',
  concepts: ['dual mode', 'the mode bit', 'privileged instructions', 'the trap', 'system call interface', 'the six categories', 'parameter passing', 'POSIX API versus syscall', 'strace', 'the shell as a program'],
  objectives: ['explain why the CPU has two modes and what the mode bit protects', 'walk a system call from the library call through the trap to the kernel and back', 'place any named call in its category', 'read an strace line'],
  prerequisites: ['os-the-manager-layer-and-its-illusions'],
  sources: ['cs-os-osc10e-ch1-2', 'cs-os-web-syscalls'],
  blocks: [...blocks12a, ...blocks12b, ...blocks12c],
}

// ---------------------------------------------------------------------------
// Lesson 1.3 — The Structures Census (seat 1.3, the CS RUN 23 swarm)
// ---------------------------------------------------------------------------

export const lesson13: Lesson = {
  id: 'os-the-structures-census',
  number: '1.3',
  title: 'The Structures Census',
  concepts: ['monolithic kernel', 'the layered approach', 'THE system', 'microkernel', 'message passing', 'loadable kernel modules', 'hybrid structure', 'XNU', 'the design-space trade'],
  objectives: ['name the five structures and one real OS per structure', 'explain what each buys and what each costs', 'place Linux in the census honestly (monolithic AND modular)', "say why no pure structure ships today"],
  prerequisites: ['os-system-calls-kernel-versus-user'],
  sources: ['cs-os-osc10e-ch1-2', 'cs-os-web-the-systemd'],
  blocks: [...blocks13a, ...blocks13b, ...blocks13c],
}

// ---------------------------------------------------------------------------
// Lesson 1.4 — A Linux Boots: the Live Tour (seat 1.4, the CS RUN 23 swarm)
// ---------------------------------------------------------------------------

export const lesson14: Lesson = {
  id: 'os-a-linux-boots-the-live-tour',
  number: '1.4',
  title: 'A Linux Boots: the Live Tour',
  concepts: ['firmware', 'BIOS and UEFI', 'MBR and GPT', 'the bootloader', 'GRUB2', 'vmlinuz and initramfs', 'early user space', 'PID 1', 'systemd units', 'the boot log'],
  objectives: ['after this lesson, you can name the six boot stages in order and what each one hands to the next', 'after this lesson, you can explain why the kernel needs the initramfs detour', 'after this lesson, you can read a real boot log line', 'after this lesson, you can say what PID 1 does and why systemd won'],
  prerequisites: ['os-the-structures-census'],
  sources: ['cs-os-hlw3e-ch1-5-6', 'cs-os-web-the-systemd'],
  blocks: [...blocks14a, ...blocks14b, ...blocks14c],
}

// ---------------------------------------------------------------------------
// Lesson 1.R — Unit 1 Completion Review (seat 1.R, the CS RUN 23 swarm)
// ---------------------------------------------------------------------------

export const lesson1R: Lesson = {
  id: 'os-unit-1-completion-review',
  number: '1.R',
  title: 'Unit 1 Completion Review',
  concepts: ['the manager recap', 'the three illusions', 'the nine services', 'dual mode and the trap', 'the six syscall categories', 'the five structures', 'the six boot stages', 'the exam map'],
  objectives: ['compress the whole unit into its load-bearing sentences', 'answer mixed questions across all four seats', "read the unit's concept map fluently", 'know exactly which exam lines this unit serves'],
  prerequisites: ['os-the-manager-layer-and-its-illusions', 'os-system-calls-kernel-versus-user', 'os-the-structures-census', 'os-a-linux-boots-the-live-tour'],
  sources: ['cs-os-osc10e-ch1-2', 'cs-os-hlw3e-ch1-5-6', 'cs-os-web-syscalls', 'cs-os-web-the-systemd'],
  blocks: [...blocks1Ra, ...blocks1Rb, ...blocks1Rc],
}

export const chapter1: Chapter = {
  number: 1,
  slug: 'what-an-operating-system-is',
  title: 'What an Operating System Is',
  summary:
    'The manager layer, priced honestly in little words: what it does for programs (the illusion of the exclusive machine, durable named files, endless memory — every program believes things that are not true, and the manager keeps each belief alive with a bridge of machinery), the system-call interface (kernel versus user mode as the boundary of trust — traps and the syscall census, what the shell actually does: every request from above crosses one guarded door), the structures census (monolithic, micro, modular, hybrid) and the Linux tour — the system that boots, from firmware to init, as the live example. Nine services in two halves: six for your convenience, three for the machine\u2019s own efficiency.',
  status: 'complete',
  lessons: [lesson11, lesson12, lesson13, lesson14, lesson1R],
  plannedLessons: [],
}
