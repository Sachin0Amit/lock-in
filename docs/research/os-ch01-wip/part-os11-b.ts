import type { Block } from '../../../src/data/library/types'

/* =====================================================================
   Seat 1.1 · kit B — the four-layer sandwich + five-level ladder figure
   (self-contained: palette law, thin-line law, warm hexes only)
   ===================================================================== */
const os11bC = {
  green: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488',
  tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626',
  panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4',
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
  { kind: 'equation', latex: '1\\,\\text{KB} = 2^{10} = 1{,}024;\\quad 1\\,\\text{MB} = 2^{20} = 1{,}048{,}576;\\quad 1\\,\\text{GB} = 2^{30} = 1{,}073{,}741{,}824', note: 'The storage ladder, honest version: each rung is 1,024 \u00d7 the one below — 1,024 \u00b7 1,048,576 \u00b7 1,073,741,824 \u00b7 1,099,511,627,776 \u00b7 1,125,899,906,842,624 bytes from KB through MB, GB, TB to PB. Manufacturers round (\u201ca gigabyte is a billion bytes\u201d); the manager does not — which is why the honest prefixes KiB \u00b7 MiB \u00b7 GiB exist for 1,024-based counting.' },
  { kind: 'example', title: 'Illustration 1. Price a laptop\u2019s memory honestly', steps: [
    'Take the ladder: one gigabyte is the 2\u00b3\u2070 rung — exactly 1,073,741,824 bytes, on the honest 1,024-based count.',
    'So, 8 GiB of RAM = 8 \u00d7 1,073,741,824 = 8,589,934,592 bytes, which is 2\u00b3\u00b3 bytes, since 8 = 2\u00b3.',
    'Now, the belief: on a modern 64-bit machine the manager can promise a single program an address space of 2\u2074\u2076 bytes — about 7 \u00d7 10\u00b9\u00b3, roughly 70,368,744,177,664 bytes.',
    'Compare the exponents: 2\u2074\u2076 / 2\u00b3\u00b3 = 2\u00b9\u00b3 = 8,192 — the program believes it owns 8,192 times the RAM that physically exists.',
    'Check the rungs: 2\u2074\u2076 sits six powers of two above the TB rung (2\u2074\u2070) and four below the PB rung (2\u2075\u2070) — the promise is petabyte-scaled while the machine is gigabyte-scaled.',
    'Hence the endless-memory illusion in numbers: a promise 8,192 \u00d7 the truth, kept solvent by chapter 6\u2019s virtual memory.',
  ], answer: '8 GiB = 8,589,934,592 bytes (2\u00b3\u00b3) of truth versus a 2\u2074\u2076-byte promise — 2\u00b9\u00b3 = 8,192 times more belief than RAM' },
  { kind: 'callout', tone: 'insight', title: 'One manager, two products', text: 'The exam-sized version of this whole lesson: an operating system exists for convenience AND for efficiency — the user\u2019s census and the system\u2019s census — and the illusions are how it delivers both at once. The convenient reality above (a machine of your own, endless memory, permanent named files) is manufactured out of the efficient reality below (a few shared cores, scarce RAM, block-numbered disks). Convenience is what the user experiences; efficiency is what the hardware experiences; the operating system is the factory between them. When a later design decision seems perverse, ask which census it serves — the answer is nearly always both, in tension.' },
  { kind: 'heading', text: 'The Four-Layer Sandwich and the Five-Level Ladder' },
  { kind: 'para', text: 'With the illusions named, every piece of software on the machine can be given an address, and the classic address system is a four-layer sandwich. At the bottom sits the hardware — CPU, memory and I/O devices — the basic computing resources; this is layer 0, the machine Digital Logic Design wired and Computer Organization & Architecture owns. Immediately above it sits the operating system, which in the sandwich picture means the kernel: the one program running at all times, controlling the hardware and coordinating its use among the application programs and the users. Above the kernel sit the system programs, associated with the operating system but not part of it — the shells, the compilers, the utilities. On top sit the application programs — word processors, spreadsheets, web browsers, your own code — which define the ways the resources are used to solve users\u2019 problems.' },
  { kind: 'para', text: 'The sandwich is honest about hierarchy: each layer serves the layers above it and commands the layers below it, and the user sits on top of the stack — never inside it, never at layer 0. Follow one command to see the discipline. You type rm file.txt and press enter; the shell — the command interpreter, the system program that prints your prompt and takes your commands — reads the words and goes looking for a program named rm; it finds it, loads it, and runs it with file.txt as the argument; and the actual deletion, when rm commits it, is performed by the kernel on the hardware\u2019s behalf, because user programs are not permitted to touch the disks directly. One finger moved; four layers worked; and the only layer permitted anywhere near the disk\u2019s controls was the kernel.' },
  { kind: 'para', text: 'That \u201cnot permitted\u201d is the most important phrase in the sandwich, and it forces one more mark onto the picture: a door. Between the kernel and everything above it runs the system-call interface — the guarded door through which every request must pass, and the only passage there is. A program that wants a file read, a byte written, a process started, or the time of day must knock at this door with a system call; the kernel answers, performs the privileged work with the hardware, and hands the result back through the same door. The door exists because its two sides live under different law: kernel code may do anything, and user code may not — a distinction the hardware itself enforces, and which lesson 1.2 turns into a full census. The figure below draws the sandwich with the door marked, and then draws the same machine a second way.' },
  { kind: 'figure', caption: 'Two maps of one machine. Left: the four-layer sandwich, bottom-up hardware \u2192 kernel \u2192 system programs \u2192 application programs, with the guarded system-call door on the kernel boundary. Right: the five-level ladder — hardware \u2192 kernel \u2192 system calls \u2192 shell and system programs \u2192 user applications — which promotes the door to a level of its own. The user lives on top; layer 0 is never touched from above.', svg: os11bSandwichSvg() },
  { kind: 'para', text: 'The right-hand map is How Linux Works\u2019 ladder of abstraction, which cuts the same machine into five levels, bottom-up: hardware; kernel; system calls; shell — and the system programs; user applications. The ladder is the sandwich with one boundary promoted to a level: what the sandwich folds silently into the kernel\u2013system-programs border, the ladder names as the system-call level and draws as a floor in its own right. The ladder\u2019s honesty is the direction of traffic — every request flowing down from user applications or the shell toward the kernel must cross the system-call level, and every result flowing back up crosses it again. Linux gives that level a double life: it is at once a boundary (user programs stop here) and a vocabulary (the numbered list of things one may ask for). Lesson 1.2 owns both halves.' },
  { kind: 'para', text: 'It is worth pausing inside the kernel level, because the rest of this book lives there. How Linux Works compresses the kernel\u2019s charge sheet into four areas. Process management: deciding which processes are allowed to use the CPU — the exclusive-machine bridge. Memory management: tracking what memory is allocated, what is shared between processes, and what is free — the endless-memory bridge. Device drivers: operating the hardware on behalf of processes, because devices are reachable only from kernel mode — the hardware\u2019s inner circle, named properly in lesson 1.2. And system calls and support: the machinery of the door itself. Hold the four areas against the three illusions and notice the overlap — the first two areas are the first two bridges, and the third and fourth are the roadways the file-system bridge travels. The manager\u2019s job list and its product list are one list, read from opposite sides.' },
  { kind: 'callout', tone: 'historical', title: 'The door has a pedigree', text: 'MULTICS — the 1960s timesharing system whose dreams (and whose punning descendant UNIX) shaped nearly everything after it — generalized the layer idea into concentric rings of protection, with the most trusted code at the center. Today\u2019s x86 processors still carry that idea in silicon as four numbered protection rings, 0 through 3, though mainstream systems run on only two of them: ring 0 for the kernel and ring 3 for user programs. Lesson 1.2 picks the ring story up exactly here, and lesson 1.3 asks what actually lives inside ring 0. The point to carry forward: the boundary in the sandwich is not a convention — it is load-bearing hardware.' },
  { kind: 'example', title: 'Illustration 2. Walk one keystroke through all five levels', steps: [
    'Take the event: your finger presses the K key — at this instant nothing in the machine knows or cares except the hardware level.',
    'Hardware: the key press closes a switch; the keyboard\u2019s own tiny processor converts it to a code and raises an interrupt on the system bus — the hardware level tapping the kernel\u2019s shoulder, unannounced.',
    'Kernel: the CPU suspends its current work, uses the interrupt\u2019s number to index the interrupt vector, and lands in the kernel\u2019s keyboard handler — the kernel level, running because it was tapped.',
    'System calls: the handler deposits the character where the shell can receive it; the shell had asked for input through the system-call door, so the delivery completes a crossing of the system-call level.',
    'Shell: the shell — an ordinary user program, no more privileged than a text editor — now holds the K and decides to echo it; you have reached the shell and system programs level.',
    'Round trip: to echo, the shell must write to the screen, and the screen is hardware — so the request descends through the door again, through the kernel, out to the graphics hardware, and a K appears.',
    'Check the ledger: one keystroke, all five levels visited, the system-call level crossed at least twice, and not one moment in which a user program touched hardware directly.',
  ], answer: 'The K crosses hardware \u2192 kernel \u2192 system-call level \u2192 shell, then descends again to the screen — five levels, two door crossings, zero direct hardware touches by user code' },
  { kind: 'para', text: 'The walk\u2019s arithmetic deserves a second look, because it scales without mercy. One keystroke exercised all five levels; a busy machine performs that walk for every key, every packet, every audio buffer and every animation frame — and the census of services you are about to meet is precisely the traffic the door must survive. This is also why the kernel is described as event-driven rather than polling: it runs when tapped, by devices, by knocking programs, by timers, and the section after the census names the hardware reflex behind every tap. Nothing in the sandwich polls; everything knocks.' },
]
