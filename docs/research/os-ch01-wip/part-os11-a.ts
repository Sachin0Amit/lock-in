import type { Block } from '../../../src/data/library/types'

/* =====================================================================
   Seat 1.1 · The Manager Layer and Its Illusions — kit A
   (palette law: vivid warm hexes only; no blue/indigo anywhere)
   ===================================================================== */
const os11aC = {
  green: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488',
  tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626',
  panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4',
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
  { kind: 'para', text: 'Somewhere in an earlier course, a box was drawn and deliberately left shut. The computer-fundamentals book, chapter 5, met the software world and split it cleanly: system software — the operating system plus utility programs plus device drivers — against application software, the tools people actually use. That was the manager layer, named and walked past, because a fundamentals course owes you the map, not the territory. This book is the territory. Its subject is the most elaborate single program you will ever study: the one running on your machine at every instant, through whose hands passes everything you have typed, clicked, swiped, streamed or saved. Naming it took one lesson; opening it takes the next ten chapters.' },
  { kind: 'para', text: 'Begin with the confession the standard textbooks themselves make: there is no completely adequate definition of an operating system, and the shortage is not sloppiness — it is a genuine boundary dispute about where one piece of software ends and the next begins. One simple viewpoint defines the operating system as everything a vendor ships when you order \u201cthe operating system,\u201d and the contents of that box vary absurdly: some systems occupy less than a megabyte and lack even a full-screen editor, while others demand gigabytes and arrive wrapped in a graphical world. The boundary is litigable, and it has been litigated: in 1998 the United States Department of Justice sued Microsoft essentially for packing too much functionality into its operating systems, arguing that a web browser had no business being part of the manager. Where the boundary sits decides what the manager is allowed to own, so this book will not shrug the question off — it will price it.' },
  { kind: 'para', text: 'The clean escape is to name both readings and choose one deliberately. Under the *narrow* reading, the operating system is **the kernel**: the one program running at all times on the computer, the resident spine of the machine. Under the *inclusive* reading, the operating system is everything that ships between the hardware and the user — kernel plus system programs (shells, compilers, utilities) plus, on modern phones, the middleware frameworks that hand application developers databases, multimedia and graphics for free. Both readings are legitimate; they answer different questions, and a professional switches between them without apology. This book prices the kernel. The kernel is the spine; the system programs are its court — distinguished, useful, even indispensable, but replaceable without rebuilding the machine, while the spine is not.' },
  { kind: 'callout', tone: 'definition', title: 'Two definitions, both honest', text: 'NARROW reading — \u201cthe operating system\u201d means the kernel: the one program running at all times. INCLUSIVE reading — \u201cthe operating system\u201d means everything between the hardware and the user: kernel + system programs + shells (+ middleware on mobile systems). This book writes \u201cthe operating system\u201d in the narrow sense and says \u201csystem programs\u201d explicitly when it means the court around the kernel. When an examination asks you to define an operating system, stating the kernel-first view and naming the dispute scores more than reciting either definition alone.' },
  { kind: 'para', text: 'A definition settles the boundary; it does not yet tell you what the thing is *for*. The tempting answer — \u201cthe operating system runs my programs\u201d — is subtly wrong, and the wrongness is instructive: the manager does not run your programs at all. The CPU runs them, and the manager is itself a program, competing for the very hardware it administers — a government that lives inside the country it governs, paying taxes like everyone else. What the manager actually does is arrange the world so that many programs can share one CPU, one memory and one set of devices without colliding, and it must do all this while running on that hardware itself. Every honest answer about the manager therefore arrives in two voices — the user\u2019s voice, asking for convenience, and the system\u2019s voice, asking for efficiency and control — and the next section takes those two voices in turn.' },
  { kind: 'terms', items: [
    { term: 'manager layer', def: 'The software layer that owns the machine\u2019s resources and rents them out to programs — the layer the computer-fundamentals course named (system software = operating system + utility programs + device drivers) and that this book takes apart.' },
    { term: 'kernel', def: 'The one program running at all times on the computer; the narrow reading of \u201coperating system\u201d and the spine of the machine.' },
    { term: 'system program', def: 'A program associated with the operating system but outside the kernel — shells, compilers, utilities such as rm; the kernel\u2019s court.' },
    { term: 'application program', def: 'Any program not associated with operating the system: browsers, spreadsheets, games, the software you write yourself.' },
    { term: 'middleware', def: 'The set of software frameworks, prominent in mobile operating systems, that sits between kernel and applications and hands developers extra services — databases, multimedia, graphics.' },
  ] },
  { kind: 'heading', text: 'Two Views: the Passenger, the Driver, and the Mechanic' },
  { kind: 'para', text: 'The user\u2019s view of the computer depends entirely on which computer the user is holding. If it is a laptop or a desktop — monitor, keyboard, mouse — the machine is designed for one user to monopolize its resources, and the operating system is designed mostly for ease of use: some attention to performance, some to security, and almost none to resource utilization, the question of how hardware and software resources are shared. That last neglect sounds strange until you meet the alternative; on a machine with one owner, nobody queues. The user experience is the product, and the manager\u2019s first job is to stay out of its way.' },
  { kind: 'para', text: 'Hold a phone instead and the posture shifts without the goal changing: the interface is a touch screen driven by pressing and swiping, often with voice recognition riding beside it, and the design still optimizes the individual user\u2019s convenience — battery life and responsiveness outrank any abstract fairness. Then there is the third computer, the one you never notice yourself holding: the embedded computer inside a car, a washer or a home appliance, which may offer nothing but a numeric keypad and a status light, or no interface at all. These machines, and their operating systems, are designed primarily to run without user intervention. One discipline, three postures — which is the first hint that \u201coperating system\u201d names a role, not a shape.' },
  { kind: 'para', text: 'From the computer\u2019s own point of view everything inverts, and the manager shows a harder face: the operating system as **resource allocator**. The machine owns CPU time, memory space, storage space and I/O devices; numerous and possibly conflicting requests arrive for all of them; the manager must decide how to allocate the resources among programs and users so that the computer operates efficiently and fairly. A second phrase sharpens the same face from the other side: the operating system is also a **control program**, managing the execution of user programs to prevent errors and improper use of the computer, and especially concerned with the operation and control of I/O devices. Allocator and controller are the system view\u2019s two hands — one divides the pie, the other rests on the emergency brake.' },
  { kind: 'para', text: 'The classical metaphor for the system view is government, and it deserves to be quoted precisely, because its point is austerity: an operating system is like a government in that it performs no useful function by itself — it simply provides an environment within which other programs can do useful work. And like a government it must budget. The honest arithmetic of processors says that adding CPUs raises expected throughput, but the speed-up with N processors is not N; it is less than N, because keeping the cooperating parts working correctly costs overhead, and the parts contend for shared resources. The commonest arrangement, symmetric multiprocessing (SMP), makes every CPU a peer that performs all tasks, operating-system functions and user processes alike. The manager of such a machine is a parliament, not a king — and even parliaments cannot print time.' },
  { kind: 'table', caption: 'The two goal censuses: what each audience demands of the manager', head: ['audience', 'the census'], rows: [
    ['the user\u2019s goals', 'convenient to use \u00b7 easy to learn \u00b7 reliable \u00b7 safe \u00b7 fast'],
    ['the system\u2019s own goals (its designers and maintainers)', 'easy to design, implement and maintain \u00b7 flexible \u00b7 reliable \u00b7 correct (error-free) \u00b7 efficient'],
  ] },
  { kind: 'para', text: 'These two censuses are the discipline\u2019s permanent tension, and neither list is wrong. Users want a system that is convenient to use, easy to learn, reliable, safe and fast; the developers who must design, create, maintain and operate it want one that is easy to design, implement and maintain, flexible, reliable, error-free and efficient. No entry in either list automatically serves the other — one more animation is the enemy of the scheduler, and one more abstraction layer is the enemy of latency — so every operating system ever shipped is a settlement of this dispute, priced differently for laptops, phones, cars and data centers. Memorize the censuses anyway: they are the scorecard for every design argument in the rest of this book, and examiners set them as distinguish questions precisely because the boundary between the two lists is real.' },
  { kind: 'callout', tone: 'warn', title: 'N CPUs do not buy N times the work', text: 'The vendor arithmetic — \u201ceight cores, eight times the throughput\u201d — is the classic overpromise, and it fails twice. First, coordination overhead: keeping N cooperating processors correctly working costs processor time itself. Second, contention: the processors share memory, the system bus and the caches, and queueing on shared things scales badly. The phrase to reach for in an examination is \u201cless than N times, due to overhead and contention for shared resources\u201d — and the peer architecture in which every CPU runs both operating-system functions and user processes is symmetric multiprocessing, SMP. Later chapters return to the scheduling consequences; the honesty is needed now.' },
  { kind: 'para', text: 'How Linux Works — the field guide this book keeps on the desk — opens with the friendliest version of the two-views idea, and it is worth borrowing with credit. A passenger in a car ignores the mounting bolts that hold the motor and the crews that built the road, needing only what the car does plus the door handle and the seat belt; that level of abstraction is enough, and it is the user view. A driver must break that abstraction into three — the car\u2019s size and capabilities, the controls, and the features of the road — because a rough ride might be the tires, the driving, or the surface; that is the system view, diagnosing by layers. This book adds the third figure in the car: the mechanic, who opens the hood, traces the rattle to one bolt, and refuses to blame the road until the car is exonerated. After this chapter you are the mechanic; the rest of the book is the hood.' },
  { kind: 'heading', text: 'The Three Illusions' },
  { kind: 'para', text: 'Here is the framing this book will defend for ten chapters, and the one idea to keep if you keep nothing else: an operating system is a manufacturer of illusions — a factory whose product is a reality more usable than the hardware\u2019s own. Every program you will ever run believes at least three things that are not true, and the beliefs are not bugs; they are the product, sold deliberately so that programs can be written at all. For each belief the manager builds one bridge of machinery to keep it solvent, and a later chapter of this book takes that bridge apart. Learn the three now and you hold the whole book\u2019s table of contents in miniature.' },
  { kind: 'para', text: 'The first illusion is **the exclusive machine**. Every program runs as though it alone owns the CPU — an unbroken procession of cycles, forever, with no rivals. The hardware truth is a handful of cores facing possibly hundreds of living programs — processes, in the vocabulary chapter 2 will formalize — and on a one-core machine only one process can actually use the CPU at any instant while all the others wait, paused mid-instruction-stream. The manager\u2019s bridge is multiplexing: dole the CPU out in small time slices, each slice long enough for real work yet short enough that no human perceives the switching, and save each interrupted program\u2019s complete state so it can resume exactly where it stopped, none the wiser. Chapters 2 (Processes and Threads) and 3 (CPU Scheduling) take this bridge apart: the saved state is the process, and the choosing policy is the scheduler.' },
  { kind: 'para', text: 'The second illusion is **endless memory**. Every process sees a huge, private address space — the range of memory locations it may refer to, its apparent machine — stretching as far as its addresses can reach. The truth is that RAM is small and shared: a few GiB on a laptop, every byte of it already spoken for, and the hardware underneath offers nothing but numbered physical locations with no sense of privacy. The bridge is virtual memory: the kernel, with help from the processor\u2019s memory-management hardware, translates each program\u2019s private addresses onto real, shared RAM, parks lesser-used pieces on disk, and fetches them back on demand — so that the sum of all the promises made to all the programs can vastly exceed the physical truth. Chapter 6 (Memory Management) dismantles this bridge, and Illustration 1, just below, prices how extravagant the promise can get.' },
  { kind: 'para', text: 'The third illusion is **durable named files**. Your programs read and write objects with names — report.txt, photo.jpg — objects that survive power-off, can be shared with other users, and can be protected from them. The hardware truth is that a disk is just blocks: numbered, uniform, mindless containers of bytes, with no names, no owners and no memory of yesterday. The bridge is the file system, a machinery of directories and metadata that maps names onto blocks, records which bytes belong to which name, and arranges for the mapping itself to survive the power cut. Chapter 7 (File Systems and I/O) takes this bridge apart — and by then the pattern will be unmistakable: every illusion is a mapping, and every mapping is a chapter.' },
  { kind: 'figure', caption: 'The three-illusion bridge panel: what each program believes (left), the bridge the manager builds to keep the belief solvent (center), and what the hardware actually delivers (right). Each bridge carries the badge of the chapter that dismantles it — chapters 2 and 3, chapter 6, chapter 7.', svg: os11aIllusionsSvg() },
  { kind: 'para', text: 'Read the panel left to right and you have the whole book in one figure: belief, bridge, truth, with each badge naming where the machinery gets disassembled. Two honest footnotes belong beside it. First, the bridges are not independent — the file system\u2019s bridge leans on the memory bridge\u2019s tricks, and the scheduler\u2019s time slices expire on the interrupt machinery this lesson ends with; the illusions are sold as a bundle. Second, the beliefs really are false, and the falseness is operationally visible: when the manager overcommits, the exclusive machine stutters and endless memory runs out to disk, and the user\u2019s complaint \u201cthe machine has become slow\u201d translates, in this book\u2019s vocabulary, to \u201cthe illusions are underfunded.\u201d A slow machine is an honest machine trying to keep too many promises at once.' },
]
