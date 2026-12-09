import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 7.R — 'Unit 7 Completion Review' — part B (middle third).
// Body Figure 3: THE TRADES QUADRANT (the four honest trades, deal panel
// beside bill panel — priced on the pinned witnesses).
// Body Figure 4: THE DRILL WEEK (the spaced-repetition calendar:
// keepers re-derived, forgettables only re-named).
// =====================================================================

// Figure 3 — the honest trades recap: four cards, each a deal panel
// ('you get') beside a bill panel ('you pay'), every number pinned.
function os7RTradesQuadrantSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const card = (x: number, y: number, title: string, tag: string, deal: string[], bill: string[]): string => {
    let s = `<rect x="${x}" y="${y}" width="408" height="252" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`
    s += `<text x="${x + 16}" y="${y + 26}" fill="#166534" font-size="12.5" font-weight="700" ${halo}>${title}</text>`
    s += `<text x="${x + 392}" y="${y + 26}" text-anchor="end" fill="#0f766e" font-size="10.5" ${halo}>${tag}</text>`
    s += `<rect x="${x + 12}" y="${y + 40}" width="188" height="198" rx="8" fill="#ffedd5" stroke="#16a34a" stroke-width="1.2"/>`
    s += `<text x="${x + 106}" y="${y + 60}" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700" ${halo}>you get</text>`
    s += `<rect x="${x + 208}" y="${y + 40}" width="188" height="198" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>`
    s += `<text x="${x + 302}" y="${y + 60}" text-anchor="middle" fill="#ea580c" font-size="10.5" font-weight="700" ${halo}>you pay</text>`
    const put = (cx: number, arr: string[]): void => {
      arr.forEach((ln, i) => {
        if (ln !== '')
          s += `<text x="${cx}" y="${y + 82 + i * 16.5}" text-anchor="middle" fill="#166534" font-size="9.8" ${halo}>${ln}</text>`
      })
    }
    put(x + 106, deal)
    put(x + 302, bill)
    return s
  }
  return `<svg viewBox="0 0 880 636" role="img" aria-label="The honest trades recap as four cards, each with a deal panel and a bill panel. The random-access trade, seat 7.2: you get file block i at start plus i, one addition with nothing on the disk consulted, and neighbours that are neighbours; you pay because the run must exist — external fragmentation, 6.1's disease back for files — and the size must be guessed, the 5-block refusal the witness. The small-file index tax, seats 7.1 and 7.2: you get any free block serving and arithmetic on the index block; you pay a whole index block per file, chaining for large files — 6.2's echo — hedged by the 12 direct pointers covering 48 KB in one read. The laziness trade, seats 7.3 and 7.4: you get a write that returns in microseconds with the flusher batching one sweep; you pay the crash window between return and flush. The journal trade, seat 7.4: you get the replay restoring honesty in one pass, tx1 and tx2 applied, tx3 ignored; you pay because the metadata journal narrows but does not close, the full-data journal pays in throughput, and the flush taxes every commit." ${font}>
  <text x="440" y="26" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="700">the honest trades recap — what each seat paid, and what it bought</text>
  <text x="440" y="46" text-anchor="middle" fill="#65a30d" font-size="11">four trades, none of them free — recite the deal beside the bill, on the pinned witnesses</text>
  ${card(20, 70, 'THE RANDOM-ACCESS TRADE', 'seat 7.2 · 6.1’s echo', [
    'file block i at start + i —',
    'one addition, nothing',
    'on the disk consulted',
    '',
    'neighbours are neighbours:',
    'the arm barely moves',
    '',
    'sequential = store order',
  ], [
    'the run must EXIST —',
    'external fragmentation,',
    '6.1’s disease back for files',
    '',
    'the size must be guessed',
    'at creation; the 5-block',
    'refusal is the free-map',
    'witness',
  ])}
  ${card(452, 70, 'THE SMALL-FILE INDEX TAX', 'seats 7.1 + 7.2', [
    'any free block serves —',
    'no run to find, no size',
    'to guess; growth is one',
    'more pointer',
    '',
    'random access: arithmetic',
    'on the index block',
    '',
  ], [
    'a whole index block per',
    'file — the small-file tax',
    'large files chain or ladder',
    'the index — 6.2’s echo,',
    'one level up',
    '',
    'hedge: 12 direct pointers',
    'cover 48 KB in ONE read',
  ])}
  ${card(20, 342, 'THE LAZINESS TRADE', 'seat 7.3 → 7.4', [
    'write() returns in',
    'microseconds — the page',
    'turns dirty; the promise',
    'is made, the call is done',
    '',
    'the flusher batches many',
    'dirty pages into one',
    'sweep of the arm',
  ], [
    'the crash window: between',
    'return and flush, the',
    'only copy lives in memory',
    '',
    'a crash there and data',
    'and metadata disagree —',
    '7.4’s entire brief',
    'inherits this bill',
  ])}
  ${card(452, 342, 'THE JOURNAL TRADE', 'seat 7.4', [
    'the replay restores',
    'honesty in one pass:',
    'tx1, tx2 applied, tx3',
    'ignored — idempotent',
    '',
    'fsck’s whole-disk minutes',
    'become one walk of',
    'a short log',
  ], [
    'the metadata journal',
    '(ext4’s default) orders',
    'data — narrowed, not closed',
    '',
    'the full-data journal',
    '(ext3’s mode) pays in',
    'throughput; and the flush',
    'taxes every commit',
  ])}
  <text x="440" y="618" text-anchor="middle" fill="#0f766e" font-size="10.5">recite the deal and the bill in one breath — a trade remembered half-wise is a distractor’s habitat</text>
</svg>`
}

// Figure 4 — the drill week: seven days, each with its drill and its
// type; keepers re-derived cold, forgettables only re-named.
function os7RWeekPlanSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const days: { n: string; a: string; b: string; keeper: boolean }[] = [
    {
      n: 'Day 1',
      a: 'Re-derive the reach ladder cold: 48 KB + 4 MB + 4 GB · place the 5-MB file on the double rung · walk',
      b: 'the hard-link count 1 → 2 → 1 — the data dies only at count zero, with no process holding it open',
      keeper: true,
    },
    {
      n: 'Day 2',
      a: 'The bitmap walk: 16 blocks, 9 free, runs 0-3 · 7-8 · 11-13 — the 3-block first fit at 0-2 (the 11-13',
      b: 'alternative), the 4-block fit at 0-3, and the 5-block refusal: the longest run is 4',
      keeper: true,
    },
    {
      n: 'Day 3',
      a: 'The vocabulary once: the eight attribute names · the FAT’s MS-DOS and USB-stick heritage · the dentry',
      b: 'cache · NTFS as the journaling lineage · the LOOK refinement’s name — then look them up freely, forever',
      keeper: false,
    },
    {
      n: 'Day 4',
      a: 'The queue priced cold: head 40, requests 12, 78, 9, 90, 34, 58 — walk FCFS 324 · SSTF 112 · SCAN 131 ·',
      b: 'C-SCAN 84, re-derive the service orders (never memorise them), and say the two honest admissions',
      keeper: true,
    },
    {
      n: 'Day 5',
      a: 'The names: read-ahead · the DMA bypass and its single interrupt · the controller’s four registers ·',
      b: 'the I/O stack’s six levels — vocabulary, not derivation: safe to look up forever',
      keeper: false,
    },
    {
      n: 'Day 6',
      a: 'The journal replay: tx1, tx2 applied, tx3 ignored — the applied list, the idempotence proof, the',
      b: 'three-step discipline, the metadata vs full-data modes, and why the flush is the only true barrier',
      keeper: true,
    },
    {
      n: 'Day 7',
      a: 'The whole ten-question ladder again, cold, no notes — graded against the same bar: verbatim,',
      b: 'cold walk, defended — and every miss becomes tomorrow’s first drill',
      keeper: true,
    },
  ]
  let rows = ''
  days.forEach((d, i) => {
    const y = 82 + i * 46
    rows += `<rect x="16" y="${y}" width="64" height="34" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>`
    rows += `<text x="48" y="${y + 22}" text-anchor="middle" fill="#166534" font-size="11" font-weight="700">${d.n}</text>`
    rows += `<text x="96" y="${y + 14}" fill="#166534" font-size="10.5">${d.a}</text>`
    rows += `<text x="96" y="${y + 30}" fill="#166534" font-size="10.5">${d.b}</text>`
    if (d.keeper) {
      rows += `<rect x="744" y="${y + 5}" width="92" height="24" rx="12" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/>`
      rows += `<text x="790" y="${y + 21}" text-anchor="middle" fill="#166534" font-size="9.5" font-weight="700">KEEPER</text>`
    } else {
      rows += `<rect x="744" y="${y + 5}" width="92" height="24" rx="12" fill="#ffedd5" stroke="#d97706" stroke-width="1.5"/>`
      rows += `<text x="790" y="${y + 21}" text-anchor="middle" fill="#d97706" font-size="9" font-weight="700">FORGETTABLE</text>`
    }
  })
  return `<svg viewBox="0 0 860 434" role="img" aria-label="The drill week as seven day rows. Day 1, a keeper: re-derive the reach ladder 48 KB plus 4 MB plus 4 GB, place the 5-MB file on the double rung, walk the hard-link count. Day 2, a keeper: the bitmap walk — 16 blocks, 9 free, runs 0-3, 7-8 and 11-13, the 3-block first fit, the 4-block fit, the 5-block refusal. Day 3, a forgettable: the eight attribute names, the FAT heritage, the dentry cache, NTFS, the LOOK refinement. Day 4, a keeper: the queue priced cold at head 40 — FCFS 324, SSTF 112, SCAN 131, C-SCAN 84 — with the service orders re-derived, never memorised. Day 5, a forgettable: read-ahead, the DMA bypass, the four controller registers, the six stack levels. Day 6, a keeper: the journal replay — tx1 and tx2 applied, tx3 ignored, the idempotence proof, the three-step discipline, the modes, the flush. Day 7, a keeper: the whole ten-question ladder again, cold." ${font}>
  <text x="430" y="24" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="700">the drill week — keepers re-derived, forgettables only re-named</text>
  <text x="430" y="44" text-anchor="middle" fill="#65a30d" font-size="11">the scheduler step orders are forgettable — the totals are keepers; the walk is re-derived, never memorised</text>
  <text x="48" y="72" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700">day</text>
  <text x="96" y="72" fill="#0f766e" font-size="10.5" font-weight="700">the drill</text>
  <text x="790" y="72" text-anchor="middle" fill="#0f766e" font-size="10.5" font-weight="700">the type</text>
  ${rows}
  <text x="430" y="420" text-anchor="middle" fill="#65a30d" font-size="10.5">keepers are re-derived from nothing; forgettables are re-named once, then looked up freely — every keeper returns at least twice</text>
</svg>`
}

export const blocks7Rb: Block[] = [
  { kind: 'heading', text: 'The Honest Trades Recap' },
  {
    kind: 'para',
    text: 'A unit about price lists should close its recap with the price list. Four trades carry the chapter, and none of them is free; the discipline of this section is to recite each deal BESIDE its bill, on the pinned witnesses, so that neither half of the bargain can quietly escape. The quadrant below draws them; the paragraphs after price them; the illustration works all four cold.',
  },
  {
    kind: 'figure',
    caption:
      'The honest trades recap as four cards, each with a deal panel and a bill panel: the random-access trade (arithmetic against the run’s existence — the 5-block refusal the witness), the small-file index tax (any block serves against a whole index block, hedged by the 12 direct pointers’ 48 KB), the laziness trade (microsecond returns against the crash window), and the journal trade (one-pass recovery against throughput and the flush).',
    svg: os7RTradesQuadrantSvg(),
  },
  {
    kind: 'para',
    text: 'The random-access trade, seat 7.2’s headline and 6.1’s ghost: contiguous allocation buys arithmetic — file block i at start + i, one addition, nothing on the disk consulted — and pays with the run’s existence. The engine’s witness prices the bill exactly: 9 free blocks in 16, three runs of 4, 2 and 3, and the 5-block file is refused because the longest run is 4. The scattered alternatives refuse nothing and pay instead in walked chains and index blocks — the same bargain memory struck when it traded contiguity for translation, one level up.',
  },
  {
    kind: 'para',
    text: 'The small-file index tax: an index block per file is a heavy toll for a file that fits in a block or two, and the census answers it with the hedge — the 12 direct pointers inside the inode itself, covering 48 KB with ONE metadata read. The design prices the common case: most files are small, and the rungs that cost extra reads are reached exactly when a file grows past them. The tax returns only for the giants, and then it is paid in the multi-level coin that 6.2’s page tables taught us to count.',
  },
  {
    kind: 'para',
    text: 'The laziness trade, the unit’s sharpest: write-back buys microseconds — the write lands dirty, the call returns, and the flusher later batches many pages into one sweep — and the bill is the crash window: between return and flush, the only copy of the new bytes lives in memory, and a crash there leaves the data and its metadata disagreeing about what the file even is. Every mechanism of 7.4 exists because this trade was taken. The journal does not refund the window; it makes the repayment plan survive interruption.',
  },
  {
    kind: 'para',
    text: 'The journal trade, the unit’s last bargain: the metadata journal (ext4’s default) journals only the metadata and orders the data writes — the window narrows, the throughput holds; the full-data journal (ext3’s original mode) journals both — the window all but closes, and the throughput pays. And under both, the flush barrier: on wear-levelled flash the translation layer reorders everything internally, so no ordering the kernel believes it has imposed is real until the flush command crosses. Durability on modern storage is exactly as durable as your last flush.',
  },
  {
    kind: 'para',
    text: 'Notice that the four trades are really two pairs, and the pairing is the best memory hook the recap offers. The first pair trades STRUCTURE: random access against fragmentation, and the index tax against small-file economy — both are 7.2’s ledger, the price of where bytes sit. The second pair trades TIME: write-back’s speed against the window, and the journal’s throughput against full-data safety — both are 7.3-and-7.4’s ledger, the price of when bytes land. Structure trades are settled at creation; time trades are re-settled on every write and every crash — which is why the unit’s second half exists at all.',
  },
  {
    kind: 'example',
    title: 'Illustration 5. Price the four trades cold, on the witnesses.',
    steps: [
      'Take the first trade to the bitmap: 9 free blocks out of 16, in runs of 4, 2 and 3 — the 5-block arrival is refused, and the refusal IS the bill for arithmetic random access. The scattered methods would serve that file; their price is the walk and the index.',
      'So take the second to the ladder: a 2-KB file costs one metadata read under the 12 direct pointers; a whole index block for the same file would be pure tax. The hedge is not a nicety — it is the difference between the common case costing one read and costing one read PLUS an index block.',
      'Now the third to the write path: write-through pays the chasm per write — safe, and priced in milliseconds; write-back returns in microseconds and posts the crash window as collateral. The loan is called only if the crash lands inside the window — which is precisely why the window cannot be ignored.',
      'Check the fourth at the journal: the replay costs one pass over a short log — against fsck’s minutes of whole-disk walking — and the modes split the bill: metadata-only keeps throughput, full-data buys safety, and both must end on the flush.',
      'Hence the unit’s ledger in one line: every speed in this chapter is borrowed from somewhere — the arm, the index, the window, the log — and the review’s job is to know each lender’s name.',
    ],
    answer:
      'Arithmetic against the run (the refusal); the direct-pointer hedge against the index tax (48 KB, one read); microseconds against the window; one-pass recovery against throughput, both ending on the flush.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Half a trade is a distractor',
    text: 'The trades are where examination wrong answers live. The classic slips quote the deal and drop the bill (contiguous is fast — and the fragmentation clause vanishes), or quote the bill and drop the deal (write-back is dangerous — with the microseconds it buys silently gone). Recite each trade as one sentence with BOTH halves, joined by an and, and the distractors lose their habitat.',
  },
  { kind: 'heading', text: 'The Spaced-Repetition Week Plan' },
  {
    kind: 'para',
    text: 'The unit now splits into keepers and forgettables, and the split is about re-derivation, not importance. The keepers are the things you must be able to rebuild from nothing: the name-inode split, the crash window, the journaling three-step — and behind them the four flagship recitations, with every number. The forgettables are real knowledge that is cheap to look up: the scheduler step orders (derivable from the totals in a minute — never memorise a sequence you can walk), the eight attribute names, the FAT’s MS-DOS and USB-stick heritage, the dentry cache, NTFS as the journaling lineage, the LOOK refinement’s name. Safe to look up, precisely because the keepers give the names something to attach to.',
  },
  {
    kind: 'para',
    text: 'The spaced part is not decoration. Every memory decays on a curve, and the honest cure is not intensity but spacing: a fact re-derived at increasing intervals — a day, then three, then a week — costs a few minutes each time and holds for months, while a fact crammed once is gone by Friday. The week below alternates the load so no day is heavy and every keeper returns at least twice: days 1, 2, 4 and 6 re-derive one flagship each, days 3 and 5 drill the names once apiece, and day 7 spends the whole ladder again. The plan comes before the ladder in this lesson on purpose — a test you have not scheduled is a test you will not retake, and day 7’s drill IS the ladder printed after it.',
  },
  {
    kind: 'figure',
    caption:
      'The drill week: seven day rows, each with its drill and its type. Keepers are re-derived cold on days 1, 2, 4, 6 and 7 — the reach ladder with the 5-MB witness, the bitmap walk with the refusal, the queue priced 324 / 112 / 131 / 84 with the orders re-derived, the journal replay with the three-step discipline, and the full ladder again. Forgettables are only re-named on days 3 and 5 — the vocabulary of attributes, heritages, registers and refinements.',
    svg: os7RWeekPlanSvg(),
  },
  {
    kind: 'table',
    caption: 'The one-week drill, in words: keepers re-derived, forgettables only re-named.',
    head: ['Day', 'The drill', 'Type'],
    rows: [
      ['Day 1', 'Re-derive the reach ladder cold: 48 KB + 4 MB + 4 GB · place the 5-MB file on the double rung · walk the hard-link count 1 → 2 → 1, data dying only at zero with nobody holding the file open', 'Keeper'],
      ['Day 2', 'The bitmap walk: 16 blocks, 9 free, runs 0-3 · 7-8 · 11-13 — the 3-block first fit at 0-2 (the 11-13 alternative), the 4-block fit at 0-3, the 5-block refusal (longest run 4)', 'Keeper'],
      ['Day 3', 'The vocabulary once: the eight attribute names · the FAT’s MS-DOS and USB-stick heritage · the dentry cache · NTFS as the journaling lineage · the LOOK refinement’s name', 'Forgettable'],
      ['Day 4', 'The queue priced cold: head 40, requests 12, 78, 9, 90, 34, 58 — FCFS 324 · SSTF 112 · SCAN 131 · C-SCAN 84; re-derive the service orders (never memorise them); say the two honest admissions', 'Keeper'],
      ['Day 5', 'The names: read-ahead · the DMA bypass and its single interrupt · the controller’s four registers · the I/O stack’s six levels — vocabulary, not derivation', 'Forgettable'],
      ['Day 6', 'The journal replay: tx1, tx2 applied, tx3 ignored — the applied list, the idempotence proof, the three-step discipline, the metadata vs full-data modes, and why the flush is the only true barrier on flash', 'Keeper'],
      ['Day 7', 'The whole ten-question ladder again, cold, no notes — graded against the same bar: verbatim, cold walk, defended — and every miss becomes tomorrow’s first drill', 'Keeper'],
    ],
  },
  {
    kind: 'para',
    text: 'Two notes on using the week honestly. First: the drill’s bar is the ladder’s bar — verbatim for recall, cold walk for combine, defended for synthesize — so a day is done when the derivation lands on a blank page, not when it looks familiar. Second: the forgettables are not excuses. When a stem asks for a scheduler’s service order, you will re-derive it from the totals in ninety seconds — that is the design working — but only if days 4 and 7 actually happened.',
  },
]
