import type { Block, Lesson } from '../../src/data/library/types'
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

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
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

