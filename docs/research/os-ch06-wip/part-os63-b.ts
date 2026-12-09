import type { Block } from '../../../src/data/library/types'

// Seat 6.3 — part b: SVG builders used in this file (copy-on-write panel, census table)
// + the MIDDLE third of the lesson. House palette (vivid warm only): #16a34a, #166534,
// #65a30d, #0d9488, #0f766e, #d97706, #ea580c, #dc2626, panels #fef3c7 / #ffedd5,
// separators #fcd34d, faint grids #5eead4; white only inside filled shapes.

function os63Arrow(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  dash = false,
): string {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hx = x2 - 7 * Math.cos(ang)
  const hy = y2 - 7 * Math.sin(ang)
  const p2x = hx - 4.2 * Math.sin(ang)
  const p2y = hy + 4.2 * Math.cos(ang)
  const p3x = hx + 4.2 * Math.sin(ang)
  const p3y = hy - 4.2 * Math.cos(ang)
  return (
    `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="1.6"` +
    (dash ? ' stroke-dasharray="5 4"' : '') +
    `/><polygon points="${x2},${y2} ${p2x},${p2y} ${p3x},${p3y}" fill="${color}"/>`
  )
}

function os63CopyOnWriteSvg(): string {
  let s =
    '<svg viewBox="0 0 780 436" role="img" aria-label="Copy-on-write diagram: before the first write, the child’s page table maps the same read-only frames as the parent and nothing is copied at fork; after the child writes one page, that page is copied to a new writable frame while every other page stays shared.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="390" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#166534">COPY-ON-WRITE — SHARE AT fork(), COPY ON THE FIRST WRITE</text>'
  s +=
    '<text x="190" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">BEFORE: the child shares the parent’s read-only pages</text>'
  s +=
    '<text x="588" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">AFTER: the first write traps — one page is copied</text>'
  s +=
    '<text x="674" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">the child writes p5: protection trap</text>'
  s += '<line x1="385" y1="44" x2="385" y2="404" stroke="#fcd34d" stroke-width="1.5" stroke-dasharray="5 4"/>'

  const table = (
    x: number,
    who: string,
    e1: string,
    e2: string,
    hotSecond: boolean,
  ): string => {
    let t = `<rect x="${x}" y="70" width="140" height="76" rx="8" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`
    t += `<text x="${x + 8}" y="88" font-size="11.5" font-weight="700" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">${who}</text>`
    t += `<text x="${x + 8}" y="108" font-size="11" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">${e1}</text>`
    t += `<text x="${x + 8}" y="126" font-size="11" fill="${hotSecond ? '#ea580c' : '#0f766e'}" font-weight="${hotSecond ? 700 : 400}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${e2}</text>`
    return t
  }
  s += table(36, 'PARENT · table', 'p2 → f5 · R/O', 'p5 → f9 · R/O', false)
  s += table(204, 'CHILD · table', 'p2 → f5 · R/O', 'p5 → f9 · R/O', false)
  s += table(436, 'PARENT · table', 'p2 → f5 · R/O', 'p5 → f9 · R/O', false)
  s += table(604, 'CHILD · table', 'p2 → f5 · R/O', 'p5 → f21 · R/W', true)

  const frame = (
    x: number,
    y: number,
    w: number,
    title: string,
    sub: string,
    hot: boolean,
  ): string => {
    let t = `<rect x="${x}" y="${y}" width="${w}" height="64" rx="8" fill="${hot ? '#ffedd5' : '#fef3c7'}" stroke="${hot ? '#ea580c' : '#16a34a'}" stroke-width="${hot ? 1.8 : 1.5}"/>`
    t += `<text x="${x + 8}" y="${y + 22}" font-size="11.5" font-weight="700" fill="${hot ? '#ea580c' : '#166534'}"} paint-order="stroke" stroke="#ffffff" stroke-width="3">${title}</text>`
    t += `<text x="${x + 8}" y="${y + 42}" font-size="10.5" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">${sub}</text>`
    return t
  }
  s += frame(36, 240, 140, 'frame f5', 'shared · read-only', false)
  s += frame(204, 240, 140, 'frame f9', 'shared · read-only', false)
  s += frame(436, 240, 110, 'frame f5', 'still shared · R/O', false)
  s += frame(566, 240, 110, 'frame f9', 'still shared · R/O', false)
  s += frame(604, 336, 140, 'frame f21 — the copy', 'R/W · one page copied', true)

  // left: both tables point at both frames — sharing
  s += os63Arrow(76, 146, 76, 234, '#16a34a')
  s += os63Arrow(224, 146, 140, 234, '#d97706')
  s += os63Arrow(156, 146, 268, 234, '#16a34a')
  s += os63Arrow(284, 146, 284, 234, '#d97706')
  s +=
    '<text x="190" y="330" text-anchor="middle" font-size="11" fill="#0f766e">fork builds the tables — no frame is copied</text>'

  // right: the written page alone is duplicated
  s += os63Arrow(476, 146, 476, 234, '#16a34a')
  s += os63Arrow(614, 146, 520, 234, '#d97706')
  s += os63Arrow(556, 146, 610, 234, '#16a34a')
  s += os63Arrow(700, 146, 700, 330, '#d97706')
  s += os63Arrow(612, 304, 636, 332, '#d97706', true)
  s +=
    '<text x="598" y="324" text-anchor="end" font-size="10.5" font-weight="700" fill="#d97706">the one written page is copied</text>'

  s += '<line x1="16" y1="392" x2="40" y2="392" stroke="#16a34a" stroke-width="1.8"/>'
  s +=
    '<text x="46" y="396" font-size="10.5" fill="#0f766e">the parent’s mapping</text>'
  s += '<line x1="16" y1="408" x2="40" y2="408" stroke="#d97706" stroke-width="1.8"/>'
  s +=
    '<text x="46" y="412" font-size="10.5" fill="#0f766e">the child’s mapping</text>'
  s +=
    '<text x="390" y="424" text-anchor="middle" font-size="11.5" font-style="italic" fill="#0f766e">a fork of a 1-GB address space that writes one page copies one page — not a gigabyte</text>'
  s += '</g></svg>'
  return s
}

function os63CensusTableSvg(): string {
  const refs = [2, 5, 3, 1, 4, 2, 5, 1, 3, 4, 1, 2, 3, 5, 4, 2]
  const cw = 27
  const x0 = 62
  const walks: {
    name: string
    count: number
    good: boolean
    frames: number[][]
    faults: number[]
    news: number[]
  }[] = [
    {
      name: 'FIFO — first-in, first-out (evict the oldest arrival)',
      count: 12,
      good: true,
      frames: [
        [2, 2, 2, 1, 1, 1, 5, 5, 5, 4, 4, 4, 4, 4, 4, 4],
        [0, 5, 5, 5, 4, 4, 4, 1, 1, 1, 1, 2, 2, 2, 2, 2],
        [0, 0, 3, 3, 3, 2, 2, 2, 3, 3, 3, 3, 3, 5, 5, 5],
      ],
      faults: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 0],
      news: [0, 1, 2, 0, 1, 2, 0, 1, 2, 0, -1, 1, -1, 2, -1, -1],
    },
    {
      name: 'LRU — least recently used (evict the stalest use)',
      count: 15,
      good: false,
      frames: [
        [2, 2, 2, 1, 1, 1, 5, 5, 5, 4, 4, 4, 3, 3, 3, 2],
        [0, 5, 5, 5, 4, 4, 4, 1, 1, 1, 1, 1, 1, 5, 5, 5],
        [0, 0, 3, 3, 3, 2, 2, 2, 3, 3, 3, 2, 2, 2, 4, 4],
      ],
      faults: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1],
      news: [0, 1, 2, 0, 1, 2, 0, 1, 2, 0, -1, 2, 0, 1, 2, 0],
    },
    {
      name: 'clock — second-chance sweep (rows are queue positions)',
      count: 15,
      good: false,
      frames: [
        [2, 2, 2, 1, 1, 1, 5, 5, 5, 4, 4, 4, 4, 5, 5, 5],
        [0, 5, 5, 5, 4, 4, 4, 1, 1, 1, 1, 1, 3, 3, 3, 2],
        [0, 0, 3, 3, 3, 2, 2, 2, 3, 3, 3, 2, 2, 2, 4, 4],
      ],
      faults: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1],
      news: [0, 1, 2, 0, 1, 2, 0, 1, 2, 0, -1, 2, 1, 0, 2, 1],
    },
  ]
  let s =
    '<svg viewBox="0 0 620 510" role="img" aria-label="Replacement census on reference string 2,5,3,1,4,2,5,1,3,4,1,2,3,5,4,2 with three frames: complete frame-row walks for FIFO with 12 faults, LRU with 15 faults, and clock with 15 faults, newly loaded pages highlighted and fault marks dotted under each column.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="310" y="20" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534">THE REPLACEMENT CENSUS — OUR STRING, THREE FRAMES</text>'
  s +=
    '<text x="310" y="38" text-anchor="middle" font-size="11" fill="#0f766e">reference string 2 · 5 · 3 · 1 · 4 · 2 · 5 · 1 · 3 · 4 · 1 · 2 · 3 · 5 · 4 · 2</text>'
  let top = 46
  for (const w of walks) {
    s += `<text x="8" y="${top + 18}" font-size="12.5" font-weight="700" fill="#166534">${w.name}</text>`
    s += `<rect x="498" y="${top + 4}" width="112" height="20" rx="6" fill="${w.good ? '#fef3c7' : '#ffedd5'}" stroke="${w.good ? '#16a34a' : '#dc2626'}" stroke-width="1.5"/>`
    s += `<text x="554" y="${top + 18}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${w.good ? '#166534' : '#dc2626'}">${w.count} faults</text>`
    const refY = top + 28
    for (let j = 0; j < 16; j++) {
      const cx = x0 + j * cw
      s += `<rect x="${cx}" y="${refY}" width="${cw}" height="22" fill="#fef3c7" stroke="#fcd34d" stroke-width="1"/>`
      s += `<text x="${cx + 13.5}" y="${refY + 15}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">${refs[j]}</text>`
    }
    s += `<text x="56" y="${refY + 15}" text-anchor="end" font-size="10.5" fill="#0f766e">reference</text>`
    for (let r = 0; r < 3; r++) {
      const fy = top + 50 + r * 22
      s += `<text x="56" y="${fy + 15}" text-anchor="end" font-size="10.5" fill="#0f766e">frame ${r + 1}</text>`
      for (let j = 0; j < 16; j++) {
        const cx = x0 + j * cw
        const v = w.frames[r][j]
        const isNew = w.news[j] === r
        s += `<rect x="${cx}" y="${fy}" width="${cw}" height="22" fill="${isNew ? '#ffedd5' : 'none'}" stroke="#fcd34d" stroke-width="1"/>`
        if (v > 0) {
          if (isNew) {
            s += `<text x="${cx + 13.5}" y="${fy + 15}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">${v}</text>`
          } else {
            s += `<text x="${cx + 13.5}" y="${fy + 15}" text-anchor="middle" font-size="11" fill="#166534">${v}</text>`
          }
        }
      }
    }
    const fcy = top + 128
    for (let j = 0; j < 16; j++) {
      if (w.faults[j] === 1) {
        s += `<circle cx="${x0 + j * cw + 13.5}" cy="${fcy}" r="3.5" fill="#dc2626"/>`
      }
    }
    s += `<text x="56" y="${fcy + 3.5}" text-anchor="end" font-size="10.5" fill="#0f766e">faults</text>`
    top += 142
  }
  s +=
    '<text x="310" y="484" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">the census: FIFO 12 · LRU 15 · clock 15 faults — and LRU on 4 frames falls to 12</text>'
  s +=
    '<text x="310" y="500" text-anchor="middle" font-size="10.5" font-style="italic" fill="#0d9488">orange cells are newly loaded pages · dots mark faults · empty cells are unfilled frames</text>'
  s += '</g></svg>'
  return s
}

export const blocks63b: Block[] = [
  { kind: 'heading', text: 'Copy-on-Write: fork() Pays Only for What Changes' },
  {
    kind: 'para',
    text: 'Chapter 2 introduced the process-creation pair: fork() duplicates a running process, and exec() immediately throws the duplicate’s image away and loads a new program. Watch that sequence from the memory system’s chair and a scandal appears — the naive fork copies the parent’s entire address space, page by page, into fresh frames, and most of that copying is performed for a customer who never shows up. The child execs, the copied pages are discarded, and the machine has spent an entire address space’s worth of copying to buy a few instructions of duplicated life. Virtual memory supplies the repair, and the repair is pure table-craft.',
  },
  {
    kind: 'para',
    text: '**Copy-on-write** (COW) is the repair’s name. At fork time the kernel does not copy; it maps the child’s page table onto the parent’s frames, entering every shared page in both tables with both entries marked read-only. No frame is duplicated — the fork becomes an exercise in building one more page table, the machinery 6.2 already built, run twice. The pages carry a private agreement between hardware and kernel: read all you like, but the first write will talk to the manager.',
  },
  {
    kind: 'figure',
    caption:
      'Copy-on-write before and after the first write: at fork() the child’s page table maps the parent’s read-only frames and nothing is copied; when the child writes one page, that write traps and only the single written page is copied into a new writable frame — every other page stays shared.',
    svg: os63CopyOnWriteSvg(),
  },
  {
    kind: 'para',
    text: 'The manager is the page-fault handler wearing its other hat. The child’s first write to a shared page meets a read-only PTE and traps — this time as a **protection fault** rather than a not-resident fault. The handler recognizes the copy-on-write marking, takes one frame from the free-frame list, copies that single page into it, re-points the child’s PTE at the copy with the write permission restored, and restarts the write. The bill follows the damage, and only the damage: a fork of a 1-GB address space in which the child writes one page copies one page, not a gigabyte. The parent’s untouched gigabyte is never duplicated at all — and by symmetry the rule protects both sides, since a write by the parent is trapped and serviced exactly the same way.',
  },
  {
    kind: 'para',
    text: 'Two corollaries follow. First, chapter 2’s cheap-fork argument is now literal: the fork/exec pattern stops being wasteful, because the copy never happens for pages exec would discard anyway — cost tracks change, not size. Second, the same sharing machinery carries past fork: system libraries map read-only into many address spaces at once, so one physical copy of the standard C library serves every process that links it, and none of them can tell, because none of them is allowed to write it. BSD-flavored systems add vfork(), an even barer variant in which the parent suspends while the child borrows the address space outright — safe only for the exec-immediately pattern, and living proof that the copy was always optional.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Virtual memory is what makes fork cheap',
    text: 'Without copy-on-write, fork’s cost is proportional to the address space; with it, the cost is proportional to what the child actually changes. The 1-GB address space that writes one page pays for one page. That inversion — pricing by use rather than by declaration — is the practical face of this entire chapter, and it recurs wherever virtual memory meets the resource questions of chapter 5: dedicated devices are priced by possession, but a page frame is priced by touch.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'copy-on-write (COW)',
        def: 'the fork strategy that maps the child onto the parent’s pages marked read-only and copies a page only when some process first writes it — one written page, one copy.',
      },
      {
        term: 'protection fault',
        def: 'the trap raised by a write to a read-only page — under COW, the signal that triggers exactly one copy.',
      },
      {
        term: 'shared pages',
        def: 'frames entered read-only in two or more page tables at once — the state of every page between fork and the first write.',
      },
    ],
  },
  { kind: 'heading', text: 'The Replacement Census: Three Policies, One String' },
  {
    kind: 'para',
    text: 'Sooner or later the free-frame list runs dry — and on purpose. The system over-commits memory deliberately, admitting more processes than the frames could hold fully resident, because it knows most of most programs is idle; that was the opening bet. Then the day arrives: a fault is served, the handler reaches for the free-frame list, and the list is empty — every frame belongs to somebody. Terminating the faulting process breaks the transparency promise, because a program dying for a page the OS promised to lazy-load is a broken promise. Swapping out an entire process is heavy machinery for a one-page need. The proportionate answer is **page replacement**: choose a victim, evict it, and hand its frame to the faulting page.',
  },
  {
    kind: 'para',
    text: 'The seven-step walk grows one branch at step 4. When no free frame exists, “find a free frame” becomes “choose a **victim**” — and the choice drags a cost with it. If the victim is dirty — its modify bit, from 6.2’s protection census, records that the page has been written since it was last read in — its contents must be written back to the backing store before the frame is reused. If the victim is clean, the write-back is skipped entirely: an unmodified page is already faithfully represented on the store, and code pages are the classic case, since they are read in and never written. The dirty bit is thus a halver of I/O, and practical policies grow a second obligation alongside “pick well”: prefer clean victims when quality is otherwise equal.',
  },
  {
    kind: 'algorithm',
    title: 'Page replacement — the fault walk, extended',
    lines: [
      { code: 'trap; save registers and the restart point', note: 'steps 1–3 of the walk are unchanged: the fault is legitimate.' },
      { code: 'if free-frame list is nonempty: frame ← take a frame', note: 'the lucky path — no victim, no eviction.' },
      { code: 'else: victim ← REPLACEMENT_POLICY(resident pages)', note: 'the census’s question: FIFO, LRU, clock, or another policy picks.' },
      { code: 'if dirty(victim): write victim back to the backing store', note: 'clean victims skip this line — the store already holds their contents.' },
      { code: 'read the desired page from the backing store into the frame', note: 'the millisecond step.' },
      { code: 'update PTEs: victim ← invalid, desired ← valid with the frame', note: 'both tables change — one page leaves, one arrives.' },
      { code: 'restart the faulting instruction — its second run succeeds', note: 'the walk’s fixed ending.' },
    ],
    note: 'With no free frame, two page transfers — the write-back and the read-in — can ride on one fault; the dirty bit exists to cancel the first of them whenever it can.',
  },
  {
    kind: 'para',
    text: 'How do we grade a replacement policy? Run it against a **reference string** — the sequence of page numbers a process touches — and count the faults. Two honest reductions keep strings small: keep only the page number, because the offset within the page is irrelevant to residency, and collapse immediate repeats, because a page just referenced cannot fault again on the very next reference to itself. Real traces produce a million addresses a second, so hand-auditable artificial strings carry the classroom. Ours has sixteen references over five distinct pages, run on three frames: **2, 5, 3, 1, 4, 2, 5, 1, 3, 4, 1, 2, 3, 5, 4, 2**. The first three references fault no matter what, because the frames start empty; everything after that is the policy’s own doing.',
  },
  {
    kind: 'figure',
    caption:
      'The replacement census on our string with three frames — the engine’s enumeration, quoted exactly: the three complete walks side by side, each frame row a small grid, newly loaded pages highlighted in their column and fault marks dotted below. FIFO faults 12, LRU faults 15, clock faults 15.',
    svg: os63CensusTableSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Compute the census by hand on our string.',
    steps: [
      'Take the string 2, 5, 3, 1, 4, 2, 5, 1, 3, 4, 1, 2, 3, 5, 4, 2 and three frames; the first three references fault by necessity, because the frames start empty.',
      'So, every later fault is a choice: FIFO evicts the oldest arrival, LRU the least recently used, clock the first frame the hand finds with its reference bit clear.',
      'Now, walk FIFO: after the first ten references all fault, the queue settles, and the eleventh, thirteenth, fifteenth and sixteenth references — pages 1, 3, 4, 2 — hit; the count is 12.',
      'Walk LRU: the same first ten faults, a hit on the eleventh, then five straight faults to the end — the count is 15, the recency heuristic losing to the blind queue on this string.',
      'Walk clock: the hand clears second chances as it sweeps, and the count is 15 as well.',
      'Check the totals against the engine: FIFO 12, LRU 15, clock 15 — and give LRU a fourth frame and it falls to 12, the stack-algorithm guarantee.',
    ],
    answer: 'FIFO 12 · LRU 15 · clock 15 on three frames; LRU falls to 12 on four frames.',
  },
  {
    kind: 'para',
    text: '**FIFO** — first-in, first-out — keeps a queue of pages in arrival order and always evicts the head: the oldest page in memory, no matter how busy it is. On our string the first ten references all fault, because the string keeps asking for pages the queue has just evicted; the hits arrive only at the eleventh (page 1, resident since reference 8), the thirteenth (page 3), the fifteenth (page 4), and the sixteenth (page 2) — twelve faults in all. FIFO’s charm is its price: a queue needs no clock, no counter, and no hardware help. Its flaw is its blindness: arrival age says nothing about use, so a page initialized once at startup and read every microsecond since counts as “oldest” forever, and the queue will evict the busiest page in memory with a clear conscience.',
  },
  {
    kind: 'para',
    text: '**LRU** — least recently used — replaces the page whose last use lies furthest in the past. It is OPT turned around: where the optimal policy asks “who is needed furthest in the future,” LRU asks “who was needed least recently,” betting that the past predicts the future — which is precisely what locality claims. On our string the bet loses: fifteen faults, three worse than FIFO’s twelve, with the eleventh reference the only hit — the recency heuristic walks into the string’s cycling pattern and pays for it. The census honesty is instructive: a smarter heuristic is not a guaranteed winner on every string, and this string happens to reward the blind queue. The deeper problem is the bill — true LRU must update a timestamp or a stack on every single memory reference, and doing that in software would slow every reference by an order of magnitude, so real machines hand the job to approximations.',
  },
  {
    kind: 'para',
    text: 'The standard approximation starts from a hardware gift: the **reference bit** in each PTE, set by the hardware whenever the page is touched. Second-chance — better known as the **clock algorithm** — is FIFO with a conscience: the frames sit in a circular queue under a moving hand, and when a victim is needed, the hand inspects the page it points at. Reference bit clear: evict it. Reference bit set: clear the bit — that is the second chance — advance the hand, and try again, so a page that keeps earning references keeps earning stays while an unforgiven page is evicted on the hand’s next visit. On our string the sweep collects fifteen faults, matching LRU at a fraction of the bookkeeping. And in the degenerate case where every bit is set, the hand clears its way around the whole circle and lands where it started — pure FIFO again.',
  },
  {
    kind: 'para',
    text: 'The yardstick the whole census is measured against is **OPT**, the optimal policy: evict the page that will not be needed for the longest time in the future. OPT is the provable lower bound on faults for a given string and frame count — no policy can do better — and it never suffers the anomaly of the next section. It is also undeployable, because it requires the future reference string, and a running system does not have tomorrow’s newspaper; the same embarrassment keeps SJF a textbook ideal in chapter 3’s scheduling. OPT’s practical role is to grade the field: a new practical policy earns its keep by reporting how close it stays to OPT on real traces, because the optimal count itself can be computed only after the fact, never while it matters.',
  },
  {
    kind: 'para',
    text: 'There are stranger families in the catalogue, kept here for completeness. Counting policies maintain a per-page reference count: LFU evicts the least frequently used page, and MFU the most frequently used — one arguing that a small count means long idle, the other that a small count means freshly loaded and unproven. Both pay for the counting, both approximate OPT poorly (a page hot in an early phase keeps its big count forever and squats in memory after its work is done), and neither is common in practice. The census’s real field is narrower: FIFO for its price, LRU’s approximation for its locality sense, and everything graded by OPT.',
  },
  {
    kind: 'para',
    text: 'Production systems also blunt the costs around the policy. Page buffering keeps a small pool of free frames anyway: the desired page reads into a pool frame at once, the victim is written out afterward in the background, and the freed frame rejoins the pool — the faulting process does not wait for the victim’s write-back. A companion trick writes dirty pages out while the paging device would otherwise sit idle, so victims tend to be clean by the time they are chosen. Some systems go further and remember which page each free frame still holds, so a page evicted by mistake is reclaimed from the pool with no I/O at all — an insurance policy against exactly the wrong-victim problem the census is about.',
  },
  {
    kind: 'para',
    text: 'One more census column matters more than the raw counts. Give LRU a fourth frame and run our string again: twelve faults, down from fifteen — and not because the string got kinder. LRU with $m$ frames always holds the $m$ most recently used pages, so LRU with $m + 1$ frames holds everything the $m$-frame run holds, plus one; gaining a frame can only help. FIFO enjoys no such guarantee, as the next section demonstrates with a witness. The property — faults never increase when frames increase — belongs to policies called **stack algorithms**, and it splits the census cleanly: LRU and OPT have it, FIFO does not.',
  },
  {
    kind: 'table',
    caption: 'The census on our string — engine-enumerated, three frames unless noted',
    head: ['Policy', '3 frames', '4 frames', 'Reading'],
    rows: [
      ['FIFO', '12 faults', 'no guarantee either way', 'the blind queue wins this string'],
      ['LRU', '15 faults', '12 faults', 'recency loses here, but is monotone in frames'],
      ['clock', '15 faults', 'no guarantee either way', 'matches LRU here at FIFO’s price'],
      ['OPT', 'yardstick', 'yardstick', 'provable lower bound; needs the future'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The census is a snapshot, not a ranking',
    text: 'FIFO beat LRU twelve to fifteen on this string; on the next string the ranking can flip, and for scans that revisit old pages before new ones, even MFU can beat LRU. What the census establishes is not “FIFO is better” but two durable facts: OPT is the bound everything is graded against, and stack algorithms are monotone in frames. Any exam answer that claims LRU always beats FIFO is claiming something no census supports — the counts are string-dependent, and only the structural properties generalize.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'reference string',
        def: 'the sequence of page numbers a process references, with offsets dropped and immediate repeats collapsed — the test data of replacement studies.',
      },
      {
        term: 'victim',
        def: 'the page a replacement policy chooses to evict when a fault arrives and no frame is free.',
      },
      {
        term: 'second-chance (clock) algorithm',
        def: 'FIFO plus the reference bit: the hand sweeps the circular queue, sparing pages whose bit is set (clearing it) and evicting the first page whose bit is clear.',
      },
      {
        term: 'stack algorithm',
        def: 'a policy whose m-frame page set is always a subset of its (m+1)-frame set — the inclusion property that guarantees more frames never mean more faults; LRU and OPT have it, FIFO does not.',
      },
    ],
  },
]
