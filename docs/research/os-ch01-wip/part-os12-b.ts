import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 1.2 — System Calls: Kernel versus User — part b (of c)
// SVG kit for this part: the six-category honeycomb and the write() walk.
// House palette: the vivid warm figure law (no blue, no indigo).
// ---------------------------------------------------------------------------
const os12bInk = '#166534'
const os12bMid = '#65a30d'
const os12bTeal = '#0d9488'
const os12bTealInk = '#0f766e'
const os12bAmber = '#d97706'
const os12bOrange = '#ea580c'
const os12bRed = '#dc2626'
const os12bGreen = '#16a34a'
const os12bPanel = '#fef3c7'
const os12bPanel2 = '#ffedd5'
const os12bSep = '#fcd34d'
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

  { kind: 'para', text: 'Here is a small surprise: almost no programmer ever writes a trap instruction, and no examination wants you to either. Programmers code against an application programming interface — an API — which specifies the functions available to the application programmer, the parameters passed to each function, and the return values the programmer can expect. The three best-known APIs are the Windows API for Windows systems, the POSIX API for POSIX-based systems — which include virtually all versions of UNIX, Linux and macOS — and the Java API for programs that run on the Java virtual machine. For a C program on UNIX or Linux, the API is delivered through a library called libc, and it is libc’s job to stand between your code and the kernel’s door.' },

  { kind: 'para', text: 'The API and the system call are different things, and that distinction is the first honest lesson of systems programming. An API function names what the caller needs; the system call is the numbered favour the kernel actually performs. Behind the scenes, the functions that make up an API typically invoke the actual system calls on the programmer’s behalf — sometimes several calls for one API function, sometimes a near one-to-one match, since many POSIX and Windows API functions look almost identical to the native system calls beneath them. But the mapping is a design decision, never an identity. The Windows API function CreateProcess(), for example, is what a Windows programmer writes; the system call it invokes in the Windows kernel is NTCreateProcess(). The programmer writes the first name, and the kernel dispatches on the second. Portability is the payoff: a program designed against an API can be expected to compile and run on any system that supports the same API — which is exactly why a published standard for the interface exists at all.' },

  { kind: 'para', text: 'POSIX deserves its own paragraph, because its name appears on every syllabus that mentions system calls. POSIX is the IEEE 1003.1 standard family — a published, standardised API, not a set of system calls. The standard says what a function like read must do, what parameters it takes, and what it may return; it says nothing about trap instructions, syscall numbers or kernel routines, because those belong to each implementation. Linux, the various UNIX systems and macOS all implement the POSIX API, each in its own way underneath. The habit to build is to read a function name as a promise, not a mechanism: the read API takes a descriptor, a buffer and a count, and returns the number of bytes read — with two special values worth memorising, 0 for end of file and −1 for an error. That is the whole contract, and it is all the caller needs.' },

  { kind: 'para', text: 'The machinery that connects API to kernel is the run-time environment — the RTE — the full suite of software needed to execute applications written in a given programming language: compilers or interpreters, plus libraries and loaders. The RTE provides the system-call interface, the layer that intercepts calls to API functions and invokes the necessary system calls in the operating system. Its central bookkeeping device is the system-call table: a number is associated with each system call, and the interface maintains a table indexed by these numbers. When your program calls write, the interface looks up write’s number, places the number and the arguments where the kernel expects them, executes the trap, and hands you back the kernel’s answer as the function’s return value. The caller needs to know nothing about how the call is implemented — only what the API promises — and that ignorance is a feature, because it is what lets a kernel rewrite its internals without rewriting every program in the world.' },

  { kind: 'callout', tone: 'definition', title: 'API, system-call interface, kernel routine — three layers of one request', text: 'A request crosses three layers on its way to the hardware: the API function the programmer writes (POSIX read, the Windows ReadFile); the run-time environment’s system-call interface, which maps that name onto a number and a table entry; and the kernel routine the number dispatches to. The phrase "system call" can honestly mean any of the three — the number, the trap, or the routine. When an examination uses the phrase, work out which of the three it means before you answer.' },

  { kind: 'para', text: 'What can a program ask for? The census that organises every operating-system course — and the placement question the GATE paper loves — divides system calls into six categories: process control, file management, device management, information maintenance, communications, and protection. Each category owns a roster of operations, and the roster is the placement rule: a call belongs to the category whose resource it manipulates. Process control owns the program itself — end and abort, load and execute, get and set process attributes, wait and signal events, allocate and free memory. File management owns named byte sequences — create and delete files, open and close, read, write and reposition, get and set file attributes. Device management owns the hardware behind the files — request and release a device, attach and detach, get and set device attributes. Information maintenance owns the system’s own data — get and set the time or date, get and set system data. Communications owns the channels between programs — create and delete pipes and connections, get and set message attributes, send and receive messages. Protection owns the permission structure — get and set permissions, allow and deny user access. The table below fixes the census with a real x86-64 example in each cell.' },

  { kind: 'table', caption: 'The six-category census with one pinned x86-64 example each: the category names the resource manipulated.', head: ['Category', 'Its roster — what it owns', 'A pinned x86-64 example'], rows: [
    ['process control', 'end/abort · load/execute · get/set process attributes · wait/signal · allocate/free memory', 'execve = 59 — load and execute a new program'],
    ['file management', 'create/delete file · open/close · read/write/reposition · get/set file attributes', 'open = 2 — open a file, get a descriptor'],
    ['device management', 'request/release device · attach/detach · get/set device attributes', 'ioctl = 16 — the device-control catch-all'],
    ['information maintenance', 'get/set time or date · get/set system data', 'getpid = 39 — ask for your own process ID'],
    ['communications', 'create/delete pipe · get/set message attributes · send/receive message', 'pipe = 22 — create a one-way channel'],
    ['protection', 'get/set permissions · allow/deny user access', 'chmod = 90 — change a file’s permission bits'],
  ] },

  { kind: 'para', text: 'The honeycomb diagram below draws the same census as a shape, and the shape is the honest picture. The six categories are not layers — none sits above another — and they are not six doors. They are six kinds of errand through the one and only trap door, distinguished by what they touch: the program, the file, the device, the system’s data, the channel, the permission. Notice, too, what the diagram refuses to show: no syscall number encodes its category, because the numbers are just table positions, as the next section shows. Placement, therefore, is always a question about the roster — find what the call manipulates, and the category names itself.' },

  { kind: 'figure', caption: 'The six categories as a honeycomb around the one system-call interface: each cell holds its roster of operations and a pinned x86-64 example with its number — six flavours of asking, one trap door.', svg: os12CategoryHoneycombSvg() },

  { kind: 'example', title: 'Illustration 1. Place five calls in their categories', steps: [
    'Take the five calls and the one rule: a call belongs to the category whose resource it manipulates.',
    'So, ioctl = 16 commands devices — it is the catch-all for the request/release, attach/detach and device-attribute operations — and it lands in device management.',
    'Now, pipe = 22 creates a one-way channel between programs, which is the communications roster exactly.',
    'Check chmod = 90: it is given a file name, yes, but what it changes is the file’s permission bits — the protection roster.',
    'Likewise getpid = 39 asks the system for data about a process — the system’s own data, which is information maintenance.',
    'Hence execve = 59, which loads and executes a new program into the calling process, is process control — the roster’s load/execute line.',
  ], answer: 'ioctl → device management · pipe → communications · chmod → protection · getpid → information maintenance · execve → process control.' },

  { kind: 'para', text: 'Two of those placements deserve a warning, because their arguments mislead. chmod takes a file name; ioctl takes a file descriptor; yet neither lives in file management. The category census is indexed by what the call manipulates, not by the types of its arguments: chmod manipulates permission bits, which is protection, and ioctl manipulates the device behind its descriptor, which is device management. A file-management call, by contrast, moves the file’s own bytes or metadata — create, open, read, write, close. This is precisely the placement trap the GATE paper sets with ioctl and chmod, and now you can walk past it: read the roster, never the signature.' },

  { kind: 'heading', text: 'The Numbers and the Parameter Roads' },

  { kind: 'para', text: 'Beneath every API name sits a number, and the number is the real request. On x86-64 Linux, the kernel keeps a table — syscall_64.tbl in the kernel’s own source tree — that assigns each system call its position, and the trap carries that position to the kernel so the dispatcher knows which routine to run. This lesson pins thirteen of those numbers, enough to make every idea in the chapter concrete: read = 0, write = 1, open = 2, close = 3, mmap = 9, ioctl = 16, pipe = 22, getpid = 39, clone = 56, fork = 57, execve = 59, chmod = 90, and exit_group = 231. The table below gives each number its category and its job. Learn the file quartet cold — 0, 1, 2, 3 — and the pair of numbers that bookend a program’s life, fork at 57 and exit_group at 231; the rest can be looked up, but those six make the whole census feel like a place rather than a list.' },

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

  { kind: 'para', text: 'The numbers are not philosophy; they are rows in a file, and rows are added in the order history wrote them — which is why the census tells a story when you read it sideways. clone = 56 sits just below fork = 57 because clone came first on this architecture: Linux’s general child-creation primitive, with its fine-grained sharing options, arrived on the scene, and the familiar fork was later implemented on top of it, as a special case of clone. The file quartet — read = 0, write = 1, open = 2, close = 3 — occupies the very top of the table, a quiet monument to how common file work is: the first four favours ever numbered are the four you would write first. And exit_group = 231, far from its friends, is the ending every program actually takes: when main returns, the process exits through exit_group, not through any compiler magic. In the live walk below, we will watch that ending happen on a real trace.' },

  { kind: 'para', text: 'A number names the favour, but most favours need details — which file, which buffer, how many bytes, what permissions. The details are the call’s parameters, and operating systems pass them to the kernel by three roads, a census worth memorising together with its boundary condition. The first road is registers: the parameters are placed in processor registers before the trap, which is the simplest and fastest method. But registers are few, so when a call needs more parameters than the registers can hold, the second road applies — the block, or table, method: the parameters are written into a block in the process’s memory, and the address of that block is passed in a register, so the kernel can read the details out of memory after the trap. The third road is the stack: the parameters are pushed onto the stack by the program and popped off by the operating system. The block and stack roads share the property that matters most: neither limits the number or the length of parameters.' },

  { kind: 'para', text: 'Linux combines the first two roads with a clean rule, and the rule pins the boundary: five or fewer parameters, and they travel in registers; more than five, and the wrapper builds a parameter block in memory and passes the block’s address in one register. The rule is an engineering compromise worth being able to defend. Registers are the fastest road across the trap — no extra memory traffic, no indirection — so the common calls, which take a handful of arguments, get the fast road. The block road costs one indirection but scales without limit, so the rare complex call pays a little to keep the whole design honest. The stack road scales just as well, but it asks the kernel to understand each caller’s stack layout — a tighter coupling than a kernel wants with arbitrary programs — which is why Linux favours the block. The table below lines the three roads up.' },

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
    'Hence the kernel, once inside the trap, reads the block from the caller’s memory and finds all seven details waiting; the parameter count never limited the design.',
  ], answer: 'seven parameters → the block method: one register carries the block’s address, and the kernel reads the details from memory.' },

  { kind: 'formula', name: 'The register boundary', latex: '\\text{parameters} \\le 5 \\Rightarrow \\text{registers}; \\qquad \\text{parameters} > 5 \\Rightarrow \\text{block method}', note: 'Linux’s parameter rule from the three-road census: registers for five or fewer, a memory block whose address rides in one register for more than five.' },

  { kind: 'heading', text: 'The Live Walk and the Shell' },

  { kind: 'para', text: 'Everything so far has been machinery; now watch the machinery run. The smallest honest C program that does visible work makes exactly two system calls of its own: it writes a greeting, and it ends itself. The asking is one line — write(1, "hello\\n", 6) — followed by returning from main. We could have used printf, and most programs do, but printf is a convenience layer inside libc: it buffers your text in user-mode memory and decides for itself when a real write is worth trapping for. Using write directly keeps the census honest — one line of asking, one trap, one visible result. The three arguments are the whole request. The 1 names the file descriptor, and descriptor 1 is standard output, the stream your terminal reads. The "hello\\n" is the address in the program’s memory of six bytes — h, e, l, l, o and one newline. The 6 is the count. The algorithm block below walks the request from C statement to kernel and back.' },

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

  { kind: 'para', text: 'The write-walk diagram draws the same chain as numbered boxes, and it is worth reading against the algorithm line by line. Notice where each world’s work happens: the program and its wrapper live in the user band with the bit at 1, and everything from the dispatch onward lives in the kernel band with the bit at 0. The diagram’s most important feature is the crossing itself — two arrows pierce the boundary, one each way, and there is no third arrow. Programs never visit the kernel; they send requests through the door and stand outside for the answer. That is the whole relationship between your code and the manager layer that lesson 1.1 introduced.' },

  { kind: 'figure', caption: 'The write walk as a numbered chain: the C call and its libc wrapper run in user mode (bit 1); the trap crosses the boundary; the kernel dispatches on number 1, validates descriptor 1, walks to the device, moves the six bytes, and returns 6 with the bit back at 1.', svg: os12WriteWalkSvg() },

  { kind: 'para', text: 'The return value deserves its own paragraph, because it is the API’s answer to the request. write returns the number of bytes actually written, and the trace shows 6: every byte of the greeting landed. read returns the number of bytes read, with the two special values we pinned earlier — 0 for end of file, −1 for an error. When main returns 0, the C run-time library ends the program by calling exit, and the call that actually ends a process on Linux is exit_group, number 231, which terminates the whole process and never returns — there is nobody left to return to. That is why the trace of even this two-call program ends strangely, as the next paragraph shows.' },

  { kind: 'para', text: 'The microscope for all of this is strace, a Linux system program that lists each system call as a program executes it. Trace our two-call hello, and the program’s own logic prints as two lines: write(1, "hello\\n", 6) = 6, and then exit_group(0) = ?. Read each line the way you now can: the name of the call, its arguments in parentheses, an equals sign, and the kernel’s answer. The second line ends in a question mark for the reason the last paragraph gave — exit_group never returns, so there is no return value for anyone to observe, and the process that would have received it no longer exists. One line on a trace equals one full round trip through the trap door; that equivalence is the entire skill of reading traces, and Illustration 3 practises it on a slightly richer fragment.' },

  { kind: 'para', text: 'Now the honesty paragraph, because the first real strace a student runs is always a shock. Trace that same hello on a normal, dynamically linked Linux system and you will see far more than two lines: before main ever runs, there are opens, reads, mmaps and closes — open = 2, read = 0, mmap = 9, close = 3, the file quartet plus the memory mapper, all busily at work. Those calls belong to the dynamic loader, the run-time-environment component that finds the program’s shared libraries, maps them into memory, and hands a fully furnished process to main. They ride the loader’s account, not the program’s. The census of the program’s own work is still two — write and exit_group — and learning to tell the two accounts apart is the first thing a confused trace-reader needs to know.' },

  { kind: 'callout', tone: 'warn', title: 'Your first trace will look crowded', text: 'Do not panic at the crowd of lines before main: opens, reads, mmaps and closes from the dynamic loader are the loader’s system calls, made while it assembles your process. The program’s own census begins at the first line its logic caused. Count the program’s calls by what its code asked for — in this lesson’s hello, exactly two: write and exit_group.' },

  { kind: 'example', title: 'Illustration 3. Read the trace fragment', steps: [
    'Take the fragment — the last three lines of a trace: write(1, "hello\\n", 6) = 6, then close(3) = 0, then exit_group(0) = ?.',
    'Check the first line: the program wrote six bytes — h, e, l, l, o and the newline — to standard output, and the return 6 says all six landed.',
    'Now, the middle line: a close on descriptor 3 returned 0, which is success — some file the process had open is now closed.',
    'So, why is the descriptor numbered 3? Because 0, 1 and 2 are the standard trio — input, output, error — so the first open in this process received the lowest free number, 3, whether that open was the loader’s or the program’s own.',
    'Hence the last line: exit_group(0) means the program ended itself with status 0, success — and the = ? marks the one call that has no caller left to answer.',
  ], answer: 'the program printed a six-byte greeting, closed the first file it had opened (descriptor 3), and exited cleanly with status 0.' },
]
