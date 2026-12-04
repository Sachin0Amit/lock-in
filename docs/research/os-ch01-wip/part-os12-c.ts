import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 1.2 — System Calls: Kernel versus User — part c (of c)
// SVG kit for this part: the three solution figures — the strace-line
// anatomy, the ioctl category-placement strip, the mode-bit timeline.
// House palette: the vivid warm figure law (no blue, no indigo).
// ---------------------------------------------------------------------------
const os12cInk = '#166534'
const os12cMid = '#65a30d'
const os12cTeal = '#0d9488'
const os12cTealInk = '#0f766e'
const os12cAmber = '#d97706'
const os12cOrange = '#ea580c'
const os12cRed = '#dc2626'
const os12cGreen = '#16a34a'
const os12cPanel = '#fef3c7'
const os12cPanel2 = '#ffedd5'
const os12cSep = '#fcd34d'
const os12cFaint = '#5eead4'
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
  p.push('<polyline points="70,100 190,100 190,160 330,160 330,100 450,100 450,160 640,160" fill="none" stroke="#ea580c" stroke-width="2" stroke-linejoin="round"/>')
  p.push('<circle cx="640" cy="160" r="4.5" fill="#dc2626"/>')
  p.push(os12cTxt(130, 92, 'user code', 12, os12cInk))
  p.push(os12cTxt(260, 182, 'sys_write runs', 12, os12cInk))
  p.push(os12cTxt(390, 92, 'user code resumes', 12, os12cInk))
  p.push(os12cTxt(545, 182, 'exit_group · no return', 12, os12cInk))
  p.push(os12cLine(50, 200, 700, 200, os12cMid, 1.6))
  p.push('<polygon points="708,200 698,195.5 698,204.5" fill="#65a30d"/>')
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
  { kind: 'para', text: 'The last actor to demystify is the one you type at. When you log in to a Linux system and begin typing commands, the program reading your keystrokes is a command interpreter — and on systems that offer several interpreters to choose among, the interpreters are called shells. The census on UNIX and Linux systems: the Bourne-Again shell (bash), the C shell (csh), and the Korn shell (ksh), plus third-party shells and free user-written ones. Most shells provide similar functionality, and a user’s choice is mostly personal preference — the shell is furniture, not architecture. Chapter 8’s Linux practice pole returns to the shell as your lever into the system; what this lesson needs is the one fact that changes how you see it: the shell is an ordinary user program.' },

  { kind: 'para', text: 'Ordinary means exactly what this lesson has spent three sections building. The shell runs in user mode, mode bit at 1, with no instructions the kernel has not lent it. It is started the way any program is started, it makes its living through the same trap door as a spreadsheet or a game, and from the kernel’s point of view it holds no special status — the operating system does not distinguish user programs from system programs. What makes a shell feel special is its job description, and the description is small: get the next user-specified command and execute it. Everything we have built in this lesson — the door, the numbers, the categories, the parameter roads — is the machinery the shell uses to do that job, and nothing more.' },

  { kind: 'para', text: 'How does a command interpreter execute a command? Two designs exist, and they divide the operating-system world. In the first design, the interpreter itself contains the code for each command: a delete-file command jumps to a section of the interpreter’s own code, which sets up the parameters and makes the appropriate system calls. The cost is structural — every command’s implementing code lives in the interpreter, so the more commands the system offers, the bigger the interpreter grows. In the second design, the one UNIX chose, most commands are separate system programs: the interpreter does not understand the command at all. It merely uses the command name to identify a file to load into memory and execute. rm, the UNIX command to remove a file, is a program, not a paragraph of the shell — and the table below sets the two designs side by side.' },

  { kind: 'table', caption: 'Two designs for the command interpreter: where the command code lives, and what grows as commands are added.', head: ['Design', 'Where the command lives', 'What grows with the command set', 'UNIX’s choice'], rows: [
    ['built into the interpreter', 'inside the interpreter itself — a code section per command', 'the interpreter — its size follows its command set', 'not the main road'],
    ['separate system programs', 'in program files, found by name and executed with the arguments', 'the set of program files — the interpreter stays small', 'yes — the rm design'],
  ] },

  { kind: 'para', text: 'Walk rm file.txt through the machinery, naming what we now know. The shell reads the line and finds a command to run; it does not delete anything itself, because deleting a file is the rm program’s business, not the interpreter’s. Instead, the shell crosses the boundary to create a child process — fork, number 57, which on x86-64 Linux is built on clone, number 56 — and the child then replaces itself with the rm program — execve, number 59 — carrying file.txt along as an argument. The rm program, now running as the child in user mode, makes its own file-management calls through its own traps to delete the file, while the shell waits on the child from the process-control roster and then reads the next line. Creation and replacement — fork and exec — are the whole trick, and chapter 2 takes both apart down to the process states; here you need only the shape of it: the shell spawns, the child becomes the tool, and the tool does its own asking.' },

  { kind: 'para', text: 'The separate-program design carries one more gift, and it explains the entire UNIX ecosystem of small tools. If commands are program files, then a new command is a new file: anyone can write one, place it where the shell searches, and every shell on the system can run it — without the interpreter changing by a single byte. That is how the UNIX command set grew, not by revising the shell but by shipping programs. The same idea scales up into shell scripts — sequences of commands recorded in a file, interpreted by the command line itself — which turn the shell into a programmable environment rather than a vending machine. When chapter 8 hands you the shell as a lever into the system, this design decision is the fulcrum underneath it.' },

  { kind: 'para', text: 'So here is the lesson’s whole picture, in one paragraph you could write on an exam card. The CPU has two modes, told apart by one bit — 0 for kernel, 1 for user — and the instructions that touch the machine’s shared resources run only at 0. Every crossing between the worlds is a trap, and there are exactly three doors: the system call, the exception, the interrupt. Programs ask through APIs — POSIX is the IEEE 1003.1 standard family — and the run-time environment maps each API name onto a number in the kernel’s table. The favours come in six categories — process control, file management, device management, information maintenance, communications, protection — and their parameters travel by registers up to five, by memory block beyond. A hello is two traps — write = 1 and exit_group = 231 — and the shell that ran it is just another user program, forking and exec’ing the tools it names. Everything a program does to the world crosses the one door; the kernel is the only code that runs on the far side of it.' },

  { kind: 'para', text: 'One question remains, and it is the next lesson’s entire subject. The door is the same for every operating system — but what sits behind it? The kernel could be one vast program that services every request itself; a tower of strict layers, each using only the layers beneath it; a tiny core surrounded by user-space servers; a set of loadable modules linked at run time; or a hybrid of these. Those five answers — monolithic, layered, microkernel, modules, hybrid — are the structures census of lesson 1.3, and each is a different bet about where the manager’s code should live and what each bet costs. You now know exactly what the boundary protects and how the asking works; the next lesson asks what shape the protected thing should take. After that, lesson 1.4 boots a real Linux through the whole story, and the unit review stitches it together.' },

  { kind: 'callout', tone: 'exam', title: 'Where the examinations knock on this door', text: 'The UGC NET Computer Science and Applications Unit 5 basics line names this territory outright — "structure, operations and services, system calls, system boot" — and this chapter covers that line completely; this lesson is its system-calls core. GATE CSE section 8 asks two shapes of question from here: category placement (which of the six owns ioctl, or chmod — read the roster, never the arguments) and mode-transition facts (the bit’s values, who flips it and when, and why an infinite loop cannot hold the CPU once the timer is named). Practise until the walk of write(1, "hello\\n", 6) is something you can recite — both examinations have drawn from exactly this material.' },

  { kind: 'terms', items: [
    { term: 'dual mode', def: 'the hardware arrangement of at least two execution modes — user and kernel — distinguished by the mode bit, so the processor can tell operating-system code from user code.' },
    { term: 'mode bit', def: 'the CPU hardware bit that names the current mode: 0 = kernel (supervisor) mode, 1 = user mode; changed by the hardware on every trap and return, never by a user program.' },
    { term: 'privileged instruction', def: 'an instruction the hardware executes only in kernel mode — the families are I/O device control, timer management, interrupt management, halt, and memory-mode switches; an attempt at bit 1 traps to the kernel.' },
    { term: 'trap', def: 'a crossing from user mode into kernel mode under hardware supervision; the census counts three doors — the system call, the exception, the interrupt.' },
    { term: 'exception (error trap)', def: 'the fault door: an illegal instruction, a bad memory reference, or an attempted privileged instruction in user mode; usually ends in abnormal termination of the program.' },
    { term: 'system call', def: 'the software-requested trap: a numbered service request from a user program to the kernel, made through a trap or syscall instruction and dispatched by number.' },
    { term: 'application programming interface (API)', def: 'the published set of functions, parameters and return values a programmer codes against — POSIX (the IEEE 1003.1 standard family), the Windows API, the Java API.' },
    { term: 'run-time environment (RTE)', def: 'the full suite of software that executes applications in a given language — compilers or interpreters, libraries, loaders — and hosts the system-call interface.' },
    { term: 'system-call interface', def: 'the run-time layer that intercepts API function calls and invokes the necessary system calls, mapping each name onto a number and a table entry.' },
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
      explain: 'The pin is 0 = kernel mode, 1 = user mode. Option B simply swaps the two worlds — the classic slip. Option C confuses the bit with the x86 ring census: there are four rings, 0 through 3, the kernel lives in ring 0 and user code in ring 3, and the mode bit is a separate one-bit flag, not a ring number. Option D fails because a user program cannot write the mode bit at all — the instruction that switches modes is itself privileged, and attempting it in user mode traps. Option E fails because the meanings are fixed in hardware, not chosen per installation.',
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
      explain: 'The roster rule decides: a call belongs to the category whose resource it manipulates, and chmod manipulates the permission bits — get/set permissions, allow/deny user access — the protection roster. The tempting wrong homes: file management owns the file’s contents and metadata (create/delete, open/close, read/write/reposition), not its permissions; information maintenance owns time, date and system data; communications owns pipes and messages; device management owns request/release and attach/detach, which is ioctl’s home, not chmod’s. Read the roster, never the signature.',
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
      explain: 'Three roads exist: registers (simplest, and Linux’s road for five or fewer parameters), the block or table method (parameters written into a memory block, the block’s address carried in one register), and the stack method (pushed by the program, popped by the kernel). Seven exceeds five, so Linux’s rule sends it down the block road — option B. Option A is false: registers are few, and that scarcity is the whole reason the other roads exist. Option C invents a mechanism that does not exist. Option D names a real road but assigns it wrongly — the stack method is some systems’ preference, not Linux’s answer past five. Option E is false: the block road exists precisely so that no call is ever rejected for having too many parameters.',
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
      explain: 'The program’s own logic is exactly two asks: write (number 1) delivers the six-byte greeting, and exit_group (number 231) is the door every program ends through when main returns. Option A misreads ownership — these lines were caused by the program’s own code. Option B demotes exit_group wrongly: it is a genuine system call, the one the C run-time library makes to end the process, not cleanup noise. Options D and E mix accounts: the dynamic loader’s opens, reads, mmaps and closes before main ride the loader’s account, not the program’s — and the census counts the program’s own logic. The = ? on the last line marks the one call that has no caller left to answer.',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'A user program executes a raw I/O control instruction while the mode bit reads 1. Walk, step by step, what the hardware does, what the kernel does, and how the story ends.',
          solution: [
            'Take the state: the mode bit is 1, so the CPU is in user mode, and I/O device control is one of the privileged instruction families.',
            'So, the hardware does not execute the instruction — it treats the attempt as illegal and raises an error trap.',
            'Now, the trap is the second door of the census: the CPU saves state, flips the bit 1 → 0, and dispatches through the vector into the kernel.',
            'Check what the kernel finds: a protection violation — a program that attempted a forbidden operation — handled by the same code path as a requested abnormal termination.',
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
