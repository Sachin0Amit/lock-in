import type { Block } from '../../../src/data/library/types'

/* =====================================================================
   Seat 1.1 · kit C — services census panel + the three solution figures
   (self-contained: palette law, thin-line law, warm hexes only)
   ===================================================================== */
const os11cC = {
  green: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488',
  tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626',
  panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4',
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
  { kind: 'para', text: 'Definitions and illusions say what the manager is; a census says what it does, and the classical census — nine services in two halves — is the most examinable paragraph in this chapter. Six services face the user: they exist to be helpful to the people and programs who use the machine. Three services face the system: they exist not for the user\u2019s convenience but for the machine\u2019s own efficient operation. The split is worth memorizing before the items are, because examiners love the boundary as much as the list: 9 = 6 + 3, and which half a service belongs to is itself an answer.' },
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
  { kind: 'para', text: 'The census panel\u2019s first service is the one on your desk right now: the user interface, in one of three classical forms. A command-line interface (CLI) takes text commands typed in a specific format with specific options. A graphical user interface (GUI) is a window system with a pointing device to direct I/O, choose from menus and make selections, plus a keyboard for text. A touch-screen interface — the mobile form — lets users slide fingers and press on-screen buttons. Some systems provide two or all three at once; a desktop Linux machine routinely runs a GUI with terminal windows full of CLI inside it. The interface is where the convenience census is won or lost, and it is the only service whose absence you notice in the first second.' },
  { kind: 'para', text: 'Program execution is the second service, and the quietest — three verbs hiding three machineries. The system must be able to load a program into memory and run it, and the program must be able to end its execution, either normally or abnormally, indicating an error. Loading means finding the program\u2019s bytes on the disk, which is the file-system service working; running means granting memory and a share of the CPU, which is resource allocation working; ending normally means the exit status is collected and the memory reclaimed, while ending abnormally means the failure is trapped and contained without felling the machine — error detection working. No service in the census stands alone: they call one another, which is exactly why the manager is one program and not nine contractors.' },
  { kind: 'para', text: 'The third and fourth services carry your data. I/O operations exist because a running program may need to involve a file or a device, and — for reasons of efficiency and protection — users cannot control I/O devices directly, so the manager must provide the means. File-system manipulation is the named-object machinery layered on top: programs read and write files and directories, create and delete them by name, search for a given file, and list file information; systems with permissions management additionally allow or deny access based on file ownership. The pair\u2019s division of labor deserves one crisp sentence: the third service moves bytes, the fourth maintains names — courier service and address book, and both live behind the same door.' },
  { kind: 'para', text: 'The fifth service lets programs talk, because there are many circumstances in which one process must exchange information with another — on the same computer, or between processes on different machines tied together by a network. The census allows exactly two mechanisms. In shared memory, two or more processes read and write a common section of memory — fast, informal, but confined to one machine, like two cooks sharing one counter. In message passing, packets of information in predefined formats move between processes by way of the operating system itself — costlier per byte, but safe across machines, like the cooks passing sealed notes through a waiter who checks addresses. Which mechanism fits which problem is an engineering trade that later chapters will price; the census here fixes only the vocabulary, and both of its terms are examination staples.' },
  { kind: 'para', text: 'The sixth service is the night watchman. Error detection runs constantly, because errors occur in three places: in the CPU and memory hardware (a memory error, a power failure), in the I/O devices (a parity error on a disk, a connection failure on a network, a printer out of paper), and in the user programs themselves (an arithmetic overflow, an attempt to reach an illegal memory location). For each error the watchman has three possible actions, in ascending severity: return an error code and let the process cope; terminate the offending process and let everyone else continue; or halt the entire system because nothing else is safe. Choosing the action is a judgment call, and judgment calls are what illustrations are for.' },
  { kind: 'example', title: 'Illustration 3. Five failure reports, three possible actions', steps: [
    'Take the reports in the order a support queue would deliver them: a disk reports a parity error; a spreadsheet hits arithmetic overflow; a network connection fails mid-transfer; a process reaches into another process\u2019s memory; the power fails.',
    'Parity error on a disk: an I/O-device error — the drive read a block back and its check bits disagreed. Action: return an error code (or retry the read); the machine is healthy, one block flaked.',
    'Arithmetic overflow: a user-program error — the program demanded a number bigger than its format holds. Action: report to the offender with an error code it may catch; if it does not, the offender is terminated.',
    'Network connection failure: an I/O-device error of the connection kind. Action: return an error code to the process, which may retry — no halt, no termination.',
    'Illegal memory access: a user-program error of the dangerous kind — one program inside another\u2019s state. Action: terminate the offender; everyone else must be protected.',
    'Power failure: the CPU-and-memory hardware class — volatile memory is dying as we speak. Action: halt the system; there is nothing left to protect.',
  ], answer: 'Error code: disk parity, network failure, and overflow when handled; terminate: overflow unhandled and illegal access; halt: power failure' },
  { kind: 'para', text: 'The right-hand column of the census is shorter but harder-nosed, and none of its three services exists to please you. Resource allocation: when multiple processes run at once, resources must be assigned among them — CPU cycles, main memory and file storage get special allocation code, I/O devices get general request-and-release code, and the CPU question is hard enough that systems carry dedicated CPU-scheduling routines weighing CPU speed, the waiting processes, the number of cores and more. Logging: keep track of which programs used how much and what kinds of resources — for accounting, so users can be billed, or for accumulating usage statistics that help administrators reconfigure the machine. Protection and security: ensure that all access to system resources is controlled; make users authenticate themselves, usually with a password; defend external I/O devices, network adapters included, from invalid access attempts; and record connections so break-ins can be detected. The textbook\u2019s proverb deserves the last word: a chain is only as strong as its weakest link.' },
  { kind: 'callout', tone: 'exam', title: 'This census is a syllabus line', text: 'The GATE CSE syllabus (section S8) and the UGC NET computer-science syllabus (unit U5) both carry the line \u201cBasics of operating systems: structure, operations and services, system calls, system boot.\u201d The 6 + 3 census you just learned IS the \u201coperations and services\u201d clause of that line — lesson 1.2 supplies \u201csystem calls,\u201d lesson 1.3 supplies \u201cstructure,\u201d lesson 1.4 supplies \u201csystem boot,\u201d and the unit review 1.R wires them together. When an examination asks \u201cwhich of the following is an operating-system service,\u201d it is asking you to recite this census and respect its two halves; the classic distractors are things the manager enables but does not provide (a compiler, an application\u2019s undo stack) and hardware functions it rides but does not perform (caches, DMA).' },
  { kind: 'heading', text: 'The Manager\u2019s Reflex: Interrupts and DMA' },
  { kind: 'para', text: 'Everything in this lesson — the census, the illusions, the door — rides one hardware reflex that the manager did not build but cannot live without: the interrupt. Hardware may trigger an interrupt at any time by signalling the CPU across the system bus; the CPU stops what it is doing, saves just enough state, jumps to a fixed location where the servicing routine lives, and — when the routine returns — resumes the interrupted computation as though nothing happened. This is how a device controller taps the kernel\u2019s shoulder: the disk is ready, the network has a packet, the keyboard has a character. Without interrupts the manager would have to poll — ask every device in turn, forever, \u201canything yet?\u201d — and burn the very cycles it is paid to allocate. With interrupts the manager can be event-driven: silent until tapped, then exactly as busy as reality requires. Computer Organization & Architecture owns the electronics of the reflex; operating systems merely ride it, everywhere, always.' },
  { kind: 'para', text: 'Two refinements make the reflex industrial. First, dispatch must be fast, so the hardware keeps a table — the interrupt vector — of handler addresses indexed by the number a device sends with its request; on x86 machines the vector census splits cleanly, events 0\u201331 serving exceptions and nonmaskable error conditions, and events 32\u2013255 serving the maskable device interrupts the CPU may briefly ignore during critical work. Second, bulk data must not interrupt per byte: for small transfers, interrupt-driven I/O is fine, but for blocks it drowns the CPU — so direct memory access (DMA) hands the whole job to the device controller, which moves an entire block between the device and memory with no CPU intervention and raises exactly one interrupt per block, where byte-at-a-time I/O would have raised one interrupt per byte. While the controller works, the CPU is free to run anything else. That single sentence is the electronics behind multitasking, and behind the manager\u2019s calm.' },
  { kind: 'callout', tone: 'insight', title: 'When does the kernel ever run?', text: 'Students rarely ask this aloud, and the answer reframes everything above: the kernel runs between the cracks — when a device taps (an interrupt), when a program knocks (a system call), when a computation breaks (an exception), when a timer ends a time slice. The kernel is not a loop spinning forever at the bottom of the machine; it is a parliament of handlers that events summon. That is why the trap census — the three ways the CPU enters the kernel — opens lesson 1.2, and why the boot tour of lesson 1.4 is really the story of the machine\u2019s first taps. The manager\u2019s entire life is a response to being knocked on.' },
  { kind: 'para', text: 'So return to the opening question with the manager priced honestly. What is an operating system? It is the one program running at all times — the kernel — surrounded by its court of system programs, governing hardware it does not own on behalf of programs it did not write. It sells three illusions — the exclusive machine, endless memory, durable named files — and runs a nine-service census, six services for your convenience and three for the machine\u2019s efficiency; it rules through a door it guards, and it stays solvent on a reflex — the interrupt — that the hardware provides for free. None of this is magic; all of it is manufactured, inspectable machinery, and the rest of this book is the factory tour, one bridge per chapter. One question this lesson has deliberately dodged: if the manager owns everything and every program owns nothing, how does an ordinary program ask for anything — one file, one byte, one process? Through the door with the guard: the system call. Lesson 1.2 opens it.' },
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
