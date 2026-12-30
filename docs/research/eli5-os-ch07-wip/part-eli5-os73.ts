import type { Block, Lesson } from '../../src/data/library/types'
export const blocks73a: Block[] = [
  {
    kind: 'heading',
    text: 'The road down: how a write travels',
  },
  {
    kind: 'para',
    text: 'Here is a puzzle about mail. You can write a letter. You can fold it neatly. You can even give it a tidy address. But none of that moves it — somebody still has to carry it to the door. Lesson 7.2 ended the same way. It left every one of a file’s blocks neatly arranged on the platter — one run for the contiguous method, a chain of pointers for the linked method, one index block for the indexed method — with Lesson 7.1’s inode supplying the pointers that reach them. That arrangement is a map. It says where every block lives. It says nothing about how a block gets there. This lesson follows one write all the way down: from the application’s call, through the kernel’s caches and drivers, onto the device queue, and finally under the arm of the disk. Two questions organise everything we will meet. First, what does the write meet on the way down — and at which level is it allowed to stop? Second, when many requests wait together at the bottom, who decides the order in which the arm serves them? The first question is the write path. The second is disk scheduling. They meet at two places: the page cache above, the device queue below.',
  },
  {
    kind: 'para',
    text: 'Why do both questions matter? Because of speed — or the lack of it. The storage device is not a little slower than the processor. It is slower by a factor too big to hold in your head. We will price the factor exactly in the final section: roughly a quarter of a million, memory to disk. Picture carrying one cookie at a time across a very wide bridge. You would invent tricks. Keep a box of cookies on your side of the bridge, so nobody crosses for a single cookie. Save the crossings for later, and carry many cookies at once. Choose the best order for the trips. Every structure in this lesson is one of those tricks — the cache that intercepts the write, the write-back policy that delays it, the read-ahead that anticipates the read, the scheduler that orders the queue. The rule behind them all is the same. Never cross the chasm when you can avoid it. When you must cross, cross in the best order, carrying as much as possible per trip.',
  },
  {
    kind: 'para',
    text: 'This lesson also closes a circle. Two chapters ago, Lesson 6.2 built virtual memory — page tables, dirty bits, the pretend game of an address space far larger than physical memory — on a backing store we never inspected. This chapter owns that store. The meeting point is the **page cache**: the shelf where a frame of memory and a block of a file become the same object, where 6.2’s page tables and this chapter’s files shake hands. Hold one more thread as we descend. When the kernel delays a write to be fast, what happens if the power fails before the delay ends? That gap is the crash window, and it is the entire subject of Lesson 7.4. This lesson opens the window. The next one installs the glass.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The write path in one sentence',
    text: 'A write is a promise the cache makes instantly and the disk keeps eventually. In five-year-old words: you tell your friend you will bring the toy tomorrow — saying it takes a second, fetching it takes a night. Everything in this lesson is about how fast the promise can be made. Everything in Lesson 7.4 is about what must be true when the keeping is interrupted.',
  },
  {
    kind: 'heading',
    text: 'The I/O stack: the ladder the request walks down',
  },
  {
    kind: 'para',
    text: 'Start at the top, where you are. An application wants to save something, so it calls write — usually through a library wrapper — handing the kernel an open file handle, a pointer to the buffer holding the data, and the number of bytes to move. That is the entire request as the application sees it: direction, target, source, length. From there the request walks down a ladder of six levels, and at each level the operating system adds what the level below needs. The census, top to bottom, is worth memorising as a single line:',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'the application — the one who asks: it issues the read or the write;',
      'the system call — the kernel’s front door: parameters checked, the trap into kernel mode taken;',
      'the page cache — the intercept: most requests stop right here;',
      'the block and device drivers — they turn file requests into block requests and speak each device’s own dialect;',
      'the device controller — the little processor on the device’s side of the bus, told what to do through its registers;',
      'the device — the platter itself, where an arm must really travel.',
    ],
  },
  {
    kind: 'para',
    text: 'First, a word about the wires, because the last two levels sit at the two ends of them. A device attaches at a **port** — its own docking spot. When several devices share one set of wires under a rigidly defined message protocol, the shared wires are a **bus** — the one street every delivery must drive down. A typical machine has a fast system bus (PCIe, organised into lanes) connecting the processor-memory complex to the quick controllers, and a slower expansion bus for keyboards and serial ports; four disks may hang off one SAS controller in a daisy chain that behaves as a bus. Every byte must take that road. That is why the DMA story near the end of this section is a story about who is allowed to drive on it.',
  },
  {
    kind: 'para',
    text: 'The second level is the kernel’s front door — and its border checkpoint too. The system-call layer checks the papers: is the handle open, is the buffer address valid, is the count sane. Then it runs the trap instruction that switches the CPU into kernel mode; Lesson 6.2 met this mechanism as the software interrupt. Notice one small fact: a system call is given a relatively low interrupt priority — serving a device before its buffer overflows is more urgent than starting a request for an application. Everything below this line is privileged. I/O instructions are protected instructions. The controller’s registers — often mapped into the processor’s own address space — are guarded like any other kernel memory. A user process may not program a controller, full stop. If it could, any buggy or merely curious program could corrupt a disk. The ladder’s second level exists to make that impossible.',
  },
  {
    kind: 'para',
    text: 'The third level is the one this lesson is named for: the **page cache**, sitting in kernel memory, holding pages that are copies of file blocks — the computer’s school bag. It keeps your pages close, so you need not run to the store for every single one. On a read, if the wanted block is already there, the request is served on the spot and never descends further — reads are served from the cache on hits. On a write, the data lands here first, and the level below is told only later, at a moment of policy. How much later is the single biggest decision in the whole write path, and it gets its own section below. For now, fix the cache’s position on the ladder: above it the system-call layer, below it the drivers — and inside it, for a while, the only copy of your data the machine will admit to having.',
  },
  {
    kind: 'para',
    text: 'The fourth level splits into two helpers that work together. The generic block layer receives requests addressed to files and emits requests addressed to blocks — the translation that Lesson 7.2’s allocation methods made possible. The **device driver** is the kernel’s expert on one particular piece of hardware: it knows the controller’s command language, its queue depths, its bad-sector manners. Each device owns a wait queue — a line, like children waiting for one slide. And a device-status table tracks every device’s state — idle, busy, malfunctioning — together with the requests pending against it. Notice what this means: by the time a request reaches level four, it has joined a crowd. Which member of the crowd goes first is a decision, not an accident. That decision is disk scheduling, the subject of this lesson’s second half.',
  },
  {
    kind: 'para',
    text: 'The fifth level is the **device controller**: a processor in its own right, with microcode and private memory, sitting across the bus. The disk’s own controller board does its own prefetching, buffering and bad-sector remapping — a small operating system of its own. The host converses with it through four registers: data-in, which the host reads; data-out, which the host writes; status, in which the controller reports busy, ready or error; and control, through which the host starts commands. The classical handshake reads like a dance with very strict steps. The host waits for the busy bit to clear. It writes a byte into data-out and sets the command-ready bit. The controller notices, sets busy, moves the byte, then clears command-ready and busy again. If the host simply spins in a loop reading the status register, that is **polling** — three instruction cycles per check. That is cheap when the device answers quickly. It is ruinous when the device is a disk that takes milliseconds per request while useful work waits.',
  },
  {
    kind: 'para',
    text: 'Which is why completion is announced, not awaited. The processor has an **interrupt**-request line, sensed between instructions; when a controller asserts it, the CPU saves state, jumps through the interrupt vector — a table of handler addresses, like a phone list of who to call — to the handler for that device, and later resumes exactly where it left off. Priorities matter: high-priority interrupts can preempt low ones. Kernels commonly split the work in two. The urgent part — record the status, clear the device, start the next pending I/O — runs immediately. The merely necessary part — copy the data out to the waiting process, wake it — runs later at lower priority. Lesson 6.2’s page fault is this same machinery in different clothes: the fault suspends the process, the handler schedules the page-in, and a second process runs while the device works. An I/O completion is the mirror image — the interrupt carries the news that the wait is over, and the waiter goes back on the ready queue. This happens constantly: a quiet desktop counts tens of thousands of interrupts in ten seconds, and a loaded server counts hundreds of thousands per second.',
  },
  {
    kind: 'figure',
    caption:
      'The I/O stack as a ladder: an application’s write walks down through the system-call layer, the page cache and the block/device drivers, to the device controller and the device itself. The completion interrupt (amber) climbs back up. The dashed DMA bypass carries the block between memory and the controller without the CPU — one interrupt at the end.',
    svg: os73IoStackSvg(),
  },
  {
    kind: 'para',
    text: 'One more actor completes the stack. For a device that moves whole blocks, feeding the controller one byte per register write would burn a general-purpose CPU on courier duty — that is **programmed I/O**, and on a disk it is precisely as wasteful as it sounds. Picture the fastest runner in the school sent to carry one sheet of paper at a time, all day long. The cure is **DMA (direct memory access)**. The driver writes a small command block into memory — a pointer to the source, a pointer to the destination, a count of bytes — and hands the DMA controller that block’s address. From then on the DMA controller runs the memory bus itself, seizing bus cycles one at a time (stealing them, in the honest phrase — the CPU keeps executing as long as its working set sits in its caches, merely finding the bus occasionally occupied). It moves the entire block without the CPU’s help. And when the last byte has crossed, it raises exactly one interrupt.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The DMA honesty',
    text: 'The controller moves the block without the CPU, then interrupts once. In five-year-old words: you hire a loader for the heavy boxes. You only tell him what goes where — he does all the carrying, and he knocks once on the door when the truck is empty. One knock per job, not one knock per box. Not one interrupt per byte, not a polling loop, not the application’s problem — the CPU’s entire involvement in a block transfer is a setup, a few stolen bus cycles, and a single wake-up call at the end.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'port / bus',
        def: 'the docking spot where a device attaches, and the shared set of wires (under a rigid message protocol) that several devices may share — the one road every byte must take.',
      },
      {
        term: 'device controller',
        def: 'the electronics that operate a port, a bus or a device; the disk’s controller is the little processor on the drive’s own board, told what to do through its registers.',
      },
      {
        term: 'device driver',
        def: 'the kernel module that knows one device’s dialect: it takes generic block requests and speaks the commands that device’s controller understands.',
      },
      {
        term: 'polling',
        def: 'busy-waiting on the controller’s status register — each check is cheap, but it ruins you when the device is slow and other work waits.',
      },
      {
        term: 'interrupt',
        def: 'the hardware door-knock: the mechanism by which a controller announces an event. The CPU senses the request line between instructions, saves state, and dispatches through the interrupt vector.',
      },
      {
        term: 'programmed I/O',
        def: 'the do-it-yourself way: the CPU itself carries the data through the controller’s registers, a byte or a word at a time.',
      },
      {
        term: 'DMA (direct memory access)',
        def: 'the offload: a DMA controller moves a whole block between memory and the controller across the bus, cycle-stealing from the CPU, and raises one single interrupt at the end.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The write path: where a write is allowed to stop',
  },
  {
    kind: 'para',
    text: 'Now follow one write down the ladder, and watch where it is allowed to stop. The census is short enough to memorise. A write lands in the page cache first. The target page is updated and marked **dirty**: changed in memory, owed to the disk — like a promise note pinned to the page. Reads are served from the cache on hits. The trip down to the platter is then a policy choice with two honest poles. **Write-through** pushes through to disk at each write: the call does not return success until the block is durable on the platter. **Write-back** flushes lazily: the call returns the moment the page is dirty in the cache, and the real transfer happens later — seconds later, perhaps, batched with its neighbours, at a moment of the kernel’s choosing.',
  },
  {
    kind: 'para',
    text: 'Write-through is the safe pole. A write that is acknowledged is already a durable write — a promise already kept — and its failure modes are boring in the best way. Databases buy this on purpose: the open call carries a flag asking for synchronous writes, because a database’s atomic transactions need data to reach stable storage in a demanded order — a demand whose full story is Lesson 7.4’s. But safe and slow travel together here. Every write pays the chasm in full — the seek, the rotation, the transfer — while the application waits. A workload that writes a hundred small records in a row buys a hundred round trips to the slowest component in the machine. One trip per record, with the CPU idling between them.',
  },
  {
    kind: 'para',
    text: 'The dirty mark itself is an old friend in new clothes. Lesson 6.2’s page-table entries carry a dirty bit meaning exactly this — the page has changed in memory and the backing store’s copy is stale. Lesson 7.1’s inode carries the timestamps and the block pointers — the metadata any eventual flush must respect. And when the page cache unifies with virtual memory, as it does on Linux, Solaris and Windows, the same physical frame plays all the roles at once — a file’s block, a process’s page, a cache entry — with one dirty bit telling the truth for all of them. That unification is close ahead. First comes the lazy pole of the policy, and the window it opens.',
  },
]

// ==================== seat 73 — part-os73-b.ts ====================

/* ------------------------------------------------------------------ */
/* SVG builders — seat 7.3 part b (all used in this file)              */
/* ------------------------------------------------------------------ */

function os73WriteBackPanelSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const box = (x: number, y: number, w: number, fill: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="32" rx="6" fill="${fill}" stroke="#2563eb" stroke-width="1.5"/>`
  const label = (x: number, y: number, t: string) =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="#1e293b" font-size="11">${t}</text>`
  return `<svg viewBox="0 0 680 300" role="img" aria-label="Two panels contrast write-through and write-back for one write call: write-through passes through the page cache to the platter and returns only after the disk confirms; write-back marks the page dirty, returns immediately, and a lazy flush reaches the platter later — the gap between return and flush is the crash window that lesson 7.4’s journal closes." ${font}>
<text x="340" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">one write, two policies — the moment of return is the whole difference</text>
<rect x="16" y="36" width="316" height="226" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="174" y="56" text-anchor="middle" fill="#1e293b" font-size="13" font-weight="700">write-through — safe, slow</text>
${box(94, 70, 160, '#e2e8f0')}
${label(174, 90, 'the write() call')}
${box(94, 118, 160, '#e2e8f0')}
${label(174, 138, 'page cache — passes through')}
${box(94, 166, 160, '#e2e8f0')}
${label(174, 186, 'the platter — confirmed')}
<line x1="174" y1="104" x2="174" y2="112" stroke="#7c3aed" stroke-width="2"/>
${head(174, 114, 0, 1, '#7c3aed')}
<line x1="174" y1="152" x2="174" y2="160" stroke="#7c3aed" stroke-width="2"/>
${head(174, 162, 0, 1, '#7c3aed')}
<polyline points="258,182 292,182 292,86 264,86" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="5,4"/>
${head(258, 86, -1, 0, '#059669')}
<text x="174" y="232" text-anchor="middle" fill="#64748b" font-size="10.5">the call returns only after the platter confirms</text>
<text x="174" y="246" text-anchor="middle" fill="#64748b" font-size="10.5">— every write pays the chasm, every time</text>
<rect x="348" y="36" width="316" height="226" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="506" y="56" text-anchor="middle" fill="#1e293b" font-size="13" font-weight="700">write-back — lazy, fast, honest risk</text>
${box(426, 70, 160, '#e2e8f0')}
${label(506, 90, 'the write() call')}
${box(426, 118, 160, '#e2e8f0')}
${label(506, 138, 'page cache — marked dirty')}
<circle cx="586" cy="118" r="9" fill="#7c3aed"/>
<text x="586" y="122" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">D</text>
${box(426, 166, 150, '#e2e8f0')}
${label(501, 186, 'the platter — eventually')}
<line x1="506" y1="104" x2="506" y2="112" stroke="#7c3aed" stroke-width="2"/>
${head(506, 114, 0, 1, '#7c3aed')}
<line x1="506" y1="152" x2="506" y2="160" stroke="#d97706" stroke-width="2" stroke-dasharray="4,3"/>
${head(506, 162, 0, 1, '#d97706')}
<text x="432" y="161" fill="#d97706" font-size="9">lazy flush</text>
<polyline points="422,134 398,134 398,86 414,86" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="5,4"/>
${head(420, 86, 1, 0, '#059669')}
<line x1="636" y1="138" x2="636" y2="180" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
${head(636, 136, 0, -1, '#dc2626')}
${head(636, 182, 0, 1, '#dc2626')}
<text x="628" y="156" text-anchor="end" fill="#dc2626" font-size="10.5" font-weight="700">the crash</text>
<text x="628" y="170" text-anchor="end" fill="#dc2626" font-size="10.5" font-weight="700">window</text>
<text x="506" y="232" text-anchor="middle" fill="#dc2626" font-size="10.5">a crash inside the window loses the dirty write</text>
<text x="506" y="246" text-anchor="middle" fill="#dc2626" font-size="10.5">— lesson 7.4’s journal closes it</text>
<text x="340" y="282" text-anchor="middle" fill="#334155" font-size="10">solid orange = the write descends · dashed teal = the call returns · dashed amber = the lazy flush · red = the crash window</text>
</svg>`
}

function os73StarvationWitnessSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const cx = (c: number) => 60 + 5.6 * c
  const cyls = [0, 9, 12, 34, 40, 58, 78, 90, 99]
  const reqs = [9, 12, 34, 58, 78]
  const ticks = cyls
    .map((c) => `<line x1="${cx(c).toFixed(1)}" y1="47" x2="${cx(c).toFixed(1)}" y2="57" stroke="#334155" stroke-width="1.2"/>`)
    .join('')
  const dots = reqs.map((c) => `<circle cx="${cx(c).toFixed(1)}" cy="52" r="3.5" fill="#d97706"/>`).join('')
  const nums = cyls
    .map((c) => `<text x="${cx(c).toFixed(1)}" y="70" text-anchor="middle" fill="#334155" font-size="10">${c}</text>`)
    .join('')
  const rows = [
    ['1', 'cylinder 34', '6', '56 away', '#1e293b'],
    ['2', 'cylinder 12', '22', '78 away', '#1e293b'],
    ['3', 'cylinder 9', '3', '81 away — the peak', '#dc2626'],
    ['4', 'cylinder 58', '49', '32 away', '#1e293b'],
    ['5', 'cylinder 78', '20', '12 away', '#1e293b'],
    ['6', 'cylinder 90', '12', 'served — the queue is empty', '#2563eb'],
  ]
  const seps = [106, 130, 156, 182, 208, 234, 260]
    .map((y) => `<line x1="70" y1="${y}" x2="610" y2="${y}" stroke="#94a3b8" stroke-width="1"/>`)
    .join('')
  const table = rows
    .map(
      (r, i) =>
        `<text x="90" y="${124 + 26 * i}" fill="#1e293b" font-size="11">${r[0]}</text>` +
        `<text x="170" y="${124 + 26 * i}" fill="#1e293b" font-size="11">${r[1]}</text>` +
        `<text x="330" y="${124 + 26 * i}" fill="#d97706" font-size="11" font-weight="700">${r[2]}</text>` +
        `<text x="430" y="${124 + 26 * i}" fill="${r[4]}" font-size="11"${r[4] === '#1e293b' ? '' : ' font-weight="700"'}>${r[3]}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 680 308" role="img" aria-label="The starvation witness: on the pinned queue with head at 40, SSTF’s greedy picks are 34, 12, 9, 58, 78 and finally 90 — although 90 arrived fourth of six. Its distance from the head grows from 50 to 56, 78 and 81 cylinders before shrinking to 32 and 12; under a sustained stream of nearer requests it would never be served." ${font}>
<text x="340" y="20" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the starvation witness — request 90 arrived fourth; SSTF serves it sixth</text>
<line x1="60" y1="52" x2="615" y2="52" stroke="#334155" stroke-width="1.5"/>
${ticks}
${dots}
<circle cx="${cx(90).toFixed(1)}" cy="52" r="4.5" fill="#dc2626"/>
<polygon points="284,46.5 289.5,52 284,57.5 278.5,52" fill="#059669"/>
${nums}
<text x="${cx(90).toFixed(1)}" y="38" text-anchor="middle" fill="#dc2626" font-size="10" font-weight="700">90 — arrived 4th</text>
<text x="90" y="98" fill="#1e293b" font-size="11" font-weight="700">pick</text>
<text x="170" y="98" fill="#1e293b" font-size="11" font-weight="700">chosen (nearest)</text>
<text x="330" y="98" fill="#1e293b" font-size="11" font-weight="700">walked</text>
<text x="430" y="98" fill="#1e293b" font-size="11" font-weight="700">where 90 sits now</text>
${seps}
${table}
<text x="340" y="284" text-anchor="middle" fill="#dc2626" font-size="10.5">90 starts 50 cylinders away and drifts out to 81 while nearer requests keep winning the greed</text>
<text x="340" y="298" text-anchor="middle" fill="#dc2626" font-size="10.5">under a sustained middle-band stream the queue never drains — 90 is never served: starvation</text>
</svg>`
}

function os73FourSchedulersSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const X = (c: number) => 70 + 5.4 * c
  const gridC = [9, 12, 34, 58, 78, 90]
  const grid = gridC
    .map((c) => `<line x1="${X(c).toFixed(1)}" y1="90" x2="${X(c).toFixed(1)}" y2="528" stroke="#94a3b8" stroke-width="0.75" stroke-dasharray="1,6"/>`)
    .join('')
  const rulerC = [0, 9, 12, 34, 40, 58, 78, 90, 99]
  const ticks = rulerC
    .map((c) => `<line x1="${X(c).toFixed(1)}" y1="44" x2="${X(c).toFixed(1)}" y2="52" stroke="#334155" stroke-width="1.2"/>`)
    .join('')
  const nums = rulerC
    .map((c) => `<text x="${X(c).toFixed(1)}" y="64" text-anchor="middle" fill="#334155" font-size="10">${c}</text>`)
    .join('')
  const dots = [9, 12, 34, 58, 78, 90]
    .map((c) => `<circle cx="${X(c).toFixed(1)}" cy="48" r="3.5" fill="#d97706"/>`)
    .join('')
  const seps = [96, 204, 312, 420]
    .map((y) => `<line x1="36" y1="${y}" x2="644" y2="${y}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,4"/>`)
    .join('')
  const diamond = (y: number) => `<polygon points="286,${y - 5} 291,${y} 286,${y + 5} 281,${y}" fill="#059669"/>`
  const badge = (x: number, y: number, n: number, fill: string) =>
    `<circle cx="${x.toFixed(1)}" cy="${y}" r="7.5" fill="${fill}"/>` +
    `<text x="${x.toFixed(1)}" y="${y + 3.5}" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">${n}</text>`
  const walk = (top: number, seq: number[], color: string, dashedWrap: boolean): string => {
    const Y = (i: number) => top + 96 - 11 * i
    const pts = seq.map((c, i) => [X(c), Y(i)] as [number, number])
    const start = `<line x1="${pts[0][0].toFixed(1)}" y1="${Y(0)}" x2="${pts[1][0].toFixed(1)}" y2="${Y(1)}" stroke="${color}" stroke-width="2"/>`
    let body = ''
    for (let i = 1; i < pts.length - 1; i++) {
      const dash = dashedWrap && (seq[i] === 90) ? ' stroke-dasharray="6,4"' : ''
      body += `<line x1="${pts[i][0].toFixed(1)}" y1="${pts[i][1]}" x2="${pts[i + 1][0].toFixed(1)}" y2="${pts[i + 1][1]}" stroke="${color}" stroke-width="2"${dash}/>`
    }
    const badges = seq
      .slice(1)
      .map((c, j) => badge(X(c), Y(j + 1), j + 1, color))
      .join('')
    return (
      diamond(Y(0)) + start + body + badges +
      `<line x1="70" y1="${top + 103}" x2="605" y2="${top + 103}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,4"/>`
    )
  }
  const lanes = [
    { top: 100, color: '#7c3aed', seq: [40, 12, 78, 9, 90, 34, 58], title: 'FCFS — the arrival order: 12 · 78 · 9 · 90 · 34 · 58', total: 'total 324' },
    { top: 208, color: '#d97706', seq: [40, 34, 12, 9, 58, 78, 90], title: 'SSTF — greed picks the nearest: 34 · 12 · 9 · 58 · 78 · 90', total: 'total 112' },
    { top: 316, color: '#2563eb', seq: [40, 58, 78, 90, 34, 12, 9], title: 'SCAN (up) — the elevator: up 58 · 78 · 90, down 34 · 12 · 9', total: 'total 131' },
    { top: 424, color: '#059669', seq: [40, 58, 78, 90, 9, 12, 34], title: 'C-SCAN — one-way: up 58 · 78 · 90, wrap to 0, up 9 · 12 · 34', total: 'total 84 charged' },
  ]
  const laneArt = lanes
    .map(
      (l) =>
        `<text x="70" y="${l.top + 16}" fill="#1e293b" font-size="11">${l.title}</text>` +
        `<text x="604" y="${l.top + 16}" text-anchor="end" fill="${l.color}" font-size="12.5" font-weight="700">${l.total}</text>` +
        walk(l.top, l.seq, l.color, l === lanes[3])
    )
    .join('')
  return `<svg viewBox="0 0 680 548" role="img" aria-label="Four disk-scheduling walks on one cylinder axis from 0 to 99: head starts at cylinder 40 with requests 12, 78, 9, 90, 34 and 58. FCFS follows arrival order for 324 cylinders; SSTF picks 34, 12, 9, 58, 78, 90 for 112; SCAN sweeps up through 58, 78, 90 then down through 34, 12, 9 for 131; C-SCAN sweeps up to 90, wraps to 0, and rises through 9, 12, 34 for 84 charged cylinders." ${font}>
<text x="340" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">one queue, four walks — head at 40 · requests arrive 12, 78, 9, 90, 34, 58</text>
<line x1="70" y1="48" x2="605" y2="48" stroke="#334155" stroke-width="1.5"/>
${ticks}
${dots}
<polygon points="286,42.5 291.5,48 286,53.5 280.5,48" fill="#059669"/>
${nums}
<text x="286" y="36" text-anchor="middle" fill="#059669" font-size="10" font-weight="700">head at 40</text>
<text x="340" y="80" text-anchor="middle" fill="#334155" font-size="10">amber dots = the six pending requests · teal diamond = the head starts at cylinder 40</text>
${seps}
${grid}
${laneArt}
<text x="568" y="377" fill="#2563eb" font-size="9.5" ${halo}>the turn at 90 —</text>
<text x="568" y="389" fill="#2563eb" font-size="9.5" ${halo}>no request above it</text>
<text x="330" y="472" text-anchor="middle" fill="#059669" font-size="9.5" ${halo}>wrap to 0 — the return services nobody</text>
</svg>`
}

/* ------------------------------------------------------------------ */
/* Seat 7.3 — middle third: the write path (continued) + disk scheduling */
/* ------------------------------------------------------------------ */

export const blocks73b: Block[] = [
  {
    kind: 'para',
    text: 'Write-back is the fast pole — and the honest one. The call returns as soon as the page is dirty: microseconds of CPU work, none of it waiting on the platter. The flush happens later, in bulk. A kernel thread — the flusher — walks the dirty pages in batches. It sorts what it gathers so the arm moves once per region rather than once per page, and pays the chasm once for a whole neighbourhood of writes. A hundred small records become a few large, well-ordered transfers. But the price is printed on the label. Between the moment write() returns success and the moment the flush completes, the platter does not yet hold your data. If the power fails inside that gap, the dirty pages die in memory, and the file on disk is stale — possibly inconsistent with its own metadata: a size updated for data that never landed, or data landed with no size to name it. That gap is the crash window. It is not a corner case to mumble about. It is the single most consequential design trade in storage, the reason journals exist, and the whole subject of Lesson 7.4. Write-back is not a bug. It is a loan. Journals are the repayment insurance.',
  },
  {
    kind: 'para',
    text: 'Reads get the mirror-image treatment. A read that misses the cache must cross the chasm and wait. But the kernel suspects what you will ask next. **Read-ahead** is the prefetch: when a page is requested, the block layer also reads several subsequent pages and caches them, so the next sequential read hits in memory. For a file being read front to back, this turns a thousand small trips into a few large ones — and large transfers are exactly what the efficiency principles of the final section prescribe. The honest complement is free-behind: for a strictly sequential reader, the page just read will never be wanted again, so it is released rather than hoarded. Both directions of the path are managed by prediction, and prediction is the whole game.',
  },
  {
    kind: 'para',
    text: 'Now the unification — this is where Lesson 6.2 returns in earnest. A page cache uses virtual-memory machinery to cache file data as pages, not as file-system-shaped blocks. Several systems — Linux, Solaris and Windows — go further: they cache process pages and file pages in the same pool. That is **unified virtual memory**. Before unification, systems kept a buffer cache for block I/O and a separate page cache for mapped files — and a file touched both ways was cached twice. Double caching wastes memory on the second copy and wastes CPU cycles moving data between two pools that must never be allowed to disagree. After unification there is one pool, one copy, one replacement policy. Notice what this means physically: the frame holding a cached file page is the very frame a process’s page table can point at. Lesson 6.2’s mapped file and this chapter’s cached block are one object with two names. When a process maps a file and writes through the mapping, it is writing the page cache directly — and the dirty bit it sets is the same dirty bit the write() path sets.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. One save, told from start to end',
    steps: [
      'Take a plain scene: an editor saves a 4-KB block to a file it has open, under the default policy — write-back.',
      'So, the call walks down the ladder: write() hands the kernel the handle, the buffer and the length; the system-call layer checks them and traps; the page cache finds the file’s page, copies the new bytes in, and marks the page dirty.',
      'Now, the call returns — success, in microseconds. Nothing has touched the platter. The dirty page is the only copy of the new bytes that exists anywhere.',
      'So, seconds later, the flusher gathers this page with its dirty neighbours. It sorts them so the arm sweeps once, and DMA carries them down: the controller moves each block without the CPU, then interrupts once per batch.',
      'Now, check the other road: under write-through, step three would instead have pushed the block through to the platter before returning — the same write, plus a seek, a rotation and a transfer, all spent waiting.',
      'Hence the honest summary: under write-back the write was fast because, for a while, it was only a promise. The platter caught up at the flusher’s convenience. And a power failure inside the gap is exactly the event Lesson 7.4’s journal is built to survive.',
    ],
    figures: [
      {
        caption:
          'One write, two policies. Write-through: the call returns only after the platter confirms — every write pays the chasm. Write-back: the call returns the moment the page is dirty; the lazy flush reaches the platter later. The red gap between them is the crash window Lesson 7.4 closes.',
        svg: os73WriteBackPanelSvg(),
      },
    ],
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'page cache',
        def: 'kernel memory holding pages that are copies of file blocks — the school bag: the level where reads hit and writes land.',
      },
      {
        term: 'dirty page',
        def: 'a cached page changed in memory while its backing block is now stale — a promise note: the flush owes the disk.',
      },
      {
        term: 'write-through',
        def: 'the policy that pushes every write through to the disk before the call may return: safe, and slow.',
      },
      {
        term: 'write-back',
        def: 'the policy that returns as soon as the page is dirty and flushes later, in batches: fast — and it opens the durability question Lesson 7.4 answers.',
      },
      {
        term: 'read-ahead',
        def: 'the prefetch: a requested page plus several pages after it are read and cached together, betting you will keep reading forward.',
      },
      {
        term: 'unified virtual memory',
        def: 'one cache pool holding both process pages and file pages, so a mapped file and a read file share a single copy — Lesson 6.2 and this chapter meeting in one frame.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'Disk scheduling: one queue, four walks, four prices',
  },
  {
    kind: 'para',
    text: 'Back down at level four of the ladder: the crowd. When many processes read and write at once, requests pile up on each device’s wait queue — a line at the one water tap. On a hard disk, the order they are served changes how far the arm travels. HDD access time has three parts: the **seek time** (the arm moving to the cylinder), the **rotational latency** (the platter turning the wanted sector under the head), and the transfer itself. The scheduler attacks the seek term — the largest, and the only one queue ordering can control; rotational position is hidden inside the drive and usually left alone. Modern drives do not even expose real cylinder numbers: the kernel sees logical block addresses and assumes, roughly, that nearby LBAs mean nearby physical locations — a good-enough approximation that keeps all of this arithmetic alive.',
  },
  {
    kind: 'para',
    text: 'Now meet our own queue — we will walk it four ways. The head rests at cylinder 40. Six requests arrive, in this order: 12, 78, 9, 90, 34, 58. Number the platter’s cylinders 0 to 99 for the picture. Same six requests. Four service orders. Four very different totals.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The four walks, worked out',
    steps: [
      'Take FCFS first — the do-nothing policy: serve strictly in arrival order — 12, 78, 9, 90, 34, 58.',
      'So, walk the legs: 40 to 12 is 28, 12 to 78 is 66, 78 to 9 is 69, 9 to 90 is 81, 90 to 34 is 56, 34 to 58 is 24 — the total is 28 + 66 + 69 + 81 + 56 + 24 = 324 cylinders.',
      'Now SSTF — shortest seek time first: at each moment, serve whichever request is nearest the head. From 40 the nearest is 34 (6 away); from 34 it is 12 (22); from 12, 9 (3); from 9, 58 (49); from 58, 78 (20); from 78, 90 (12). Total: 6 + 22 + 3 + 49 + 20 + 12 = 112.',
      'Now SCAN, moving up — the elevator: sweep one direction, serving as you go, then reverse. Up from 40: 58, 78, 90. Nothing waits above 90, so the arm turns and walks down: 34, 12, 9. Total: 50 up + 81 down = 131.',
      'Now C-SCAN — service upward only. Up from 40 through 58, 78, 90; wrap to 0 without servicing anybody; then rise through 9, 12, 34. The ledger charges the two serving sweeps — 50 up, then 34 up from zero — for a total of 84. The return flight books nothing.',
      'Check the pattern the four numbers print: SSTF 112 < SCAN 131 < FCFS 324, with C-SCAN’s 84 charged under its one-way convention. Order alone cut the travel by nearly two-thirds. That is the whole trick.',
      'Hence the punchline every examination wants: same queue, same disk, same arm — the service order IS the performance.',
    ],
  },
  {
    kind: 'figure',
    caption:
      'One cylinder axis (0 to 99), four walks, one queue: head at 40, requests 12, 78, 9, 90, 34, 58. FCFS zigzags in arrival order for 324 cylinders. SSTF’s greed (34, 12, 9, 58, 78, 90) walks 112. SCAN sweeps up through 58, 78, 90, then down through 34, 12, 9, for 131. C-SCAN sweeps up to 90, wraps to 0, and rises through 9, 12, 34, for 84 charged cylinders.',
    svg: os73FourSchedulersSvg(),
  },
  {
    kind: 'para',
    text: 'Read the spread slowly, because each number is a character study. FCFS at 324 is fairness without thought. No request jumps the queue — and the arm pays for the principle by thrashing. The run from 78 down to 9 and back up to 90 is a wild cross-platter commute that serving 9 and 90 together would have avoided. SSTF at 112 is greed: at every single moment it does the locally cheapest thing, and on this queue the greed happens to be nearly globally kind. SCAN at 131 is the elevator. It gives up a little total travel compared to greed, and buys something no greedy policy can make: everyone in the building gets served when the arm comes by. C-SCAN’s charged 84 comes with an asterisk worth printing. The return sweep from 90 back to 0 crosses 90 cylinders while servicing nobody. Charge the return, and the arm has physically travelled 50 + 90 + 34 = 174 cylinders — more than double the charged 84. The uniform wait is bought with a long empty flight. The convention that books only the serving sweeps is the usual examination ledger, and it is the one our 84 pins.',
  },
  {
    kind: 'table',
    caption: 'The four-scheduler score sheet on our queue (head at 40; requests arrive 12, 78, 9, 90, 34, 58).',
    head: ['policy', 'service order', 'total cylinders', 'character'],
    rows: [
      ['FCFS', '12 · 78 · 9 · 90 · 34 · 58', '324', 'fair without thinking — and the arm thrashes'],
      ['SSTF', '34 · 12 · 9 · 58 · 78 · 90', '112', 'greed: fewest cylinders, longest faces'],
      ['SCAN (up)', '58 · 78 · 90 · 34 · 12 · 9', '131', 'the elevator — one direction, then the other'],
      ['C-SCAN', '58 · 78 · 90 · 9 · 12 · 34', '84 charged', 'one-way service — the same wait for everyone'],
    ],
  },
  {
    kind: 'para',
    text: 'The SSTF number hides a debt. On our queue, the request at 90 arrived fourth of six and was served sixth of six — the greed walked away from it three times over before it ever turned back. Worse: while nearer requests kept winning, 90’s distance from the head grew. The arm’s pursuit of local bargains took it steadily further from the far request. If the middle of the platter keeps feeding the queue — and on a busy system, it does — the far request can wait indefinitely. SSTF can starve far requests; that is the closest-first greed’s price. None of the others has this failure by design. FCFS serves strictly in order. SCAN’s sweep is a promise that the arm will pass your way. C-SCAN’s one-way loop with the wrap is the same promise made uniform — everyone waits at most one revolution of the policy. Absolute fairness is still not guaranteed under crushing load, which is why real kernels added aging on top: Linux’s deadline scheduler kept separate read and write queues (reads prioritised, because processes block on reads far more often than on writes), sorted by logical block order, and switched to any request older than a configured age — about half a second by default.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The starvation, watched live',
    steps: [
      'Take request 90 from our queue: it arrives fourth, in the arrival order 12, 78, 9, 90, 34, 58.',
      'So, at the start the head sits at 40, and 90 lies 50 cylinders away — the farthest of the six.',
      'Now, watch the greed pick: 34 (6 away), then 12 (22), then 9 (3). After each pick, 90’s distance reads 56, then 78, then 81. The far request is getting farther — backwards!',
      'Now, 58 (49 away) and 78 (20) win next — 90 shrinks to 32, then to 12. Only when the queue has drained does the greedy picker finally walk to 90.',
      'Check the ledger: 90 waited through five services that each looked cheaper. Its wait had no bound except the queue going dry.',
      'Hence the honesty: had anything kept arriving nearer the middle, 90 would still be waiting. The greed is a policy, and starvation is its price. On an SSD none of this drama exists: no arm, no seek, no starvation geometry — the scheduler degenerates.',
    ],
    figures: [
      {
        caption:
          'The SSTF walk as a score sheet of greed: each row is one pick (chosen, cylinders walked) beside request 90’s current distance — 50 at the start, drifting out to 81 while nearer requests win, until the queue drains and 90 is finally served sixth of six.',
        svg: os73StarvationWitnessSvg(),
      },
    ],
  },
  {
    kind: 'para',
    text: 'Two refinements close the census. LOOK is SCAN with the empty ride removed: the arm goes only as far as the last request in its current direction and turns there — it looks before it travels to the edge. On our queue the SCAN walk already turned at 90 because nothing lay above it, so SCAN and LOOK coincide at 131. Had a request waited at 95, pure SCAN would have ridden past it to the edge and back, while LOOK would have turned at 95 — the refinement never pays for cylinders no request asked to reach. C-LOOK applies the same trim to C-SCAN’s sweep. And then comes the honest admission that retires the whole subject: none of this arithmetic applies to a solid-state device. An SSD has no seek arm — from the scheduler’s point of view every logical block is equally far. The seek-minimising game has no board to play on, and the scheduler degenerates: NVM devices commonly use a simple FCFS policy, with merging of adjacent requests (Linux’s NOOP scheduler was built exactly so). Reads on flash cost about the same wherever they land. Writes do not — erase blocks, wear and garbage collection make write service time uneven — so some solid-state schedulers merge only adjacent writes and leave reads in FCFS order. The gap between the device classes is not subtle. An HDD manages hundreds of input-output operations per second. An SSD manages hundreds of thousands. Scheduling matters exactly where the mechanics does.',
  },
  {
    kind: 'algorithm',
    title: 'SSTF — the closest-first greed',
    lines: [
      { code: 'queue Q = {12, 78, 9, 90, 34, 58};  head c = 40;  total = 0' },
      { code: 'while Q is not empty:' },
      { code: '    r = the request in Q minimising |r − c|', note: 're-decided from the head’s new position after every service' },
      { code: '    total = total + |r − c|;  c = r;  remove r from Q', note: 'on the pinned queue: 34, 12, 9, 58, 78, 90 — total 112' },
    ],
    note: 'The greed is local: nothing in the loop guarantees that every request is ever picked — that is the starvation hole, and the reason the elevator policies exist.',
  },
  {
    kind: 'formula',
    name: 'HDD access time',
    latex: 't_{\\text{access}} = t_{\\text{seek}} + t_{\\text{rot}} + t_{\\text{transfer}}',
    note: 'the scheduler attacks the seek term — the largest part, and the only one queue ordering controls.',
  },
  {
    kind: 'formula',
    name: 'Total head movement of a service order',
    latex: '\\sum_{i=0}^{n-1} \\left| c_{i+1} - c_i \\right|',
    note: 'c₀ is the head’s start; the four policies differ only in the order they visit the same six requests.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: this arithmetic is a repeat mark',
    text: 'The disk-scheduling walk is one of the most reliably numerical questions in the systems syllabus: you get a head position and a request list, and you compute the total head movement under FCFS, SSTF, SCAN and C-SCAN. The totals 324, 112, 131 and 84 on our queue are the pattern to internalise. The traps are conventional, so learn the conventions: charge both sweeps for SCAN (50 up + 81 down); SSTF is re-decided after every service, never sorted once; C-SCAN’s return sweep is usually left uncharged or charged whole — say which convention you use; and LOOK turns at the last request, not the disk edge, so on a queue with nothing beyond the extreme request, SCAN’s total is LOOK’s total.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'seek time',
        def: 'the arm’s trip to the wanted cylinder — the thing disk scheduling exists to make small.',
      },
      {
        term: 'rotational latency',
        def: 'the platter’s spin bringing the wanted sector under the head; usually left unscheduled, because the drive hides the rotational position.',
      },
      {
        term: 'FCFS',
        def: 'first come, first served: fairness without thought, and a thrashing arm — 324 cylinders on our queue.',
      },
      {
        term: 'SSTF',
        def: 'shortest seek time first: serve the nearest request next — fewest cylinders here (112), but it can starve the far ones.',
      },
      {
        term: 'SCAN',
        def: 'the elevator: sweep one direction, serving as you go, then turn around; LOOK is the trim that turns at the last request instead of the edge — 131 on our queue, where SCAN and LOOK coincide.',
      },
      {
        term: 'C-SCAN',
        def: 'circular SCAN: serve only while moving one way, wrap to the start, repeat — everyone waits about the same, paid for with an empty return flight (84 charged here).',
      },
    ],
  },
]

// ==================== seat 73 — part-os73-c.ts ====================

/* ------------------------------------------------------------------ */
/* SVG builder — seat 7.3 part c (used in this file)                   */
/* ------------------------------------------------------------------ */

function os73LatencyChasmSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 9
    const W = 4.5
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const decades = [
    ['1 ns', 40],
    ['10 ns', 67.3],
    ['100 ns', 94.5],
    ['1 µs', 121.8],
    ['10 µs', 149.1],
    ['100 µs', 176.4],
    ['1 ms', 203.6],
    ['10 ms', 230.9],
    ['100 ms', 258.2],
    ['1 s', 285.5],
    ['10 s', 312.7],
    ['100 s', 340],
  ]
  const ruler =
    `<line x1="120" y1="40" x2="120" y2="340" stroke="#334155" stroke-width="1.5"/>` +
    decades
      .map(
        (d) =>
          `<line x1="114" y1="${d[1]}" x2="126" y2="${d[1]}" stroke="#334155" stroke-width="1.2"/>` +
          `<text x="108" y="${Number(d[1]) + 3}" text-anchor="end" fill="#334155" font-size="9.5">${d[0]}</text>`
      )
      .join('')
  const tiers = [
    { y: 64.6, name: 'L2 cache — 8 ns', note: 'the CPU’s own pocket' },
    { y: 88.5, name: 'main memory — 60 ns', note: 'the page cache lives here' },
    { y: 236.0, name: 'HDD access — 15 ms', note: 'seek + rotation: 15,000,000 ns' },
    { y: 334.2, name: 'tape access — 60 s', note: 'the cold archive' },
  ]
  const tierArt = tiers
    .map(
      (t) =>
        `<line x1="120" y1="${t.y}" x2="148" y2="${t.y}" stroke="#2563eb" stroke-width="2"/>` +
        `<text x="156" y="${t.y - 1}" fill="#1e293b" font-size="12" font-weight="700">${t.name}</text>` +
        `<text x="156" y="${t.y + 13}" fill="#64748b" font-size="10">${t.note}</text>`
    )
    .join('')
  const bracket = (y1: number, y2: number) =>
    `<line x1="470" y1="${y1}" x2="470" y2="${y2}" stroke="#7c3aed" stroke-width="1.5"/>` +
    head(470, y1 - 2, 0, -1, '#7c3aed') +
    head(470, y2 + 2, 0, 1, '#7c3aed')
  return `<svg viewBox="0 0 680 384" role="img" aria-label="A logarithmic ladder of access latency: L2 cache at 8 nanoseconds, main memory at 60 nanoseconds, hard-disk access at 15 milliseconds, and tape at 60 seconds. The memory-to-disk step alone is a factor of 250,000 — at human scale, if one memory access took a second, one disk access would take about 2.9 days; disk to tape is another factor of 4,000." ${font}>
<text x="340" y="20" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the latency chasm — a logarithmic ladder of one machine’s speeds</text>
${ruler}
${tierArt}
${bracket(72, 84)}
<text x="480" y="81" fill="#7c3aed" font-size="11" font-weight="700">×7.5</text>
${bracket(96, 228)}
<text x="480" y="150" fill="#7c3aed" font-size="13" font-weight="700">×250,000</text>
<text x="480" y="166" fill="#64748b" font-size="10">memory to disk</text>
<text x="480" y="182" fill="#64748b" font-size="9.5">human scale: if memory took 1 s,</text>
<text x="480" y="196" fill="#64748b" font-size="9.5">one disk access takes about 2.9 days</text>
${bracket(244, 326)}
<text x="480" y="278" fill="#7c3aed" font-size="13" font-weight="700">×4,000</text>
<text x="480" y="294" fill="#64748b" font-size="10">disk to tape</text>
<text x="340" y="370" text-anchor="middle" fill="#059669" font-size="11">the page cache exists because the chasm does — a cache hit never crosses it</text>
</svg>`
}

/* ------------------------------------------------------------------ */
/* Seat 7.3 — last third: the performance ledger, the close, quiz, exercises */
/* ------------------------------------------------------------------ */

export const blocks73c: Block[] = [
  {
    kind: 'heading',
    text: 'The performance ledger: how slow is slow?',
  },
  {
    kind: 'para',
    text: 'Every trick in this lesson answers one measurement — so here is the measurement. Take a representative ledger of one machine’s floors. The L2 cache answers in about 8 nanoseconds. Main memory answers in about 60. A hard-disk access takes about 15 milliseconds. A tape robot takes about 60 seconds. On a straight ruler these are not four points on one line — they are four different worlds. So the honest picture is logarithmic, each rung a factor of ten. The step from memory to disk is a factor of 250,000, and it deserves a human scale: if one memory access took one second, one disk access would take 250,000 seconds — about 2.9 days. That is how long you would wait for a letter. The step from disk to tape is another factor of 4,000, which at the same scale is decades. This is the latency chasm, and it is the reason the page cache exists: a cache hit answers from the 60-nanosecond floor and never crosses at all.',
  },
  {
    kind: 'para',
    text: 'The chasm also prices the ladder itself. A blocking write is not one action — it is a chain of costly steps. The system call and its trap. The copy from the application’s buffer into the page cache. The context switch that moves the writer from the run queue onto the device’s wait queue. The driver’s work. The DMA transfer with its stolen cycles. The interrupt and its handler. The signal back up through the kernel. The move from the wait queue to the ready queue. The dispatch back onto a CPU. Each copy and each switch is processor time that moves no data. Each interrupt is a state save, a handler and a state restore. A single 4-KB write is cheap. A thousand small writes per second make the overhead itself the workload. The efficiency principles write themselves, and they read like a summary of the whole subsystem:',
  },
  {
    kind: 'list',
    items: [
      'fewer context switches and state changes per transfer;',
      'fewer copies of the data between buffers on its way through;',
      'a lower interrupt rate — larger transfers, smarter controllers, batching;',
      'more happening at once — let DMA controllers and channels do the copying while the CPU computes;',
      'move work that never changes down into the hardware, where it runs alongside the processor;',
      'keep the CPU, the memory, the buses and the devices in balance — an overload anywhere idles everything else.',
    ],
  },
  {
    kind: 'para',
    text: 'Notice how this lesson’s structures carry out those principles one by one. The page cache removes trips — a hit never crosses. Write-back batches trips — many dirty pages, one flight. Read-ahead loads trips — one crossing carries many future pages. The scheduler shortens trips — the arm sweeps once through a neighbourhood instead of once per request. DMA removes the CPU from trips — the block crosses without it. And the last honesty: caching has limits. Stream a movie file larger than the cache, and the I/O settles at raw drive speed no matter what the kernel does. The cache is a bet on reuse and locality, and a long cold stream is the bet losing. Even the small-transfer intuition inverts at scale. Writes are more nearly asynchronous than reads, so small writes feel faster than small reads. But for large transfers an HDD reads faster than it writes, and the ledger turns upside down again.',
  },
  {
    kind: 'heading',
    text: 'The close: the window write-back leaves open',
  },
  {
    kind: 'para',
    text: 'Here is the write path in one breath. The call walks down the ladder. The page cache intercepts it. The page turns dirty. write() returns on the kernel’s promise. The queue below orders the arm’s day. The flusher redeems the promise in batches. DMA carries the blocks. The interrupt closes the loop. Two honest numbers to keep. First, SSTF 112 < SCAN 131 < FCFS 324 on our six-request queue — order alone nearly cut the arm’s travel by two-thirds. Second, a factor of 250,000 between memory and disk — which is why every level of the machine conspires to avoid the crossing, and why the few unavoidable crossings are scheduled, batched and offloaded with such care.',
  },
  {
    kind: 'para',
    text: 'And one honest window remains open. Write-back’s speed is a loan against the platter. A crash before the flush forfeits the loan mid-repayment: dirty pages die in memory, the file’s data and its metadata can disagree, and the disk is left telling a story nobody authorised. That window is not a flaw to patch quietly. It is the defining problem of storage reliability, and the next lesson walks straight at it. Lesson 7.4 builds the journal: the write-ahead log, the commit record, the idempotent replay — the machinery that lets the kernel be lazy and honest at the same time.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A blocking write of one 4-KB block has reached the device driver. The driver programs the controller and returns. Which statement honestly describes how the block crosses, and how the kernel learns the transfer is done?',
        options: [
          'The CPU executes a tight polling loop, feeding the controller one byte at a time through the data-out register until the whole block has moved.',
          'The DMA controller moves the block, and the kernel learns of completion by polling the busy bit once every millisecond.',
          'The CPU is interrupted once for every byte transferred, so 4,096 interrupts signal the block’s arrival.',
          'The DMA controller moves the whole block across the bus without the CPU — stealing bus cycles as it goes — and raises exactly one interrupt when the transfer completes.',
          'The application itself copies the block from its own buffer into the controller’s registers and then signals the kernel directly.',
        ],
        answer: 3,
        explain:
          'Option 3 is the DMA honesty: once the driver has written the command block (source, destination, count), the DMA controller runs the memory bus itself and moves the block without the CPU — cycle stealing slows the processor only slightly — and a single interrupt announces the end of the whole transfer. One knock on the door, per job. Option 0 describes programmed I/O, the byte-at-a-time courier duty DMA was invented to eliminate; it is the wasteful path, not the honest one. Option 1 keeps the polling burden the interrupt exists to remove — polling the busy bit every millisecond burns exactly the cycles the offload saved. Option 2 multiplies the overhead a thousand-fold: one interrupt per byte is the opposite of the design; the whole point is one wake-up call per block. Option 4 breaks the ladder: I/O instructions are privileged, the controller’s registers are kernel-guarded, and an application can never program a controller — that is what the system-call layer exists to prevent.',
      },
      {
        q: 'The disk head rests at cylinder 40 when requests arrive in the order 12, 78, 9, 90, 34, 58. FCFS serves them strictly in arrival order. What is the total head movement?',
        options: [
          '324 cylinders — the six legs are 28, 66, 69, 81, 56 and 24.',
          '174 cylinders — the wrap-inclusive count on this queue.',
          '131 cylinders — 50 up to the highest request, then 81 down.',
          '112 cylinders — the closest-first greed’s total.',
          '300 cylinders — the six legs summed with the final 24-cylinder leg dropped.',
        ],
        answer: 0,
        explain:
          'Option 0 walks the arrival order honestly: 40 to 12 is 28, 12 to 78 is 66, 78 to 9 is 69, 9 to 90 is 81, 90 to 34 is 56, and 34 to 58 is 24. The sum is 28 + 66 + 69 + 81 + 56 + 24 = 324. Option 1, 174, is a different policy’s number — it is C-SCAN’s travel when the empty return sweep is charged (50 up + 90 wrap + 34 up), so it answers a question that was not asked. Option 2 quotes SCAN’s elevator total (50 up to 90, then 81 down to 9), which serves in sweeps, not in arrival order. Option 3 quotes SSTF’s greedy total (34, 12, 9, 58, 78, 90), which re-decides at every step. Option 5 is the classic dropped-leg slip: 28 + 66 + 69 + 81 + 56 is 300, and forgetting the final 34-to-58 hop loses the last 24 cylinders.',
      },
      {
        q: 'An application calls write() on a file, and the call returns success right away. Under a pure write-back policy, where is the data at that instant — and what has not yet happened?',
        options: [
          'It is safely on the platter — write-back means the disk confirms the write before the call returns.',
          'It is only in the controller’s track cache; main memory never sees it.',
          'It is still solely in the application’s buffer; the kernel copied nothing.',
          'It is nowhere — write-back discards the data and re-requests it from the application at flush time.',
          'It is in the page cache, marked dirty — the disk has not been touched, and a later flush (or a crash) decides what the platter sees.',
        ],
        answer: 4,
        explain:
          'Option 4 is the write path census: a write lands in the page cache first — the page is updated and marked dirty, changed-in-memory and owed to the disk — and write-back returns the instant that marking is done. The durable copy arrives only when the flusher later redeems the batch (or never, if a crash gets there first). Option 0 describes write-through, the other pole of the trade — the very difference between the policies is whether the platter must confirm before the call returns. Option 1 places the data one floor too low: the controller’s cache sees the block only when the flush fires; at return time nothing has crossed the bus. Option 2 forgets the copy: the kernel did take the bytes into the page cache — the dirty page is that copy, which is precisely why the call may honestly report success. Option 3 invents a discard that never happens: nothing is thrown away, the dirty page holds the data until the flush — the risk is a crash inside the window, not a policy of losing writes by design.',
      },
      {
        q: 'On our queue (head at 40), the SCAN walk totals 131 cylinders: up through 58 and 78 to 90, then down through 34, 12, 9. The arm turned around at cylinder 90, the highest pending request. What does that reveal?',
        options: [
          'The walk is actually C-SCAN — 90 must be the disk’s outer edge, and the arm wrapped around to 0.',
          'On this queue SCAN coincides with LOOK: the turn happens at the last request (90), not the disk edge — so 131 is LOOK’s total too, and a pure edge-riding SCAN would pay more.',
          'SCAN services requests in one direction only; the downward pass proves the direction flipped, so this cannot be SCAN.',
          'SCAN starves the request at 90 — sitting at the turn point, it is served last of all.',
          'SCAN’s total counts the wrap-around return from 90 to 0 as uncharged travel.',
        ],
        answer: 1,
        explain:
          'Option 1 is the LOOK refinement: LOOK turns at the last request in the direction of travel instead of riding to the disk edge. Since nothing waits above 90, the two policies turn in the same place — both total 50 up plus 81 down, 131. Had the edge lain beyond 90 (or a request waited at 95), pure SCAN would pay cylinders that LOOK refuses. Option 0 mislabels the walk: C-SCAN never reverses to service — it wraps and serves one way only — while this walk serves both up and down; nothing in the queue says 90 is the edge, only that it is the highest request. Option 2 forgets what the elevator is: SCAN is one direction, then the other — the turn is the algorithm, not evidence against it. Option 3 is doubly wrong: 90 is served at the top of the sweep, the third service, not last — and the starvation reputation belongs to SSTF’s greed, not to the sweep’s guarantee. Option 4 attaches C-SCAN’s convention to the wrong policy: SCAN charges both of its sweeps (that is exactly the 50 + 81 = 131); it is C-SCAN whose empty return goes uncharged.',
      },
      {
        q: 'Two honest admissions close the scheduling census. Which pair is the right one?',
        options: [
          'SCAN is the policy that starves far requests; SSDs require SCAN because flash has no request queue.',
          'FCFS starves far requests by always serving middle cylinders first; SSDs use SSTF to avoid seeks.',
          'SSTF can starve far requests when a stream of near ones keeps arriving; on an SSD the whole discipline degenerates — there is no seek arm, and simple FCFS with merging is the common choice.',
          'C-SCAN starves far requests by construction; SSDs need C-SCAN’s one-way sweep to level wear.',
          'No scheduling policy starves requests on an HDD; SSDs cannot schedule I/O at all.',
        ],
        answer: 2,
        explain:
          'Option 2 is the census, both halves. SSTF’s closest-first greed serves whatever is nearest, so a sustained stream of middle-band arrivals keeps beating a far request, whose wait then has no bound — our own 90, arrived fourth and served sixth, is the small-scale witness. And on an SSD the seek arm does not exist: every logical block is equally far, the seek-minimising game has no board, and NVM devices commonly fall back to simple FCFS with adjacent-request merging (Linux’s NOOP is the named example). Option 0 inverts the design: SCAN is the anti-starvation elevator — its sweep guarantees the arm passes your way — and SSDs require nothing of the sort. Option 1 picks the one policy with no starvation at all: FCFS serves strictly in order; its fault is a thrashing arm (324 cylinders on our queue), not hunger. Option 3 blames the policy built precisely for the uniform wait — C-SCAN’s one-way service with the wrap exists to equalise the queue — and its SSD claim confuses queue order with wear levelling, which is the flash controller’s internal business, not the scheduler’s. Option 4 is wrong in both clauses: SSTF starves on HDDs, and SSDs certainly schedule — just degenerately, which is a different honesty.',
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
            q: 'Name, in order, the six levels a write passes through, from the application’s call to the platter. Then say where the DMA bypass and the completion interrupt sit beside that ladder.',
            solution: [
              'Take the census from the top: the application asks for the write; the system-call layer checks the parameters and traps into kernel mode.',
              'So, next comes the page cache — the intercept, where reads hit and writes land as dirty pages.',
              'Now, below it, the block and device drivers keep each device’s queue and speak each controller’s dialect.',
              'Now, the device controller — the registers the driver programs — and last of all the device itself: the platter and the arm.',
              'Check the two side-paths: the DMA bypass runs between memory and the controller, crossing the ladder without the CPU; the completion interrupt climbs from the controller, through the interrupt vector, to the handler that wakes the waiter.',
              'Hence the ladder: application → system call → page cache → block and device drivers → controller → device, with DMA underneath and the interrupt coming back up.',
            ],
            answer:
              'application → system call → page cache → block / device drivers → controller → device; DMA bypasses the CPU between memory and controller, and one interrupt climbs back on completion.',
          },
          {
            q: 'An editor saves a 4-KB block to a file. Tell the block’s story under write-through, then under write-back — and name the window write-back opens.',
            solution: [
              'Take the write under write-through: the call walks down, the page cache passes the data through, and the platter confirms before write() returns — every write pays the chasm in full.',
              'So, under write-back the same write stops at the cache: the page is marked dirty and the call returns at once, in microseconds.',
              'Now, the flusher later gathers the dirty page with its neighbours, sorts them so the arm sweeps once, and DMA carries them down — the controller moves each block without the CPU, then interrupts once.',
              'Check the risk honestly: between the return and the flush, the only copy of the new bytes lives in memory — that gap is the crash window.',
              'Hence the trade: write-through buys durability at chasm prices; write-back buys speed with a window — and Lesson 7.4’s journal is what closes the window without giving the speed back.',
            ],
            answer:
              'Write-through: cache passed through, platter confirms before return. Write-back: dirty page, immediate return, lazy batched flush later — the gap between return and flush is the crash window.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A second disk queue, walked cold: the head rests at cylinder 26 when requests arrive in the order 88, 4, 52, 30, 70, 14. Work out the FCFS total. Then walk SSTF greedily and work out its total.',
            solution: [
              'Take the fresh queue: head at 26; requests in arrival order 88, 4, 52, 30, 70, 14.',
              'So, FCFS walks the arrival order: 26 to 88 is 62, 88 to 4 is 84, 4 to 52 is 48, 52 to 30 is 22, 30 to 70 is 40, and 70 to 14 is 56.',
              'Now, sum the legs: 62 + 84 + 48 + 22 + 40 + 56 = 312 cylinders — the fair, thrashy total.',
              'Now, SSTF re-decides after every service: from 26 the nearest is 30 (4 away); from 30 it is 14 (16); from 14, 4 (10); from 4, 52 (48); from 52, 70 (18); from 70, 88 (18).',
              'Check the sum: 4 + 16 + 10 + 48 + 18 + 18 = 114 cylinders, with service order 30, 14, 4, 52, 70, 88.',
              'Hence the spread on the fresh queue: SSTF 114 < FCFS 312 — greed cut the travel by nearly two-thirds, exactly the pattern the pinned queue printed (112 against 324).',
            ],
            answer: 'FCFS walks 312 cylinders; SSTF walks 114 cylinders (order 30, 14, 4, 52, 70, 88).',
          },
          {
            q: 'Show that the SCAN total of 131 is also LOOK’s total on our queue. Then explain exactly what a pure edge-riding SCAN would add — the ride LOOK refuses to pay for.',
            solution: [
              'Take the pinned walk: up from 40 through 58 and 78 to 90 — 50 cylinders — then down through 34, 12, 9 — 81 more; total 131.',
              'So, ask where the turn happened: at 90, the highest pending request, because nothing waits above it.',
              'Now, LOOK’s rule: turn at the last request in the direction of travel, never ride onward to the disk edge — so on this queue LOOK turns exactly where SCAN did.',
              'Check the totals agree: 50 up + 81 down = 131 for both walks, one service order (58, 78, 90, 34, 12, 9).',
              'Hence the refinement’s value shows only when the edge lies farther out: pure SCAN would ride past 90 to the outer edge — buying cylinders no request asked to reach — while LOOK never pays for a requestless stretch. The pinned 131 is simultaneously SCAN’s and LOOK’s number because this queue happens to end at the turn.',
            ],
            answer:
              'Both SCAN and LOOK turn at 90 here, so both total 50 + 81 = 131; LOOK’s saving is the ride from 90 to the edge, which this queue never charges.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'On our queue, SSTF serves request 90 sixth and last, although it arrived fourth. Track 90’s distance through each greedy pick. Then explain the starvation honesty — including what changes on an SSD.',
            solution: [
              'Take the pinned SSTF order: 34, 12, 9, 58, 78, 90 — and 90’s arrival position: fourth of six, in the arrival order 12, 78, 9, 90, 34, 58.',
              'So, track the distance: 90 lies 50 away at the start; 56 after serving 34; 78 after 12; 81 after 9; 32 after 58; 12 after 78; then served.',
              'Now, the honest reading: for five consecutive decisions there was always something nearer than 90 — the greed never once chose it while the middle fed the queue, and its distance grew to 81 before the queue drained.',
              'Check the mechanism, not just this queue: any sustained stream of middle-band arrivals beats the far request the same way, and its wait then has no bound — SSTF can starve far requests.',
              'Hence the cure the census names: SCAN and C-SCAN exist because their sweeps guarantee the arm comes by; and on an SSD the whole geometry vanishes — no seek arm, every block equally far — so the scheduler degenerates to something near FCFS with merging, and the starvation question dissolves with the mechanics that posed it.',
            ],
            answer:
              "90’s distance runs 50 → 56 → 78 → 81 → 32 → 12 → served: greed starves far requests under a sustained middle stream; on an SSD no seek arm means no starvation geometry and a degenerate, FCFS-like scheduler.",
          },
          {
            q: 'Price the chasm with the representative ledger: L2 cache 8 ns, main memory 60 ns, HDD access 15 ms, tape 60 s. Work out the memory-to-disk and disk-to-tape ratios. Give the human-scale reading. Then explain why the page cache exists at all.',
            solution: [
              'Take the ledger: cache 8 ns, memory 60 ns, disk 15 ms, tape 60 s.',
              'So, put the disk in nanoseconds: 15 ms = 15,000,000 ns.',
              'Now, the memory-to-disk ratio: 15,000,000 / 60 = 250,000 — the disk is a quarter-million times slower than memory (and the cache-to-memory step is already a factor of 7.5).',
              'Now, the human scale: if one memory access took one second, one disk access would take 250,000 seconds — about 2.9 days.',
              'Check the next rung: 60 s / 15 ms = 4,000 — tape is another four thousand times slower than the disk.',
              'Hence the design conclusions this lesson has been drawing all along: the page cache answers from the 60-nanosecond floor what it can, so a hit never crosses the chasm; write-back and read-ahead cross as rarely and as fully loaded as possible; and the queue scheduler makes each unavoidable crossing serve the most requests per arm-sweep.',
            ],
            answer:
              'Memory to disk is a factor of 250,000 (human scale: 1 s → about 2.9 days); disk to tape another 4,000; the page cache exists so that most requests never pay the crossing.',
            figures: [
              {
                caption:
                  'The latency chasm on a logarithmic ruler: cache 8 ns, memory 60 ns, disk 15 ms, tape 60 s — the memory-to-disk step is ×250,000, disk-to-tape ×4,000.',
                svg: os73LatencyChasmSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ==================== seat 74 — part-os74-a.ts ====================

// =====================================================================
// Seat 7.4 — ‘The Durability Ledger: Journaling and Recovery’ — part A
// (builders for the two body figures + the FIRST third of the blocks:
// the opening on 7.3’s crash window, the crash-consistency witness and
// the fsck honesty. Pinned ground: pins-os7.txt §D.)
// =====================================================================

// Body figure 1 — THE CRASH WINDOW (pins-os7.txt §D: appending a block
// touches TWO structures — the data block itself, and the inode’s size
// plus the free-map update; a crash between the writes leaves (i) the
// orphaned block — paid for, invisible — or (ii) the file claiming
// garbage; the reorder is the whole problem).
function os74CrashWindowSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${bx + px * W},${by + py * W} ${bx - px * W},${by - py * W}" fill="${color}"/>`
  }
  const bolt = (cx: number): string =>
    `<polygon points="${cx - 7},176 ${cx - 1},176 ${cx - 5},194 ${cx - 1},194 ${cx - 6},214 ${cx + 5},196 ${cx + 1},196 ${cx + 7},176" fill="#dc2626"/>`
  const chip = (x: number, w: number, label: string, dead: boolean): string =>
    `<rect x="${x}" y="182" width="${w}" height="24" rx="5" fill="#e2e8f0" stroke="${dead ? '#dc2626' : '#2563eb'}" stroke-width="1.4"${dead ? ' stroke-dasharray="4,3"' : ''}/>` +
    `<text x="${x + w / 2}" y="198" text-anchor="middle" fill="${dead ? '#dc2626' : '#1e293b'}" font-size="10.5" font-weight="700" ${halo}>${label}</text>`
  const flowRow = (x1: number, x2: number, cx: number): string =>
    `<line x1="${x1}" y1="194" x2="${x1 + 14}" y2="194" stroke="#059669" stroke-width="1.6"/>` +
    head(x1 + 22, 194, 1, 0, '#059669') +
    bolt(cx) +
    `<line x1="${x2 - 22}" y1="194" x2="${x2 - 8}" y2="194" stroke="#059669" stroke-width="1.6"/>` +
    head(x2, 194, 1, 0, '#059669')
  const detail = (x: number, y: number, txt: string, color: string, bold: boolean): string =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="10.6"${bold ? ' font-weight="700"' : ''} ${halo}>${txt}</text>`
  return `<svg viewBox="0 0 680 432" role="img" aria-label="The crash window for one append: the payload write puts data C into block 30, and the bookkeeping write updates the inode size from 4100 to 4600 plus the free-map bit — two separate disk writes with no atomicity between them. Under order A, data first, a crash between the writes leaves the orphaned block: the bytes are on the platter but the size still reads 4100, so the block is paid for and invisible, and the free-map bit may say used while nothing reaches it — space leaked. Under order B, metadata first, a crash leaves the file claiming garbage: the size says 500 more bytes exist at offsets 4100 through 4599, but block 30 still holds its old stale bytes, so readers get lies. The reorder is the whole problem: order only chooses which lie." ${font}>
<text x="340" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the crash window — one append, two writes, and the lightning between them</text>
<rect x="24" y="40" width="306" height="62" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="40" y="62" fill="#1e293b" font-size="12.5" font-weight="700">write 1 — the payload</text>
<text x="40" y="82" fill="#64748b" font-size="11">block 30 ← data C · the record’s bytes</text>
<rect x="350" y="40" width="306" height="62" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>
<text x="366" y="62" fill="#1e293b" font-size="12.5" font-weight="700">write 2 — the bookkeeping</text>
<text x="366" y="82" fill="#64748b" font-size="11">inode.size ← 4100 → 4600 · the free-map bit</text>
<text x="340" y="122" text-anchor="middle" fill="#334155" font-size="11.5" ${halo}>one logical append = two separate disk writes — the disk sells no all-or-nothing pair</text>
<rect x="24" y="140" width="306" height="248" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>
<text x="177" y="164" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">order A — data first</text>
${chip(40, 80, 'payload ✓', false)}
${flowRow(124, 190, 155)}
${chip(190, 92, 'size ✗ lost', true)}
<text x="177" y="226" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="600" ${halo}>the crash lands between the two writes</text>
<text x="177" y="254" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700" ${halo}>outcome (i) — the orphaned block</text>
${detail(40, 278, 'block 30 holds C, the size still reads 4100', '#1e293b', false)}
${detail(40, 296, 'paid for, invisible — no path reaches it', '#64748b', false)}
${detail(40, 314, 'the free-map bit may say used: space leaked', '#64748b', false)}
<rect x="40" y="334" width="274" height="26" rx="5" fill="#e2e8f0" stroke="#059669" stroke-width="1.2"/>
<text x="177" y="351" text-anchor="middle" fill="#334155" font-size="10.2" font-weight="600" ${halo}>the lesser lie — wasted space, not falsehood</text>
<rect x="350" y="140" width="306" height="248" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>
<text x="503" y="164" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">order B — metadata first</text>
${chip(366, 92, 'size 4600 ✓', false)}
${flowRow(462, 524, 489)}
${chip(524, 80, 'payload ✗', true)}
<text x="503" y="226" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="600" ${halo}>the crash lands between the two writes</text>
<text x="503" y="254" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700" ${halo}>outcome (ii) — the file claims garbage</text>
${detail(366, 278, 'the size says 500 more bytes — 4100..4599', '#1e293b', false)}
${detail(366, 296, 'block 30 still holds its old, stale bytes', '#64748b', false)}
${detail(366, 314, 'readers get lies with the system’s blessing', '#64748b', false)}
<rect x="366" y="334" width="274" height="26" rx="5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.2"/>
<text x="503" y="351" text-anchor="middle" fill="#dc2626" font-size="10.2" font-weight="600" ${halo}>the worse lie — falsehood, served as content</text>
<text x="340" y="414" text-anchor="middle" fill="#059669" font-size="11.5" ${halo}>the reorder is the whole problem — order only chooses which lie</text>
</svg>`
}

// Body figure 2 — THE JOURNAL LEDGER (pins-os7.txt §D: the write-ahead log
// records each transaction BEFORE the disk structures are touched; tx1 and
// tx2 carry commit records, tx3 does not; the replay re-applies tx1 and tx2
// and ignores tx3).
function os74JournalLedgerSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${bx + px * W},${by + py * W} ${bx - px * W},${by - py * W}" fill="${color}"/>`
  }
  const txCard = (
    x: number,
    name: string,
    op1: string,
    op2: string,
    committed: boolean,
  ): string => {
    const stroke = committed ? '#2563eb' : '#dc2626'
    const badge = `<rect x="${x + 10}" y="82" width="44" height="20" rx="10" fill="${stroke}"/>` +
      `<text x="${x + 32}" y="96" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">${name}</text>`
    const ops = `<text x="${x + 10}" y="124" fill="#1e293b" font-size="11.5" font-weight="600" ${halo}>${op1}</text>` +
      `<text x="${x + 10}" y="142" fill="#1e293b" font-size="11.5" font-weight="600" ${halo}>${op2}</text>`
    const status = committed
      ? `<rect x="${x + 10}" y="152" width="170" height="20" rx="10" fill="#2563eb"/>` +
        `<text x="${x + 95}" y="166" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">COMMITTED</text>`
      : `<rect x="${x + 10}" y="152" width="170" height="20" rx="10" fill="none" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4,3"/>` +
        `<text x="${x + 95}" y="166" text-anchor="middle" fill="#dc2626" font-size="9.5" font-weight="700">no commit record</text>`
    return `<rect x="${x}" y="72" width="190" height="118" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.5"${committed ? '' : ' stroke-dasharray="5,4"'}/>` +
      badge + ops + status
  }
  const verdictChip = (x: number, label: string, ok: boolean): string =>
    `<rect x="${x}" y="322" width="190" height="22" rx="6" fill="#e2e8f0" stroke="${ok ? '#2563eb' : '#dc2626'}" stroke-width="1.4"${ok ? '' : ' stroke-dasharray="4,3"'}/>` +
    `<text x="${x + 95}" y="337" text-anchor="middle" fill="${ok ? '#1e293b' : '#dc2626'}" font-size="10.5" font-weight="700" ${halo}>${label}</text>`
  return `<svg viewBox="0 0 680 470" role="img" aria-label="The write-ahead journal as the crash left it: three transactions in the log area. tx1 records inode.size set to 4100 and block 25 set to data A, and carries a commit record. tx2 records free_map.clear of 26 and block 26 set to data B, and carries a commit record. tx3 records inode.size set to 4600 and block 30 set to data C, but has no commit record — the crash landed after tx2’s commit record and before tx3’s. On reboot the replay re-applies tx1 and tx2 — the applied list in order is (1) inode.size set to 4100, (1) block 25 set to A, (2) free_map.clear of 26, (2) block 26 set to B — and ignores tx3: block 30 is never written and the size stays 4100, so C is never promised." ${font}>
<text x="340" y="20" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the journal — the write-ahead ledger as the crash left it</text>
<rect x="24" y="40" width="632" height="222" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="340" y="60" text-anchor="middle" fill="#334155" font-size="11.5" font-weight="700" ${halo}>the log area — every change recorded BEFORE the structures are touched</text>
${txCard(44, 'tx1', 'op 1 · inode.size ← 4100', 'op 2 · block 25 ← data A', true)}
${txCard(251, 'tx2', 'op 1 · free_map.clear(26)', 'op 2 · block 26 ← data B', true)}
${txCard(458, 'tx3', 'op 1 · inode.size ← 4600', 'op 2 · block 30 ← data C', false)}
<polygon points="442,96 448,96 444,116 448,116 443,140 453,118 449,118 455,96" fill="#dc2626"/>
<text x="449" y="216" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700" ${halo}>the crash — after tx2’s commit</text>
<line x1="139" y1="266" x2="139" y2="278" stroke="#d97706" stroke-width="1.6"/>${head(139, 286, 0, 1, '#d97706')}
<line x1="346" y1="266" x2="346" y2="278" stroke="#d97706" stroke-width="1.6"/>${head(346, 286, 0, 1, '#d97706')}
<line x1="553" y1="266" x2="553" y2="278" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>
<rect x="24" y="290" width="632" height="140" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="340" y="310" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700" ${halo}>the reboot replay — re-apply the committed, ignore the rest</text>
${verdictChip(44, 'tx1 — re-applied ✓', true)}
${verdictChip(251, 'tx2 — re-applied ✓', true)}
${verdictChip(458, 'tx3 — ignored ✗', false)}
<text x="340" y="364" text-anchor="middle" fill="#64748b" font-size="11" font-weight="600" ${halo}>applied in log order: (1) inode.size ← 4100 · (1) block 25 ← data A</text>
<text x="340" y="382" text-anchor="middle" fill="#64748b" font-size="11" font-weight="600" ${halo}>(2) free_map.clear(26) · (2) block 26 ← data B — and tx3 skipped, never promised</text>
<text x="340" y="404" text-anchor="middle" fill="#7c3aed" font-size="11.5" font-weight="700" ${halo}>final state: size 4100 · A durable in block 25 · B durable in block 26 · C never promised</text>
<text x="340" y="452" text-anchor="middle" fill="#334155" font-size="11" ${halo}>the commit record is the promise — no record, no promise</text>
</svg>`
}

// =====================================================================
// Seat 7.4 — first third: the window 7.3 left open, the crash-consistency
// witness, the fsck honesty.
// =====================================================================

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 7.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson73: Lesson = {
  id: 'os-write-path-disk-scheduling',
  number: '7.3',
  title: 'The Write Path and Disk Scheduling',
  concepts: ['the I/O stack: system call to page cache to driver to controller to device', 'the DMA honesty: the controller moves the block, the CPU waits once', 'the write path: write-through safe and slow, write-back fast and lazy', 'the four schedulers: FCFS 324, SSTF 112, SCAN 131, C-SCAN 84 on our queue', 'the starvation honesty: SSTF and the far request', 'the SSD honesty: no seek arm, the scheduler degenerates'],
  objectives: ['walk a read or a write down the I/O stack, naming each layer', 'explain what DMA saves and what the one interrupt still does', 'price write-through against write-back honestly', 'compute the total head movement for each scheduler on a fresh queue', 'explain the LOOK refinement and the C-SCAN uniformity', 'say which schedulers can starve a request, and why'],
  prerequisites: ['os-allocation-methods-directories', 'os-paging-translation-walked'],
  sources: ['cs-os-osc10e-ch11-14', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks73a, ...blocks73b, ...blocks73c],
}

