import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 1.2 — System Calls: Kernel versus User — part a (of c)
// SVG kit for this part: the mode-transition diagram (Figure kit file a).
// House palette: the vivid warm figure law (no blue, no indigo).
// ---------------------------------------------------------------------------
const os12aInk = '#166534'
const os12aMid = '#65a30d'
const os12aTeal = '#0d9488'
const os12aTealInk = '#0f766e'
const os12aAmber = '#d97706'
const os12aOrange = '#ea580c'
const os12aRed = '#dc2626'
const os12aGreen = '#16a34a'
const os12aPanel = '#fef3c7'
const os12aPanel2 = '#ffedd5'
const os12aSep = '#fcd34d'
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

  { kind: 'para', text: 'Lesson 1.1 ended with a closed door. The operating system, we established there, is the manager layer: it owns the machine outright — every device, every block of memory, every tick of processor time — and it sells programs three illusions: the exclusive machine, endless memory, and durable named files. But that picture leaves an obvious question hanging. If the manager owns everything and an ordinary program owns nothing, how does the program ever get anything done? It cannot read a file, light a pixel, or even end its own existence without touching hardware that belongs to the manager. The answer is the subject of this whole lesson: the program asks. And asking is not a metaphor here — there is a literal instruction, a literal doorway in the processor, and a literal guard built into the hardware.' },

  { kind: 'para', text: 'Why not simply let programs touch the hardware directly? Because of the trust problem, and it has two faces. The first face is incompetence: in a system where many programs are alive at once — the multiprogramming arrangement that makes the exclusive-machine illusion possible — a single buggy program writing one wrong disk block could destroy another program’s file, and one stray pointer could scribble over a neighbour’s memory. The second face is malice: a program that can read the disk and the memory directly can read another user’s secrets, and no software lock would stop it, because the lock and the intruder would run the same instructions on the same hardware with the same reach. Protection enforced purely in software is protection by agreement, and agreements do not survive contact with bugs or with adversaries. If the operating system is to protect programs from one another and from themselves, the help has to come from below the software — from the hardware itself.' },

  { kind: 'para', text: 'The hardware answer is disarmingly small: give the processor a way to tell two situations apart — code executing on behalf of the operating system, and code executing on behalf of everybody else. With that single distinction wired into the CPU, the hardware can refuse what software could only forbid. When ordinary code reaches for a device register, the processor itself declines to execute the instruction. Two execution modes, one bit to tell them apart, a short list of instructions reserved to the trusted side: this is the entire foundation, and everything else in this lesson — traps, system-call numbers, the six categories, the shell — is machinery built on top of it.' },

  { kind: 'para', text: 'A note on where this sits in your library. The computer-fundamentals shelf already named this territory in its lesson on system software: system software is the operating system plus utility programs plus device drivers, and this book’s job is to take that manager apart. Computer Organization and Architecture owns the machine beneath — the instruction set, the registers, the memory hierarchy — and Digital Logic Design built the gates it all runs on. What none of those shelves does, and what we do here, is price the boundary itself: the exact line where trusted code ends and untrusted code begins, and the protocol by which the two sides talk. This lesson is that protocol.' },

  { kind: 'callout', tone: 'insight', title: 'The guard is made of hardware, not software', text: 'Any protection the operating system tries to enforce in software alone can be undone by a program with the same hardware access — the protector and the attacker would be peers. The mode bit works because it is not a variable a program can reach; it lives in the CPU, and only a trap or a return ever changes it. Every secure operating-system design begins from this one hardware gift.' },

  { kind: 'heading', text: 'Two Modes and the Mode Bit' },

  { kind: 'para', text: 'At the very least, a system that intends to protect itself needs two modes of operation. The first is user mode, where applications, libraries and every ordinary program run. The second is kernel mode, which the literature also calls supervisor mode, system mode, or privileged mode — learn all four names, because textbooks, examinations and real documentation use them interchangeably. To tell the two apart, a bit is added to the processor hardware: the mode bit. When the bit is 0, the processor is in kernel mode, executing on behalf of the operating system; when the bit is 1, the processor is in user mode, executing on behalf of a user program. One bit, two worlds — and the direction of authority is fixed: kernel code can do everything, and user code can do only what the kernel allows.' },

  { kind: 'para', text: 'The mode bit also has a life cycle worth memorising, because it tells you who is in charge at every moment of a machine’s uptime. At system boot, the hardware starts in kernel mode, bit at 0, so the first code to run is trusted by default — lesson 1.4 will watch that first code wake up, stage by stage. The operating system then loads and starts user applications, and before passing control to any of them it sets the mode bit to 1. Whenever a trap or an interrupt occurs, the hardware switches the bit back to 0, so the operating system always regains control in kernel mode. And the system always switches to user mode before handing the processor back to a user program. Control moves in a cycle: the kernel lends the machine out, and every event of significance returns it.' },

  { kind: 'table', caption: 'The mode bit’s two worlds: who runs where, and what the CPU permits on each side.', head: ['Mode bit', 'Name (all its names)', 'Who runs there', 'What the CPU allows'], rows: [
    ['0', 'kernel mode — also supervisor, system or privileged mode', 'the operating system kernel: the one program running at all times (lesson 1.1’s narrow definition)', 'every instruction, including the privileged families: I/O device control, timer management, interrupt management, halt, memory-mode switches'],
    ['1', 'user mode', 'applications, libraries, command interpreters — everything that is not the kernel', 'ordinary instructions only; a privileged attempt is refused and traps to the kernel'],
  ] },

  { kind: 'para', text: 'Inside kernel mode, the hardware designates a class of machine instructions as privileged instructions — instructions that could cause harm, and that therefore may run only when the mode bit is 0. The classic families are I/O device control, timer management, interrupt management, halt and restart, and the switches that reconfigure memory protection — including, crucially, the instruction that changes the mode bit itself. If a program attempts a privileged instruction while the bit is 1, the hardware does not execute it; the attempt is treated as illegal and traps to the operating system, exactly as any other fault would. Notice the shape of this arrangement: the hardware neither crashes nor silently ignores the request — it escalates. The refusal itself becomes an event the kernel can handle, which is why a protection violation ends in an orderly error message rather than a burned machine.' },

  { kind: 'para', text: 'How many modes should a processor offer? The x86 family answers with protection rings: four of them, numbered 0 through 3, where ring 0 is the most privileged and ring 3 the least. Mainstream operating systems use exactly two of the four: the kernel lives in ring 0 and everything else lives in ring 3. Rings 1 and 2 were designed for operating-system services of intermediate trust — code that needs more than a user program but less than the kernel — yet in practice they are rarely used. The mainstream verdict, in other words, is that one hard boundary is the sweet spot, and where a driver or a subsystem lives relative to that boundary is a policy decision each system makes for itself — a decision whose consequences lesson 1.3 will price when it surveys the kernel structures.' },

  { kind: 'para', text: 'Why do two levels suffice for mainstream systems? Because trust behaves as a threshold rather than a spectrum once you decide where the kernel’s job ends. Anything that must manipulate devices, the timer, or memory protection directly has to stand inside the trusted circle — there is no useful half-trusted instruction set for that work. Everything else — a compiler, a browser, a database, the shell you will meet at the end of this lesson — needs nothing more than ordinary arithmetic, ordinary memory access, and the ability to ask. Rings 1 and 2 would earn their keep only if a mainstream system parked a large population of services permanently in the middle, and the industry’s repeated answer has been to move services either fully into the kernel, for speed, or fully out to user programs, for safety. The middle stayed empty.' },

  { kind: 'callout', tone: 'historical', title: 'MULTICS and the rings that surrounded it', text: 'The ring idea is older than the processors that sell it. MULTICS — the large, ambitious multiuser system that generalised protection layers into many concentric rings — treated "how much do you trust this code?" as a number with many values, each ring able to call inward under strict rules. When protection rings were later wired into processor hardware, the designers built four; mainstream practice, as we just saw, uses only the innermost and the outermost. A clever generalisation can live on in hardware long after practice has settled on its simplest case.' },

  { kind: 'para', text: 'Modes do not stop at two in the wider world, and two honest footnotes belong here. Other processor architectures define additional modes of their own, so the count is a design decision, not a law of nature. And processors that support virtualization add a further mode for the virtual machine manager — the software that hosts whole operating systems as if they were programs. That mode sits deliberately between the two we know: it holds more privilege than a user program, so the VMM can create and manage virtual machines, but less than the kernel, so a guest operating system cannot reach the host’s real hardware. Chapter 9 cashes the idea in properly, when the manager itself gets managed.' },

  { kind: 'heading', text: 'Three Ways Across: the Trap Census' },

  { kind: 'para', text: 'A boundary is only useful if there is a controlled way across it, so here is the census that organises everything else in this lesson: there are exactly three ways the CPU crosses from user mode into kernel mode, and each one is a crossing the hardware supervises. The first is the system call — software asks. A program executes a special instruction, a generic trap instruction or a dedicated syscall instruction, that deliberately requests service from the kernel; this is the only crossing a program can choose to make. The second is the exception, or error trap — the program faults. An illegal instruction, a reach into memory outside the program’s address space, an attempted division that cannot complete: the hardware halts the program’s own execution and delivers it to the kernel for judgement. The third is the interrupt — hardware taps. A device controller finishes moving a block of data and signals the processor; the timer expires; the keyboard has a keystroke ready. None of these events asked the program’s permission, and none of them needed it.' },

  { kind: 'para', text: 'Lesson 1.1 met the interrupt machinery in detail, so one cross-reference suffices here: the processor dispatches these events through the interrupt vector, a table of routine addresses stored in low memory, indexed by a number that arrives with the event. On x86 processors, vector numbers 0 through 31 carry the exceptions and nonmaskable events — the machine’s own error conditions — while 32 through 255 carry the maskable device interrupts. The system call rides this same dispatch machinery: to the hardware, a system call is treated as a software interrupt, and control passes through the vector into the kernel with the mode bit set to 0. What distinguishes the three doors is not the plumbing but who chooses to open them — the program itself, the program’s own fault, or the hardware outside the program entirely.' },

  { kind: 'para', text: 'The exception door deserves one more look, because it is where protection violations arrive. When a user program attempts a privileged instruction or touches memory it does not own, the hardware traps to the operating system exactly as an interrupt would, through the same vector. The kernel examines the situation and, for a genuine program error, its response is usually abnormal termination — an error message, and sometimes a dump of the program’s memory written to a file, so that a programmer (or a debugger, a system program built for exactly this work) can perform a post-mortem. The same kernel code path handles a program that asks to abort itself. Errors, in other words, are not exceptions to the system’s design; they are routed through the same door as everything else, and the kernel gets to adjudicate every one.' },

  { kind: 'para', text: 'A word about words, because the terminology trips exam-takers every single year. In careful usage, an interrupt is asynchronous — it arrives from outside the instruction stream, from a device or a timer, and has no fixed relationship to whatever the program was executing. The system call and the error trap are the opposite: they are tied to the instruction stream, produced by the program’s own execution at a specific instruction. Casual usage blurs this — some texts call the system call a software interrupt, since the hardware dispatches it through the same vector machinery, and the word exception is variously used for faults alone or for every trap. When this book says trap, read it as the census defines it: a crossing of the boundary, of which there are three kinds. When an examination asks you to name the kinds, give the census answer — system call, exception, interrupt — not the etymology.' },

  { kind: 'para', text: 'Now assemble the full walk, which the mode-transition diagram below draws for the system-call door. A user process is executing, mode bit at 1, running ordinary instructions. To get something done, it calls a system call — in practice through a library wrapper, a piece of ordinary user-mode code that we will take apart in the live walk later in this lesson. The wrapper executes the trap instruction; the hardware saves the program’s state, flips the mode bit from 1 to 0, and transfers control through the vector into the kernel. The kernel examines the request — a number identifies which service is being asked for — and dispatches to the right routine. The routine runs with every instruction available, does the work, and then the kernel executes a return: the mode bit flips back to 1, the saved state is restored, and the program resumes at the instruction after the trap. Two crossings per favour — one in, one out — and the mode bit tells you which world you are standing in at every step of the story.' },

  { kind: 'figure', caption: 'The mode transition, full cycle: a user process executing in user mode (mode bit 1) traps into the kernel (bit 0), the kernel routine runs with every instruction available, and the return flips the bit back to 1. There is no third state and no side door — the boundary is crossed only by a trap and repaid only by a return.', svg: os12ModeTransitionSvg() },

  { kind: 'para', text: 'One last piece of hardware must be named before the boundary story is complete, because dual mode by itself has a hole. What if a program simply never asks — an infinite loop, a program that monopolises the processor and never calls a system call at all? The kernel would never regain control, and the sharing that lesson 1.1 promised would exist only as a memory. The fix is the timer: before handing the processor to a user program, the kernel sets a timer to interrupt after a specified period. The classic implementation is a fixed-rate clock plus a counter that the operating system loads; every tick decrements the counter, and when it reaches zero, an interrupt fires — through door number three. A ten-bit counter with a one-millisecond clock, for instance, gives the kernel a choice of intervals from 1 up to 1,024 milliseconds — the upper bound being $2^{10}$, the same power of two that lesson 1.1’s storage ladder uses to define a kilobyte. The arithmetic is not the point. The point is that the kernel’s control does not depend on any program’s goodwill.' },

  { kind: 'callout', tone: 'insight', title: 'Dual mode plus the timer: the honest pair', text: 'Dual mode means the kernel decides what untrusted code may do; the timer means the kernel decides how long untrusted code may run. Together they close both halves of the trust problem — the "what" and the "how long" — and everything in chapter 2 (Processes and Threads) and chapter 3 (CPU Scheduling) is built on this pair. When an examination asks why an infinite loop cannot capture the CPU forever, this pairing is the whole answer.' },

  { kind: 'para', text: 'Let us fix the census before moving on, because it is genuinely small and genuinely load-bearing. Two modes: user and kernel. One bit: 0 for kernel, 1 for user. A short list of privileged-instruction families — I/O device control, timer management, interrupt management, halt, memory-mode switches — that run only at 0. Three doors across the boundary: the system call, the exception, the interrupt. One dispatch mechanism: the vector and its numbered entries, with the timer guaranteeing the kernel always comes back. What we have not yet answered is how a program asks politely — what the asking looks like from the programming side, what the catalogue of favours contains, and what the numbers underneath the names mean. That is the next section’s work: the application programming interface, the system-call table it fronts, and the six categories of asking.' },
]
