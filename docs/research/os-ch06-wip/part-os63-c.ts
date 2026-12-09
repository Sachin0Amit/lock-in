import type { Block } from '../../../src/data/library/types'

// Seat 6.3 — part c: SVG builders used in this file (the Belady pair, the EAT curve)
// + the LAST third of the lesson: Belady’s anomaly, the close, the quiz, the exercises.
// House palette (vivid warm only): #16a34a, #166534, #65a30d, #0d9488, #0f766e,
// #d97706, #ea580c, #dc2626, panels #fef3c7 / #ffedd5, separators #fcd34d,
// faint grids #5eead4; white only inside filled shapes.

function os63BeladyPairSvg(): string {
  const refs = [2, 4, 6, 8, 2, 4, 7, 2, 4, 6, 8, 7]
  const cw = 27
  const x0 = 58
  const blocks: {
    name: string
    count: string
    worse: boolean
    frames: number[][]
    faults: number[]
    news: number[]
  }[] = [
    {
      name: 'FIFO · 3 frames',
      count: '9 faults',
      worse: false,
      frames: [
        [2, 2, 2, 8, 8, 8, 7, 7, 7, 7, 7, 7],
        [0, 4, 4, 4, 2, 2, 2, 2, 2, 6, 6, 6],
        [0, 0, 6, 6, 6, 4, 4, 4, 4, 4, 8, 8],
      ],
      faults: [1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 0],
      news: [0, 1, 2, 0, 1, 2, 0, -1, -1, 1, 2, -1],
    },
    {
      name: 'FIFO · 4 frames',
      count: '10 faults — WORSE',
      worse: true,
      frames: [
        [2, 2, 2, 2, 2, 2, 7, 7, 7, 7, 8, 8],
        [0, 4, 4, 4, 4, 4, 4, 2, 2, 2, 2, 7],
        [0, 0, 6, 6, 6, 6, 6, 6, 4, 4, 4, 4],
        [0, 0, 0, 8, 8, 8, 8, 8, 8, 6, 6, 6],
      ],
      faults: [1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1],
      news: [0, 1, 2, 3, -1, -1, 0, 1, 2, 3, 0, 1],
    },
  ]
  let s =
    '<svg viewBox="0 0 560 422" role="img" aria-label="Belady pair: FIFO on the reference string 2,4,6,8,2,4,7,2,4,6,8,7 — the 3-frame walk faults 9 times, the 4-frame walk faults 10 times, and the banded reference 8 is where the small run hits while the large run, having evicted page 2, faults.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="280" y="22" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534">BELADY’S ANOMALY — FIFO ON OUR SPACED STRING</text>'
  s +=
    '<text x="280" y="40" text-anchor="middle" font-size="11" fill="#0f766e">the same string under the same policy — only the frame count changes</text>'
  const tops = [50, 228]
  for (let b = 0; b < 2; b++) {
    const w = blocks[b]
    const top = tops[b]
    const nrows = w.frames.length
    const refY = top + 28
    // divergence band at reference 8 (0-based column 7)
    const fcy = top + 50 + nrows * 22 + 12
    s += `<rect x="${x0 + 7 * cw - 0.5}" y="${refY - 1}" width="${cw + 1}" height="${fcy - refY + 7}" fill="#fcd34d" opacity="0.35"/>`
    s += `<text x="8" y="${top + 18}" font-size="12.5" font-weight="700" fill="#166534">${w.name}</text>`
    const bw = w.worse ? 162 : 110
    s += `<rect x="390" y="${top + 4}" width="${bw}" height="20" rx="6" fill="${w.worse ? '#ffedd5' : '#fef3c7'}" stroke="${w.worse ? '#dc2626' : '#16a34a'}" stroke-width="1.5"/>`
    s += `<text x="${390 + bw / 2}" y="${top + 18}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${w.worse ? '#dc2626' : '#166534'}">${w.count}</text>`
    for (let j = 0; j < 12; j++) {
      const cx = x0 + j * cw
      s += `<rect x="${cx}" y="${refY}" width="${cw}" height="22" fill="#fef3c7" stroke="#fcd34d" stroke-width="1"/>`
      s += `<text x="${cx + 13.5}" y="${refY + 15}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">${refs[j]}</text>`
    }
    s += `<text x="52" y="${refY + 15}" text-anchor="end" font-size="10.5" fill="#0f766e">reference</text>`
    for (let r = 0; r < nrows; r++) {
      const fy = top + 50 + r * 22
      s += `<text x="52" y="${fy + 15}" text-anchor="end" font-size="10.5" fill="#0f766e">frame ${r + 1}</text>`
      for (let j = 0; j < 12; j++) {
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
    for (let j = 0; j < 12; j++) {
      if (w.faults[j] === 1) {
        s += `<circle cx="${x0 + j * cw + 13.5}" cy="${fcy}" r="3.5" fill="#dc2626"/>`
      }
    }
    s += `<text x="52" y="${fcy + 3.5}" text-anchor="end" font-size="10.5" fill="#0f766e">faults</text>`
  }
  s +=
    '<text x="280" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">at reference 8 — the second 2 — the 3-frame run hits</text>'
  s +=
    '<text x="280" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">but the 4-frame run evicted page 2 at reference 7 and must fault</text>'
  s +=
    '<text x="280" y="398" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">more frames made it worse: 10 faults against 9 — the anomaly belongs to FIFO</text>'
  s +=
    '<text x="280" y="414" text-anchor="middle" font-size="10.5" font-style="italic" fill="#0d9488">orange cells are newly loaded pages · dots are faults · the band marks reference 8</text>'
  s += '</g></svg>'
  return s
}

function os63EatCurveSvg(): string {
  // EAT(p) = (1 - p)·100 ns + p·1,000,000 ns; log x (10^-6 .. 10^-2), log y (100 .. 10,000 ns)
  const px = (lgP: number): number => 120 + (lgP + 6) * 90
  const py = (eat: number): number => 252 - (Math.log10(eat) - 2) * 86
  const pts: { p: number; eat: number; label: string }[] = [
    { p: 1e-6, eat: 101, label: '101' },
    { p: 1e-5, eat: 110, label: '110' },
    { p: 1e-4, eat: 200, label: '200' },
    { p: 1e-3, eat: 1100, label: '≈1,100' },
    { p: 1e-2, eat: 10100, label: '≈10,100' },
  ]
  let s =
    '<svg viewBox="0 0 640 336" role="img" aria-label="Effective access time against the page-fault rate on log-log axes, memory at 100 ns and fault service at one flat millisecond: the curve reads 101 ns at one fault per million references, 110 ns at one per 100,000, 200 ns at one per 10,000, about 1,100 ns at one per thousand, and about 10,100 ns at one per hundred.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="320" y="22" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534">EFFECTIVE ACCESS TIME AGAINST THE FAULT RATE</text>'
  s +=
    '<text x="320" y="40" text-anchor="middle" font-size="11" fill="#0f766e">memory access 100 ns · fault service granted at one flat millisecond — log–log axes</text>'
  s += '<line x1="104" y1="60" x2="104" y2="252" stroke="#166534" stroke-width="1.5"/>'
  s += '<line x1="104" y1="252" x2="556" y2="252" stroke="#166534" stroke-width="1.5"/>'
  s += '<line x1="104" y1="166" x2="556" y2="166" stroke="#5eead4" stroke-width="1"/>'
  s += '<line x1="104" y1="80" x2="556" y2="80" stroke="#5eead4" stroke-width="1"/>'
  s += '<line x1="104" y1="248.4" x2="556" y2="248.4" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 4"/>'
  s +=
    '<text x="556" y="243" text-anchor="end" font-size="10.5" font-weight="700" fill="#d97706">10% slowdown budget — 110 ns</text>'
  const yLabels = [
    { y: 252, t: '100 ns — unpaged' },
    { y: 166, t: '1,000 ns' },
    { y: 80, t: '10,000 ns' },
  ]
  for (const yl of yLabels) {
    s += `<text x="98" y="${yl.y + 3.5}" text-anchor="end" font-size="10.5" fill="#0f766e">${yl.t}</text>`
  }
  const xTicks = [
    { lg: -6, t: '10⁻⁶', sub: '1 per million' },
    { lg: -5, t: '10⁻⁵', sub: '1 per 100,000' },
    { lg: -4, t: '10⁻⁴', sub: '1 per 10,000' },
    { lg: -3, t: '10⁻³', sub: '1 per 1,000' },
    { lg: -2, t: '10⁻²', sub: '1 per 100' },
  ]
  for (const xt of xTicks) {
    const tx = px(xt.lg)
    s += `<line x1="${tx}" y1="252" x2="${tx}" y2="256" stroke="#166534" stroke-width="1.5"/>`
    s += `<text x="${tx}" y="270" text-anchor="middle" font-size="10.5" fill="#0f766e">${xt.t}</text>`
    s += `<text x="${tx}" y="284" text-anchor="middle" font-size="10" fill="#0d9488">${xt.sub}</text>`
  }
  s +=
    '<text x="330" y="302" text-anchor="middle" font-size="11.5" fill="#0f766e">page-fault rate p (log scale)</text>'
  s += '<text x="104" y="58" font-size="11" fill="#0f766e">EAT (ns, log scale)</text>'
  const curve = pts.map((pt) => `${px(Math.log10(pt.p))},${py(pt.eat)}`).join(' ')
  s += `<polyline points="${curve}" fill="none" stroke="#ea580c" stroke-width="2" stroke-linejoin="round"/>`
  for (let i = 0; i < pts.length; i++) {
    const cx = px(Math.log10(pts[i].p))
    const cy = py(pts[i].eat)
    s += `<circle cx="${cx}" cy="${cy}" r="3.5" fill="#ea580c" stroke="#ffffff" stroke-width="1"/>`
    const lx = i === 4 ? cx - 12 : cx + 8
    const ly = i === 4 ? cy - 8 : cy - 5
    s += `<text x="${lx}" y="${ly}" font-size="10.5" font-weight="700" fill="#ea580c" paint-order="stroke" stroke="#ffffff" stroke-width="3">${pts[i].label}</text>`
  }
  s +=
    '<text x="320" y="326" text-anchor="middle" font-size="11" font-style="italic" fill="#0f766e">even a tiny p destroys the average — the faulted fraction pays the whole millisecond</text>'
  s += '</g></svg>'
  return s
}

export const blocks63c: Block[] = [
  { kind: 'heading', text: 'Belady’s Anomaly: When More Frames Hurt' },
  {
    kind: 'para',
    text: 'Intuition says the fault curve bends only one way: more frames, fewer faults, down to the floor of one fault per distinct page. Early replacement research tested that intuition by enumerating policies against growing frame counts, and on some strings it failed — the fault count rose. The failure is **Belady’s anomaly**: for some algorithms and some strings, adding frames increases faults. Before you distrust the arithmetic, watch it happen on a witness small enough to audit by hand — our own string on spaced symbols, twelve references, five pages.',
  },
  {
    kind: 'para',
    text: 'The string: **2, 4, 6, 8, 2, 4, 7, 2, 4, 6, 8, 7**, run under FIFO on three frames and then on four. Same string, same policy — only the frame count changes. The even spacing is deliberate: the first sweep of the queue is forced by the distinct opening pages, and the closing repeat pattern is what punishes the larger queue.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Audit the Belady string on three frames and on four.',
    steps: [
      'Take the spaced string 2, 4, 6, 8, 2, 4, 7, 2, 4, 6, 8, 7 — five distinct pages, FIFO throughout.',
      'So, on three frames: the first seven references fault (2, 4, 6, 8, 2, 4, 7), the eighth and ninth hit (2 and 4 are resident), the tenth and eleventh fault (6, 8), and the twelfth hits (7); the count is 9.',
      'Now, on four frames: the first four fault (2, 4, 6, 8), the fifth and sixth hit (2, 4), and the seventh through twelfth references all fault; the count is 10.',
      'Check the divergence: at the eighth reference — the second 2 — the 3-frame run holds {2, 4, 7} and hits, while the 4-frame run evicted 2 at the seventh reference to make room for 7, and must fault to get it back.',
      'Hence the audit’s verdict: more frames made FIFO worse, 9 → 10, because the extra frame changed which page the queue evicted — and it evicted the one about to be needed.',
    ],
    answer: 'FIFO faults 9 on 3 frames but 10 on 4 — Belady’s anomaly, witnessed on our own string.',
  },
  {
    kind: 'para',
    text: 'Why did the extra frame hurt? Audit the two walks at the seventh reference, the arrival of page 7. The three-frame run must evict, and evicts page 8 — pages 2 and 4 survive in its frames. The four-frame run must also evict, but its queue is longer and its oldest arrival is page 2, so it evicts 2 and keeps 6 and 8 — and the very next reference is 2. The small run holds that page and hits; the big run evicted it and faults. The extra frame did not add capacity where it mattered; it changed which page the queue sacrificed, and the queue sacrificed exactly the page about to be needed. Nothing in arrival-order bookkeeping prevents this — FIFO keeps no record of use.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Stack algorithms never suffer Belady’s anomaly',
    text: 'A replacement policy is a stack algorithm when the set of pages it holds with $m$ frames is always a subset of the set it holds with $m + 1$ frames — the inclusion property, required at every instant of the walk. LRU qualifies: the $m$ most recently used pages are always among the $m + 1$ most recently used. OPT qualifies the same way. For such policies, gaining a frame can only add pages, so a reference that hit before still hits, and the fault count is non-increasing in the frame count. FIFO keeps no record of use, has no inclusion property, and on our witness its extra frame evicts exactly the page the smaller configuration keeps.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The anomaly has one owner',
    text: 'Belady’s anomaly belongs to FIFO — to non-stack algorithms — and never to LRU or OPT. An option that says “LRU suffers Belady’s anomaly when …” is offering a falsehood; a question that asks which policy can show more faults with more frames wants FIFO. And the counts to quote are 9 on three frames against 10 on four — on a string where the anomaly actually occurs, not on an arbitrary one.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'How the anomaly got its name',
    text: 'The effect carries the name of the researcher whose enumerations exposed it: in early studies of replacement, investigators counted faults against frame counts and found that the comfortable assumption “more memory, fewer faults” was simply not always true. The discovery did quiet damage — it launched the search for a provably optimal policy, which found OPT, and it motivated the stack-algorithm theory that explains exactly who is immune and why. The general lesson outlives paging: in resource systems, test the monotonicity intuitions first, because those are the ones that fail quietly.',
  },
  {
    kind: 'table',
    caption: 'FIFO on the Belady string — the engine’s audit',
    head: ['Configuration', 'Faults', 'Verdict'],
    rows: [
      ['3 frames', '9', 'the expected direction — faults are few'],
      ['4 frames', '10', 'MORE faults with MORE frames — the anomaly'],
    ],
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Belady’s anomaly',
        def: 'the rise in fault count when frames are added — possible for non-stack policies such as FIFO, impossible for stack algorithms; on our string, 9 faults on 3 frames become 10 on 4.',
      },
      {
        term: 'inclusion property',
        def: 'the defining condition of a stack algorithm: with m frames the held page set is contained in the set held with m + 1 frames, at every instant of the walk.',
      },
    ],
  },
  { kind: 'heading', text: 'The Frames Are the Scarce Resource' },
  {
    kind: 'para',
    text: 'The census prices the policies; it does not price the frames. Everything in this lesson assumed a fixed frame count and asked “whom do we evict next?” — but a real system must first answer “how many frames does each process get at all?” That is a different question with different arithmetic: give a process fewer frames than its locality needs, and no replacement policy can save it, because every policy faults on the same starving working set, the EAT cliff from earlier arrives, and the system spends its time paging instead of computing. Lesson 6.4 names that collapse thrashing and measures its cure, the working set.',
  },
  {
    kind: 'para',
    text: 'Hold the seat’s ledger together and it reads like this. The seven-step walk turns absence into presence at the cost of a disk access; the EAT composition says that cost must stay rare or it dominates everything; copy-on-write prices forking by change rather than by size; the census grades the eviction policies on our string — FIFO 12, LRU 15, clock 15, with LRU falling to 12 once a fourth frame arrives; and the Belady witness warns that only the stack algorithms can promise the intuition “more memory, fewer faults.” The next lesson asks the question the census has been circling: with a fixed pile of frames and several processes, who gets how many — and what happens when the honest answer is “not enough to go around.”',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The page frame is the big preemptible resource',
    text: 'Chapter 5’s tables priced dedicated resources — printers, tape drives — that a process holds whole until release. The page frame is the opposite extreme: granular, evictable, and instantly stealable, with the eviction itself hidden behind an illusion the process cannot see. That combination is why memory management, not device allocation, is where operating systems do their subtlest arithmetic — a frame can be taken from a running process mid-instruction, provided the fault handler keeps its promises. Every policy in this census is a strategy for keeping those promises cheaply.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A process references a page whose PTE says invalid, and the kernel check confirms the page is legitimate but resident nowhere. In what order do the remaining moves run?',
        options: [
          'Find a free frame, read the page from the backing store into it, update the PTE, then restart the faulting instruction',
          'Write the page back to the backing store, update the PTE, then restart the faulting instruction',
          'Terminate the process — a fault is a fatal memory error',
          'Update the PTE first, then read the page into the frame, then restart the instruction',
          'Flush the TLB, swap the whole process out, then reload its page table',
        ],
        answer: 0,
        explain:
          'Steps 4–7 of the pinned walk run in exactly this order: the frame find, the disk read, the PTE update, then the restart, whose second run succeeds because the translation now resolves. Option 1 reverses the traffic — the desired page is read IN from the store; write-backs belong to the victim, and only when its dirty bit is set. Option 2 describes the illegal-address outcome; a legitimate-but-nonresident page is paged in, because paging must stay transparent. Option 3 is impossible bookkeeping — the PTE gets its frame number only after the read completes. Option 4 is the whole-process sledgehammer; the fault is handled one page at a time.',
      },
      {
        q: 'On our census string 2, 5, 3, 1, 4, 2, 5, 1, 3, 4, 1, 2, 3, 5, 4, 2 the engine’s enumeration reads FIFO 12, LRU 15, clock 15 on three frames. What does LRU fault on the same string with four frames?',
        options: [
          '9 faults',
          '10 faults',
          '15 faults — the extra frame buys nothing',
          '12 faults',
          '18 faults',
        ],
        answer: 3,
        explain:
          'Pinned: LRU faults 12 on four frames — down from its 15 on three, because LRU is a stack algorithm and its fault count can only fall (or hold) when frames are added. Option 0 and option 1 are the Belady-string FIFO counts — wrong string, wrong policy. Option 2 is the three-frame count; on this string the fourth frame genuinely saves three faults. Option 4 would violate the inclusion property, which a stack algorithm cannot do — more frames never hurt LRU.',
      },
      {
        q: 'The string 2, 4, 6, 8, 2, 4, 7, 2, 4, 6, 8, 7 runs under FIFO on three frames and then on four. What are the two fault counts, and what does the comparison show?',
        options: [
          '9 and 9 — the frame count does not matter',
          '10 and 9 — more frames help, as they always should',
          '9 and 10 — more frames made it worse: Belady’s anomaly',
          '10 and 10 — the extra frame is simply ignored',
          '12 and 10 — both counts rise with frames',
        ],
        answer: 2,
        explain:
          'Engine-verified: FIFO faults 9 on three frames and 10 on four — more frames made it worse, which is Belady’s anomaly, possible because FIFO is not a stack algorithm. Option 0 denies the anomaly outright. Option 1 is the direction every intuition expects — and the direction stack algorithms like LRU and OPT guarantee — but FIFO offers no such promise. Options 3 and 4 are miscounted enumerations; the walk yields exactly 9 and 10, with the four-frame run losing at the eighth reference, the second 2.',
      },
      {
        q: 'fork() creates a child under copy-on-write. The parent’s address space is 1 GB, and the child immediately writes exactly one page. How much copying does the fork perform?',
        options: [
          'The full 1 GB — fork must duplicate the address space',
          'Every page the parent has ever written to — its dirty pages',
          'Half the address space — the writable half',
          'Every shared page, since both page tables point at the same frames',
          'Exactly the single written page',
        ],
        answer: 4,
        explain:
          'Pinned census: fork maps the child onto the parent’s read-only pages; the first write traps; only then is the single written page copied — a 1-GB space that writes one page copies one page. Option 0 is naive fork without copy-on-write. Option 1 confuses the dirty bit’s job — it records pages modified since load to spare victims unnecessary write-backs, and it does not trigger copies. Option 2 has no mechanism behind it at all. Option 3 confuses sharing with copying: sharing is precisely what defers the copying.',
      },
      {
        q: 'Which statement about OPT (optimal page replacement) is honest?',
        options: [
          'OPT is deployed on real systems because it needs no hardware support',
          'OPT replaces the page used furthest in the future — the provable lower bound every practical policy is graded against, undeployable because the future reference string is unknown',
          'OPT replaces the least recently used page and is a good practical approximation',
          'OPT is a stack algorithm only when the frame count is a power of two',
          'OPT suffers Belady’s anomaly on every string with repeated pages',
        ],
        answer: 1,
        explain:
          'OPT replaces the page whose next use lies furthest in the future — the provable lower bound on faults for a fixed frame count, and therefore the yardstick every practical policy is graded against. It cannot be deployed, because a running system does not know its future reference string — the same reason chapter 3’s SJF remains a textbook ideal. Option 0 inverts its defining handicap. Option 2 describes LRU, OPT’s backward-looking cousin. Option 3 is invented — the stack property does not care about powers of two. Option 4 is the opposite of the truth: OPT is a stack algorithm and can never show Belady’s anomaly.',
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
            q: 'A load instruction references page 3 for the first time in a process running under demand paging. List the seven steps the system takes, and explain why the instruction that faulted must run a second time.',
            solution: [
              'Take the reference: the MMU splits the virtual address, reads page 3’s PTE, and finds the valid bit clear — the translation cannot complete.',
              'So, the hardware raises a page-fault trap, saving the registers and the restart point of exactly this instruction.',
              'Now, the kernel checks its backing-store map: page 3 is legitimate — part of the executable — but resident nowhere.',
              'The handler takes a frame from the free-frame list, reads the page from the backing store into it, and updates the PTE: valid set, frame number filled in.',
              'Check why the restart is forced rather than optional: the trap aborted the instruction mid-flight, so no result was ever written — the only way forward is to run it again from the top.',
              'Hence the second run: the translation now resolves, and the same load completes, having paid one disk access — milliseconds — where an ordinary reference costs nanoseconds.',
            ],
            answer:
              'invalid reference → trap → kernel check → frame find → disk read → PTE update → restart; the second run succeeds because the PTE now resolves.',
          },
          {
            q: 'Grant the page-fault service one flat millisecond and take the memory access as 100 ns (6.2’s pinned walk). Compute the effective access time at $p = 1/1{,}000$, and find the largest fault rate that keeps the slowdown under 10%.',
            solution: [
              'Take the pinned composition: $EAT = (1 - p) \\times 100 + p \\times 1{,}000{,}000$ ns.',
              'So, at $p = 1/1{,}000$: $EAT = 0.999 \\times 100 + 0.001 \\times 1{,}000{,}000 = 99.9 + 1{,}000 = 1{,}099.9$ ns.',
              'Now, set that against the unpaged 100 ns — a slowdown of about eleven times, bought by one faulting reference in a thousand.',
              'Check the 10% budget: the average may rise at most 10 ns, so $100 + 999{,}900\\,p \\le 110$.',
              'So, $p \\le 10/999{,}900 \\approx 10^{-5}$ — fewer than one fault per hundred thousand references.',
              'Hence the honesty: one fault service outweighs ten thousand ordinary accesses, so the average survives only while $p$ stays microscopic.',
            ],
            answer:
              'EAT ≈ 1,100 ns at p = 1/1,000 (eleven times the unpaged cost); the 10% budget demands p below roughly one fault per 100,000 references.',
            figures: [
              {
                caption:
                  'Effective access time against the fault rate, log–log: the curve stays near 100 ns only while p is microscopic — 101 ns at one fault per million, 110 ns at one per 100,000, about 1,100 ns at one per thousand, about 10,100 ns at one per hundred.',
                svg: os63EatCurveSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk our census string 2, 5, 3, 1, 4, 2, 5, 1, 3, 4, 1, 2, 3, 5, 4, 2 on three frames under FIFO. Count the faults and name the references that hit.',
            solution: [
              'Take three empty frames and a FIFO queue; the first three references (2, 5, 3) fault by necessity and fill the frames.',
              'So, reference 4 (page 1) faults and evicts page 2; reference 5 (page 4) evicts page 5; reference 6 (page 2) evicts page 3 — the queue always surrenders its oldest arrival.',
              'Now, references 7 through 10 (pages 5, 1, 3, 4) keep faulting, each evicting the next arrival in line.',
              'Check reference 11: page 1 is resident (it arrived at reference 8), so the eleventh reference is the first hit and the queue is untouched.',
              'So, reference 12 (page 2) faults — evicting page 1 — reference 13 (page 3) hits, reference 14 (page 5) faults — evicting page 3 — and references 15 (page 4) and 16 (page 2) hit.',
              'Hence the count: faults at references 1 through 10, 12, and 14 — twelve in all, matching the engine’s enumeration.',
            ],
            answer:
              '12 faults; the hits are references 11 (page 1), 13 (page 3), 15 (page 4), and 16 (page 2).',
          },
          {
            q: 'Run the same census string under LRU with four frames. Count the faults, and compare with LRU’s three-frame count of 15.',
            solution: [
              'Take four empty frames; references 1 through 4 (pages 2, 5, 3, 1) fault to fill them.',
              'So, reference 5 (page 4) evicts the least recently used page 2, and reference 6 (page 2) faults right back, evicting page 5.',
              'Now, reference 7 (page 5) evicts page 3 — but reference 8 (page 1) hits: the fourth frame still holds page 1, which the three-frame run had already lost.',
              'Check the rest: 9 (page 3) evicts page 4; 10 (page 4) evicts page 2; 11 (page 1) hits; 12 (page 2) evicts page 5; 13 (page 3) hits; 14 (page 5) evicts page 4; 15 (page 4) evicts page 1; 16 (page 2) hits.',
              'So, the faults are references 1–7, 9, 10, 12, 14, and 15 — twelve in all.',
              'Hence the comparison: 12 on four frames against 15 on three, three fewer — the monotone behavior of a stack algorithm, whose m-frame page set is always inside its (m+1)-frame set.',
            ],
            answer: '12 faults on 4 frames (against 15 on 3) — more frames never hurt LRU.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Walk the Belady string 2, 4, 6, 8, 2, 4, 7, 2, 4, 6, 8, 7 under FIFO on three frames and then on four frames. Give both fault counts and pinpoint the reference where the four-frame run loses.',
            solution: [
              'Take three frames first: 2, 4, 6 fault to fill; 8 evicts 2; 2 evicts 4; 4 evicts 6; 7 evicts 8 — seven straight faults.',
              'So, references 8 and 9 (pages 2 and 4) hit — both resident — and references 10 and 11 (pages 6, 8) fault, evicting 2 then 4; reference 12 (page 7) hits: nine faults in all.',
              'Now, four frames: 2, 4, 6, 8 fault to fill; references 5 and 6 (pages 2, 4) hit; reference 7 (page 7) evicts 2, the oldest arrival — and everything unravels.',
              'Check reference 8: page 2 was just evicted, so the run faults to get it back, and pages 4, 6, 8, then 7 fault in turn — six faults after the two hits: ten in all.',
              'So, the extra frame changed which page the queue sacrificed at reference 7 — page 2 instead of page 8 — and page 2 was exactly the next page needed.',
              'Hence the anomaly, witnessed: 9 faults on 3 frames, 10 on 4 — more memory made it worse, and the loss is pinned to reference 8.',
            ],
            answer:
              '9 faults on 3 frames; 10 on 4 — the four-frame run loses at reference 8, where page 2, evicted at reference 7, is needed again.',
            figures: [
              {
                caption:
                  'The Belady pair on our spaced string: FIFO’s complete walk on 3 frames (9 faults) and on 4 frames (10 faults), with the divergence band at reference 8 — the second 2 — where the small run hits and the large run faults.',
                svg: os63BeladyPairSvg(),
              },
            ],
          },
          {
            q: 'Define a stack algorithm and prove in two sentences that LRU is one. Then explain, using the inclusion property, why FIFO’s 9-to-10 loss on the Belady string had to be possible.',
            solution: [
              'Take the definition: a policy is a stack algorithm when the set of pages it holds with m frames is always a subset of the set it holds with m + 1 frames — the inclusion property, at every instant.',
              'So, LRU qualifies: with m frames it holds exactly the m most recently used pages, and the m most recently used are always among the m + 1 most recently used.',
              'Now, OPT qualifies the same way, so both policies can only gain from an extra frame — a reference that hit before still hits, and the fault count is non-increasing in frames.',
              'Check FIFO against the property on the Belady string: after the seventh reference, the 3-frame run holds {2, 4, 7} while the 4-frame run holds {4, 6, 8, 7} — page 2 sits in the smaller set but not the larger, so inclusion is broken.',
              'Hence the loss was possible: arrival order keeps no record of use, so nothing forces the smaller run’s pages inside the larger run’s — an extra frame can evict exactly the page the smaller run would have kept, and on our string it does.',
            ],
            answer:
              'LRU (and OPT) satisfy the inclusion property, so more frames never hurt; FIFO violates it after reference 7 of the Belady string — page 2 is held with 3 frames but not with 4 — which is why the 9-to-10 loss was possible.',
          },
        ],
      },
    ],
  },
]
