import type { Block } from '../../../src/data/library/types'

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
<text x="380" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">the page-size census — from a 32-bit space to a 4-MB map</text>
<rect x="30" y="56" width="180" height="64" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="120" y="78" text-anchor="middle" fill="#0d9488" font-size="11">32-bit logical space</text>
<text x="120" y="104" text-anchor="middle" fill="#166534" font-size="15" font-weight="700">2³² bytes</text>
<text x="233" y="102" text-anchor="middle" fill="#ea580c" font-size="20" font-weight="700">÷</text>
<rect x="256" y="56" width="150" height="64" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="331" y="78" text-anchor="middle" fill="#0d9488" font-size="11">page size</text>
<text x="331" y="104" text-anchor="middle" fill="#166534" font-size="15" font-weight="700">4 KB = 2¹² B</text>
<text x="431" y="102" text-anchor="middle" fill="#ea580c" font-size="20" font-weight="700">=</text>
<rect x="456" y="56" width="220" height="64" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
<text x="566" y="78" text-anchor="middle" fill="#0d9488" font-size="11">page-table entries</text>
<text x="566" y="104" text-anchor="middle" fill="#ea580c" font-size="16" font-weight="700">2²⁰ = 1,048,576</text>
<polyline points="470,120 470,138 120,138 120,148" fill="none" stroke="#5eead4" stroke-width="1.5" stroke-dasharray="4,4"/>
${head(120, 151, 0, 1, '#5eead4')}
<rect x="30" y="152" width="180" height="64" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="120" y="174" text-anchor="middle" fill="#0d9488" font-size="11">the entry count</text>
<text x="120" y="200" text-anchor="middle" fill="#166534" font-size="14" font-weight="700">1,048,576 entries</text>
<text x="233" y="198" text-anchor="middle" fill="#ea580c" font-size="20" font-weight="700">×</text>
<rect x="256" y="152" width="150" height="64" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="331" y="174" text-anchor="middle" fill="#0d9488" font-size="11">per entry</text>
<text x="331" y="200" text-anchor="middle" fill="#166534" font-size="15" font-weight="700">4 B</text>
<text x="431" y="198" text-anchor="middle" fill="#ea580c" font-size="20" font-weight="700">=</text>
<rect x="456" y="152" width="220" height="64" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
<text x="566" y="174" text-anchor="middle" fill="#0d9488" font-size="11">the single-level table</text>
<text x="566" y="200" text-anchor="middle" fill="#ea580c" font-size="16" font-weight="700">4 MB</text>
<rect x="30" y="248" width="700" height="160" rx="6" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>
<text x="50" y="276" fill="#166534" font-size="13" font-weight="700">the two-level answer</text>
<text x="50" y="302" fill="#166534" font-size="12.5">2²⁰ = 2¹⁰ × 2¹⁰ — an outer page of 1,024 entries (1,024 × 4 B = 4 KB)</text>
<text x="50" y="326" fill="#166534" font-size="12.5">pointing at inner tables of 1,024 entries — 4 KB each</text>
<text x="50" y="350" fill="#0d9488" font-size="12">check: each inner table maps 1,024 × 4 KB = 4 MB of the space; 1,024 of them span all 4 GB</text>
<text x="50" y="378" fill="#ea580c" font-size="12">a sparse process leaves most inner tables ABSENT — the map shrinks to what is used</text>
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
    `<rect x="430" y="${top}" width="100" height="32" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="480" y="${top + 20}" text-anchor="middle" fill="#166534" font-size="11">${label}</text>`
  const slot = (top: number, label: string, hot: boolean): string =>
    `<rect x="610" y="${top}" width="100" height="24" ${hot ? 'fill="#ffedd5" stroke="#ea580c"' : 'fill="none" stroke="#16a34a"'} stroke-width="1.5"/>
<text x="660" y="${top + 16}" text-anchor="middle" fill="${hot ? '#ea580c' : '#5eead4'}" font-size="${hot ? '11' : '12'}" ${hot ? 'font-weight="700"' : ''}>${label}</text>`
  const hop = (py: number, sy: number, color: string, dashed: boolean, ux: number, uy: number): string =>
    `<line x1="534" y1="${py}" x2="598" y2="${sy}" stroke="${color}" stroke-width="${dashed ? 1.5 : 2}"${dashed ? ' stroke-dasharray="5,4"' : ''}/>
${head(602, sy - uy * 4, ux, uy, color)}`
  return `<svg viewBox="0 0 760 470" role="img" aria-label="Two ways to divide one address space. Left — segmentation, division by meaning: variable-height logical units, code, heap and stack, each with its own base and limit pair. Right — paging, division by the frame: equal-size pages mapped to any free frame, with our own pair page five to frame two numbered. Below — the paged-segment hybrid: the segment table points at page tables, which point at any free frames." ${font}>
<text x="380" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="600">two ways to divide one address space</text>
<rect x="30" y="56" width="330" height="270" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="195" y="76" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="700">segmentation — division by MEANING</text>
<text x="195" y="90" text-anchor="middle" fill="#0d9488" font-size="10.5">the units are the logical ones — code, heap, stack —</text>
<text x="195" y="104" text-anchor="middle" fill="#0d9488" font-size="10.5">one base + limit pair each, and the sizes vary</text>
<rect x="70" y="112" width="130" height="52" rx="4" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
<text x="135" y="132" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">code</text>
<text x="135" y="148" text-anchor="middle" fill="#0d9488" font-size="10">read-only</text>
<rect x="70" y="180" width="130" height="70" rx="4" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
<text x="135" y="205" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">heap</text>
<text x="135" y="221" text-anchor="middle" fill="#0d9488" font-size="10">grows</text>
<rect x="70" y="268" width="130" height="48" rx="4" fill="#ffedd5" stroke="#16a34a" stroke-width="1.5"/>
<text x="135" y="288" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">stack</text>
<text x="135" y="304" text-anchor="middle" fill="#0d9488" font-size="10">grows down</text>
<text x="208" y="142" fill="#0d9488" font-size="10.5">base₁ + limit₁</text>
<text x="208" y="219" fill="#0d9488" font-size="10.5">base₂ + limit₂</text>
<text x="208" y="295" fill="#0d9488" font-size="10.5">base₃ + limit₃</text>
<rect x="400" y="56" width="330" height="270" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="565" y="76" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="700">paging — division by the FRAME</text>
<text x="565" y="90" text-anchor="middle" fill="#0d9488" font-size="10.5">one fixed size — the page — invisible to the programmer</text>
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
${hop(112, 108, '#0d9488', true, 0.998, -0.06)}
${hop(144, 132, '#0d9488', true, 0.984, -0.179)}
${hop(176, 180, '#0d9488', true, 0.998, 0.06)}
${hop(208, 204, '#0d9488', true, 0.998, -0.06)}
${hop(240, 228, '#0d9488', true, 0.984, -0.179)}
${hop(272, 160, '#ea580c', false, 0.494, -0.869)}
<text x="565" y="304" text-anchor="middle" fill="#0d9488" font-size="10.5">any page fits any frame</text>
<text x="565" y="318" text-anchor="middle" fill="#ea580c" font-size="10.5" font-weight="700">the numbered pair is ours: page 5 → frame 2</text>
<rect x="30" y="352" width="700" height="76" rx="6" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>
<text x="380" y="374" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">the paged-segment hybrid — the segment table points at page tables:</text>
<rect x="90" y="386" width="130" height="24" rx="4" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
<text x="155" y="402" text-anchor="middle" fill="#ea580c" font-size="11" font-weight="700">segment table</text>
<line x1="224" y1="398" x2="272" y2="398" stroke="#d97706" stroke-width="2"/>
${head(276, 398, 1, 0, '#d97706')}
<rect x="280" y="386" width="180" height="24" rx="4" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>
<text x="370" y="402" text-anchor="middle" fill="#166534" font-size="11">each segment\u2019s page table</text>
<line x1="464" y1="398" x2="492" y2="398" stroke="#d97706" stroke-width="2"/>
${head(496, 398, 1, 0, '#d97706')}
<rect x="500" y="386" width="170" height="24" rx="4" fill="#fef3c7" stroke="#0d9488" stroke-width="1.5"/>
<text x="585" y="402" text-anchor="middle" fill="#0f766e" font-size="11">any free frame</text>
<text x="380" y="448" text-anchor="middle" fill="#ea580c" font-size="12" font-weight="700">segments give the shape — meaning, protection, growth · pages give the placement — any frame</text>
</svg>`
}

export const blocks62c: Block[] = [
  { kind: 'heading', text: 'Segmentation, Named: Division by Meaning' },
  {
    kind: 'para',
    text: 'Paging divided the address space by size — a decision the hardware made once, blind to what the bytes mean. The other classical division cuts where the programmer actually cuts: by logical unit. A program is not an undifferentiated strip of bytes; it has a code segment, a stack, a heap, data tables — units the programmer and the compiler can name — and segmentation is the scheme that maps each unit separately. A **segment** is a logical unit of the address space, and each segment gets its own base and limit pair: the base says where this unit begins in physical memory, the limit says how long it runs. The hardware is exactly 6.1\u2019s — an adder and a comparator — just issued once per segment instead of once per process.',
  },
  {
    kind: 'para',
    text: 'Set the two divisions side by side, and each one\u2019s virtue is the other\u2019s defect. Paging divides by the frame: fixed size, invisible to the programmer, placeable anywhere — and blind; no page boundary means anything. Segmentation divides by meaning: the units are visible, exactly as big as their jobs, naturally protected (a code segment can be read-only as a whole) and naturally growing (a heap segment grows by raising its limit) — and expensive to place, because a segment of unusual size is just 6.1\u2019s request for a contiguous hole, all over again. The programmer\u2019s view and the protection model love segmentation; the allocator\u2019s ledger loves paging. The disease that killed contiguity is segmentation\u2019s inheritance: variable-size units placed as wholes re-create external fragmentation the moment they churn.',
  },
  {
    kind: 'para',
    text: 'The resolution is the hybrid, and it is where the classical architectures converged. In paged segmentation, each segment\u2019s logical run of addresses is itself paged: the segment table\u2019s entries do not point at physical memory directly — they point at page tables. The segment supplies the shape (meaning, protection, growth, a base and limit in logical terms); the pages supply the placement (any free frame, no external fragmentation); and the walk concatenates them. Pure segmentation re-inherits 6.1\u2019s disease; pure paging hides the program\u2019s logical structure; the hybrid keeps both economies. How real 64-bit machines settled this question — what x86-64 kept of segmentation, what it retired, and how many levels its tables run — is computer-architecture ground, owned by our sibling volume on computer organization and architecture; we name it, cross-reference it, and leave it there.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Segment — the definition',
    text: 'A logical unit of the address space — the code, the stack, the heap — mapped by its own base + limit pair: the base gives the unit\u2019s physical beginning, the limit its length. Paging divides an address space by the frame; segmentation divides it by meaning.',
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
      { term: 'segment', def: 'a logical unit of the address space — code, stack, heap — mapped by its own base + limit pair.' },
      { term: 'segmentation', def: 'the scheme that divides the logical address space by meaning rather than by size.' },
      { term: 'paged segmentation', def: 'the hybrid: segments give the logical shape, and each segment\u2019s pages are paged — the segment table points at page tables.' },
    ],
  },
  { kind: 'heading', text: 'The Illusion, Complete' },
  {
    kind: 'para',
    text: 'Stand back and look at the machine this lesson built. An address space — the private, flat memory that chapter 2 promised every process — now walks through a memory management unit that splits it into page and offset, looks the page up in a per-process table (one level on our toy, two or more on real machines), re-glues the untouched offset onto a frame number, and gets the answer cached in a TLB so the walk almost never happens twice. Every process believes in one contiguous, private memory; physically, its pages are scattered across whatever frames the allocator had free, interleaved with every other process\u2019s pages and with shared code. The illusion is complete, and it is cheap — 130 ns at a 90% hit ratio, 121 ns at 99%, against the 100 ns of the raw memory underneath it.',
  },
  {
    kind: 'para',
    text: 'And one door is visibly unlocked. The valid bit already permits a page to be nowhere at all — the trap it raises is just an event the operating system may answer. Lesson 6.3 opens that door deliberately and calls the result virtual memory: only some pages need to be resident; the rest live on the backing store — the file-system territory of chapter 7 — and are fetched on the fault, which blocks the process exactly the way a wait did in chapter 4. The dirty and referenced bits this lesson introduced become the evidence the replacement census reads, and the working-set arithmetic prices how many frames each process truly needs. The translation is finished; what remains is deciding what is worth translating — and that is the next lesson\u2019s whole argument.',
  },
  {
    kind: 'para',
    text: 'For the examination lines, hold two reflexes. The address split and re-glue: page = address divided by page size, offset = the remainder, physical = frame × page size + offset — with our two witnesses (5,243 → 2,171 and 9,828 → 4,996) as the pattern to practice on. And the effective access time: weight the hit and miss lanes by the hit ratio, remembering that the TLB\u2019s consult is paid on both — 130 ns at 90%, 121 ns at 99%. Everything else this lesson built — the census, the two-level split, the ASID, the hybrid — attaches to those two arithmetics, which is why the papers return to them with fresh numbers every year.',
  },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'On our machine — 16 pages of 1,024 bytes, page 5 mapped to frame 2, page 9 mapped to frame 4 — the CPU issues the logical address 5,243. Where does the translation walk send it?',
      options: [
        'Page 5, offset 123 → frame 2 → physical 2 × 1,024 + 123 = 2,171',
        'Page 5, offset 123, but re-glued onto the page number: 5 × 1,024 + 123 = 5,243 — the physical address equals the logical one',
        'Page 5, offset 124 → frame 2 → physical 2 × 1,024 + 124 = 2,172',
        'Page 52, offset 43 → frame 2 → physical 2 × 1,024 + 43 = 2,091',
        'Page 9, offset 900 → frame 4 → physical 4 × 1,024 + 900 = 4,996',
      ],
      answer: 0,
      explain:
        'The split is division by the page size: 5 × 1,024 = 5,120 and 5,243 − 5,120 = 123, so p = 5 and d = 123; the map\u2019s row 5 gives frame 2; the re-glue builds 2 × 1,024 + 123 = 2,171, which lands inside frame 2\u2019s span of 2,048 through 3,071. Option 1 commits the classic slip — gluing the offset onto the PAGE number returns the logical address itself, so no translation happened at all. Option 2 is an off-by-one remainder: 5,120 + 124 = 5,244, not 5,243, so the offset is 123. Option 3 slices decimal digits instead of dividing by 1,024 — page 52 cannot even exist in a 16-page space. Option 4 reads the wrong row of the map: that is 9,828\u2019s walk, not 5,243\u2019s; the page number comes from the address, never from the table.',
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
        'The lanes first: a hit pays the consult plus one memory access, 20 + 100 = 120 ns; a miss pays the consult, the PTE fetch and the data, 20 + 100 + 100 = 220 ns. The EAT weights them: 0.9 × 120 + 0.1 × 220 = 108 + 22 = 130 ns. Option 0 prices only the hit lane — the 10% miss share is small, but its 220 ns cost contributes 22 ns and cannot be ignored. Option 1 prices only the miss lane — the worst case is a bound, not an average. Option 3 is the right arithmetic at the wrong ratio: 121 ns belongs to the 99% case. Option 4 drops the consult from the hit lane: in this priced model the 20 ns is paid on both lanes — the membership fee of asking.',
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
        'The TLB is the cache of TRANSLATIONS: each entry holds a page number, the frame number it maps to, and the protection bits that came along. A hit hands the MMU the frame number at once, so the reference pays one memory access — the data itself — instead of two (the PTE fetch, then the data). Option 0 describes a data cache; the TLB never holds bytes. Option 1 overstates the machinery — registers held small tables in 6.1\u2019s world, but a modern table is megabytes, which is the whole table-size problem. Option 2 is wrong on the census: the protection bits travel inside the TLB entry, which is why protection is checked even on a hit. Option 4 is confused twice over — the split is a free bit-slice, not a lookup, and the offset is never cached because it is never translated at all.',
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
          q: 'Split and re-glue, completely. Our machine has 16 pages of 1,024 bytes, with page 5 mapped to frame 2 and page 9 mapped to frame 4. Walk the logical address 5,243 end to end, then confirm that your answer lands inside frame 2\u2019s span of physical memory.',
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
          q: 'The TLB ledger, both ratios. With the TLB at 20 ns and memory at 100 ns, compute the hit cost, the miss cost, and the effective access time at 90% and at 99%. What did the nine extra points of hit ratio buy, and what property of real programs is it really buying?',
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
