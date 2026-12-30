import type { Block, Lesson } from '../../src/data/library/types'
export const blocks62a: Block[] = [
  {
    kind: 'para',
    text: 'Lesson 6.1 ended with a verdict, not a cure. Remember the sad game? Three free holes totaled 190 KB. A process asked for 100 KB. The answer was no — the memory was there, but no single hole was big enough. So we priced the only repair: compaction, sliding everything together. It is expensive, and it works only because the MMU relocates every address at run time. Now look closer, and the story turns uglier. The sickness never lived in the allocation policies. First-fit, best-fit and worst-fit merely read the same hole list three different ways. The sickness lived in the demand itself — the demand that a process occupy one unbroken run of physical memory. This lesson removes that demand. Watch what happens next.',
  },
  {
    kind: 'para',
    text: 'The move is called **paging**, and its preparation is a pair of cuts. Cut the process\u2019s logical address space into fixed-size pieces called **pages**. Cut physical memory into pieces of the very same size called **frames**. Every page is exactly the size of every frame — so think of a cookie tray: every cookie fits every slot. Any free frame can hold any page, and placement stops being a geometry problem. It becomes bookkeeping. A process\u2019s pages scatter across physical memory like cards tucked into different pockets, and the scattering is not a defect — it is the point. No free frame can ever be the wrong size, so the external fragmentation of 6.1 cannot arise at all. The price is that every single memory access must now be translated through a table. This lesson walks that translation, number by number.',
  },
  {
    kind: 'para',
    text: 'Here is the plan for the lesson. We build the page table and its walk on a small machine of our own — 16 pages of 1,024 bytes each — where every step of the arithmetic is small enough to check in your head. Then two bills arrive, and we pay both. Bill one: the table itself grows too big when address spaces get real. The two-level split answers it. Bill two: the walk itself is too slow when every access pays it. The translation look-aside buffer answers it. Segmentation arrives at the end, named honestly as the other possible division of an address space. And 6.3 is already waiting just offstage: once pages are independent units, nothing forces all of them into memory at once. Only some pages need to be resident — and virtual memory is born.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      '6.2 — the move: pages and frames, and why external fragmentation dies by construction.',
      '6.2 — the walk: the split, the page table, the frame re-glue, on our own 16-page machine.',
      '6.2 — the size bill: the 1,048,576-entry census and the two-level split.',
      '6.2 — the speed bill: the TLB and the effective-access-time arithmetic.',
      '6.2 — segmentation, named: division by meaning, and the paged-segment hybrid.',
    ],
  },
  { kind: 'heading', text: 'The Move: Same-Size Pieces on Both Sides' },
  {
    kind: 'para',
    text: 'The definitions first, because everything else hangs on them. Physical memory is divided into fixed-size blocks called **frames**. A frame is the unit the allocator hands out, and its size is fixed by the hardware. A process\u2019s logical address space is divided into blocks of that same size called **pages**. A page is the unit of the process\u2019s demand. The equality is the entire trick. In 6.1 a request succeeded only where one sufficiently large hole existed. Here, a request for a page succeeds wherever any free frame exists, because every frame is a perfect fit. The backing store is cut the same way — into blocks the size of frames, or small clusters of them — so a page moves between disk and memory as a whole unit and is never re-packed.',
  },
  {
    kind: 'para',
    text: 'Loading a process becomes a loop a first-year student could write. Say the process spans n pages. The operating system takes n frames off its **free-frame list** — a plain list of unallocated frame numbers — and fills in the process\u2019s **page table** as it loads. Page 0 goes into one frame, and its frame number is recorded. Page 1 goes into another. And so on. Two tables now exist, and the difference between them matters. The per-process page table maps that process\u2019s page numbers to frame numbers. The system-wide **frame table** has one entry per physical frame and records whether it is free or, if not, which page of which process holds it. The frame table is the allocator\u2019s ledger. The page table is the translator\u2019s map — and the translator consults it on every reference.',
  },
  {
    kind: 'para',
    text: 'So what dies, and what survives? External fragmentation dies by construction. A free frame is already frame-shaped, and no arrangement of pages can make it unusable to another page. Internal fragmentation survives in miniature. A process whose last page is half empty still occupies a whole frame, so the waste is bounded by the tail of the last page. That is the fixed-partition disease of 6.1 returning — but capped at one page instead of poisoning the whole allocator. Compaction, 6.1\u2019s expensive rescue, becomes unnecessary rather than merely possible. There is nothing to slide together, because no arrangement of pages is better than any other. The disease that killed contiguity is dead the moment contiguity stops being required.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Paging — the definition',
    text: 'Physical memory is divided into fixed-size frames; each process\u2019s logical address space is divided into pages of the same size; a per-process page table maps page number to frame number, and the MMU performs the mapping on every memory reference. Any free frame may hold any page — which is why external fragmentation cannot arise: no free frame is ever the wrong size. In five-year-old words: cut your drawing into little squares, and cut the wall into little squares of the very same size. Now any square of your drawing can be pinned onto any free square of the wall, and a lookup card tells you which square went where.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The allocator\u2019s whole job becomes \u201cnext from the list\u201d',
    text: 'Compare the placement questions. In 6.1 the allocator asked \u201cwhere is a hole big enough, and which policy chooses it?\u201d — three policies, three answers, all eventually defeated by scattering. In paged memory the question is just \u201cis the free-frame list empty?\u201d The answer is either \u201ctake the next frame\u201d or \u201cthe process must wait for memory\u201d. The entire science of placement evaporates. What replaces it is the translation machinery this lesson builds. That trade — placement for translation — looks like a terrible deal right up until you notice something: translation can be cached. That is exactly where this lesson ends up.',
  },
  {
    kind: 'para',
    text: 'One more gift falls out of the fixed-size cut, and it matters for everything from shared libraries to 6.3\u2019s copy-on-write trick. Translation is per-page and per-process. So two page tables may point their entries at the same frame: one read-only copy of shared code can serve many processes at once, and each process believes it owns that code privately. Chapter 2 introduced the address space as the private world of a process. Paging is what makes the privacy affordable, because the private world and the physical one no longer need the same shape. Sharing is also where the protection bits inside a page-table entry earn their keep. A shared code page must be read-only for everyone, and the hardware must refuse a write. Those bits get their full census later in this lesson, once the walk itself is on the table.',
  },
  {
    kind: 'table',
    caption: 'The allocator before and after the move — 6.1 against 6.2.',
    head: ['The allocator\u2019s question', '6.1 — contiguous allocation', '6.2 — paging'],
    rows: [
      ['Where may this unit live?', 'Only where one hole at least the unit\u2019s whole size fits', 'Any free frame — one page at a time'],
      ['Can free memory scatter uselessly?', 'Yes — external fragmentation, the disease we watched', 'No — every free frame fits every page, by construction'],
      ['What waste remains?', 'External holes, plus internal slack in fixed partitions', 'Internal only, capped at the last page\u2019s tail'],
      ['What does the scheme cost?', 'Compaction to repair — possible only with dynamic relocation', 'A page table per process, and a translation on every single access'],
      ['What does the hardware add?', 'A base register and a limit register', 'The page-table walk — and, to save the walk, a TLB'],
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'page', def: 'a little block of fixed size, cut out of a process\u2019s logical address space — the unit the CPU\u2019s addresses come in.' },
      { term: 'frame', def: 'a little block of physical memory, exactly the size of a page — the unit the allocator hands out.' },
      { term: 'page table', def: 'the per-process map from page number to frame number — the MMU consults it on every single reference.' },
      { term: 'page-table entry (PTE)', def: 'one row of the page table: a frame number plus the protection bits.' },
      { term: 'free-frame list', def: 'the kernel\u2019s list of unallocated frames — paging\u2019s entire placement policy is \u201ctake the next one\u201d.' },
      { term: 'frame table', def: 'the system-wide table with one entry per physical frame: free, or allocated to which page of which process.' },
    ],
  },
  { kind: 'heading', text: 'The Page Table and the Translation Walk' },
  {
    kind: 'para',
    text: 'Every address the CPU generates is now two numbers glued together. The high-order bits form the **page number** p — which page this address lives in. The low-order bits form the **page offset** (also called the displacement) d — where inside that page the byte sits. Hardware designers choose page sizes as powers of two for one friendly reason: it makes this split free. With page size 2ⁿ, the low n bits ARE the offset and the bits above them ARE the page number — cut apart by wiring rather than by division. Our machine keeps the arithmetic gentle: 16 pages of 1,024 bytes each. Since 1,024 = 2¹⁰, the low ten bits of any address are its offset. Four page-number bits sit above them. And the whole space is 16 × 1,024 = 16,384 bytes.',
  },
  {
    kind: 'equation',
    latex: 'p = \\lfloor a / 2^n \\rfloor, \\qquad d = a \\bmod 2^n',
    note: 'The split of a logical address a under page size 2ⁿ: a division on paper, a bit-slice in practice. On our machine n = 10, and the page number runs 0 through 15.',
  },
  {
    kind: 'para',
    text: 'The walk itself has three moves, and the MMU makes them on every single reference. Move one: extract the page number p and use it as an index into the page table — the page number was never a location, only a row number. Move two: read the page-table entry at row p and take from it the frame number f, along with the protection bits we census shortly. Move three: re-glue — build the physical address as the frame number times the page size, plus the offset. The offset is not looked up, not translated, not touched. It is carried across verbatim. The procedure, written as the hardware lives it:',
  },
  {
    kind: 'algorithm',
    title: 'The MMU walk (single-level table)',
    lines: [
      { code: 'split a → (p, d)', note: 'the page size 2ⁿ slices the address; no arithmetic, just wiring' },
      { code: 'f ← PTE[p].frame', note: 'p indexes the per-process page table; the entry answers with a frame number' },
      { code: 'check PTE[p].protection', note: 'valid and read/write/execute are checked in the same step as the lookup — a violation traps' },
      { code: 'return f × PAGE_SIZE + d', note: 're-glue: the SAME offset lands on the new frame — d never changes' },
    ],
    note: 'Every logical address pays this walk — which is why the table\u2019s size and the walk\u2019s speed become the two bills this lesson must answer.',
  },
  {
    kind: 'equation',
    latex: '\\text{physical address} = f \\times \\text{page size} + d',
    note: 'The frame number replaces the page number; the offset d is copied across unchanged. On our machine: physical = f × 1,024 + d.',
  },
  {
    kind: 'figure',
    caption:
      'The translation walk on our machine, both pinned walks shown as lanes. Left to right: the logical address splits into page and offset; the page number indexes the page table (16 rows, the two our walks touch highlighted); the offset skips the lookup entirely and meets the frame number at the re-glue. Walk 1: 5,243 → page 5, offset 123 → frame 2 → 2,171. Walk 2: 9,828 → page 9, offset 900 → frame 4 → 4,996.',
    svg: os62TranslationWalkSvg(),
  },
  {
    kind: 'para',
    text: 'Now the machine runs. Our own frame map — the one this lesson uses everywhere — reads: page 5 lives in frame 2, and page 9 lives in frame 4. The other fourteen rows exist, but they do not need numbers of their own yet. The CPU presents the logical address 5,243, and the MMU walks it end to end:',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the address 5,243 through our page table.',
    steps: [
      'Take the logical address $5{,}243$ and the page size $1{,}024 = 2^{10}$: ten low bits of offset, the bits above them the page number.',
      'So, split by division: $5 \\times 1{,}024 = 5{,}120$, and $5{,}243 - 5{,}120 = 123$ — page 5, offset 123.',
      'Now read the map: our frame map says page 5 lives in frame 2.',
      'Re-glue: physical $= 2 \\times 1{,}024 + 123 = 2{,}171$.',
      'Check the span: frame 2 occupies physical bytes $2{,}048$ through $3{,}071$, and $2{,}171$ sits inside it — the walk closes.',
    ],
    answer: 'logical 5,243 → page 5, offset 123 → frame 2 → physical 2,171.',
  },
  {
    kind: 'para',
    text: 'The second walk confirms the pattern on a different page. The CPU issues the logical address 9,828; the split lands on page 9, offset 900, and the map sends page 9 to frame 4. The re-glue closes the walk: 4 × 1,024 + 900 = 4,996. Now notice what the two walks together demonstrate. The same small table served two addresses, and the two pages happened to sit in two different frames — page 5 in frame 2, page 9 in frame 4 — because nothing in the scheme cares which frame a page lands in. That indifference is the freedom that killed external fragmentation. Here it is, seen from inside the hardware.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The classic slip: re-gluing onto the page number',
    text: 'The walk\u2019s last step glues the offset onto the FRAME number — and exam papers love the candidate who glues it onto the page number instead. Run that mistake on our first walk: 5 × 1,024 + 123 = 5,243. The logical address walks in, and the logical address walks out. No translation has occurred. The tell is structural: the physical address must be built from f, the number the TABLE returned, never from p, the number the table was asked about. If your answer to a translation question equals the logical address you were given, you have re-glued onto p.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Offset invariance',
    text: 'If pages and frames share the size 2ⁿ, then every logical address a = p · 2ⁿ + d maps to physical = f · 2ⁿ + d with the same d: the low n bits are never translated. The page number is an index — a row in a table. The offset is a position inside a unit — and since every unit is the same size, the position means the same thing whichever unit holds the page. Carry d through the entire walk unchanged; it is p alone that the machinery replaces. In five-year-old words: when you move to a new house, the house number changes — but bed number 3 in the bunk room is still bed number 3. Nobody translates where you sleep inside the room.',
  },
  {
    kind: 'para',
    text: 'What exactly is in a page-table entry, then? Enough for the walk, and a little more. There is the frame number. Then a handful of bits that say what may be done to this page: whether it is valid at all, whether it may be read, written, or executed, and two bookkeeping flags called dirty and referenced, which we put to work when 6.3 starts evicting pages. On our machine\u2019s census the entry is a few bytes. On a real 32-bit machine the standard is 4 bytes per entry — a number the next section needs, because it multiplies a table straight past a megabyte.',
  },
]

// ==================== seat 62 — part-os62-b.ts ====================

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
<text x="390" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the TLB ledger — what one memory reference costs</text>
<rect x="40" y="56" width="120" height="56" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="100" y="78" text-anchor="middle" fill="#1e293b" font-size="14" font-weight="700">CPU</text>
<text x="100" y="98" text-anchor="middle" fill="#059669" font-size="11">a logical address</text>
<line x1="164" y1="86" x2="228" y2="86" stroke="#d97706" stroke-width="2"/>
${head(232, 86, 1, 0, '#d97706')}
<rect x="236" y="48" width="160" height="76" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="316" y="70" text-anchor="middle" fill="#7c3aed" font-size="15" font-weight="700">TLB</text>
<text x="316" y="88" text-anchor="middle" fill="#059669" font-size="10.5">the cache of TRANSLATIONS</text>
<text x="316" y="106" text-anchor="middle" fill="#64748b" font-size="11">lookup: 20 ns</text>
<line x1="400" y1="78" x2="458" y2="78" stroke="#2563eb" stroke-width="2"/>
${head(462, 78, 1, 0, '#2563eb')}
<text x="432" y="68" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="700" ${halo}>hit — h</text>
<rect x="468" y="44" width="288" height="104" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="612" y="68" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">HIT — the page number is already there</text>
<text x="612" y="94" text-anchor="middle" fill="#7c3aed" font-size="15" font-weight="700">20 + 100 = 120 ns</text>
<text x="612" y="118" text-anchor="middle" fill="#059669" font-size="11">one memory access — the data itself</text>
<line x1="400" y1="96" x2="460" y2="198" stroke="#dc2626" stroke-width="2"/>
${head(465, 202, 0.524, 0.852, '#dc2626')}
<text x="398" y="160" text-anchor="end" fill="#dc2626" font-size="11.5" font-weight="700" ${halo}>miss — 1 − h</text>
<rect x="468" y="170" width="288" height="122" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>
<text x="612" y="194" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="700">MISS — walk the page table, then fetch</text>
<text x="612" y="222" text-anchor="middle" fill="#7c3aed" font-size="15" font-weight="700">20 + 100 + 100 = 220 ns</text>
<text x="612" y="246" text-anchor="middle" fill="#059669" font-size="11">two memory accesses — the PTE, then the data</text>
<text x="612" y="268" text-anchor="middle" fill="#64748b" font-size="10.5">the pair is then installed in the TLB</text>
<line x1="40" y1="312" x2="740" y2="312" stroke="#94a3b8" stroke-width="1.5"/>
<text x="390" y="340" text-anchor="middle" fill="#1e293b" font-size="15" font-weight="700">EAT = h × 120 + (1 − h) × 220 ns</text>
<text x="390" y="358" text-anchor="middle" fill="#059669" font-size="11">our pinned timing — TLB 20 ns, memory 100 ns</text>
<text x="44" y="388" fill="#1e293b" font-size="11.5">unpaged</text>
<rect x="150" y="372" width="150" height="24" fill="none" stroke="#059669" stroke-width="1.5" stroke-dasharray="6,4"/>
<text x="308" y="388" fill="#334155" font-size="11.5">100 ns</text>
<text x="44" y="420" fill="#1e293b" font-size="11.5">h = 90%</text>
<rect x="150" y="404" width="195" height="24" fill="#d97706"/>
<text x="158" y="420" fill="#ffffff" font-size="12" font-weight="700">130 ns — the pinned walk</text>
<text x="353" y="420" fill="#64748b" font-size="11">= 0.9 × 120 + 0.1 × 220</text>
<text x="44" y="452" fill="#1e293b" font-size="11.5">h = 99%</text>
<rect x="150" y="436" width="182" height="24" fill="#2563eb"/>
<text x="158" y="452" fill="#ffffff" font-size="12" font-weight="700">121 ns — locality at work</text>
<text x="341" y="452" fill="#64748b" font-size="11">= 0.99 × 120 + 0.01 × 220</text>
<text x="390" y="478" text-anchor="middle" fill="#7c3aed" font-size="12" font-weight="700">nine points of hit ratio bought nine nanoseconds — the hit ratio is the whole game</text>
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
<text x="390" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the two-level split — page the page table</text>
<text x="90" y="40" fill="#059669" font-size="11">a 32-bit logical address</text>
<rect x="90" y="48" width="188" height="40" fill="#7c3aed"/>
<rect x="278" y="48" width="187" height="40" fill="#d97706"/>
<rect x="465" y="48" width="225" height="40" fill="#059669"/>
<text x="184" y="72" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">p₁ — 10 bits</text>
<text x="371" y="72" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">p₂ — 10 bits</text>
<text x="577" y="72" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">d — 12 bits</text>
<text x="577" y="106" text-anchor="middle" fill="#059669" font-size="10.5">d — the offset, unchanged</text>
<line x1="184" y1="88" x2="184" y2="124" stroke="#d97706" stroke-width="1.5"/>
${head(184, 127, 0, 1, '#d97706')}
<text x="196" y="110" fill="#d97706" font-size="10.5">p₁ picks</text>
<polyline points="371,88 371,132 500,132 500,144" fill="none" stroke="#d97706" stroke-width="1.5"/>
${head(500, 147, 0, 1, '#d97706')}
<text x="435" y="126" text-anchor="middle" fill="#d97706" font-size="10.5" ${halo}>p₂ indexes within</text>
<rect x="90" y="130" width="240" height="140" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="210" y="152" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">outer page — 1,024 entries — 4 KB</text>
<line x1="98" y1="160" x2="322" y2="160" stroke="#94a3b8" stroke-width="1"/>
<rect x="96" y="168" width="228" height="24" fill="#e2e8f0"/>
<text x="210" y="185" text-anchor="middle" fill="#1e293b" font-size="12">0 → inner table A</text>
<text x="210" y="213" text-anchor="middle" fill="#dc2626" font-size="12">1 → ABSENT</text>
<text x="210" y="237" text-anchor="middle" fill="#94a3b8" font-size="12">· · ·</text>
<text x="210" y="259" text-anchor="middle" fill="#94a3b8" font-size="12">1,023 → ·</text>
<rect x="430" y="150" width="180" height="120" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="520" y="170" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">inner table A</text>
<text x="520" y="186" text-anchor="middle" fill="#64748b" font-size="10.5">1,024 entries — 4 KB</text>
<line x1="438" y1="194" x2="602" y2="194" stroke="#94a3b8" stroke-width="1"/>
<text x="520" y="212" text-anchor="middle" fill="#059669" font-size="10.5">page → frame</text>
<text x="520" y="232" text-anchor="middle" fill="#1e293b" font-size="11">0 → ·</text>
<text x="520" y="252" text-anchor="middle" fill="#1e293b" font-size="11">1,023 → ·</text>
<line x1="324" y1="180" x2="424" y2="190" stroke="#d97706" stroke-width="1.5"/>
${head(427, 190, 1, 0.098, '#d97706')}
<text x="375" y="170" text-anchor="middle" fill="#d97706" font-size="10.5" ${halo}>points at</text>
<path d="M324,213 C380,300 560,300 630,240" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="7,5"/>
${head(632, 238, 0.759, -0.651, '#dc2626')}
<text x="472" y="296" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700" ${halo}>invalid — traps</text>
<rect x="630" y="170" width="140" height="110" rx="6" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="7,5"/>
<text x="700" y="196" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700">inner table B</text>
<text x="700" y="214" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700">ABSENT —</text>
<text x="700" y="232" text-anchor="middle" fill="#059669" font-size="10.5">never allocated</text>
<text x="700" y="252" text-anchor="middle" fill="#1e293b" font-size="10.5">the sparse win</text>
<rect x="90" y="352" width="680" height="68" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="430" y="374" text-anchor="middle" fill="#1e293b" font-size="12">the census: 2²⁰ = 1,048,576 entries × 4 B = 4 MB — one flat map per process, too big to hold</text>
<text x="430" y="398" text-anchor="middle" fill="#059669" font-size="11.5">the walk: p₁ picks the outer entry · p₂ indexes the inner table it points at · d rides along unchanged</text>
</svg>`
}

export const blocks62b: Block[] = [
  { kind: 'heading', text: 'The Table Grows Too Big — the Two-Level Split Answers' },
  {
    kind: 'para',
    text: 'Our 16-page machine hides the problem it is about to cause. Count its map: sixteen entries, a few bytes each — small enough to keep anywhere. Now scale honestly, to a machine with a 32-bit logical address space — for a long generation the standard width of a desktop processor — running 4-KB pages. The census runs two divisions. First: 4,096 bytes per page means the low twelve bits of every address are offsets, and the remaining twenty bits name pages. So the space holds 2²⁰ = 1,048,576 pages. Second: a flat page table needs one entry per page — 1,048,576 entries. One million, 1 M in the census\u2019s shorthand, or 1,024 K if you prefer your megabyte in kilos.',
  },
  {
    kind: 'para',
    text: 'Now multiply by the entry size. At 4 bytes per page-table entry — the typical width on such machines — the single-level table comes to 4 MB per process. Sit with that number: 4 MB of map, per process, before the process has stored a single byte of its own. Compare it with 6.1\u2019s entire hardware budget — a base register and a limit register, two registers doing the whole job for a contiguous process. A 4-MB table cannot live in registers. So it lives in main memory, and a page-table base register (PTBR) points at it. That at least keeps context switches cheap, since switching page tables becomes switching one register. But the bill is real: with the table in memory, every memory reference now needs a memory reference just to read its own translation.',
  },
  {
    kind: 'para',
    text: 'The rescue applies paging\u2019s own trick to paging\u2019s own data: page the page table. Split the 2²⁰ entries as 2¹⁰ × 2¹⁰. A small outer page holds 1,024 entries, and each one points at an inner table of 1,024 entries. The outer page costs 1,024 × 4 B = 4 KB — exactly one frame — and so does every inner table. The logical address now cuts three ways. Its twenty page-number bits split 10 + 10: p₁ selects an outer entry, and p₂ indexes within the inner table that entry points at. The twelve offset bits ride along exactly as before. Because translation reads the outer table first and walks inward, this layout is also called a forward-mapped page table: the mapping is followed from the front of the address to the frame.',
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
          'The two-level split of a 32-bit space: the address cuts p₁ | p₂ | d; a 1,024-entry outer page (4 KB) points at 1,024-entry inner tables (4 KB each); an invalid outer entry leaves its inner table absent — never allocated. That is the sparse win.',
        svg: os62TwoLevelTreeSvg(),
      },
    ],
  },
  {
    kind: 'para',
    text: 'Where does the win live? In what stays ABSENT. Inner tables are allocated only when some outer entry needs them — that is, when the process actually touches a page in that 4-MB stretch of its address space. An outer entry whose region was never touched simply marks itself invalid. A typical process is a sparse citizen of its own space: a code segment near one end, a stack at the other, a heap growing beside it, and an enormous middle of nothing. A flat table bills for all that nothing at 4 MB. The two-level table bills only for the corners actually used. The map shrinks toward the shape of the demand — and that same shape is exactly what 6.3\u2019s working sets will exploit one lesson from now.',
  },
  {
    kind: 'para',
    text: 'Two honest footnotes close the census. First, the split scales worse than it looks: as address spaces grow past 32 bits, the outer page itself grows, and the scheme answers by paging the outer page too — three levels, four levels, each level adding one more memory access to a walk that already feels slow. For 64-bit spaces the hierarchical answer becomes unwieldy, and the named alternatives — hashed page tables and inverted page tables — trade walk length for search instead. Second, this is architecture ground more than operating-system ground. The full x86-64 story — how many levels its tables run, which page sizes it offers — is owned by our sibling volume on computer organization and architecture, and we cross-reference it by name rather than repeat it here. Our business is the economics: levels cost accesses, and accesses are about to become the whole argument.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The map is paged like the memory it maps',
    text: 'Look at what the two-level split actually did. The outer page is exactly one frame. Each inner table is exactly one frame. An absent inner table is an unallocated frame. The translation machinery is built from the same unit it manages — self-similarity, all the way down. That is why the scheme grows by adding levels rather than by growing tables, and why the sparse-space win is structural rather than clever: the map can no more fragment your memory than the pages can.',
  },
  { kind: 'heading', text: 'The TLB: a Cache of Translations' },
  {
    kind: 'para',
    text: 'State the bill bluntly: with the page table in memory, every data reference pays two memory accesses. One fetches the page-table entry. One fetches the data itself. Memory runs at half speed. That is intolerable as a standing condition, and the fix is the oldest idea in computing: cache what is used repeatedly. The **translation look-aside buffer** (TLB) is a small, fast, associative store on the MMU\u2019s side of memory, holding a few recent TRANSLATIONS. Not data — translations. Each entry carries a page number, the frame number it maps to, and the protection bits that came along. Present it with a page number, and it compares against all its keys at once, answering within nanoseconds whether it already knows where that page lives.',
  },
  {
    kind: 'para',
    text: 'The order of operations decides the economics. On every reference the MMU asks the TLB first. A hit — the page number is already there — hands over the frame number immediately, and the reference proceeds with a single memory access, for the data itself. A miss means the full walk: read the page-table entry from memory, and only then fetch the data — two memory accesses. Afterward, the pair of page number and frame number is installed in the TLB, so the next reference to that page hits. When the TLB is full, an entry must be evicted to make room, and the entries are few enough that this too is a small replacement problem — the same species of question 6.3 will ask about whole pages.',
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
    text: 'One refinement keeps the cache honest across process changes. TLB entries belong to processes — a translation is only true within one address space. So a naive TLB must be flushed at every context switch, throwing away its warm entries; otherwise the next process would read the previous one\u2019s frames. Hardware that stores an address-space identifier (ASID) in each entry does better. The tag names the owning process. Entries whose ASID does not match the running process are treated as misses, and useful translations survive the switch. It is a small field doing a large favor — chapter 3\u2019s scheduler may move among processes freely without chapter 6 paying a translation tax on every move.',
  },
  {
    kind: 'derivation',
    title: 'The effective access time at a 90% hit ratio',
    statement:
      'A machine prices a TLB consult at 20 ns and a memory access at 100 ns. Suppose 90% of references find their page number already waiting in the TLB. What does the average memory reference cost then?',
    steps: [
      {
        label: 'Price the hit lane',
        formula: 't_{\\text{hit}} = 20 + 100 = 120\\ \\text{ns}',
        explanation: 'The TLB answers yes. Then the data itself is fetched — one memory access rides along.',
      },
      {
        label: 'Price the miss lane',
        formula: 't_{\\text{miss}} = 20 + 100 + 100 = 220\\ \\text{ns}',
        explanation: 'The TLB answers no. The consult is paid regardless. Then the PTE is read from the page table in memory, then the data: two memory accesses.',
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
      'The TLB ledger. Every reference asks the TLB (20 ns) before anything else: a hit pays 20 + 100 = 120 ns — one memory access, the data; a miss pays 20 + 100 + 100 = 220 ns — the PTE fetch, then the data. Weighted, EAT = h × 120 + (1 − h) × 220: 130 ns at h = 90%, 121 ns at h = 99%, against the 100 ns of an unpaged access. The consult is paid on both lanes.',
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
    text: 'The miss does not begin at the page table. The hardware still asked the TLB first, and it waited 20 ns to be told no. Only then does it pay 100 ns for the PTE and 100 ns for the data — 20 + 100 + 100 = 220 ns, not 200. The same slip in reverse shortchanges the hit lane: 120 ns, not 100. The consult is the membership fee of asking, paid on both lanes. Every effective-access-time question on an examination paper is guarding this exact 20 ns.',
  },
  {
    kind: 'para',
    text: 'Why believe in 99%? Because programs are creatures of habit. A loop executes from a few pages of code and touches a few pages of data, over and over, in a small window of time. A function call walks a stack that lives on one page for hundreds of pushes. The working set — the pages a process is actually using right now — is tiny next to the address space the process believes it owns. The TLB needs to hold only a small set of translations to cover it. The 90% figure in our pinned arithmetic is the pessimistic end of the scale; real caches of translations sit close to the 99% case. That is why the weighted average barely notices that paging exists. The same locality, one level up, is the entire foundation of 6.3: only the working set truly needs to be resident.',
  },
  {
    kind: 'para',
    text: 'Now open the page-table entry fully, because its extra bits are about to become the chapter\u2019s currency. The **valid bit** answers the question the walk never asks aloud: is this page in the process\u2019s space at all? An invalid entry means the reference traps to the operating system — and that trap is precisely the door 6.3 walks through. A page can be perfectly legitimate and resident nowhere, and the valid bit was born to say so. The **dirty bit** records whether the page has been written since it was loaded. When 6.3 evicts a page, dirty decides between writing it back to the backing store and simply dropping it. The **referenced bit** records whether the page was touched recently — it is the evidence every practical replacement algorithm reads. And the **read/write/execute bits** are the permission check: the walk compares the access being attempted against what the page permits, and a mismatch traps. Memory protection thus arrives as a free rider on translation — checked in the same step as the frame lookup, with no second pass over the address — and the trap that a violation raises blocks the process exactly the way a wait did in chapter 4.',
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
      { term: 'translation look-aside buffer (TLB)', def: 'the small, fast hardware cache of translations — page-number-to-frame-number pairs with their protection bits — always asked before the page table.' },
      { term: 'hit ratio', def: 'the fraction of references whose page number the TLB already holds — the single number the effective access time depends on.' },
      { term: 'effective access time (EAT)', def: 'the probability-weighted average cost of a memory reference: the hit lane priced by h, the miss lane by 1 − h.' },
      { term: 'address-space identifier (ASID)', def: 'a per-process tag stored in TLB entries, so translations can survive a context switch without being mistaken for another process\u2019s.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The two numerical repeat marks',
    text: 'The GATE CSE and UGC NET operating-systems lines drill this lesson twice, and both marks are numerical. First, the split and re-glue: given an address and a page size, produce the page number and offset, then the physical address — our walks 5,243 → 2,171 and 9,828 → 4,996 are exactly this shape. Second, the effective access time: weight the hit and miss lanes by the hit ratio — 130 ns at 90% and 121 ns at 99% on our pinned timing. Both answers are one line of arithmetic each. Both punish the same slips: the offset re-computed against the frame, and the TLB\u2019s 20 ns dropped from the miss lane. Practice until each is a reflex.',
  },
]

// ==================== seat 62 — part-os62-c.ts ====================

// =====================================================================
// Seat 6.2 — "Paging: the Translation Walked" — part C (last third):
// segmentation named, the close, the quiz (key V-OS62: [0, 2, 1, 3, 4])
// and the exercises. Solution figures: THE PAGE-SIZE CENSUS panel and
// THE SEGMENT-VS-PAGE division comparison.
// =====================================================================

// Solution figure — the census panel: from a 32-bit space to a 4-MB map.
function os62SizeCensusSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  return `<svg viewBox="0 0 760 430" role="img" aria-label="The page-size census for a 32-bit address space with 4-KB pages and 4-byte entries. Two to the thirty-two bytes of space divided by two to the twelve bytes per page gives two to the twenty, 1,048,576 entries. Multiplied by 4 bytes per entry, the single-level table is 4 MB. The two-level answer: an outer page of 1,024 entries in 4 KB pointing at inner tables of 1,024 entries, 4 KB each; most of them stay absent for a sparse process." ${font}>
<text x="380" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">the page-size census — from a 32-bit space to a 4-MB map</text>
<rect x="30" y="56" width="180" height="64" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="120" y="78" text-anchor="middle" fill="#059669" font-size="11">32-bit logical space</text>
<text x="120" y="104" text-anchor="middle" fill="#1e293b" font-size="15" font-weight="700">2³² bytes</text>
<text x="233" y="102" text-anchor="middle" fill="#7c3aed" font-size="20" font-weight="700">÷</text>
<rect x="256" y="56" width="150" height="64" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="331" y="78" text-anchor="middle" fill="#059669" font-size="11">page size</text>
<text x="331" y="104" text-anchor="middle" fill="#1e293b" font-size="15" font-weight="700">4 KB = 2¹² B</text>
<text x="431" y="102" text-anchor="middle" fill="#7c3aed" font-size="20" font-weight="700">=</text>
<rect x="456" y="56" width="220" height="64" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="566" y="78" text-anchor="middle" fill="#059669" font-size="11">page-table entries</text>
<text x="566" y="104" text-anchor="middle" fill="#7c3aed" font-size="16" font-weight="700">2²⁰ = 1,048,576</text>
<polyline points="470,120 470,138 120,138 120,148" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,4"/>
${head(120, 151, 0, 1, '#94a3b8')}
<rect x="30" y="152" width="180" height="64" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="120" y="174" text-anchor="middle" fill="#059669" font-size="11">the entry count</text>
<text x="120" y="200" text-anchor="middle" fill="#1e293b" font-size="14" font-weight="700">1,048,576 entries</text>
<text x="233" y="198" text-anchor="middle" fill="#7c3aed" font-size="20" font-weight="700">×</text>
<rect x="256" y="152" width="150" height="64" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="331" y="174" text-anchor="middle" fill="#059669" font-size="11">per entry</text>
<text x="331" y="200" text-anchor="middle" fill="#1e293b" font-size="15" font-weight="700">4 B</text>
<text x="431" y="198" text-anchor="middle" fill="#7c3aed" font-size="20" font-weight="700">=</text>
<rect x="456" y="152" width="220" height="64" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="566" y="174" text-anchor="middle" fill="#059669" font-size="11">the single-level table</text>
<text x="566" y="200" text-anchor="middle" fill="#7c3aed" font-size="16" font-weight="700">4 MB</text>
<rect x="30" y="248" width="700" height="160" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="50" y="276" fill="#1e293b" font-size="13" font-weight="700">the two-level answer</text>
<text x="50" y="302" fill="#1e293b" font-size="12.5">2²⁰ = 2¹⁰ × 2¹⁰ — an outer page of 1,024 entries (1,024 × 4 B = 4 KB)</text>
<text x="50" y="326" fill="#1e293b" font-size="12.5">pointing at inner tables of 1,024 entries — 4 KB each</text>
<text x="50" y="350" fill="#059669" font-size="12">check: each inner table maps 1,024 × 4 KB = 4 MB of the space; 1,024 of them span all 4 GB</text>
<text x="50" y="378" fill="#7c3aed" font-size="12">a sparse process leaves most inner tables ABSENT — the map shrinks to what is used</text>
</svg>`
}

// Solution figure — the two divisions of one address space, and the hybrid.
function os62SegmentPageSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const head = (x: number, y: number, ux: number, uy: number, color: string): string => {
    const L = 8
    const W = 4
    const bx = x - ux * L
    const by = y - uy * L
    const px = -uy
    const py = ux
    return `<polygon points="${x},${y} ${(bx + px * W).toFixed(1)},${(by + py * W).toFixed(1)} ${(bx - px * W).toFixed(1)},${(by - py * W).toFixed(1)}" fill="${color}"/>`
  }
  const strip = (top: number, label: string): string =>
    `<rect x="430" y="${top}" width="100" height="32" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="480" y="${top + 20}" text-anchor="middle" fill="#1e293b" font-size="11">${label}</text>`
  const slot = (top: number, label: string, hot: boolean): string =>
    `<rect x="610" y="${top}" width="100" height="24" ${hot ? 'fill="#e2e8f0" stroke="#7c3aed"' : 'fill="none" stroke="#2563eb"'} stroke-width="1.5"/>
<text x="660" y="${top + 16}" text-anchor="middle" fill="${hot ? '#7c3aed' : '#94a3b8'}" font-size="${hot ? '11' : '12'}" ${hot ? 'font-weight="700"' : ''}>${label}</text>`
  const hop = (py: number, sy: number, color: string, dashed: boolean, ux: number, uy: number): string =>
    `<line x1="534" y1="${py}" x2="598" y2="${sy}" stroke="${color}" stroke-width="${dashed ? 1.5 : 2}"${dashed ? ' stroke-dasharray="5,4"' : ''}/>
${head(602, sy - uy * 4, ux, uy, color)}`
  return `<svg viewBox="0 0 760 470" role="img" aria-label="Two ways to divide one address space. Left — segmentation, division by meaning: variable-height logical units, code, heap and stack, each with its own base and limit pair. Right — paging, division by the frame: equal-size pages mapped to any free frame, with our own pair page five to frame two numbered. Below — the paged-segment hybrid: the segment table points at page tables, which point at any free frames." ${font}>
<text x="380" y="22" text-anchor="middle" fill="#059669" font-size="13" font-weight="600">two ways to divide one address space</text>
<rect x="30" y="56" width="330" height="270" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="195" y="76" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">segmentation — division by MEANING</text>
<text x="195" y="90" text-anchor="middle" fill="#059669" font-size="10.5">the units are the logical ones — code, heap, stack —</text>
<text x="195" y="104" text-anchor="middle" fill="#059669" font-size="10.5">one base + limit pair each, and the sizes vary</text>
<rect x="70" y="112" width="130" height="52" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="135" y="132" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">code</text>
<text x="135" y="148" text-anchor="middle" fill="#059669" font-size="10">read-only</text>
<rect x="70" y="180" width="130" height="70" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="135" y="205" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">heap</text>
<text x="135" y="221" text-anchor="middle" fill="#059669" font-size="10">grows</text>
<rect x="70" y="268" width="130" height="48" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="135" y="288" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">stack</text>
<text x="135" y="304" text-anchor="middle" fill="#059669" font-size="10">grows down</text>
<text x="208" y="142" fill="#059669" font-size="10.5">base₁ + limit₁</text>
<text x="208" y="219" fill="#059669" font-size="10.5">base₂ + limit₂</text>
<text x="208" y="295" fill="#059669" font-size="10.5">base₃ + limit₃</text>
<rect x="400" y="56" width="330" height="270" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="565" y="76" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">paging — division by the FRAME</text>
<text x="565" y="90" text-anchor="middle" fill="#059669" font-size="10.5">one fixed size — the page — invisible to the programmer</text>
${strip(96, 'page 0')}
${strip(128, 'page 1')}
${strip(160, 'page 2')}
${strip(192, 'page 3')}
${strip(224, 'page 4')}
${strip(256, 'page 5')}
${slot(96, '·', false)}
${slot(120, '·', false)}
${slot(144, 'frame 2', true)}
${slot(168, '·', false)}
${slot(192, '·', false)}
${slot(216, '·', false)}
${slot(240, '·', false)}
${slot(264, '·', false)}
${hop(112, 108, '#059669', true, 0.998, -0.06)}
${hop(144, 132, '#059669', true, 0.984, -0.179)}
${hop(176, 180, '#059669', true, 0.998, 0.06)}
${hop(208, 204, '#059669', true, 0.998, -0.06)}
${hop(240, 228, '#059669', true, 0.984, -0.179)}
${hop(272, 160, '#7c3aed', false, 0.494, -0.869)}
<text x="565" y="304" text-anchor="middle" fill="#059669" font-size="10.5">any page fits any frame</text>
<text x="565" y="318" text-anchor="middle" fill="#7c3aed" font-size="10.5" font-weight="700">the numbered pair is ours: page 5 → frame 2</text>
<rect x="30" y="352" width="700" height="76" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
<text x="380" y="374" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">the paged-segment hybrid — the segment table points at page tables:</text>
<rect x="90" y="386" width="130" height="24" rx="4" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
<text x="155" y="402" text-anchor="middle" fill="#7c3aed" font-size="11" font-weight="700">segment table</text>
<line x1="224" y1="398" x2="272" y2="398" stroke="#d97706" stroke-width="2"/>
${head(276, 398, 1, 0, '#d97706')}
<rect x="280" y="386" width="180" height="24" rx="4" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="370" y="402" text-anchor="middle" fill="#1e293b" font-size="11">each segment\u2019s page table</text>
<line x1="464" y1="398" x2="492" y2="398" stroke="#d97706" stroke-width="2"/>
${head(496, 398, 1, 0, '#d97706')}
<rect x="500" y="386" width="170" height="24" rx="4" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
<text x="585" y="402" text-anchor="middle" fill="#334155" font-size="11">any free frame</text>
<text x="380" y="448" text-anchor="middle" fill="#7c3aed" font-size="12" font-weight="700">segments give the shape — meaning, protection, growth · pages give the placement — any frame</text>
</svg>`
}

export const blocks62c: Block[] = [
  { kind: 'heading', text: 'Segmentation, Named: Division by Meaning' },
  {
    kind: 'para',
    text: 'Paging divided the address space by size — a decision the hardware made once, blind to what the bytes mean. The other classical division cuts where the programmer actually cuts: by logical unit. A program is not one undifferentiated strip of bytes. It has a code segment, a stack, a heap, data tables — units the programmer and the compiler can name. Segmentation is the scheme that maps each unit separately. A **segment** is a logical unit of the address space, and each segment gets its own base and limit pair: the base says where this unit begins in physical memory, and the limit says how long it runs. The hardware is exactly 6.1\u2019s — an adder and a comparator — just issued once per segment instead of once per process.',
  },
  {
    kind: 'para',
    text: 'Set the two divisions side by side, and each one\u2019s virtue is the other\u2019s defect. Paging divides by the frame: fixed size, invisible to the programmer, placeable anywhere — and blind, because no page boundary means anything. Segmentation divides by meaning: the units are visible, exactly as big as their jobs, naturally protected (a code segment can be read-only as a whole) and naturally growing (a heap segment grows by raising its limit) — and expensive to place, because a segment of unusual size is just 6.1\u2019s request for a contiguous hole, all over again. The programmer\u2019s view and the protection model love segmentation. The allocator\u2019s ledger loves paging. And the disease that killed contiguity is segmentation\u2019s inheritance: variable-size units placed as wholes re-create external fragmentation the moment they churn.',
  },
  {
    kind: 'para',
    text: 'The resolution is the hybrid, and it is where the classical architectures converged. In paged segmentation, each segment\u2019s logical run of addresses is itself paged: the segment table\u2019s entries do not point at physical memory directly — they point at page tables. The segment supplies the shape: meaning, protection, growth, a base and limit in logical terms. The pages supply the placement: any free frame, no external fragmentation. The walk glues the two together. Pure segmentation re-inherits 6.1\u2019s disease. Pure paging hides the program\u2019s logical structure. The hybrid keeps both economies. How real 64-bit machines settled this question — what x86-64 kept of segmentation, what it retired, and how many levels its tables run — is computer-architecture ground, owned by our sibling volume on computer organization and architecture; we name it, cross-reference it, and leave it there.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Segment — the definition',
    text: 'A logical unit of the address space — the code, the stack, the heap — mapped by its own base + limit pair: the base gives the unit\u2019s physical beginning, the limit its length. Paging divides an address space by the frame; segmentation divides it by meaning. In five-year-old words: keep your toys in boxes by kind — one box for cars, one for blocks, one for bears — with a label on each box saying where it starts and how long it is. Paging instead cuts everything into same-size cubes and forgets the toy names.',
  },
  {
    kind: 'table',
    caption: 'The two divisions of one address space, and the hybrid that takes the best of each.',
    head: ['The question', 'Paging', 'Segmentation'],
    rows: [
      ['What is the unit?', 'The page — fixed size, chosen by the hardware', 'The segment — a logical unit the programmer names'],
      ['How big is a unit?', 'One size for everything', 'Exactly as big as its job — sizes vary'],
      ['Can the programmer see it?', 'No — the space still looks flat and private', 'Yes — the program knows where each unit begins'],
      ['What does placement cost?', 'Any free frame fits any page — no external fragmentation', 'A contiguous hole per segment — 6.1\u2019s disease returns'],
      ['What does the unit carry?', 'A frame number and the protection bits, per page', 'A base and a limit per segment — and, in the hybrid, a pointer to a page table'],
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'segment', def: 'a logical unit of the address space — the code, the stack, the heap — mapped by its own base + limit pair.' },
      { term: 'segmentation', def: 'the scheme that divides the logical address space by meaning rather than by size — cut where the programmer cuts.' },
      { term: 'paged segmentation', def: 'the hybrid: segments give the logical shape, and each segment\u2019s pages are paged — the segment table points at page tables.' },
    ],
  },
  { kind: 'heading', text: 'The Illusion, Complete' },
  {
    kind: 'para',
    text: 'Stand back and look at the machine this lesson built. An address space — the private, flat memory that chapter 2 promised every process — now walks through a memory management unit. The unit splits the address into page and offset. It looks the page up in a per-process table (one level on our toy, two or more on real machines). It re-glues the untouched offset onto a frame number. And it keeps the answer cached in a TLB, so the walk almost never happens twice. Every process believes in one contiguous, private memory; physically, its pages are scattered across whatever frames the allocator had free, interleaved with every other process\u2019s pages and with shared code. The illusion is complete, and it is cheap: 130 ns at a 90% hit ratio, 121 ns at 99%, against the 100 ns of the raw memory underneath it.',
  },
  {
    kind: 'para',
    text: 'And one door is visibly unlocked. The valid bit already permits a page to be nowhere at all — the trap it raises is just an event the operating system may answer. Lesson 6.3 opens that door deliberately and calls the result virtual memory. Only some pages need to be resident; the rest live on the backing store — the file-system territory of chapter 7 — and are fetched on the fault, which blocks the process exactly the way a wait did in chapter 4. The dirty and referenced bits this lesson introduced become the evidence the replacement census reads, and the working-set arithmetic prices how many frames each process truly needs. The translation is finished. What remains is deciding what is worth translating — and that is the next lesson\u2019s whole argument.',
  },
  {
    kind: 'para',
    text: 'For the examination lines, hold two reflexes. The address split and re-glue: page = address divided by page size, offset = the remainder, physical = frame × page size + offset — with our two walks (5,243 → 2,171 and 9,828 → 4,996) as the pattern to practice on. And the effective access time: weight the hit and miss lanes by the hit ratio, remembering that the TLB\u2019s consult is paid on both — 130 ns at 90%, 121 ns at 99%. Everything else this lesson built — the census, the two-level split, the ASID, the hybrid — attaches to those two arithmetics. That is why the papers return to them with fresh numbers every year.',
  },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'On our machine — 16 pages of 1,024 bytes, page 5 mapped to frame 2, page 9 mapped to frame 4 — the CPU hands over the logical address 5,243. Where does the translation walk send it?',
      options: [
        'Page 5, offset 123 → frame 2 → physical 2 × 1,024 + 123 = 2,171',
        'Page 5, offset 123, but re-glued onto the page number: 5 × 1,024 + 123 = 5,243 — the physical address equals the logical one',
        'Page 5, offset 124 → frame 2 → physical 2 × 1,024 + 124 = 2,172',
        'Page 52, offset 43 → frame 2 → physical 2 × 1,024 + 43 = 2,091',
        'Page 9, offset 900 → frame 4 → physical 4 × 1,024 + 900 = 4,996',
      ],
      answer: 0,
      explain:
        'The split is division by the page size: 5 × 1,024 = 5,120 and 5,243 − 5,120 = 123, so p = 5 and d = 123. Row 5 of the map gives frame 2. The re-glue builds 2 × 1,024 + 123 = 2,171, which lands inside frame 2\u2019s span of 2,048 through 3,071. Option 1 commits the classic slip — gluing the offset onto the PAGE number returns the logical address itself, so no translation happened at all. Option 2 is an off-by-one remainder: 5,120 + 124 = 5,244, not 5,243, so the offset is 123. Option 3 slices decimal digits instead of dividing by 1,024 — page 52 cannot even exist in a 16-page space. Option 4 reads the wrong row of the map: that is 9,828\u2019s walk, not 5,243\u2019s. The page number comes from the address, never from the table.',
    },
    {
      q: 'A machine prices a TLB consult at 20 ns and a memory access at 100 ns. At a 90% hit ratio, what is the effective access time?',
      options: [
        '120 ns — at these ratios the hit lane is all that matters',
        '220 ns — price the worst case, the miss lane, to be safe',
        '130 ns — 0.9 × 120 + 0.1 × 220',
        '121 ns — 0.99 × 120 + 0.01 × 220',
        '100 ns — the TLB consult hides in the pipeline, so only the data access is paid',
      ],
      answer: 2,
      explain:
        'First the lanes: a hit pays the consult plus one memory access, 20 + 100 = 120 ns; a miss pays the consult, the PTE fetch and the data, 20 + 100 + 100 = 220 ns. The EAT weights them: 0.9 × 120 + 0.1 × 220 = 108 + 22 = 130 ns. Option 0 prices only the hit lane — the 10% miss share looks small, but its 220 ns cost contributes 22 ns and cannot be ignored. Option 1 prices only the miss lane — the worst case is a bound, not an average. Option 3 is the right arithmetic at the wrong ratio: 121 ns belongs to the 99% case. Option 4 drops the consult from the hit lane: in this priced model the 20 ns is paid on both lanes — the membership fee of asking.',
    },
    {
      q: 'The census: a 32-bit logical address space, 4-KB pages, 4-byte page-table entries. How large is one process\u2019s single-level page table?',
      options: [
        '4 KB — one frame, the size of one inner table',
        '4 MB — 1,048,576 entries at 4 bytes each',
        '1 MB — 1,048,576 bytes, one byte per entry',
        '4 GB — the table must map the whole space, byte by byte',
        '4,096 entries — 2¹², one entry per page of the space, and nothing more',
      ],
      answer: 1,
      explain:
        'Count the pages first: 2³² bytes of space divided by 2¹² bytes per page is 2²⁰ = 1,048,576 pages, so a flat table needs 1,048,576 entries; at 4 bytes each that is 4 MB. Option 0 quotes the size of one inner table — a piece of the two-level split, not the flat map. Option 2 halves the cost by shrinking the entry to one byte; the census pins 4 B per entry. Option 3 confuses the space with the map — the table describes the 4-GB space but is a thousand times smaller than it. Option 4 confuses the page size (4,096 bytes) with the page count (1,048,576) — exactly the slip the census exists to catch.',
    },
    {
      q: 'What does the TLB cache, and what does a hit save?',
      options: [
        'Data bytes — a hit saves the trip to memory for the data itself',
        'Whole page tables — a hit promotes the entire table into registers',
        'Frame numbers only — the protection bits must still be fetched from memory',
        'Translations — page-to-frame pairs with their protection bits; a hit costs one memory access instead of two',
        'Offsets — a hit lets the MMU skip the split of the logical address',
      ],
      answer: 3,
      explain:
        'The TLB is the cache of TRANSLATIONS: each entry holds a page number, the frame number it maps to, and the protection bits that came along. A hit hands the MMU the frame number at once, so the reference pays one memory access — the data itself — instead of two (the PTE fetch, then the data). Option 0 describes a data cache; the TLB never holds bytes. Option 1 overstates the machinery — registers held small tables in 6.1\u2019s world, but a modern table is megabytes, which is the whole table-size problem. Option 2 is wrong on the census: the protection bits travel inside the TLB entry, which is why protection is checked even on a hit. Option 4 is confused twice over — the split is a free bit-slice, not a lookup, and the offset is never cached, because it is never translated at all.',
    },
    {
      q: 'Segmentation, named. Which sentence divides the two schemes honestly?',
      options: [
        'Paging divides by meaning and segmentation by frame — a segment is exactly one frame wide',
        'Segmentation maps each logical unit with a frame number, and paging maps each unit with a base and limit',
        'Segmentation kills external fragmentation by scattering its units across any free frames',
        'In the hybrid, the page tables point at segments, so the frames carry the meaning',
        'Segmentation gives each logical unit — code, stack, heap — a base and limit; paging divides by the frame; in the hybrid the segment table points at page tables',
      ],
      answer: 4,
      explain:
        'The census, verbatim: a segment is a logical unit with a base + limit pair; paging divides by the frame, segmentation divides by meaning; and the hybrid has the segment table point at page tables. Option 0 reverses the two divisions. Option 1 reverses the hardware — it is segments that carry a base and limit, pages that carry frame numbers. Option 2 awards segmentation paging\u2019s cure: a variable-size unit placed contiguously re-inherits 6.1\u2019s external fragmentation, and it is the PAGE that scatters across any free frame. Option 3 reverses the hybrid\u2019s direction — the segment table points at the page tables, not the other way around. Only option 4 gets the division, the hardware and the hybrid all pointing the right way.',
    },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'Split and re-glue, completely. Our machine has 16 pages of 1,024 bytes, with page 5 mapped to frame 2 and page 9 mapped to frame 4. Walk the logical address 5,243 from end to end. Then confirm that your answer lands inside frame 2\u2019s span of physical memory.',
          solution: [
            'Take the logical address $5{,}243$ and the page size $1{,}024 = 2^{10}$: ten low bits of offset, the bits above them the page number.',
            'So, split by division: $5 \\times 1{,}024 = 5{,}120$, and $5{,}243 - 5{,}120 = 123$ — page 5, offset 123.',
            'Now read the map: our frame map says page 5 lives in frame 2.',
            'Re-glue: physical $= 2 \\times 1{,}024 + 123 = 2{,}171$.',
            'Check the span: frame 2 occupies bytes $2{,}048$ through $3{,}071$, and $2{,}171$ lies inside it — the walk closes.',
          ],
          answer: 'page 5, offset 123 → frame 2 → physical 2,171, inside frame 2\u2019s span 2,048–3,071.',
        },
        {
          q: 'Prove the offset invariance on both pinned walks, and then catch the trap. (a) Show that walk 1 (logical 5,243 → frame 2, physical 2,171) and walk 2 (logical 9,828 → page 9, offset 900 → frame 4, physical 4,996) carry their offsets across unchanged. (b) What comes out if the MMU re-glues the offset onto the page number instead of the frame number, using walk 1?',
          solution: [
            'Take walk 1: the split gives $d = 123$; the re-glue computes $2 \\times 1{,}024 + 123$ — the 123 that enters is the 123 that left. Unchanged.',
            'Now walk 2: the split gives offset 900; the re-glue computes $4 \\times 1{,}024 + 900 = 4{,}996$ — again the same offset rides across.',
            'So, in both walks only the page number is translated (5 → 2, 9 → 4); the offset is copied verbatim, because pages and frames share one size and a position inside the unit means the same thing in any unit.',
            'Now the trap: gluing walk 1\u2019s offset onto the page number gives $5 \\times 1{,}024 + 123 = 5{,}243$.',
            'Check what came out: the logical address itself — the translation never happened.',
            'Hence the rule: the frame number replaces the page number at the re-glue; it never accompanies it.',
          ],
          answer: '(a) the offsets 123 and 900 ride across unchanged; (b) 5 × 1,024 + 123 = 5,243 — the logical address returns, the trap exposed.',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'The TLB ledger, both ratios. With the TLB at 20 ns and memory at 100 ns, compute the hit cost, the miss cost, and the effective access time at 90% and at 99%. What did the nine extra points of hit ratio buy? And what property of real programs is it really buying?',
          solution: [
            'Take the hit lane: the TLB consult, then the data — $20 + 100 = 120$ ns.',
            'Now the miss lane: the consult, then the PTE fetch from the page table in memory, then the data — $20 + 100 + 100 = 220$ ns.',
            'So, at $h = 0.90$: $EAT = 0.9 \\times 120 + 0.1 \\times 220 = 108 + 22 = 130$ ns.',
            'Now at $h = 0.99$: $EAT = 0.99 \\times 120 + 0.01 \\times 220 = 118.8 + 2.2 = 121$ ns.',
            'Check the gain: $130 - 121 = 9$ ns for nine points of hit ratio — roughly seven percent off the average access.',
            'Hence the reading: the hit ratio is the whole game, and what makes 99% reachable at all is locality — a running program revisits a small set of pages for a while. That is what the hardware is buying.',
          ],
          answer: 'hit 120 ns; miss 220 ns; EAT 130 ns at 90%, 121 ns at 99% — nine points of ratio bought 9 ns.',
        },
        {
          q: 'The census, end to end. A 32-bit logical space uses 4-KB pages and 4-byte PTEs. Compute the single-level table\u2019s entry count and size; then draw the two-level split and price a sparse process that touches pages under only one outer entry.',
          solution: [
            'Take the space: 32 bits means $2^{32}$ bytes, and each page is $2^{12}$ bytes.',
            'So, the entry count: $2^{32} / 2^{12} = 2^{20} = 1{,}048{,}576$ entries — one per page.',
            'Now the size: $1{,}048{,}576 \\times 4$ B $= 4$ MB for one process\u2019s flat map.',
            'Now split it: $2^{20} = 2^{10} \\times 2^{10}$ — an outer page of 1,024 entries pointing at inner tables of 1,024 entries each.',
            'Check the sizes: the outer page is $1{,}024 \\times 4$ B $= 4$ KB; each inner table is 4 KB as well, and each one maps $1{,}024 \\times 4$ KB $= 4$ MB of the space.',
            'Hence the sparse win: a process touching pages under a single outer entry allocates the outer page plus one inner table — $4 + 4 = 8$ KB — against the 4 MB a flat map would burn.',
          ],
          answer: '1,048,576 entries; 4 MB flat; two-level: outer page 4 KB, inner tables 4 KB each; the sparse process pays 8 KB.',
          figures: [
            {
              caption:
                'The census panel for the 32-bit case: 2³² bytes of space ÷ 2¹²-byte pages = 2²⁰ = 1,048,576 entries; × 4 B per entry = 4 MB single-level; the two-level answer — a 4-KB outer page pointing at 4-KB inner tables, most of them absent for a sparse process.',
              svg: os62SizeCensusSvg(),
            },
          ],
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'Walk a two-level translation, field by field. A 32-bit machine uses 4-KB pages and the two-level split. Name what each address field does, what an invalid outer entry means, and why sparse address spaces are the split\u2019s whole justification.',
          solution: [
            'Take the 32-bit address under 4-KB pages: the low 12 bits are the offset $d$, and the upper 20 bits are the page number.',
            'So, the split divides the page number $10 + 10$: $p_1$ (10 bits) indexes the outer page of 1,024 entries; $p_2$ (10 bits) indexes within the inner table that entry points at.',
            'Now the walk: read outer entry $p_1$; if it is invalid, the inner table is ABSENT — the reference traps, and the operating system decides what that means.',
            'If it is valid, inner entry $p_2$ yields the frame number, and $d$ rides along unchanged: physical $= f \\times 4$ KB $+\\ d$.',
            'Check the coverage: one inner table spans $1{,}024$ pages $= 1{,}024 \\times 4$ KB $= 4$ MB of address space, and 1,024 of them span all 4 GB.',
            'Hence the justification: a mostly-empty space pays only for the inner tables it touches, while a flat table would always cost its full 4 MB.',
          ],
          answer: 'p₁ selects the outer entry, p₂ indexes the inner table, d is the offset; an invalid outer entry means the inner table is absent — a trap; sparse spaces pay only for what they touch.',
        },
        {
          q: 'Price the two divisions and the hybrid. Contrast paging and segmentation on four counts — the unit, the size, the visibility to the programmer, and the fragmentation bill — then explain the paged-segment hybrid, and why neither pure scheme survived alone.',
          solution: [
            'Take the unit: paging divides by the frame — fixed-size pages the programmer never sees; segmentation divides by meaning — the code, the stack, the heap, units the programmer names.',
            'So, the size: every page is one hardware-chosen size; every segment is exactly as big as its logical unit, so sizes vary.',
            'Now the visibility: pages are invisible — the space still looks flat and private; segments are visible — the program knows where each unit begins.',
            'Now the bill: paging kills external fragmentation (any free frame fits any page) but keeps a sliver of internal waste in the last page; segmentation places each unit contiguously, so 6.1\u2019s disease returns the moment segments churn.',
            'Hence the hybrid: keep segments as the logical shape — meaning, protection, growth — but page each segment; the segment table points at page tables, and placement becomes frame bookkeeping.',
            'Check the survivors: pure segmentation inherits the fragmentation disease, pure paging hides the program\u2019s structure, and the hybrid is what the real architectures converged toward — the full x86-64 story belongs to our sibling volume on computer organization and architecture.',
          ],
          answer: 'paging divides by frame (fixed, invisible, no external fragmentation); segmentation divides by meaning (variable, visible, 6.1\u2019s disease returns); the hybrid — the segment table points at page tables — keeps the shape and buys the placement.',
          figures: [
            {
              caption:
                'The two divisions side by side: segmentation — variable-height logical units (code, heap, stack), one base + limit each; paging — equal pages mapped to any free frame, with our pinned pair page 5 → frame 2 numbered; below, the hybrid chain: segment table → page tables → any free frame.',
              svg: os62SegmentPageSvg(),
            },
          ],
        },
      ],
    },
  ] },
]

// ==================== seat 63 — part-os63-a.ts ====================

// Seat 6.3 — part a: SVG builders used in this file + the FIRST third of the lesson.
// House palette (vivid warm only): structure strokes #2563eb, primary ink #1e293b,
// mid text #64748b, captions/teals #059669 / #334155, connectors/ticks #d97706,
// accents #7c3aed, warning #dc2626, panels #e2e8f0 / #e2e8f0, separators #94a3b8,
// faint grids #94a3b8; white only inside filled shapes.

function os63FaultWalkSvg(): string {
  const steps: { n: number; t: string; d: string }[] = [
    { n: 1, t: 'INVALID REFERENCE', d: 'the CPU presents a virtual address whose PTE says invalid — no translation is possible' },
    { n: 2, t: 'THE TRAP', d: 'the MMU raises a page fault; registers and the restart point are saved for the retry' },
    { n: 3, t: 'THE KERNEL CHECK', d: 'the OS finds the page legitimate but resident nowhere — the backing store has it' },
    { n: 4, t: 'THE FRAME FIND', d: 'a free frame comes off the free-frame list — or a victim is chosen for eviction' },
    { n: 5, t: 'THE DISK READ', d: 'the page is read from the backing store into the frame — the millisecond step' },
    { n: 6, t: 'THE PTE UPDATE', d: 'the entry is rewritten: valid set, frame number filled in' },
    { n: 7, t: 'THE RESTART', d: 'the instruction that faulted runs a second time — this run succeeds' },
  ]
  const centers = steps.map((_, i) => ({ x: 16 + i * 9 + 22, y: 54 + i * 47 + 20 }))
  let s =
    '<svg viewBox="0 0 780 412" role="img" aria-label="Seven-step page-fault walk: the CPU presents an address whose PTE is invalid; the MMU traps to the kernel; the OS checks and finds the page legitimate but resident nowhere; a free frame is found or a victim chosen; the disk read fills the frame; the PTE is updated valid with the frame number; the instruction restarts and its second run succeeds.">'
  s += '<g font-family="ui-sans-serif, system-ui, sans-serif">'
  s +=
    '<text x="390" y="24" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">THE SEVEN-STEP PAGE-FAULT WALK</text>'
  s +=
    '<text x="390" y="42" text-anchor="middle" font-size="11.5" fill="#334155">from the invalid reference to the restart — the instruction that faulted runs a second time and succeeds</text>'
  const rail = centers.map((c) => `${c.x},${c.y}`).join(' ')
  s += `<polyline points="${rail}" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 3"/>`
  for (let i = 0; i < steps.length; i++) {
    const st = steps[i]
    const y = 54 + i * 47
    const px = 16 + i * 9
    const pw = 748 - i * 9
    const last = i === 6
    s += `<rect x="${px}" y="${y}" width="${pw}" height="40" rx="8" fill="${
      last ? '#e2e8f0' : i % 2 === 0 ? '#e2e8f0' : '#e2e8f0'
    }" stroke="${last ? '#7c3aed' : '#2563eb'}" stroke-width="${last ? 1.8 : 1.5}"/>`
    s += `<circle cx="${px + 22}" cy="${y + 20}" r="11.5" fill="#7c3aed"/>`
    s += `<text x="${px + 22}" y="${y + 24}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${st.n}</text>`
    s += `<text x="${px + 42}" y="${y + 24}" font-size="12.5" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${st.t}</text>`
    s += `<text x="${px + 230}" y="${y + 24}" font-size="11.5" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">${st.d}</text>`
  }
  s +=
    '<text x="390" y="398" text-anchor="middle" font-size="11.5" font-style="italic" fill="#334155">the fault costs roughly a disk access — milliseconds against the nanoseconds of an ordinary memory reference</text>'
  s += '</g></svg>'
  return s
}

/* __ELI5_OS_LESSON_CONST_SPLIT__ */
// ---------------------------------------------------------------------------
// Lesson 6.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson62: Lesson = {
  id: 'os-paging-translation-walked',
  number: '6.2',
  title: 'Paging: the Translation Walked',
  concepts: ['the move: pages on one side, frames on the other, any page in any frame', 'the page table and the translation walk: split, look up, re-glue', 'the offset invariance law: the offset never changes', 'the table-size census: 1,048,576 entries, the two-level split', 'the TLB: the cache of translations, a hit costs one memory access', 'the EAT arithmetic: 130 ns at 90 percent, 121 ns at 99', 'segmentation named: division by meaning against division by frame'],
  objectives: ['explain how paging kills external fragmentation by construction', 'walk a logical address through the split, the lookup and the re-glue', 'compute a page table size for a given address space and page size', 'derive the effective access time for a given hit ratio and timing census', 'explain what the TLB caches and why the ASID lets entries survive switches', 'distinguish segmentation from paging and name the hybrid'],
  prerequisites: ['os-contiguous-allocation-disease', 'os-fork-exec-creation'],
  sources: ['cs-os-osc10e-ch9-10', 'cs-os-hlw3e-ch1-5-6'],
  blocks: [...blocks62a, ...blocks62b, ...blocks62c],
}

