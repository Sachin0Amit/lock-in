import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 6.2 — "Paging: the Translation Walked" — part A (first third).
// Body Figure 1: THE TRANSLATION WALK, both pinned witnesses (pins §B):
// logical 5,243 splits page 5, offset 123 → frame 2 → 2 × 1,024 + 123
// = 2,171; logical 9,828 splits page 9, offset 900 → frame 4 →
// 4 × 1,024 + 900 = 4,996. The offset never changes.
// =====================================================================

// Figure 1 — the translation walk: split, look up, re-glue; the offset
// bypasses the table and meets the frame number at the re-glue.
function os62TranslationWalkSvg(): string {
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
  // One lane per walk: logical → (p | d) → page-table chip → (f | d) → physical,
  // with the offset arcing UNDER the table (it never enters it).
  const lane = (
    dy: number,
    elbowY: number,
    walkLabel: string,
    logical: string,
    pVal: string,
    dVal: string,
    chipHead: string,
    entry: string,
    fVal: string,
    d2Val: string,
    phys: string,
    arcLabel: string,
  ): string => {
    const chipTop = 66 + dy
    return `
<text x="18" y="${78 + dy}" fill="#0d9488" font-size="11" font-weight="600">${walkLabel}</text>
<rect x="16" y="${88 + dy}" width="104" height="54" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="68" y="${106 + dy}" text-anchor="middle" fill="#0d9488" font-size="10.5">logical</text>
<text x="68" y="${129 + dy}" text-anchor="middle" fill="#166534" font-size="15" font-weight="700">${logical}</text>
<line x1="124" y1="${115 + dy}" x2="136" y2="${115 + dy}" stroke="#d97706" stroke-width="2"/>
${head(140, 115 + dy, 1, 0, '#d97706')}
<rect x="142" y="${88 + dy}" width="62" height="54" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
<text x="173" y="${106 + dy}" text-anchor="middle" fill="#0d9488" font-size="10.5">page</text>
<text x="173" y="${129 + dy}" text-anchor="middle" fill="#ea580c" font-size="14" font-weight="700">${pVal}</text>
<rect x="210" y="${88 + dy}" width="84" height="54" rx="6" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
<text x="252" y="${106 + dy}" text-anchor="middle" fill="#0d9488" font-size="10.5">offset</text>
<text x="252" y="${129 + dy}" text-anchor="middle" fill="#0f766e" font-size="14" font-weight="700">${dVal}</text>
<polyline points="173,${86 + dy} 173,${elbowY} 381,${elbowY} 381,${chipTop - 6}" fill="none" stroke="#ea580c" stroke-width="1.5"/>
${head(381, chipTop - 3, 0, 1, '#ea580c')}
<text x="279" y="${elbowY - 6}" text-anchor="middle" fill="#d97706" font-size="10.5">index p</text>
<rect x="322" y="${chipTop}" width="118" height="96" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="381" y="${84 + dy}" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="600">${chipHead}</text>
<line x1="330" y1="${92 + dy}" x2="432" y2="${92 + dy}" stroke="#fcd34d" stroke-width="1"/>
<text x="381" y="${107 + dy}" text-anchor="middle" fill="#5eead4" font-size="12">· · ·</text>
<rect x="326" y="${112 + dy}" width="110" height="24" fill="#ffedd5"/>
<text x="381" y="${129 + dy}" text-anchor="middle" fill="#ea580c" font-size="14" font-weight="700">${entry}</text>
<text x="381" y="${157 + dy}" text-anchor="middle" fill="#5eead4" font-size="12">· · ·</text>
<line x1="442" y1="${124 + dy}" x2="448" y2="${124 + dy}" stroke="#ea580c" stroke-width="2"/>
${head(452, 124 + dy, 1, 0, '#ea580c')}
<rect x="456" y="${88 + dy}" width="62" height="54" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
<text x="487" y="${106 + dy}" text-anchor="middle" fill="#0d9488" font-size="10.5">frame</text>
<text x="487" y="${129 + dy}" text-anchor="middle" fill="#ea580c" font-size="14" font-weight="700">${fVal}</text>
<rect x="524" y="${88 + dy}" width="84" height="54" rx="6" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
<text x="566" y="${106 + dy}" text-anchor="middle" fill="#0d9488" font-size="10.5">offset</text>
<text x="566" y="${129 + dy}" text-anchor="middle" fill="#0f766e" font-size="14" font-weight="700">${d2Val}</text>
<line x1="612" y1="${115 + dy}" x2="624" y2="${115 + dy}" stroke="#d97706" stroke-width="2"/>
${head(628, 115 + dy, 1, 0, '#d97706')}
<rect x="632" y="${88 + dy}" width="120" height="54" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="692" y="${106 + dy}" text-anchor="middle" fill="#0d9488" font-size="10.5">physical</text>
<text x="692" y="${129 + dy}" text-anchor="middle" fill="#166534" font-size="15" font-weight="700">${phys}</text>
<path d="M252,${146 + dy} C320,${190 + dy} 500,${190 + dy} 566,${146 + dy}" fill="none" stroke="#0d9488" stroke-width="2"/>
<text x="409" y="${184 + dy}" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="600" ${halo}>${arcLabel}</text>`
  }
  return `<svg viewBox="0 0 780 448" role="img" aria-label="The translation walk on our 16-page machine, both witnesses. Walk one: logical 5,243 splits into page 5 and offset 123; the page table says page 5 lives in frame 2; the offset bypasses the table unchanged and the re-glue builds 2 times 1,024 plus 123, physical 2,171. Walk two: logical 9,828 splits into page 9 and offset 900; page 9 lives in frame 4; physical 4 times 1,024 plus 900 equals 4,996. The offset never changes." ${font}>
<text x="390" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the translation walk — split · look up · re-glue</text>
${lane(0, 52, 'walk 1', '5,243', 'p = 5', '123', 'page table — 16 rows', '5 → 2', 'f = 2', '123', '2,171', 'the offset never changes')}
${lane(140, 198, 'walk 2', '9,828', 'p = 9', '900', 'the same table', '9 → 4', 'f = 4', '900', '4,996', 'd = 900 — unchanged')}
<rect x="16" y="340" width="748" height="88" rx="6" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>
<text x="390" y="362" text-anchor="middle" fill="#166534" font-size="12.5">walk 1 — logical 5,243 = 5 × 1,024 + 123 · page 5, offset 123 · frame 2 → physical 2 × 1,024 + 123 = 2,171</text>
<text x="390" y="386" text-anchor="middle" fill="#166534" font-size="12.5">walk 2 — logical 9,828 · page 9, offset 900 · frame 4 → physical 4 × 1,024 + 900 = 4,996</text>
<text x="390" y="414" text-anchor="middle" fill="#ea580c" font-size="12.5" font-weight="700">the offset never changes — split, look up, re-glue the SAME offset onto a DIFFERENT frame</text>
</svg>`
}

export const blocks62a: Block[] = [
  {
    kind: 'para',
    text: 'Lesson 6.1 ended with a verdict rather than a cure. We watched three free holes totaling 190 KB refuse a 100-KB request outright — the memory was there, the contiguity was not — and we priced the only repair, compaction, as a procedure both expensive and possible solely because the MMU relocates every address at run time. The deeper reading was uglier still: the disease never lived in the allocation policies. First-fit, best-fit and worst-fit merely read the same hole list three different ways; the disease lived in the demand itself — the demand that a process occupy one unbroken run of physical memory. This lesson removes the demand.',
  },
  {
    kind: 'para',
    text: 'The move is called paging, and its preparation is a pair of cuts. Cut the process\u2019s logical address space into fixed-size pieces called pages; cut physical memory into pieces of the very same size called frames. Because every page is exactly the size of every frame, any free frame can hold any page, and placement stops being a geometry problem — it becomes bookkeeping. A process\u2019s pages scatter across physical memory the way a manuscript\u2019s pages might sit pinned to different boards, and the scattering is not a defect but the point: no free frame can ever be the wrong size, so the external fragmentation of 6.1 cannot arise at all. The price is that every single memory access must now be translated through a table — and this lesson walks that translation, number by number.',
  },
  {
    kind: 'para',
    text: 'One lesson, one machine, two bills answered. We build the page table and its walk on a small machine of our own — 16 pages of 1,024 bytes each — where every step of the arithmetic is small enough to check in your head. Then we face the two bills the walk hands us: the table itself grows too big when address spaces get real, which the two-level split answers; and the walk itself is too slow when every access pays it, which the translation look-aside buffer answers. Segmentation arrives at the end, named honestly as the other possible division of an address space. And 6.3 is already waiting just offstage: once pages are independent units, nothing forces all of them into memory at once — only some pages need to be resident, and virtual memory is born.',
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
    text: 'The definitions first, because everything else hangs on them. Physical memory is divided into fixed-size blocks called **frames**; a frame is the unit the allocator hands out, and its size is fixed by the hardware. A process\u2019s logical address space is divided into blocks of that same size called **pages**; a page is the unit of the process\u2019s demand. The equality is the entire trick. In 6.1 a request succeeded only where one sufficiently large hole existed; here a request for a page succeeds wherever any free frame exists, because every frame is a perfect fit. The backing store is cut the same way — into blocks the size of frames, or small clusters of them — so a page moves between disk and memory as a whole unit and is never re-packed.',
  },
  {
    kind: 'para',
    text: 'Loading a process becomes a loop a first-year student could write. If the process spans n pages, the operating system takes n frames off its **free-frame list** — a plain list of unallocated frame numbers — and fills in the process\u2019s **page table** as it loads: page 0 goes into one frame and its frame number is recorded, page 1 goes into another, and so on. Two tables now exist, and the difference between them matters. The per-process page table maps that process\u2019s page numbers to frame numbers; the system-wide **frame table** has one entry per physical frame and records whether it is free or, if not, which page of which process holds it. The frame table is the allocator\u2019s ledger; the page table is the translator\u2019s map, and the translator consults it on every reference.',
  },
  {
    kind: 'para',
    text: 'What dies, and what survives. External fragmentation dies by construction: a free frame is free frame-shaped, and there is no arrangement of pages that could make it unusable to another page. Internal fragmentation survives in miniature: a process whose last page is half empty still occupies a whole frame, so the waste is bounded by the tail of the last page — the fixed-partition disease of 6.1 returning, but capped at one page instead of poisoning the whole allocator. Compaction, 6.1\u2019s expensive rescue, becomes unnecessary rather than merely possible: there is nothing to slide together, because no arrangement of pages is better than any other. The disease that killed contiguity is dead the moment contiguity stops being required.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Paging — the definition',
    text: 'Physical memory is divided into fixed-size frames; each process\u2019s logical address space is divided into pages of the same size; a per-process page table maps page number to frame number, and the MMU performs the mapping on every memory reference. Any free frame may hold any page — which is why external fragmentation cannot arise: no free frame is ever the wrong size.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The allocator\u2019s whole job becomes \u201cnext from the list\u201d',
    text: 'Compare the placement questions. In 6.1 the allocator asked \u201cwhere is a hole big enough, and which policy chooses it?\u201d — three policies, three answers, all eventually defeated by scattering. In paged memory the question is \u201cis the free-frame list empty?\u201d, and the answer is either \u201ctake the next frame\u201d or \u201cthe process must wait for memory\u201d. The entire science of placement evaporates; what replaces it is the translation machinery this lesson builds. That trade — placement for translation — looks like a terrible deal right up until you notice that translation can be cached, which is exactly where this lesson ends up.',
  },
  {
    kind: 'para',
    text: 'One more gift falls out of the fixed-size cut, and it matters for everything from shared libraries to 6.3\u2019s copy-on-write trick. Because translation is per-page and per-process, two page tables may point their entries at the same frame: one read-only copy of shared code can serve many processes at once, each of which believes it owns that code privately. Chapter 2 introduced the address space as the private world of a process; paging is what makes the privacy affordable, because the private world and the physical one no longer need the same shape. Sharing is also where the protection bits inside a page-table entry earn their keep — a shared code page must be read-only for everyone, and the hardware must refuse a write. Those bits get their full census later in this lesson, once the walk itself is on the table.',
  },
  {
    kind: 'table',
    caption: 'The allocator before and after the move — 6.1 against 6.2.',
    head: ['The allocator\u2019s question', '6.1 — contiguous allocation', '6.2 — paging'],
    rows: [
      ['Where may this unit live?', 'Anywhere one hole at least the unit\u2019s size fits', 'Any free frame — one page at a time'],
      ['Can free memory scatter uselessly?', 'Yes — external fragmentation, the disease', 'No — every free frame fits every page'],
      ['What waste remains?', 'External holes, plus internal slack in fixed partitions', 'Internal only, capped at the last page\u2019s tail'],
      ['What does the scheme cost?', 'Compaction to repair, possible only with dynamic relocation', 'A page table per process, and a translation on every access'],
      ['What does the hardware add?', 'A base register and a limit register', 'The page-table walk — and, to save it, a TLB'],
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'page', def: 'a fixed-size block of a process\u2019s logical address space — the unit the CPU\u2019s addresses are cut into.' },
      { term: 'frame', def: 'a block of physical memory, the same size as a page — the unit the allocator hands out.' },
      { term: 'page table', def: 'the per-process map from page number to frame number, consulted by the MMU on every reference.' },
      { term: 'page-table entry (PTE)', def: 'one row of the page table: a frame number plus the protection bits.' },
      { term: 'free-frame list', def: 'the kernel\u2019s list of unallocated frames — paging\u2019s entire placement policy is \u201ctake the next one\u201d.' },
      { term: 'frame table', def: 'the system-wide table with one entry per physical frame: free, or allocated to which page of which process.' },
    ],
  },
  { kind: 'heading', text: 'The Page Table and the Translation Walk' },
  {
    kind: 'para',
    text: 'Every address the CPU generates is now two numbers glued together. The high-order bits form the **page number** p — which page this address lives in — and the low-order bits form the **page offset** (also called the displacement) d — where inside that page the byte sits. Hardware designers choose page sizes as powers of two precisely so that this split costs nothing at run time: with page size 2ⁿ, the low n bits ARE the offset and the bits above them ARE the page number, cut apart by wiring rather than by division. Our machine keeps the arithmetic gentle: 16 pages of 1,024 bytes each. Since 1,024 = 2¹⁰, the low ten bits of any address are its offset, four page-number bits sit above them, and the whole space is 16 × 1,024 = 16,384 bytes.',
  },
  {
    kind: 'equation',
    latex: 'p = \\lfloor a / 2^n \\rfloor, \\qquad d = a \\bmod 2^n',
    note: 'The split of a logical address a under page size 2ⁿ: a division in form, a bit-slice in practice. On our machine n = 10, and the page number runs 0 through 15.',
  },
  {
    kind: 'para',
    text: 'The walk itself has three moves, and the MMU makes them on every single reference. First, extract the page number p and use it as an index into the page table — the page number was never a location, only a row number. Second, read the page-table entry at row p and take from it the frame number f, along with the protection bits we census shortly. Third, re-glue: build the physical address as the frame number times the page size, plus the offset. The offset is not looked up, not translated, not touched — it is carried across verbatim. The procedure, written as the hardware lives it:',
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
      'The translation walk on our machine, both pinned witnesses shown as lanes. Left to right: the logical address splits into page and offset; the page number indexes the page table (16 rows, the two our walks touch highlighted); the offset bypasses the lookup entirely and meets the frame number at the re-glue. Walk 1: 5,243 → page 5, offset 123 → frame 2 → 2,171. Walk 2: 9,828 → page 9, offset 900 → frame 4 → 4,996.',
    svg: os62TranslationWalkSvg(),
  },
  {
    kind: 'para',
    text: 'Now the machine runs. Our own frame map — the one this lesson uses everywhere — reads: page 5 lives in frame 2, page 9 lives in frame 4, and the other fourteen rows exist without needing numbers of their own yet. The CPU presents the logical address 5,243, and the MMU walks it end to end:',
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
    text: 'The second witness confirms the pattern on a different page. The CPU issues the logical address 9,828; the split lands on page 9, offset 900, and the map sends page 9 to frame 4. The re-glue closes the walk: 4 × 1,024 + 900 = 4,996. Notice what the two walks together demonstrate: the same small table served two addresses, and the two pages happened to sit in two different frames — page 5 in frame 2, page 9 in frame 4 — because nothing in the scheme cares which frame a page lands in. That indifference is the freedom that killed external fragmentation, seen this time from inside the hardware.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The classic slip: re-gluing onto the page number',
    text: 'The walk\u2019s last step glues the offset onto the FRAME number, and exam papers love the candidate who glues it onto the page number instead. Run that mistake on our first witness: 5 × 1,024 + 123 = 5,243 — the logical address walks in and the logical address walks out; no translation has occurred. The tell is structural: the physical address must be built from f, the number the TABLE returned, never from p, the number the table was asked about. If your answer to a translation question equals the logical address you were given, you have re-glued onto p.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Offset invariance',
    text: 'If pages and frames share the size 2ⁿ, then every logical address a = p · 2ⁿ + d maps to physical = f · 2ⁿ + d with the same d: the low n bits are never translated. The page number is an index — a row in a table; the offset is a position inside a unit — and since every unit is the same size, the position means the same thing whichever unit holds the page. Carry d through the entire walk unchanged; it is p alone that the machinery replaces.',
  },
  {
    kind: 'para',
    text: 'What exactly is in a page-table entry, then? Enough for the walk, and a little more: the frame number, plus a handful of bits that say what may be done to this page — whether it is valid at all, whether it may be read, written, or executed, and two bookkeeping flags called dirty and referenced that we put to work when 6.3 starts evicting pages. On our machine\u2019s census the entry is a few bytes; on a real 32-bit machine the standard is 4 bytes per entry, a number the next section needs — because it multiplies a table straight past a megabyte.',
  },
]
