import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* SVG builders — seat 7.3 part a (used in this file)                  */
/* ------------------------------------------------------------------ */

function os73IoStackSvg(): string {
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
  const levels = [
    { y: 40, n: 1, name: 'application', detail: 'write(fd, buf, 4096) — the call', fill: '#fef3c7' },
    { y: 110, n: 2, name: 'system-call layer', detail: 'checks parameters, traps to kernel mode', fill: '#ffedd5' },
    { y: 180, n: 3, name: 'page cache', detail: 'the write lands here first — dirty', fill: '#fef3c7' },
    { y: 250, n: 4, name: 'block / device drivers', detail: 'the per-device queue — order decided here', fill: '#ffedd5' },
    { y: 320, n: 5, name: 'device controller', detail: 'status · control · data-in · data-out', fill: '#fef3c7' },
    { y: 390, n: 6, name: 'device', detail: 'platters · cylinders · the arm', fill: '#ffedd5' },
  ]
  const boxes = levels
    .map(
      (l) =>
        `<rect x="90" y="${l.y}" width="310" height="52" rx="8" fill="${l.fill}" stroke="#16a34a" stroke-width="1.5"/>` +
        `<circle cx="112" cy="${l.y + 26}" r="10" fill="#16a34a"/>` +
        `<text x="112" y="${l.y + 30}" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">${l.n}</text>` +
        `<text x="255" y="${l.y + 22}" text-anchor="middle" fill="#166534" font-size="14" font-weight="700">${l.name}</text>` +
        `<text x="255" y="${l.y + 40}" text-anchor="middle" fill="#65a30d" font-size="11">${l.detail}</text>`
    )
    .join('')
  const downs = [0, 1, 2, 3, 4]
    .map((i) => {
      const y1 = levels[i].y + 52
      const y2 = levels[i + 1].y
      return `<line x1="160" y1="${y1 + 4}" x2="160" y2="${y2 - 11}" stroke="#0d9488" stroke-width="2"/>` + head(160, y2 - 4, 0, 1, '#0d9488')
    })
    .join('')
  const ups = [1, 2, 3]
    .map((i) => {
      const yTop = levels[i].y
      const yBot = levels[i + 1].y
      return `<line x1="330" y1="${yBot - 4}" x2="330" y2="${yTop + 60}" stroke="#d97706" stroke-width="2"/>` + head(330, yTop + 58, 0, -1, '#d97706')
    })
    .join('')
  return `<svg viewBox="0 0 660 480" role="img" aria-label="The I/O stack as a ladder: an application write descends through the system-call layer, the page cache, and the block and device drivers to the device controller and the device itself; the completion interrupt climbs back up in amber, and a dashed DMA bypass carries the block between memory and the controller without the CPU — one interrupt at the end." ${font}>
<text x="330" y="24" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the I/O stack — a write’s six-floor ladder, and the bypass around the CPU</text>
<line x1="78" y1="40" x2="78" y2="92" stroke="#5eead4" stroke-width="1" stroke-dasharray="3,4"/>
<line x1="78" y1="110" x2="78" y2="302" stroke="#5eead4" stroke-width="1" stroke-dasharray="3,4"/>
<line x1="78" y1="320" x2="78" y2="442" stroke="#5eead4" stroke-width="1" stroke-dasharray="3,4"/>
<text x="24" y="70" fill="#0f766e" font-size="10.5">user</text>
<text x="24" y="210" fill="#0f766e" font-size="10.5">kernel</text>
<text x="24" y="388" fill="#0f766e" font-size="10.5">hardware</text>
${boxes}
${downs}
${ups}
<polyline points="400,206 560,206 560,346 424,346" fill="none" stroke="#ea580c" stroke-width="2" stroke-dasharray="6,4"/>
${head(416, 346, -1, 0, '#ea580c')}
<text x="416" y="248" fill="#ea580c" font-size="11">DMA — the controller</text>
<text x="416" y="264" fill="#ea580c" font-size="11">moves the block itself;</text>
<text x="416" y="280" fill="#ea580c" font-size="11">the CPU is freed —</text>
<text x="416" y="296" fill="#ea580c" font-size="11">one interrupt at the end</text>
<text x="330" y="468" text-anchor="middle" fill="#0f766e" font-size="10.5">teal = the request’s way down · amber = the completion interrupt · orange dashed = the DMA bypass</text>
</svg>`
}

/* ------------------------------------------------------------------ */
/* Seat 7.3 — first third: opening, the I/O stack, the write path begins */
/* ------------------------------------------------------------------ */

export const blocks73a: Block[] = [
  {
    kind: 'heading',
    text: 'The road down from the arranged blocks',
  },
  {
    kind: 'para',
    text: 'Lesson 7.2 ended at the free map: the file’s blocks arranged on the platter — one run for the contiguous method, a chain of pointers for the linked method, one index block for the indexed method — with Lesson 7.1’s inode supplying the pointers that reach them. But arrangement is a static truth. It says where every block lives, and nothing about how a block gets there. This lesson walks a single write the whole way down: from the application’s function call, through the kernel’s caches and drivers, onto the device queue, and finally under the arm of the disk. Two questions organise everything we will meet. First, what does the write run into on the way down, and at which level is it allowed to stop? Second, once many requests are waiting together at the bottom, who decides the order in which the arm serves them? The first question is the write path; the second is disk scheduling; and the two meet at a single structure — the page cache above, the device queue below.',
  },
  {
    kind: 'para',
    text: 'The honest tension behind both questions is speed, or the lack of it. The storage device is not merely slower than the processor — it is slower by a factor intuition refuses to hold. We will price the factor exactly in the final section: roughly a quarter of a million, memory to disk. Every structure in this lesson — the cache that intercepts the write, the write-back policy that delays it, the read-ahead that anticipates the read, the scheduler that orders the queue — is the same move played at a different floor of the machine: never cross the chasm when you can avoid it, and when you must cross, cross in the best order, carrying as much as possible per trip.',
  },
  {
    kind: 'para',
    text: 'The lesson also closes a circle opened two chapters ago. Lesson 6.2 built virtual memory — page tables, dirty bits, the illusion of an address space far larger than physical memory — on a backing store we never inspected. This chapter owns that store, and the meeting point is the page cache: the place where a frame of memory and a block of a file become the same object, where 6.2’s page tables and this chapter’s files shake hands. Keep one more thread in hand as we descend: when the kernel delays a write for speed, what happens if the power fails before the delay expires? That is the crash window, and it is the entire subject of Lesson 7.4. This lesson opens the window; the next one installs the glass.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The write path in one sentence',
    text: 'A write is a promise the cache makes instantly and the disk keeps eventually. Everything in this lesson is about how fast the promise can be made; everything in Lesson 7.4 is about what must be true when the keeping is interrupted.',
  },
  {
    kind: 'heading',
    text: 'The I/O stack: the request’s ladder',
  },
  {
    kind: 'para',
    text: 'Start at the top, in user mode. The application calls write — usually through a library wrapper — handing the kernel an open file handle, a pointer to the buffer holding the data, and the number of bytes to move. That is the entire request as the application sees it: direction, target, source, length. From there the request descends a ladder of six levels, and at each level the operating system adds what the level below needs. The census, top to bottom, is worth memorising as a single line:',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'the application — issues the read or the write;',
      'the system call — the kernel’s front door: parameters checked, the trap into kernel mode executed;',
      'the page cache — the intercept: most requests stop here;',
      'the block and device drivers — translate file requests into block requests and speak each device’s dialect;',
      'the device controller — the processor on the device’s side of the bus, commanded through its registers;',
      'the device — the platter itself, where an arm must physically travel.',
    ],
  },
  {
    kind: 'para',
    text: 'A word on the plumbing first, because the last two levels sit at the ends of it. A device attaches at a port; when several devices share one set of wires under a rigidly defined message protocol, the shared wires are a bus. A typical machine has a fast system bus (PCIe, organised into lanes) connecting the processor-memory complex to the quick controllers, and a slower expansion bus for keyboards and serial ports; four disks may hang off one SAS controller in a daisy chain that behaves as a bus. The bus is the road every byte must take — which is why the DMA story near the end of this section is a story about who is allowed to drive on that road.',
  },
  {
    kind: 'para',
    text: 'The second level is the kernel’s front door and its border checkpoint at once. The system-call layer checks the parameters — is the handle open, is the buffer address valid, is the count sane — and executes the trap instruction that switches the CPU into kernel mode; Lesson 6.2 met this mechanism as the software interrupt, and it is worth noticing that a system call is given a relatively low interrupt priority: serving a device before its buffer overflows is more urgent than starting a request for an application. Everything below this line is privileged. I/O instructions are protected instructions, and the controller’s registers — often mapped into the processor’s own address space — are guarded like any other kernel memory. A user process may not program a controller, full stop. If it could, any buggy or merely curious program could corrupt a disk, and the ladder’s second level exists to make that impossible.',
  },
  {
    kind: 'para',
    text: 'The third level is the one this lesson is named for: the page cache, sitting in kernel memory, holding pages that are copies of file blocks. On a read, if the wanted block is already there, the request is served on the spot and never descends further — reads are served from the cache on hits. On a write, the data lands here first, and the level below is told only later, at a moment of policy. How much later is the single biggest decision in the whole write path, and it gets its own section below. For now, fix the cache’s position on the ladder: above it the system-call layer, below it the drivers — and inside it, for a while, the only copy of your data the machine will admit to having.',
  },
  {
    kind: 'para',
    text: 'The fourth level splits into two cooperating layers. The generic block layer receives requests addressed to files and emits requests addressed to blocks — the translation that Lesson 7.2’s allocation methods made possible. The device driver is the kernel’s expert on one particular piece of hardware: it knows the controller’s command language, its queue depths, its bad-sector manners. Each device owns a wait queue, and a device-status table tracks every device’s state — idle, busy, malfunctioning — together with the requests pending against it. Notice what this means: by the time a request reaches level four, it has joined a crowd. Which member of the crowd goes first is a decision, not an accident — and that decision is disk scheduling, the subject of this lesson’s second half.',
  },
  {
    kind: 'para',
    text: 'The fifth level is the device controller: a processor in its own right, with microcode and private memory, sitting across the bus. The disk’s own controller board does its own prefetching, buffering and bad-sector remapping — a small operating system of its own. The host converses with it through four registers: data-in, which the host reads; data-out, which the host writes; status, in which the controller reports busy, ready or error; and control, through which the host starts commands. The classical handshake reads like a ballet score: the host waits for the busy bit to clear, writes a byte into data-out and sets the command-ready bit; the controller notices, sets busy, moves the byte, then clears command-ready and busy again. If the host simply spins in a loop reading the status register, that is polling — three instruction cycles per check, cheap when the device answers quickly, ruinous when the device is a disk that takes milliseconds per request while useful work waits.',
  },
  {
    kind: 'para',
    text: 'Which is why completion is announced, not awaited. The processor has an interrupt-request line, sensed between instructions; when a controller asserts it, the CPU saves state, jumps through the interrupt vector — a table of handler addresses — to the handler for that device, and later resumes exactly where it left off. Priorities matter: high-priority interrupts can preempt low ones, and kernels commonly split the work so that the urgent part (record the status, clear the device, start the next pending I/O) runs immediately while the merely necessary part (copy the data out to the waiting process, wake it) runs later at lower priority. Lesson 6.2’s page fault is this same machinery in different clothes: the fault suspends the process, the handler schedules the page-in, and a second process runs while the device works. An I/O completion is the mirror image — the interrupt carries the news that the wait is over, and the waiter goes back on the ready queue. This happens constantly: a quiet desktop counts tens of thousands of interrupts in ten seconds, and a loaded server counts hundreds of thousands per second.',
  },
  {
    kind: 'figure',
    caption:
      'The I/O stack as a ladder: an application’s write descends through the system-call layer, the page cache and the block/device drivers to the device controller and the device itself. The completion interrupt (amber) climbs back up, while the dashed DMA bypass carries the block between memory and the controller without the CPU — one interrupt at the end.',
    svg: os73IoStackSvg(),
  },
  {
    kind: 'para',
    text: 'One more actor completes the stack. For a device that moves whole blocks, feeding the controller one byte per register write would burn a general-purpose CPU on courier duty — that is programmed I/O, and on a disk it is precisely as wasteful as it sounds. The cure is direct memory access. The driver writes a small command block into memory — a pointer to the source, a pointer to the destination, a count of bytes — and hands the DMA controller that block’s address. From then on the DMA controller runs the memory bus itself, seizing bus cycles one at a time (stealing them, in the honest phrase — the CPU keeps executing as long as its working set sits in its caches, merely finding the bus occasionally occupied), moves the entire block without the CPU’s help, and, when the last byte has crossed, raises exactly one interrupt.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The DMA honesty',
    text: 'The controller moves the block without the CPU, then interrupts once. Not one interrupt per byte, not a polling loop, not the application’s problem — the CPU’s entire involvement in a block transfer is a setup, a few stolen bus cycles, and a single wake-up call at the end.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'port / bus',
        def: 'the connection point where a device attaches, and the shared set of wires (under a rigid message protocol) that several devices may share — the road every byte takes.',
      },
      {
        term: 'device controller',
        def: 'the electronics that operate a port, a bus or a device; the disk’s controller is the processor on the drive’s own board, commanded through its registers.',
      },
      {
        term: 'device driver',
        def: 'the kernel module that knows one device’s dialect: it accepts generic block requests and emits the commands that device’s controller understands.',
      },
      {
        term: 'polling',
        def: 'busy-waiting on the controller’s status register — cheap per check, ruinous when the device is slow and other work waits.',
      },
      {
        term: 'interrupt',
        def: 'the hardware mechanism by which a controller announces an event; the CPU senses the request line between instructions, saves state, and dispatches through the interrupt vector.',
      },
      {
        term: 'programmed I/O',
        def: 'the unoffloaded alternative: the CPU itself moves the data through the controller’s registers, a byte or a word at a time.',
      },
      {
        term: 'DMA (direct memory access)',
        def: 'the offload: a DMA controller moves a whole block between memory and the controller across the bus, cycle-stealing from the CPU, and raises one interrupt at the end.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The write path: where a write stops first',
  },
  {
    kind: 'para',
    text: 'Now follow one write down the ladder and watch where it is allowed to stop. The census is short enough to memorise. A write lands in the page cache first — the target page is updated and marked dirty: changed in memory, owed to the disk. Reads are served from the cache on hits. The descent to the platter is then a policy choice with two honest poles. Write-through pushes through to disk at each write: the call does not return success until the block is durable on the platter. Write-back flushes lazily: the call returns the moment the page is dirty in the cache, and the actual transfer happens later — seconds later, perhaps, batched with its neighbours, at a moment of the kernel’s choosing.',
  },
  {
    kind: 'para',
    text: 'Write-through is the safe pole. An acknowledged write is a durable write — a promise already kept — and its failure modes are boring in the best way. Databases buy this deliberately: the open call carries a flag asking for synchronous writes, because a database’s atomic transactions need data to reach stable storage in a demanded order — a demand whose full story is Lesson 7.4’s. Safe, and slow: every write pays the chasm in full — the seek, the rotation, the transfer — while the application waits. A workload that writes a hundred small records in a row buys a hundred round trips to the slowest component in the machine, one per record, with the CPU idling between them.',
  },
  {
    kind: 'para',
    text: 'The dirty mark itself is an old friend in new clothes. Lesson 6.2’s page-table entries carry a dirty bit meaning exactly this — the page has changed in memory and the backing store’s copy is stale. Lesson 7.1’s inode carries the timestamps and the block pointers — the metadata any eventual flush must respect. And when the page cache unifies with virtual memory, as it does on Linux, Solaris and Windows, the same physical frame plays all the roles at once — a file’s block, a process’s page, a cache entry — with one dirty bit telling the truth for all of them. That unification is close ahead; first, the lazy pole of the policy, and the window it opens.',
  },
]
