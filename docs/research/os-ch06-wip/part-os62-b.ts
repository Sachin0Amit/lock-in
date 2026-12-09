import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 6.2 — "Paging: the Translation Walked" — part B (middle third).
// Body Figure 2: THE TLB LEDGER (pins §B: TLB 20 ns, memory 100 ns, hit
// ratio 90% → hit 120 ns, miss 220 ns, EAT = 0.9 × 120 + 0.1 × 220 =
// 130 ns; at 99% → 121 ns). Example figure for Illustration 3: THE
// TWO-LEVEL TREE (the 1,024-entry outer page, inner tables, absent ones).
// =====================================================================

// Figure 2 — the TLB ledger: the hit/miss cost tree with the EAT
// arithmetic at 90% and 99%.
function os62TlbLedgerSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  return `<svg viewBox="0 0 780 492" role="img" aria-label="The TLB ledger. The CPU presents a logical address to the TLB, a 20-nanosecond lookup. A hit costs 20 plus 100, that is 120 nanoseconds, one memory access — the data itself. A miss costs 20 plus 100 plus 100, that is 220 nanoseconds, two memory accesses — the page-table entry, then the data. The effective access time is h times 120 plus (1 minus h) times 220: 130 nanoseconds at a 90% hit ratio, 121 nanoseconds at 99%, against 100 nanoseconds unpaged." ${font}>
<text x="390" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the TLB ledger — what one memory reference costs</text>
<rect x="40" y="56" width="120" height="56" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="100" y="78" text-anchor="middle" fill="#166534" font-size="14" font-weight="700">CPU</text>
<text x="100" y="98" text-anchor="middle" fill="#0d9488" font-size="11">a logical address</text>
<line x1="164" y1="86" x2="228" y2="86" stroke="#d97706" stroke-width="2"/>
${head(232, 86, 1, 0, '#d97706')}
<rect x="236" y="48" width="160" height="76" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
<text x="316" y="70" text-anchor="middle" fill="#ea580c" font-size="15" font-weight="700">TLB</text>
<text x="316" y="88" text-anchor="middle" fill="#0d9488" font-size="10.5">the cache of TRANSLATIONS</text>
<text x="316" y="106" text-anchor="middle" fill="#65a30d" font-size="11">lookup: 20 ns</text>
<line x1="400" y1="78" x2="458" y2="78" stroke="#16a34a" stroke-width="2"/>
${head(462, 78, 1, 0, '#16a34a')}
<text x="432" y="68" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700" ${halo}>hit — h</text>
<rect x="468" y="44" width="288" height="104" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="612" y="68" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="700">HIT — the page number is already there</text>
<text x="612" y="94" text-anchor="middle" fill="#ea580c" font-size="15" font-weight="700">20 + 100 = 120 ns</text>
<text x="612" y="118" text-anchor="middle" fill="#0d9488" font-size="11">one memory access — the data itself</text>
<line x1="400" y1="96" x2="460" y2="198" stroke="#dc2626" stroke-width="2"/>
${head(465, 202, 0.524, 0.852, '#dc2626')}
<text x="398" y="160" text-anchor="end" fill="#dc2626" font-size="11.5" font-weight="700" ${halo}>miss — 1 − h</text>
<rect x="468" y="170" width="288" height="122" rx="6" fill="#ffedd5" stroke="#dc2626" stroke-width="1.5"/>
<text x="612" y="194" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="700">MISS — walk the page table, then fetch</text>
<text x="612" y="222" text-anchor="middle" fill="#ea580c" font-size="15" font-weight="700">20 + 100 + 100 = 220 ns</text>
<text x="612" y="246" text-anchor="middle" fill="#0d9488" font-size="11">two memory accesses — the PTE, then the data</text>
<text x="612" y="268" text-anchor="middle" fill="#65a30d" font-size="10.5">the pair is then installed in the TLB</text>
<line x1="40" y1="312" x2="740" y2="312" stroke="#fcd34d" stroke-width="1.5"/>
<text x="390" y="340" text-anchor="middle" fill="#166534" font-size="15" font-weight="700">EAT = h × 120 + (1 − h) × 220 ns</text>
<text x="390" y="358" text-anchor="middle" fill="#0d9488" font-size="11">our pinned timing — TLB 20 ns, memory 100 ns</text>
<text x="44" y="388" fill="#166534" font-size="11.5">unpaged</text>
<rect x="150" y="372" width="150" height="24" fill="none" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="6,4"/>
<text x="308" y="388" fill="#0f766e" font-size="11.5">100 ns</text>
<text x="44" y="420" fill="#166534" font-size="11.5">h = 90%</text>
<rect x="150" y="404" width="195" height="24" fill="#d97706"/>
<text x="158" y="420" fill="#ffffff" font-size="12" font-weight="700">130 ns — the pinned walk</text>
<text x="353" y="420" fill="#65a30d" font-size="11">= 0.9 × 120 + 0.1 × 220</text>
<text x="44" y="452" fill="#166534" font-size="11.5">h = 99%</text>
<rect x="150" y="436" width="182" height="24" fill="#16a34a"/>
<text x="158" y="452" fill="#ffffff" font-size="12" font-weight="700">121 ns — locality at work</text>
<text x="341" y="452" fill="#65a30d" font-size="11">= 0.99 × 120 + 0.01 × 220</text>
<text x="390" y="478" text-anchor="middle" fill="#ea580c" font-size="12" font-weight="700">nine points of hit ratio bought nine nanoseconds — the hit ratio is the whole game</text>
</svg>`
}

// The two-level table tree: the address split p₁ | p₂ | d, the outer page,
// one present inner table, and one ABSENT.
function os62TwoLevelTreeSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  return `<svg viewBox="0 0 780 450" role="img" aria-label="The two-level split of a 32-bit address space with 4-KB pages. The address cuts three ways: p one, 10 bits, indexes the outer page; p two, 10 bits, indexes within an inner table; d, 12 bits, is the offset. The outer page holds 1,024 entries in 4 KB; each inner table holds 1,024 entries in 4 KB. Outer entry 0 points at inner table A, present; outer entry 1 is invalid, so its inner table is absent — never allocated — the sparse win." ${font}>
<text x="390" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the two-level split — page the page table</text>
<text x="90" y="40" fill="#0d9488" font-size="11">a 32-bit logical address</text>
<rect x="90" y="48" width="188" height="40" fill="#ea580c"/>
<rect x="278" y="48" width="187" height="40" fill="#d97706"/>
<rect x="465" y="48" width="225" height="40" fill="#0d9488"/>
<text x="184" y="72" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">p₁ — 10 bits</text>
<text x="371" y="72" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">p₂ — 10 bits</text>
<text x="577" y="72" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">d — 12 bits</text>
<text x="577" y="106" text-anchor="middle" fill="#0d9488" font-size="10.5">d — the offset, unchanged</text>
<line x1="184" y1="88" x2="184" y2="124" stroke="#d97706" stroke-width="1.5"/>
${head(184, 127, 0, 1, '#d97706')}
<text x="196" y="110" fill="#d97706" font-size="10.5">p₁ picks</text>
<polyline points="371,88 371,132 500,132 500,144" fill="none" stroke="#d97706" stroke-width="1.5"/>
${head(500, 147, 0, 1, '#d97706')}
<text x="435" y="126" text-anchor="middle" fill="#d97706" font-size="10.5" ${halo}>p₂ indexes within</text>
<rect x="90" y="130" width="240" height="140" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="210" y="152" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">outer page — 1,024 entries — 4 KB</text>
<line x1="98" y1="160" x2="322" y2="160" stroke="#fcd34d" stroke-width="1"/>
<rect x="96" y="168" width="228" height="24" fill="#ffedd5"/>
<text x="210" y="185" text-anchor="middle" fill="#166534" font-size="12">0 → inner table A</text>
<text x="210" y="213" text-anchor="middle" fill="#dc2626" font-size="12">1 → ABSENT</text>
<text x="210" y="237" text-anchor="middle" fill="#5eead4" font-size="12">· · ·</text>
<text x="210" y="259" text-anchor="middle" fill="#5eead4" font-size="12">1,023 → ·</text>
<rect x="430" y="150" width="180" height="120" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="520" y="170" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">inner table A</text>
<text x="520" y="186" text-anchor="middle" fill="#65a30d" font-size="10.5">1,024 entries — 4 KB</text>
<line x1="438" y1="194" x2="602" y2="194" stroke="#fcd34d" stroke-width="1"/>
<text x="520" y="212" text-anchor="middle" fill="#0d9488" font-size="10.5">page → frame</text>
<text x="520" y="232" text-anchor="middle" fill="#166534" font-size="11">0 → ·</text>
<text x="520" y="252" text-anchor="middle" fill="#166534" font-size="11">1,023 → ·</text>
<line x1="324" y1="180" x2="424" y2="190" stroke="#d97706" stroke-width="1.5"/>
${head(427, 190, 1, 0.098, '#d97706')}
<text x="375" y="170" text-anchor="middle" fill="#d97706" font-size="10.5" ${halo}>points at</text>
<path d="M324,213 C380,300 560,300 630,240" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="7,5"/>
${head(632, 238, 0.759, -0.651, '#dc2626')}
<text x="472" y="296" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700" ${halo}>invalid — traps</text>
<rect x="630" y="170" width="140" height="110" rx="6" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="7,5"/>
<text x="700" y="196" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700">inner table B</text>
<text x="700" y="214" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700">ABSENT —</text>
<text x="700" y="232" text-anchor="middle" fill="#0d9488" font-size="10.5">never allocated</text>
<text x="700" y="252" text-anchor="middle" fill="#166534" font-size="10.5">the sparse win</text>
<rect x="90" y="352" width="680" height="68" rx="6" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>
<text x="430" y="374" text-anchor="middle" fill="#166534" font-size="12">the census: 2²⁰ = 1,048,576 entries × 4 B = 4 MB — one flat map per process, too big to hold</text>
<text x="430" y="398" text-anchor="middle" fill="#0d9488" font-size="11.5">the walk: p₁ picks the outer entry · p₂ indexes the inner table it points at · d rides along unchanged</text>
</svg>`
}

export const blocks62b: Block[] = [
  { kind: 'heading', text: 'The Table-Size Problem and the Two-Level Split' },
  {
    kind: 'para',
    text: 'Our 16-page machine hides the problem it is about to cause. Count the map: sixteen entries, a few bytes each, small enough to keep anywhere. Now scale honestly to a machine with a 32-bit logical address space — for a long generation the standard width of a desktop processor — running 4-KB pages. The census runs two divisions. First, 4,096 bytes per page means the low twelve bits of every address are offsets, and the remaining twenty bits name pages, so the space holds 2²⁰ = 1,048,576 pages. Second, a flat page table needs one entry per page: 1,048,576 entries — one million, 1 M in the census\u2019s shorthand, or 1,024 K if you prefer your megabyte in kilos.',
  },
  {
    kind: 'para',
    text: 'Now multiply by the entry size. At 4 bytes per page-table entry — the typical width on such machines — the single-level table comes to 4 MB per process. Sit with that number: 4 MB of map, per process, before the process has stored a single byte of its own. Compare it with 6.1\u2019s entire hardware budget, a base register and a limit register, where two registers did the whole job for a contiguous process. A 4-MB table cannot live in registers, so it lives in main memory, and a page-table base register (PTBR) points at it — which at least keeps context switches cheap, since switching page tables becomes switching one register. But the bill is real: with the table in memory, every memory reference now needs a memory reference just to read its own translation.',
  },
  {
    kind: 'para',
    text: 'The rescue applies paging\u2019s own trick to paging\u2019s own data: page the page table. Split the 2²⁰ entries as 2¹⁰ × 2¹⁰. A small outer page holds 1,024 entries, each pointing at an inner table that holds 1,024 entries; the outer page costs 1,024 × 4 B = 4 KB — exactly one frame — and so does every inner table. The logical address now cuts three ways: its twenty page-number bits split 10 + 10, so p₁ selects an outer entry and p₂ indexes within the inner table that entry points at, while the twelve offset bits ride along exactly as before. Because translation reads the outer table first and walks inward, this layout is also called a forward-mapped page table: the mapping is followed from the front of the address to the frame.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Draw the two-level split for the 32-bit census.',
    steps: [
      'Take the census first: $2^{20} = 1{,}048{,}576$ entries at 4 B each — a 4-MB flat map per process.',
      'Now split the entry count: $2^{20} = 2^{10} \\times 2^{10}$ — an outer page of 1,024 entries pointing at inner tables of 1,024 entries.',
      'Check the sizes: the outer page is $1{,}024 \\times 4$ B $= 4$ KB; every inner table is 4 KB too; and each inner table maps $1{,}024 \\times 4$ KB $= 4$ MB of address space.',
      'So, the address cuts three ways — $p_1$ (10 bits) picks the outer entry, $p_2$ (10 bits) indexes within that inner table, $d$ (12 bits) is the offset as always.',
      'Hence the sparse win: a process touching pages under only one outer entry allocates the outer page plus that single inner table — 4 KB + 4 KB = 8 KB of map — where the flat table would have billed 4 MB.',
    ],
    answer: 'outer page: 1,024 entries, 4 KB; inner tables: 1,024 entries, 4 KB each; untouched regions leave their inner tables absent.',
    figures: [
      {
        caption:
          'The two-level split of a 32-bit space: the address cuts p₁ | p₂ | d; a 1,024-entry outer page (4 KB) points at 1,024-entry inner tables (4 KB each); an invalid outer entry leaves its inner table absent — never allocated, the sparse win.',
        svg: os62TwoLevelTreeSvg(),
      },
    ],
  },
  {
    kind: 'para',
    text: 'Where the win lives is in what stays ABSENT. Inner tables are allocated only when some outer entry needs them — that is, when the process actually touches a page in that 4-MB stretch of its address space — and an outer entry whose region was never touched simply marks itself invalid. A typical process is a sparse citizen of its own space: a code segment near one end, a stack at the other, a heap growing beside it, and an enormous middle of nothing. A flat table bills for all that nothing at 4 MB; the two-level table bills only for the corners actually used. The map shrinks toward the shape of the demand — and that same shape is exactly what 6.3\u2019s working sets will exploit one lesson from now.',
  },
  {
    kind: 'para',
    text: 'Two honest footnotes close the census. First, the split scales worse than it looks: as address spaces grow past 32 bits, the outer page itself grows, and the scheme answers by paging the outer page too — three levels, four levels, each level adding one more memory access to a walk that already feels slow. For 64-bit spaces the hierarchical answer becomes unwieldy, and the named alternatives — hashed page tables and inverted page tables — trade walk length for search instead. Second, this is architecture ground more than operating-system ground: the full x86-64 story, how many levels its tables run and which page sizes it offers, is owned by our sibling volume on computer organization and architecture, and we cross-reference it by name rather than repeat it here. Our business is the economics: levels cost accesses, and accesses are about to become the whole argument.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The map is paged like the memory it maps',
    text: 'Look at what the two-level split actually did: the outer page is exactly one frame, each inner table is exactly one frame, and an absent inner table is an unallocated frame. The translation machinery is built from the same unit it manages — self-similarity, all the way down. That is why the scheme grows by adding levels rather than by growing tables, and why the sparse-space win is structural rather than clever: the map can no more fragment your memory than the pages can.',
  },
  { kind: 'heading', text: 'The TLB: a Cache of Translations' },
  {
    kind: 'para',
    text: 'State the bill bluntly: with the page table in memory, every data reference pays two memory accesses — one to fetch the page-table entry, one to fetch the data itself — so memory runs at half speed. That is intolerable as a standing condition, and the fix is the oldest idea in computing: cache what is used repeatedly. The **translation look-aside buffer** (TLB) is a small, fast, associative store on the MMU\u2019s side of memory, holding a few recent TRANSLATIONS. Not data — translations. Each entry carries a page number, the frame number it maps to, and the protection bits that came along; presented with a page number, the TLB compares against all its keys at once and answers within nanoseconds whether it already knows where that page lives.',
  },
  {
    kind: 'para',
    text: 'The order of operations decides the economics. On every reference the MMU asks the TLB first. A hit — the page number is already there — hands over the frame number immediately, and the reference proceeds with a single memory access, for the data itself. A miss means the full walk: read the page-table entry from memory, and only then fetch the data — two memory accesses — after which the pair of page number and frame number is installed in the TLB so that the next reference to that page hits. When the TLB is full, an entry must be evicted to make room, and the entries are few enough that this too is a small replacement problem — the same species of question 6.3 will ask about whole pages.',
  },
  {
    kind: 'algorithm',
    title: 'The translation with a TLB (the order that saves the walk)',
    lines: [
      { code: 'e ← TLB.lookup(p)', note: 'the MMU asks the TLB FIRST — before any memory is touched' },
      { code: 'if hit:   f ← e.frame', note: 'one memory access follows: the data itself' },
      { code: 'else:     f ← walk PTE[p] in memory', note: 'a miss pays the table walk before the data fetch — two accesses — then installs the pair in the TLB' },
      { code: 'check e.protection', note: 'the bits travel with the translation; a violation traps in either lane' },
      { code: 'return f × PAGE_SIZE + d', note: 'the re-glue is the same as ever — the offset never changes' },
    ],
    note: 'A hit costs one memory access; a miss costs two. Everything in the effective-access-time arithmetic falls out of this one difference.',
  },
  {
    kind: 'para',
    text: 'One refinement keeps the cache honest across process changes. TLB entries belong to processes — a translation is only true within one address space — so a naive TLB must be flushed at every context switch, throwing away its warm entries because the next process would otherwise read the previous one\u2019s frames. Hardware that stores an address-space identifier (ASID) in each entry does better: the tag names the owning process, entries whose ASID does not match the running process are treated as misses, and useful translations survive the switch. It is a small field doing a large favor — chapter 3\u2019s scheduler may move among processes freely without chapter 6 paying a translation tax on every move.',
  },
  {
    kind: 'derivation',
    title: 'The effective access time at a 90% hit ratio',
    statement:
      'A machine prices a TLB consult at 20 ns and a memory access at 100 ns. If 90% of references find their page number already in the TLB, what does the average memory reference cost?',
    steps: [
      {
        label: 'Price the hit lane',
        formula: 't_{\\text{hit}} = 20 + 100 = 120\\ \\text{ns}',
        explanation: 'The TLB answers yes, then the data itself is fetched — one memory access rides along.',
      },
      {
        label: 'Price the miss lane',
        formula: 't_{\\text{miss}} = 20 + 100 + 100 = 220\\ \\text{ns}',
        explanation: 'The TLB answers no — the consult is paid regardless — then the PTE is read from the page table in memory, then the data: two memory accesses.',
      },
      {
        label: 'Weight by probability',
        formula: 'EAT = 0.9 \\times 120 + 0.1 \\times 220',
        explanation: 'The hit ratio h prices the hit lane; everything else, 1 − h, prices the miss lane.',
      },
      {
        label: 'Add the lanes',
        formula: 'EAT = 108 + 22 = 130\\ \\text{ns}',
        explanation: 'The average reference costs 130 ns — a 30% premium over the 100 ns an unpaged machine would pay.',
      },
    ],
    result:
      'At a 90% hit ratio the effective access time is $130$ ns — and the same machine at 99% computes to $121$ ns, which Illustration 2 works below.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Work the TLB arithmetic at 90% and at 99%.',
    steps: [
      'Take the two lanes from the derivation: hit $= 20 + 100 = 120$ ns; miss $= 20 + 100 + 100 = 220$ ns.',
      'So, at $h = 0.90$: $EAT = 0.9 \\times 120 + 0.1 \\times 220 = 108 + 22 = 130$ ns.',
      'Now raise the ratio: at $h = 0.99$, $EAT = 0.99 \\times 120 + 0.01 \\times 220 = 118.8 + 2.2 = 121$ ns.',
      'Check the gain: nine points of hit ratio bought $130 - 121 = 9$ ns — roughly seven percent off the average access.',
      'Hence the reading: the hit ratio is the whole game, and what makes a 99% ratio reachable at all is locality — a running program really does revisit a small set of pages for a while. That is what the hardware is buying.',
    ],
    answer: '130 ns at 90%; 121 ns at 99% — the hit ratio is the whole game.',
  },
  {
    kind: 'figure',
    caption:
      'The TLB ledger. Every reference asks the TLB (20 ns) before anything else: a hit pays 20 + 100 = 120 ns — one memory access, the data; a miss pays 20 + 100 + 100 = 220 ns — the PTE fetch, then the data. Weighted, EAT = h × 120 + (1 − h) × 220: 130 ns at h = 90%, 121 ns at h = 99%, against the 100 ns of an unpaged access.',
    svg: os62TlbLedgerSvg(),
  },
  {
    kind: 'formula',
    name: 'Effective access time (with a TLB)',
    latex: 'EAT = h\\,(t_{\\text{TLB}} + t_{\\text{mem}}) + (1 - h)\\,(t_{\\text{TLB}} + 2\\,t_{\\text{mem}})',
    note: 'A hit pays one memory access; a miss pays two — the TLB consult is paid on both lanes. With our pinned timing (20 ns, 100 ns): 130 ns at h = 0.90, 121 ns at h = 0.99.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The classic slip: dropping the TLB\u2019s 20 ns from the miss lane',
    text: 'The miss does not begin at the page table. The hardware still asked the TLB first, and waited 20 ns to be told no; only then does it pay 100 ns for the PTE and 100 ns for the data — 20 + 100 + 100 = 220 ns, not 200. The same slip in reverse shortchanges the hit lane (120 ns, not 100): the consult is the membership fee of asking, paid on both lanes. Every effective-access-time question on an examination paper is guarding this exact 20 ns.',
  },
  {
    kind: 'para',
    text: 'Why believe in 99%? Because programs are creatures of habit. A loop executes from a few pages of code and touches a few pages of data, over and over, in a small window of time; a function call walks a stack that lives on one page for hundreds of pushes. The working set — the pages a process is actually using right now — is tiny next to the address space the process believes it owns, and the TLB needs to hold only a small set of translations to cover it. The 90% figure in our pinned arithmetic is the pessimistic end of the scale; real caches of translations sit close to the 99% case, which is why the weighted average barely notices that paging exists. The same locality, one level up, is the entire foundation of 6.3: only the working set truly needs to be resident.',
  },
  {
    kind: 'para',
    text: 'Now open the page-table entry fully, because its extra bits are about to become the chapter\u2019s currency. The **valid bit** answers the question the walk never asks aloud — is this page in the process\u2019s space at all? An invalid entry means the reference traps to the operating system, and that trap is precisely the door 6.3 walks through: a page can be legitimate and resident-nowhere, and the valid bit was born to express it. The **dirty bit** records whether the page has been written since it was loaded; when 6.3 evicts a page, dirty decides between writing it back to the backing store and simply dropping it. The **referenced bit** records whether the page was touched recently — it is the evidence every practical replacement algorithm reads. And the **read/write/execute bits** are the permission check: the walk compares the access being attempted against what the page permits, and a mismatch traps. Memory protection thus arrives as a free rider on translation — checked in the same step as the frame lookup, with no second pass over the address — and the trap that a violation raises blocks the process exactly the way a wait did in chapter 4.',
  },
  {
    kind: 'table',
    caption: 'The page-table entry\u2019s bits — what each records, and who reads it next.',
    head: ['Bit', 'Who sets it', 'What it records', 'Who reads it next'],
    rows: [
      ['valid', 'The OS, when mapping or unmapping a page', 'Whether this page belongs to the process\u2019s space at all', 'The fault path — 6.3 turns the trap into demand paging'],
      ['dirty', 'The hardware, on the first write', 'Whether the page was written since it was loaded', 'The eviction of 6.3 — a clean page is dropped, a dirty one written back'],
      ['referenced', 'The hardware, on any access', 'Whether the page was touched recently', 'The replacement census of 6.3 — the evidence behind LRU approximations'],
      ['read / write / execute', 'The OS, at map time', 'Which accesses the page permits', 'The walk itself — a violation traps like a chapter-4 wait'],
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'translation look-aside buffer (TLB)', def: 'the small associative hardware cache of translations — page-number-to-frame-number pairs with their protection bits — consulted before the page table.' },
      { term: 'hit ratio', def: 'the fraction of references whose page number the TLB already holds; the single number the effective access time depends on.' },
      { term: 'effective access time (EAT)', def: 'the probability-weighted average cost of a memory reference: the hit lane priced by h, the miss lane by 1 − h.' },
      { term: 'address-space identifier (ASID)', def: 'a per-process tag stored in TLB entries so translations can survive a context switch without being mistaken for another process\u2019s.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The two numerical repeat marks',
    text: 'The GATE CSE and UGC NET operating-systems lines drill this lesson twice, and both marks are numerical. First, the split and re-glue: given an address and a page size, produce the page number and offset, then the physical address — our witnesses 5,243 → 2,171 and 9,828 → 4,996 are exactly this shape. Second, the effective access time: weight the hit and miss lanes by the hit ratio — 130 ns at 90% and 121 ns at 99% on our pinned timing. Both answers are one line of arithmetic each, and both punish the same slips — the offset re-computed against the frame, the TLB\u2019s 20 ns dropped from the miss lane. Practice until each is a reflex.',
  },
]
