import type { Block, Lesson } from '../../src/data/library/types'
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

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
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

