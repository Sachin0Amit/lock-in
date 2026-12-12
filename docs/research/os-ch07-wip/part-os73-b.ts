import type { Block } from '../../../src/data/library/types'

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
    `<rect x="${x}" y="${y}" width="${w}" height="32" rx="6" fill="${fill}" stroke="#16a34a" stroke-width="1.5"/>`
  const label = (x: number, y: number, t: string) =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="#166534" font-size="11">${t}</text>`
  return `<svg viewBox="0 0 680 300" role="img" aria-label="Two panels contrast write-through and write-back for one write call: write-through passes through the page cache to the platter and returns only after the disk confirms; write-back marks the page dirty, returns immediately, and a lazy flush reaches the platter later — the gap between return and flush is the crash window that lesson 7.4’s journal closes." ${font}>
<text x="340" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">one write, two policies — the moment of return is the whole difference</text>
<rect x="16" y="36" width="316" height="226" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="174" y="56" text-anchor="middle" fill="#166534" font-size="13" font-weight="700">write-through — safe, slow</text>
${box(94, 70, 160, '#ffedd5')}
${label(174, 90, 'the write() call')}
${box(94, 118, 160, '#ffedd5')}
${label(174, 138, 'page cache — passes through')}
${box(94, 166, 160, '#ffedd5')}
${label(174, 186, 'the platter — confirmed')}
<line x1="174" y1="104" x2="174" y2="112" stroke="#ea580c" stroke-width="2"/>
${head(174, 114, 0, 1, '#ea580c')}
<line x1="174" y1="152" x2="174" y2="160" stroke="#ea580c" stroke-width="2"/>
${head(174, 162, 0, 1, '#ea580c')}
<polyline points="258,182 292,182 292,86 264,86" fill="none" stroke="#0d9488" stroke-width="2" stroke-dasharray="5,4"/>
${head(258, 86, -1, 0, '#0d9488')}
<text x="174" y="232" text-anchor="middle" fill="#65a30d" font-size="10.5">the call returns only after the platter confirms</text>
<text x="174" y="246" text-anchor="middle" fill="#65a30d" font-size="10.5">— every write pays the chasm, every time</text>
<rect x="348" y="36" width="316" height="226" rx="8" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
<text x="506" y="56" text-anchor="middle" fill="#166534" font-size="13" font-weight="700">write-back — lazy, fast, honest risk</text>
${box(426, 70, 160, '#fef3c7')}
${label(506, 90, 'the write() call')}
${box(426, 118, 160, '#fef3c7')}
${label(506, 138, 'page cache — marked dirty')}
<circle cx="586" cy="118" r="9" fill="#ea580c"/>
<text x="586" y="122" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">D</text>
${box(426, 166, 150, '#fef3c7')}
${label(501, 186, 'the platter — eventually')}
<line x1="506" y1="104" x2="506" y2="112" stroke="#ea580c" stroke-width="2"/>
${head(506, 114, 0, 1, '#ea580c')}
<line x1="506" y1="152" x2="506" y2="160" stroke="#d97706" stroke-width="2" stroke-dasharray="4,3"/>
${head(506, 162, 0, 1, '#d97706')}
<text x="432" y="161" fill="#d97706" font-size="9">lazy flush</text>
<polyline points="422,134 398,134 398,86 414,86" fill="none" stroke="#0d9488" stroke-width="2" stroke-dasharray="5,4"/>
${head(420, 86, 1, 0, '#0d9488')}
<line x1="636" y1="138" x2="636" y2="180" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
${head(636, 136, 0, -1, '#dc2626')}
${head(636, 182, 0, 1, '#dc2626')}
<text x="628" y="156" text-anchor="end" fill="#dc2626" font-size="10.5" font-weight="700">the crash</text>
<text x="628" y="170" text-anchor="end" fill="#dc2626" font-size="10.5" font-weight="700">window</text>
<text x="506" y="232" text-anchor="middle" fill="#dc2626" font-size="10.5">a crash inside the window loses the dirty write</text>
<text x="506" y="246" text-anchor="middle" fill="#dc2626" font-size="10.5">— lesson 7.4’s journal closes it</text>
<text x="340" y="282" text-anchor="middle" fill="#0f766e" font-size="10">solid orange = the write descends · dashed teal = the call returns · dashed amber = the lazy flush · red = the crash window</text>
</svg>`
}

function os73StarvationWitnessSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const cx = (c: number) => 60 + 5.6 * c
  const cyls = [0, 9, 12, 34, 40, 58, 78, 90, 99]
  const reqs = [9, 12, 34, 58, 78]
  const ticks = cyls
    .map((c) => `<line x1="${cx(c).toFixed(1)}" y1="47" x2="${cx(c).toFixed(1)}" y2="57" stroke="#0f766e" stroke-width="1.2"/>`)
    .join('')
  const dots = reqs.map((c) => `<circle cx="${cx(c).toFixed(1)}" cy="52" r="3.5" fill="#d97706"/>`).join('')
  const nums = cyls
    .map((c) => `<text x="${cx(c).toFixed(1)}" y="70" text-anchor="middle" fill="#0f766e" font-size="10">${c}</text>`)
    .join('')
  const rows = [
    ['1', 'cylinder 34', '6', '56 away', '#166534'],
    ['2', 'cylinder 12', '22', '78 away', '#166534'],
    ['3', 'cylinder 9', '3', '81 away — the peak', '#dc2626'],
    ['4', 'cylinder 58', '49', '32 away', '#166534'],
    ['5', 'cylinder 78', '20', '12 away', '#166534'],
    ['6', 'cylinder 90', '12', 'served — the queue is empty', '#16a34a'],
  ]
  const seps = [106, 130, 156, 182, 208, 234, 260]
    .map((y) => `<line x1="70" y1="${y}" x2="610" y2="${y}" stroke="#fcd34d" stroke-width="1"/>`)
    .join('')
  const table = rows
    .map(
      (r, i) =>
        `<text x="90" y="${124 + 26 * i}" fill="#166534" font-size="11">${r[0]}</text>` +
        `<text x="170" y="${124 + 26 * i}" fill="#166534" font-size="11">${r[1]}</text>` +
        `<text x="330" y="${124 + 26 * i}" fill="#d97706" font-size="11" font-weight="700">${r[2]}</text>` +
        `<text x="430" y="${124 + 26 * i}" fill="${r[4]}" font-size="11"${r[4] === '#166534' ? '' : ' font-weight="700"'}>${r[3]}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 680 308" role="img" aria-label="The starvation witness: on the pinned queue with head at 40, SSTF’s greedy picks are 34, 12, 9, 58, 78 and finally 90 — although 90 arrived fourth of six. Its distance from the head grows from 50 to 56, 78 and 81 cylinders before shrinking to 32 and 12; under a sustained stream of nearer requests it would never be served." ${font}>
<text x="340" y="20" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the starvation witness — request 90 arrived fourth; SSTF serves it sixth</text>
<line x1="60" y1="52" x2="615" y2="52" stroke="#0f766e" stroke-width="1.5"/>
${ticks}
${dots}
<circle cx="${cx(90).toFixed(1)}" cy="52" r="4.5" fill="#dc2626"/>
<polygon points="284,46.5 289.5,52 284,57.5 278.5,52" fill="#0d9488"/>
${nums}
<text x="${cx(90).toFixed(1)}" y="38" text-anchor="middle" fill="#dc2626" font-size="10" font-weight="700">90 — arrived 4th</text>
<text x="90" y="98" fill="#166534" font-size="11" font-weight="700">pick</text>
<text x="170" y="98" fill="#166534" font-size="11" font-weight="700">chosen (nearest)</text>
<text x="330" y="98" fill="#166534" font-size="11" font-weight="700">walked</text>
<text x="430" y="98" fill="#166534" font-size="11" font-weight="700">where 90 sits now</text>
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
    .map((c) => `<line x1="${X(c).toFixed(1)}" y1="90" x2="${X(c).toFixed(1)}" y2="528" stroke="#5eead4" stroke-width="0.75" stroke-dasharray="1,6"/>`)
    .join('')
  const rulerC = [0, 9, 12, 34, 40, 58, 78, 90, 99]
  const ticks = rulerC
    .map((c) => `<line x1="${X(c).toFixed(1)}" y1="44" x2="${X(c).toFixed(1)}" y2="52" stroke="#0f766e" stroke-width="1.2"/>`)
    .join('')
  const nums = rulerC
    .map((c) => `<text x="${X(c).toFixed(1)}" y="64" text-anchor="middle" fill="#0f766e" font-size="10">${c}</text>`)
    .join('')
  const dots = [9, 12, 34, 58, 78, 90]
    .map((c) => `<circle cx="${X(c).toFixed(1)}" cy="48" r="3.5" fill="#d97706"/>`)
    .join('')
  const seps = [96, 204, 312, 420]
    .map((y) => `<line x1="36" y1="${y}" x2="644" y2="${y}" stroke="#fcd34d" stroke-width="1" stroke-dasharray="2,4"/>`)
    .join('')
  const diamond = (y: number) => `<polygon points="286,${y - 5} 291,${y} 286,${y + 5} 281,${y}" fill="#0d9488"/>`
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
      `<line x1="70" y1="${top + 103}" x2="605" y2="${top + 103}" stroke="#5eead4" stroke-width="1" stroke-dasharray="3,4"/>`
    )
  }
  const lanes = [
    { top: 100, color: '#ea580c', seq: [40, 12, 78, 9, 90, 34, 58], title: 'FCFS — the arrival order: 12 · 78 · 9 · 90 · 34 · 58', total: 'total 324' },
    { top: 208, color: '#d97706', seq: [40, 34, 12, 9, 58, 78, 90], title: 'SSTF — greed picks the nearest: 34 · 12 · 9 · 58 · 78 · 90', total: 'total 112' },
    { top: 316, color: '#16a34a', seq: [40, 58, 78, 90, 34, 12, 9], title: 'SCAN (up) — the elevator: up 58 · 78 · 90, down 34 · 12 · 9', total: 'total 131' },
    { top: 424, color: '#0d9488', seq: [40, 58, 78, 90, 9, 12, 34], title: 'C-SCAN — one-way: up 58 · 78 · 90, wrap to 0, up 9 · 12 · 34', total: 'total 84 charged' },
  ]
  const laneArt = lanes
    .map(
      (l) =>
        `<text x="70" y="${l.top + 16}" fill="#166534" font-size="11">${l.title}</text>` +
        `<text x="604" y="${l.top + 16}" text-anchor="end" fill="${l.color}" font-size="12.5" font-weight="700">${l.total}</text>` +
        walk(l.top, l.seq, l.color, l === lanes[3])
    )
    .join('')
  return `<svg viewBox="0 0 680 548" role="img" aria-label="Four disk-scheduling walks on one cylinder axis from 0 to 99: head starts at cylinder 40 with requests 12, 78, 9, 90, 34 and 58. FCFS follows arrival order for 324 cylinders; SSTF picks 34, 12, 9, 58, 78, 90 for 112; SCAN sweeps up through 58, 78, 90 then down through 34, 12, 9 for 131; C-SCAN sweeps up to 90, wraps to 0, and rises through 9, 12, 34 for 84 charged cylinders." ${font}>
<text x="340" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">one queue, four walks — head at 40 · requests arrive 12, 78, 9, 90, 34, 58</text>
<line x1="70" y1="48" x2="605" y2="48" stroke="#0f766e" stroke-width="1.5"/>
${ticks}
${dots}
<polygon points="286,42.5 291.5,48 286,53.5 280.5,48" fill="#0d9488"/>
${nums}
<text x="286" y="36" text-anchor="middle" fill="#0d9488" font-size="10" font-weight="700">head at 40</text>
<text x="340" y="80" text-anchor="middle" fill="#0f766e" font-size="10">amber dots = the six pending requests · teal diamond = the head starts at cylinder 40</text>
${seps}
${grid}
${laneArt}
<text x="568" y="377" fill="#16a34a" font-size="9.5" ${halo}>the turn at 90 —</text>
<text x="568" y="389" fill="#16a34a" font-size="9.5" ${halo}>no request above it</text>
<text x="330" y="472" text-anchor="middle" fill="#0d9488" font-size="9.5" ${halo}>wrap to 0 — the return services nobody</text>
</svg>`
}

/* ------------------------------------------------------------------ */
/* Seat 7.3 — middle third: the write path (continued) + disk scheduling */
/* ------------------------------------------------------------------ */

export const blocks73b: Block[] = [
  {
    kind: 'para',
    text: 'Write-back is the fast pole, and the honest one. The call returns as soon as the page is dirty — microseconds of CPU work, none of it waiting on the platter. The flush happens later, in bulk: a kernel thread (the flusher) walks the dirty pages in batches, sorts what it gathers so the arm moves once per region rather than once per page, and pays the chasm once for a whole neighbourhood of writes. A hundred small records become a few large, well-ordered transfers. The price is printed on the label: between the moment write() returns success and the moment the flush completes, the platter does not yet hold your data. If the power fails inside that gap, the dirty pages die in memory and the file on disk is stale — possibly inconsistent with its own metadata, a size updated for data that never landed or data landed with no size to name it. That gap is the crash window, and it is not a corner case to mumble about: it is the single most consequential design trade in storage, the reason journals exist, and the whole subject of Lesson 7.4. Write-back is not a bug; it is a loan. Journals are the repayment insurance.',
  },
  {
    kind: 'para',
    text: 'Reads get the mirror-image treatment. A read that misses the cache must cross the chasm and wait — but the kernel suspects what you will ask next. Read-ahead is the prefetch: when a page is requested, the block layer also reads several subsequent pages and caches them, so the next sequential read hits in memory. For a file being read front to back, this converts a thousand small trips into a few large ones — and large transfers are exactly what the efficiency principles of the final section prescribe. The honest complement is free-behind: for a strictly sequential reader, the page just read will never be wanted again, so it is released rather than hoarded. Both directions of the path are being managed by prediction, and prediction is the whole game.',
  },
  {
    kind: 'para',
    text: 'Now the unification, which is where Lesson 6.2 returns in earnest. A page cache uses virtual-memory machinery to cache file data as pages rather than as file-system-shaped blocks — and several systems (Linux, Solaris, Windows) go further, caching process pages and file pages in the same pool: unified virtual memory. Before unification, systems kept a buffer cache for block I/O and a separate page cache for mapped files — and a file touched both ways was cached twice. Double caching wastes memory on the second copy and wastes CPU cycles moving data between two pools that must never be allowed to disagree. After unification there is one pool, one copy, one replacement policy. Notice what this means physically: the frame holding a cached file page is the very frame a process’s page table can point at. Lesson 6.2’s mapped file and this chapter’s cached block are one object with two names — when a process maps a file and writes through the mapping, it is writing the page cache directly, and the dirty bit it sets is the same dirty bit the write() path sets.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. A write narrated end to end',
    steps: [
      'Take a plain scenario: an editor saves a 4-KB block to a file it has open, under the default policy — write-back.',
      'So, the call descends the ladder: write() hands the kernel the handle, the buffer and the length; the system-call layer checks them and traps; the page cache finds the file’s page, copies the new bytes in, and marks the page dirty.',
      'Now, the call returns — success, in microseconds. Nothing has touched the platter; the dirty page is the only copy of the new bytes that exists.',
      'So, seconds later, the flusher gathers this page with its dirty neighbours, sorts them so the arm sweeps once, and DMA carries them down: the controller moves each block without the CPU, then interrupts once per batch.',
      'Now, check the alternative: under write-through, step three would instead have pushed the block through to the platter before returning — the same write, plus a seek, a rotation and a transfer spent waiting.',
      'Hence the honest summary: under write-back the write was fast because, for a while, it was only a promise; the platter caught up at the flusher’s convenience; and a power failure inside the gap is exactly the event Lesson 7.4’s journal is built to survive.',
    ],
    figures: [
      {
        caption:
          'One write, two policies. Write-through: the call returns only after the platter confirms — every write pays the chasm. Write-back: the call returns the moment the page is dirty; the lazy flush reaches the platter later, and the red gap between them is the crash window Lesson 7.4 closes.',
        svg: os73WriteBackPanelSvg(),
      },
    ],
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'page cache',
        def: 'kernel memory holding pages that are copies of file blocks; the level where reads hit and writes land.',
      },
      {
        term: 'dirty page',
        def: 'a cached page changed in memory whose backing block is now stale; the flush owes the disk.',
      },
      {
        term: 'write-through',
        def: 'the policy that pushes every write through to the disk before the call returns: safe, slow.',
      },
      {
        term: 'write-back',
        def: 'the policy that returns as soon as the page is dirty and flushes later, batched: fast — and the durability question Lesson 7.4 answers.',
      },
      {
        term: 'read-ahead',
        def: 'the prefetch: a requested page plus several subsequent pages are read and cached together, betting the read is sequential.',
      },
      {
        term: 'unified virtual memory',
        def: 'one cache pool holding both process pages and file pages, so a mapped file and a read file share a single copy — 6.2 and this chapter meeting in one frame.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'Disk scheduling: four walks, four prices',
  },
  {
    kind: 'para',
    text: 'Back down at level four of the ladder: the crowd. When many processes read and write at once, requests pile up on each device’s wait queue — and on a hard disk, the order they are served changes how far the arm travels. HDD access time has three parts: the seek (the arm moving to the cylinder), the rotational latency (the platter turning the wanted sector under the head), and the transfer itself. The scheduler attacks the seek term — the largest, and the only one queue ordering can control; rotational position is hidden inside the drive and usually left alone. Modern drives do not even expose real cylinder numbers: the kernel sees logical block addresses and assumes, roughly, that nearby LBAs mean nearby physical locations — a good-enough approximation that keeps all of this arithmetic alive.',
  },
  {
    kind: 'para',
    text: 'Our own queue, to be walked four ways. The head rests at cylinder 40; six requests arrive, in this order: 12, 78, 9, 90, 34, 58. Number the platter’s cylinders 0 to 99 for the picture. Same six requests, four service orders — and four very different totals.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The four walks computed',
    steps: [
      'Take FCFS first, the do-nothing policy: service strictly in arrival order — 12, 78, 9, 90, 34, 58.',
      'So, the legs: 40 to 12 is 28, 12 to 78 is 66, 78 to 9 is 69, 9 to 90 is 81, 90 to 34 is 56, 34 to 58 is 24 — the total is 28 + 66 + 69 + 81 + 56 + 24 = 324 cylinders.',
      'Now SSTF — shortest seek time first: at each moment, serve the request nearest the head. From 40 the nearest is 34 (6 away); from 34 it is 12 (22); from 12, 9 (3); from 9, 58 (49); from 58, 78 (20); from 78, 90 (12). Total: 6 + 22 + 3 + 49 + 20 + 12 = 112.',
      'Now SCAN, moving up — the elevator: sweep one direction servicing as you go, then reverse. Up from 40: 58, 78, 90; nothing waits above 90, so the arm turns and walks down: 34, 12, 9. Total: 50 up + 81 down = 131.',
      'Now C-SCAN — service upward only: up from 40 through 58, 78, 90; wrap to 0 without servicing; then rise through 9, 12, 34. The ledger charges the two serving sweeps — 50 up, then 34 up from zero — for a total of 84; the return flight books nothing.',
      'Check the pattern the four numbers print: SSTF 112 < SCAN 131 < FCFS 324, with C-SCAN’s 84 charged under its one-way convention. Order alone cut the travel by nearly two-thirds.',
      'Hence the punchline every examination wants: same queue, same disk, same arm — the service order is the performance.',
    ],
  },
  {
    kind: 'figure',
    caption:
      'One cylinder axis (0 to 99), four walks, one queue: head at 40, requests 12, 78, 9, 90, 34, 58. FCFS zigzags in arrival order for 324 cylinders; SSTF’s greed (34, 12, 9, 58, 78, 90) walks 112; SCAN sweeps up through 58, 78, 90 then down through 34, 12, 9 for 131; C-SCAN sweeps up to 90, wraps to 0, and rises through 9, 12, 34 for 84 charged cylinders.',
    svg: os73FourSchedulersSvg(),
  },
  {
    kind: 'para',
    text: 'Read the spread slowly, because each number is a character study. FCFS at 324 is fairness without thought — no request jumps the queue, and the arm pays for the principle by thrashing: the run from 78 down to 9 and back up to 90 is a wild cross-platter commute that serving 9 and 90 together would have avoided. SSTF at 112 is greed: at every single moment it does the locally cheapest thing, and on this queue the greed happens to be nearly globally kind. SCAN at 131 is the elevator — it gives up a little total travel relative to greed in exchange for a guarantee no greedy policy can make: everyone in the building gets served when the arm comes by. C-SCAN’s charged 84 comes with an asterisk worth printing. The return sweep from 90 back to 0 crosses 90 cylinders while servicing nobody — charge the return, and the arm has physically travelled 50 + 90 + 34 = 174 cylinders, double the charged 84. The uniform wait is bought with a long empty flight; the convention that books only the serving sweeps is the usual examination ledger, and it is the one our 84 pins.',
  },
  {
    kind: 'table',
    caption: 'The four-scheduler ledger on the pinned queue (head at 40; requests arrive 12, 78, 9, 90, 34, 58).',
    head: ['policy', 'service order', 'total cylinders', 'character'],
    rows: [
      ['FCFS', '12 · 78 · 9 · 90 · 34 · 58', '324', 'intrinsically fair — and the arm thrashes'],
      ['SSTF', '34 · 12 · 9 · 58 · 78 · 90', '112', 'greed: fewest cylinders, longest faces'],
      ['SCAN (up)', '58 · 78 · 90 · 34 · 12 · 9', '131', 'the elevator — one direction, then the other'],
      ['C-SCAN', '58 · 78 · 90 · 9 · 12 · 34', '84 charged', 'one-way service — the uniform wait'],
    ],
  },
  {
    kind: 'para',
    text: 'The SSTF number hides a debt. On our queue, the request at 90 arrived fourth of six and was served sixth of six — the greed walked away from it three times over before it ever turned back. Worse: while nearer requests kept winning, 90’s distance from the head grew; the arm’s pursuit of local bargains took it steadily further from the far request. If the middle of the platter keeps feeding the queue — and on a busy system, it does — the far request can wait indefinitely. SSTF can starve far requests; that is the closest-first greed’s price. None of the others has this failure by design: FCFS serves strictly in order; SCAN’s sweep is a promise that the arm will pass your way; C-SCAN’s one-way loop with the wrap is the same promise made uniform — everyone waits at most one revolution of the policy. Absolute fairness is still not guaranteed under crushing load, which is why real kernels added aging on top: Linux’s deadline scheduler kept separate read and write queues (reads prioritised, because processes block on reads far more often than on writes), sorted by logical block order, and switched to any request older than a configured age — about half a second by default.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The starvation witnessed',
    steps: [
      'Take request 90 from the pinned queue: it arrives fourth, in the arrival order 12, 78, 9, 90, 34, 58.',
      'So, at the start the head sits at 40, and 90 lies 50 cylinders away — the farthest of the six.',
      'Now, watch the greed pick: 34 (6 away), then 12 (22), then 9 (3) — and after each pick, 90’s distance reads 56, then 78, then 81. The far request is getting farther.',
      'Now, 58 (49 away) and 78 (20) win next — 90 shrinks to 32, then to 12 — and only when the queue has drained does the greedy picker finally walk to 90.',
      'Check the ledger: 90 waited through five services that each looked cheaper, and its wait had no bound except the queue going dry.',
      'Hence the honesty: had anything kept arriving nearer the middle, 90 would still be waiting — the greed is a policy, and starvation is its price. On an SSD none of this drama exists: no arm, no seek, no starvation geometry — the scheduler degenerates.',
    ],
    figures: [
      {
        caption:
          'The pinned SSTF walk as a ledger of greed: each row is one pick (chosen, cylinders walked) beside request 90’s current distance — 50 at the start, drifting out to 81 while nearer requests win, until the queue drains and 90 is finally served sixth of six.',
        svg: os73StarvationWitnessSvg(),
      },
    ],
  },
  {
    kind: 'para',
    text: 'Two refinements close the census. LOOK is SCAN with the empty ride removed: the arm goes only as far as the last request in its current direction and turns there — it looks before travelling to the edge. On our queue the SCAN walk already turned at 90 because nothing lay above it, so SCAN and LOOK coincide at 131; had a request waited at 95, pure SCAN would have ridden past it to the edge and back, while LOOK would have turned at 95 — the refinement never pays for cylinders no request asked to reach. C-LOOK applies the same trim to C-SCAN’s sweep. And then comes the honest admission that retires the whole subject: none of this arithmetic applies to a solid-state device. An SSD has no seek arm — from the scheduler’s point of view every logical block is equally far — so the seek-minimising game has no board to play on, and the scheduler degenerates: NVM devices commonly use a simple FCFS policy, with merging of adjacent requests (Linux’s NOOP scheduler was built exactly so). Reads on flash cost about the same wherever they land; writes do not — erase blocks, wear and garbage collection make write service time uneven — so some solid-state schedulers merge only adjacent writes and leave reads in FCFS order. The gap between the device classes is not subtle: an HDD manages hundreds of input-output operations per second; an SSD manages hundreds of thousands. Scheduling matters exactly where the mechanics does.',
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
    note: 'the scheduler attacks the seek term — the largest, and the only one queue ordering controls.',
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
    text: 'The disk-scheduling walk is one of the most reliably numerical questions in the systems syllabus: given a head position and a request list, compute the total head movement under FCFS, SSTF, SCAN and C-SCAN — the totals 324, 112, 131 and 84 on our queue are the pattern to internalise. The traps are conventional, so learn the conventions: charge both sweeps for SCAN (50 up + 81 down); SSTF is re-decided after every service, never sorted once; C-SCAN’s return sweep is usually left uncharged or charged whole — say which convention you use; and LOOK turns at the last request, not the disk edge, so on a queue with nothing beyond the extreme request, SCAN’s total is LOOK’s total.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'seek time',
        def: 'the arm’s trip to the wanted cylinder — the term disk scheduling exists to minimise.',
      },
      {
        term: 'rotational latency',
        def: 'the platter’s turn bringing the wanted sector under the head; usually unscheduled, because the drive hides the rotational position.',
      },
      {
        term: 'FCFS',
        def: 'first come, first served: intrinsic fairness, and a thrashing arm — 324 cylinders on our queue.',
      },
      {
        term: 'SSTF',
        def: 'shortest seek time first: serve the nearest request next — fewest cylinders (112 here), and it can starve the far ones.',
      },
      {
        term: 'SCAN',
        def: 'the elevator: sweep one direction servicing as you go, then reverse; LOOK is the trim that turns at the last request instead of the edge — 131 on our queue, where SCAN and LOOK coincide.',
      },
      {
        term: 'C-SCAN',
        def: 'circular SCAN: service only while moving one way, wrap to the start, repeat — the uniform wait, paid for with an empty return flight (84 charged here).',
      },
    ],
  },
]
