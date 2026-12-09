import type { Block } from '../../../src/data/library/types'

// =====================================================================
// Seat 7.R — 'Unit 7 Completion Review' — part C (last third).
// Body Figure 5: THE SELF-TEST LEDGER (ten questions on three rungs,
// the bar on the right, the answers' census priced along the bottom).
// Solution figures (3): THE 5-MB REACH WITNESS, THE FRESH BITMAP WALK,
// THE FOUR SCHEDULER WALKS — attached to the exercises that price them.
// =====================================================================

// Figure 5 — the self-test ledger: ten rows on three rungs, each tagged
// to its seat, with the bar (verbatim / cold walk / defended) on the right.
function os7RSelfTestLedgerSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const band = (y: number, h: number, label: string, sub: string): string =>
    `<rect x="8" y="${y}" width="934" height="${h}" rx="10" fill="#ffedd5" stroke="#fcd34d" stroke-width="1.2"/>` +
    `<text x="22" y="${y + 24}" fill="#0f766e" font-size="11" font-weight="700" ${halo}>${label}</text>` +
    `<text x="22" y="${y + 40}" fill="#65a30d" font-size="9.5" ${halo}>${sub}</text>`
  const row = (y: number, seat: string, q: string, bar: string): string =>
    `<rect x="140" y="${y}" width="794" height="32" rx="6" fill="#fef3c7" stroke="#fcd34d" stroke-width="1"/>` +
    `<text x="152" y="${y + 21}" fill="#ea580c" font-size="10" font-weight="700">${seat}</text>` +
    `<text x="212" y="${y + 21}" fill="#166534" font-size="10.3">${q}</text>` +
    `<text x="924" y="${y + 21}" text-anchor="end" fill="#d97706" font-size="10" font-weight="700">${bar}</text>`
  return `<svg viewBox="0 0 950 582" role="img" aria-label="The self-test ledger: ten questions on three rungs, each tagged to its seat, with the bar on the right. The L1 recall rung: the attribute census and the name-inode split; the three methods priced; the write-path census; the journaling three-step. The L2 combine rung: compute the reach of a 5-MB file; walk the bitmap; price the queue at head 40 cold; walk the journal replay. The L3 synthesize rung: design for a workload census of small files and streaming giants; the durability pipeline with the trade defended. Along the bottom, the answers' census priced: 48 KB plus 4 MB plus 4 GB; 16 blocks, 9 free, the 5-block refusal; 324, 112, 131, 84; tx1 and tx2 applied, tx3 ignored." ${font}>
  <text x="475" y="24" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="700">the self-test ledger — ten questions, three rungs, one bar</text>
  <text x="475" y="44" text-anchor="middle" fill="#65a30d" font-size="11">write your answers before you read a single key — a failure is an address, not a grade</text>
  ${band(64, 160, 'L1 · RECALL', 'verbatim, or not at all')}
  ${row(72, '[7.1]', 'The attribute census and the name-inode split — which single fact lives in the directory, and what does a rename edit?', 'verbatim')}
  ${row(110, '[7.2]', 'The three methods priced from nothing — contiguous, linked, indexed: each deal, each bill — then the FAT echo.', 'verbatim')}
  ${row(148, '[7.3]', 'The write-path census — where a write lands first, what marks it, the two policies, and the read on a hit.', 'verbatim')}
  ${row(186, '[7.4]', 'The journaling three-step — the intent, the commit record, the checkpoint — and the two modes’ trade.', 'verbatim')}
  ${band(240, 160, 'L2 · COMBINE', 'every number named')}
  ${row(248, '[7.1]', 'Compute the reach: which rungs does a 5-MB file touch? Price the boundary in bytes.', 'cold walk')}
  ${row(286, '[7.2]', 'Walk the bitmap — the 3-block arrival, the 4-block arrival, the 5-block refusal, the engine’s alternative.', 'cold walk')}
  ${row(324, '[7.3]', 'Price the queue cold — head 40, requests 12, 78, 9, 90, 34, 58: all four totals, with the slips named.', 'cold walk')}
  ${row(362, '[7.4]', 'The replay — the applied list, tx3’s fate, and the idempotence proof on the second run.', 'cold walk')}
  ${band(416, 118, 'L3 · SYNTHESIZE', 'defended in sentences')}
  ${row(424, '[7.1+7.2]', 'Design for a census — ten thousand small files and the streaming giants: pointers, method, directory.', 'defended')}
  ${row(462, '[7.3+7.4]', 'The durability pipeline — write policy, journal mode, flush placement — priced, and the trade defended.', 'defended')}
  <rect x="8" y="546" width="934" height="26" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.2"/>
  <text x="475" y="563" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700">the answers’ census, priced: 48 KB + 4 MB + 4 GB · 16 blocks, 9 free, the 5-block refusal · 324 / 112 / 131 / 84 · tx1, tx2 applied — tx3 ignored</text>
</svg>`
}

// Solution figure — the 5-MB reach witness: the four rungs priced in
// bytes, then the linear comparison that places the file on the ladder.
function os7RReachWitnessSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const rung = (y: number, name: string, adds: string, cum: string, cumHot: boolean): string =>
    `<text x="24" y="${y}" fill="#166534" font-size="11" font-weight="700">${name}</text>` +
    `<text x="200" y="${y}" fill="#65a30d" font-size="10">${adds}</text>` +
    `<text x="745" y="${y}" text-anchor="end" fill="${cumHot ? '#ea580c' : '#0f766e'}" font-size="10"${cumHot ? ' font-weight="700"' : ''}>${cum}</text>` +
    `<line x1="24" y1="${y + 10}" x2="736" y2="${y + 10}" stroke="#fcd34d" stroke-width="1"/>`
  return `<svg viewBox="0 0 760 424" role="img" aria-label="The 5-MB reach witness priced in bytes. The ladder: the 12 direct pointers add 12 times 4,096 bytes, which is 49,152 bytes or 48 KB, cumulative 49,152; the single-indirect rung adds 1,024 times 4,096, which is 4,194,304 bytes or 4 MB, cumulative 4,243,456 bytes; the double-indirect rung adds 1,024 times 1,024 times 4,096 bytes, which is 4 GB, cumulative 4,299,210,752 bytes; the triple-indirect adds squared once more. Below, both bars on one linear scale: the direct plus single rungs reach 4,243,456 bytes; the file is 5 MB, which is 5,242,880 bytes — 999,424 bytes beyond the single rung, served by the double rung; the triple never stirs." ${font}>
  <text x="380" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="700">the 5-MB witness — pricing the ladder’s rungs in bytes</text>
  <text x="380" y="42" text-anchor="middle" fill="#65a30d" font-size="11">4-KB blocks · 4-byte pointers · 4,096 ÷ 4 = 1,024 pointers per block</text>
  ${rung(70, 'the 12 direct', 'adds 12 × 4,096 = 49,152 B (48 KB)', 'cumulative 49,152 B', false)}
  ${rung(96, 'the single-indirect', 'adds 1,024 × 4,096 = 4,194,304 B (4 MB)', 'cumulative 4,243,456 B', true)}
  ${rung(122, 'the double-indirect', 'adds 1,024 × 1,024 × 4,096 B (4 GB)', 'cumulative 4,299,210,752 B', false)}
  ${rung(148, 'the triple-indirect', 'adds squared once more (4 TB)', '— beyond this file’s needs', false)}
  <rect x="12" y="172" width="736" height="218" rx="10" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>
  <text x="380" y="194" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="700">the 5-MB file against the ladder — linear bars, one byte scale</text>
  <rect x="175" y="206" width="446" height="26" rx="3" fill="#ea580c"/>
  <text x="398" y="223" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">direct + single rungs: 4,243,456 B</text>
  <rect x="175" y="252" width="551" height="26" rx="3" fill="#16a34a"/>
  <text x="450" y="269" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">the file: 5 MB = 5,242,880 B</text>
  <line x1="621" y1="282" x2="621" y2="292" stroke="#ea580c" stroke-width="1.5"/>
  <line x1="621" y1="290" x2="726" y2="290" stroke="#ea580c" stroke-width="1.5"/>
  <line x1="726" y1="282" x2="726" y2="292" stroke="#ea580c" stroke-width="1.5"/>
  <text x="673" y="310" text-anchor="middle" fill="#ea580c" font-size="9.5" font-weight="700">999,424 B beyond</text>
  <text x="673" y="324" text-anchor="middle" fill="#ea580c" font-size="9.5" font-weight="700">the single rung</text>
  <rect x="24" y="344" width="712" height="32" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="1.2"/>
  <text x="380" y="364" text-anchor="middle" fill="#166534" font-size="11" font-weight="700">the 5-MB file touches direct + single + DOUBLE — the triple never stirs</text>
  <text x="380" y="412" text-anchor="middle" fill="#0f766e" font-size="10.5">the ladder reads 48 KB + 4 MB + 4 GB — most files never leave the direct rung: the design prices the common case</text>
</svg>`
}

// Solution figure — the fresh bitmap walk: the 16-block map against
// three arrivals (the 3-block fit, the 4-block fit, the 5-block refusal).
function os7RFreshBitmapSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const free = (k: number): boolean => k <= 3 || (k >= 7 && k <= 8) || (k >= 11 && k <= 13)
  const panel = (py: number, header: string, stamp: string, stampColor: string, placed: number[], note: string): string => {
    let s = `<rect x="12" y="${py}" width="776" height="118" rx="10" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>`
    s += `<text x="24" y="${py + 22}" fill="#166534" font-size="11.5" font-weight="700">${header}</text>`
    s += `<text x="764" y="${py + 22}" text-anchor="end" fill="${stampColor}" font-size="11" font-weight="700">${stamp}</text>`
    for (let k = 0; k < 16; k++) {
      const x = 24 + 36 * k
      const isPlaced = placed.includes(k)
      if (isPlaced) {
        s += `<rect x="${x}" y="${py + 34}" width="34" height="32" rx="3" fill="#ea580c" stroke="#ea580c" stroke-width="1.5"/>`
        s += `<text x="${x + 17}" y="${py + 55}" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">${k}</text>`
      } else if (free(k)) {
        s += `<rect x="${x}" y="${py + 34}" width="34" height="32" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="1.2"/>`
        s += `<text x="${x + 17}" y="${py + 55}" text-anchor="middle" fill="#166534" font-size="11">${k}</text>`
      } else {
        s += `<rect x="${x}" y="${py + 34}" width="34" height="32" rx="3" fill="none" stroke="#0d9488" stroke-width="1"/>`
        s += `<text x="${x + 17}" y="${py + 55}" text-anchor="middle" fill="#0d9488" font-size="11">${k}</text>`
      }
    }
    s += `<text x="24" y="${py + 104}" fill="#65a30d" font-size="10">${note}</text>`
    return s
  }
  const bracket = (py: number, x1: number, x2: number, label: string, cx: number): string =>
    `<line x1="${x1}" y1="${py + 74}" x2="${x1}" y2="${py + 82}" stroke="#d97706" stroke-width="1.2"/>` +
    `<line x1="${x1}" y1="${py + 80}" x2="${x2}" y2="${py + 80}" stroke="#d97706" stroke-width="1.2"/>` +
    `<line x1="${x2}" y1="${py + 74}" x2="${x2}" y2="${py + 82}" stroke="#d97706" stroke-width="1.2"/>` +
    `<text x="${cx}" y="${py + 94}" text-anchor="middle" fill="#d97706" font-size="9.5" font-weight="700">${label}</text>`
  return `<svg viewBox="0 0 800 470" role="img" aria-label="The free-map walk: the 16-block bitmap with 9 free blocks in runs 0-3, 7-8 and 11-13, against three arrivals. Arrival 1, a 3-block file: first fit scans from block 0 and lands at 0, 1 and 2, with 11, 12, 13 the engine’s alternative. Arrival 2, a 4-block file: the run 0-3 is the only run of four, so the file fits at 0, 1, 2 and 3. Arrival 3, a 5-block file: refused — the brackets mark the runs of 4, 2 and 3, the longest is 4, and 9 free blocks cannot host a run of five: fragmentation at the free-map level." ${font}>
  <text x="400" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="700">the free-map walk — three arrivals against the 16-block bitmap</text>
  <text x="400" y="42" text-anchor="middle" fill="#65a30d" font-size="11">16 blocks · 9 free · the runs 0-3 (4), 7-8 (2), 11-13 (3) — free cells amber-panelled, used cells teal-outlined, placements orange</text>
  ${panel(64, 'arrival 1 — a 3-block file, first fit', 'fits at 0, 1, 2', '#ea580c', [0, 1, 2], 'first fit scans from block 0 and lands at 0, 1, 2 — the engine’s alternative: 11, 12, 13, the only other 3-run')}
  ${panel(192, 'arrival 2 — a 4-block file', 'fits at 0, 1, 2, 3', '#ea580c', [0, 1, 2, 3], 'the run 0-3 is the only run of four free — the 4-block file lands there and nowhere else')}
  ${panel(320, 'arrival 3 — a 5-block file', 'REFUSED', '#dc2626', [], '9 free blocks — and no run of five: the longest run is 4 · fragmentation at the free-map level, 6.1’s disease one level down')}
  ${bracket(320, 24, 166, 'run of 4', 95)}
  ${bracket(320, 276, 346, '2', 311)}
  ${bracket(320, 420, 526, 'run of 3', 473)}
  <text x="400" y="462" text-anchor="middle" fill="#0f766e" font-size="10.5">the three arrivals against the same fresh bitmap — the third meets 6.1’s disease at the free-map level</text>
</svg>`
}

// Solution figure — the four scheduler walks on one queue: the service
// order as chips, the leg under every hop, the totals at the right.
function os7RSchedulerSpreadSvg(): string {
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`
  const lane = (
    y: number,
    name: string,
    sub: string,
    stops: string[],
    legs: string[],
    total: string,
    wrap: boolean,
  ): string => {
    let s = `<text x="20" y="${y + 30}" fill="#166534" font-size="12" font-weight="700">${name}</text>`
    s += `<text x="20" y="${y + 46}" fill="#65a30d" font-size="9.5">${sub}</text>`
    s += `<rect x="132" y="${y + 18}" width="46" height="28" rx="6" fill="#0d9488"/>`
    s += `<text x="155" y="${y + 37}" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">40</text>`
    s += `<text x="203" y="${y + 37}" text-anchor="middle" fill="#d97706" font-size="10" font-weight="700">→</text>`
    s += `<text x="203" y="${y + 58}" text-anchor="middle" fill="#0f766e" font-size="9.5">${legs[0]}</text>`
    for (let i = 0; i < stops.length; i++) {
      const x = 228 + 76 * i
      s += wrap && stops[i] === '0 · wrap'
        ? `<rect x="${x}" y="${y + 18}" width="52" height="28" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4,3"/>`
        : `<rect x="${x}" y="${y + 18}" width="52" height="28" rx="6" fill="#fef3c7" stroke="#16a34a" stroke-width="1.2"/>`
      s += `<text x="${x + 26}" y="${y + 37}" text-anchor="middle" fill="#166534" font-size="${wrap && stops[i] === '0 · wrap' ? 9.5 : 11}" font-weight="700">${stops[i]}</text>`
      if (i < stops.length - 1) {
        const gx = 292 + 76 * i
        s += `<text x="${gx}" y="${y + 37}" text-anchor="middle" fill="#d97706" font-size="10" font-weight="700">→</text>`
        s += `<text x="${gx}" y="${y + 58}" text-anchor="middle" fill="#0f766e" font-size="9.5">${legs[i + 1]}</text>`
      }
    }
    s += `<text x="834" y="${y + 37}" text-anchor="end" fill="#ea580c" font-size="17" font-weight="700">${total}</text>`
    s += `<text x="834" y="${y + 53}" text-anchor="end" fill="#65a30d" font-size="9">cylinders</text>`
    return s
  }
  return `<svg viewBox="0 0 850 522" role="img" aria-label="The four scheduler walks on one queue: head at 40, requests 12, 78, 9, 90, 34, 58. FCFS services the arrival order 12, 78, 9, 90, 34, 58 with legs 28, 66, 69, 81, 56 and 24, total 324 cylinders. SSTF services the greedy order 34, 12, 9, 58, 78, 90 with legs 6, 22, 3, 49, 20 and 12, total 112. SCAN sweeps up through 58, 78 to 90 with legs 18, 20 and 12, then down through 34, 12, 9 with legs 56, 22 and 3, total 131. C-SCAN serves one way only — 58, 78, 90, then the uncharged wrap to 0, then 9, 12, 34 — with charged legs 18, 20, 12, 9, 3 and 22, total 84." ${font}>
  <text x="425" y="22" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="700">one queue, four policies — the walks and the totals</text>
  <text x="425" y="42" text-anchor="middle" fill="#65a30d" font-size="11">head at 40 · requests 12, 78, 9, 90, 34, 58 · the leg under every hop, the totals at the right</text>
  ${lane(76, 'FCFS', 'the arrival order', ['12', '78', '9', '90', '34', '58'], ['28', '66', '69', '81', '56', '24'], '324', false)}
  ${lane(186, 'SSTF', 'closest-first greed', ['34', '12', '9', '58', '78', '90'], ['6', '22', '3', '49', '20', '12'], '112', false)}
  ${lane(296, 'SCAN', 'the elevator', ['58', '78', '90', '34', '12', '9'], ['18', '20', '12', '56', '22', '3'], '131', false)}
  ${lane(406, 'C-SCAN', 'one way, wrap free', ['58', '78', '90', '0 · wrap', '9', '12', '34'], ['18', '20', '12', 'free', '9', '3', '22'], '84', true)}
  <text x="425" y="506" text-anchor="middle" fill="#0f766e" font-size="10.5">the spread prices the policies — SSTF 112, SCAN 131, FCFS 324; C-SCAN 84 with the wrap uncharged</text>
</svg>`
}

export const blocks7Rc: Block[] = [
  { kind: 'heading', text: 'The Self-Test Ladder and the Doorstep to Chapter 8' },
  {
    kind: 'para',
    text: 'Take the ladder cold, and take it seriously: this is the unit’s only honest instrument. The bar is set by rung — the four recall questions are owned verbatim or not at all; the four combine questions are walked with every number named, no waving at the middle of a computation; and at least one synthesize question is defended in full sentences, with the refused alternative priced. Each question below carries its rung and its seat, so a failure is not a grade — it is an address, naming exactly the lesson to return to. Write your answers down before you read a single key; the worked example and the honest-keys table come only after the ladder.',
  },
  {
    kind: 'figure',
    caption:
      'The self-test ledger: ten questions on three rungs — four L1 recall, four L2 cold walks, two L3 defenses — each tagged to its seat, with the bar on the right (verbatim, cold walk, defended) and the answers’ census priced along the bottom: 48 KB + 4 MB + 4 GB, the 9-free bitmap with its 5-block refusal, the four totals 324 / 112 / 131 / 84, and the replay with tx1 and tx2 applied and tx3 ignored.',
    svg: os7RSelfTestLedgerSvg(),
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      '[L1 · seat 7.1] The attribute census and the name-inode split — which single fact lives in the directory, what is the metadata key, and what exactly does a rename edit?',
      '[L1 · seat 7.2] The three methods priced from nothing — contiguous, linked, indexed: each deal, each bill — then the FAT echo and what it changes.',
      '[L1 · seat 7.3] The write-path census — where a write lands first, what marks the page, the two policies with their prices, and the read’s behaviour on a hit.',
      '[L1 · seat 7.4] The journaling three-step — the intent, the commit record, the checkpoint — and the two modes’ trade, with the flush honesty.',
      '[L2 · seat 7.1] Compute the reach: which rungs does a 5-MB file touch? Price the boundary in bytes, and say which rung the file never stirs.',
      '[L2 · seat 7.2] Walk the bitmap — the 3-block arrival, the 4-block arrival, the 5-block refusal, and the engine’s alternative for the first.',
      '[L2 · seat 7.3] Price the queue cold — head 40, requests 12, 78, 9, 90, 34, 58: all four totals, with the SSTF order named and the classic slips dodged.',
      '[L2 · seat 7.4] The replay — the applied list operation by operation, tx3’s fate, and the idempotence proof on the second run.',
      '[L3 · seats 7.1 + 7.2] Design for a measured census — ten thousand files of about 2 KB and nightly 500-MB giants: pointer design, allocation method, directory structure — each choice defended on the numbers.',
      '[L3 · seats 7.3 + 7.4] The durability pipeline — write policy, journal mode, flush placement — priced, and the unit’s most load-bearing trade defended with the flip condition.',
    ],
  },
  {
    kind: 'para',
    text: 'Three of the ten are worked end to end below — one per rung — because a ladder is best demonstrated by climbing it in front of you. Question 1 shows what verbatim ownership sounds like; question 7 shows a cold walk with the classic slips named and dodged; question 10 shows a defense that prices the refused alternative. The remaining seven keys are tabled afterwards, each as a checkable fact rather than a nudge.',
  },
  {
    kind: 'example',
    title: 'Illustration 6. The self-test worked — one question per rung.',
    steps: [
      'Take question 1 at the recall rung: the attribute census reads name, identifier, type, location, size, protection, owner, time and date — and the honest note files the identifier, the inode number, as the metadata key, with the name as just a directory entry pointing at it. The split follows in one line: the NAME lives in the directory, EVERYTHING ELSE lives in the inode — so a rename deletes one entry and adds another, and the inode keeps its number, its link count and its timestamps. That is verbatim: every fact named, not paraphrased and not merely recognised.',
      'So check what the recall bar sounds like: it is the difference between reciting the eight attributes in order and nodding at a list that looks right — only the first survives a blank page.',
      'Now question 7 at the combine rung: FCFS walks the arrival order for 28 + 66 + 69 + 81 + 56 + 24 = 324; SSTF serves 34, 12, 9, 58, 78, 90 for 6 + 22 + 3 + 49 + 20 + 12 = 112; SCAN sweeps up 50 cylinders to 90 and down 81 more for 131; C-SCAN serves upward only — 50 up, the wrap uncharged, 34 up — for 84.',
      'Check the classic slips on this rung, because the distractors are built from them: dropping FCFS’s final leg gives 300; charging C-SCAN’s wrap gives 174; and swapping SSTF’s 112 with SCAN’s 131 mistakes the greed for the elevator. A cold walk names every leg — that is the bar.',
      'Now question 10 at the synthesize rung: the durability pipeline defended — write-back for speed, the write-ahead journal for honesty, the flush placed after the commit record and before the reported success, because the flash translation layer reorders internally and the flush is the only barrier it honours. The crash window is not refunded — it is made repayable. The flip condition: a workload that cannot lose even an unflushed page takes full-data journaling and pays the throughput price.',
      'Hence the three rungs share one standard — recited, walked, defended — and the seven keys below are graded the same way.',
    ],
    answer:
      'The rungs in miniature — the census recited, the four totals walked, the pipeline defended with the flip priced — and the same bar applies to the seven keys below.',
  },
  {
    kind: 'table',
    caption: 'The honest keys for the seven questions not worked above.',
    head: ['Question', 'The honest key'],
    rows: [
      [
        '2 · the methods and the FAT',
        'Contiguous: arithmetic random access, but the run must exist and the size is guessed. Linked: any free block serves, but random access walks the chain and the pointer eats payload. Indexed: arithmetic on the index, but the small-file tax and the chaining for giants. The FAT: the chain pulled into one in-memory table — the walk goes through cache; the MS-DOS and USB-stick heritage.',
      ],
      [
        '3 · the write-path census',
        'The write lands in the page cache, marked dirty; write-through pushes each write through to disk — safe, slow; write-back flushes lazily in batches — fast, and the window opens; reads are served from the cache on hits; read-ahead prefetches the anticipated pages.',
      ],
      [
        '4 · the three-step and the modes',
        'Write the intent, write the COMMIT record, later CHECKPOINT the real structures and free the log. The metadata journal (ext4’s default) orders the data writes; the full-data journal (ext3’s original mode) journals both at a throughput price. The redo is idempotent because it re-applies assignments, not increments.',
      ],
      [
        '5 · the reach computed',
        '4,096 ÷ 4 = 1,024 pointers per block; the direct rung reaches 49,152 B; the single adds 4,194,304 B for 4,243,456 B cumulative; the 5-MB file is 5,242,880 B — 999,424 B past the single rung — so the rungs touched are direct, single and DOUBLE, and the triple never stirs.',
      ],
      [
        '6 · the bitmap walked',
        'Runs of 4, 2 and 3 (0-3, 7-8, 11-13); the 3-block file first-fits at 0, 1, 2 — the engine’s alternative 11, 12, 13; the 4-block fits at 0-3; the 5-block is refused: the longest run is 4, though 9 blocks are free — fragmentation at the free-map level.',
      ],
      [
        '8 · the replay walked',
        'Applied: (1, inode size 4100), (1, block 25 = data A), (2, free-map clear), (2, block 26 = data B); tx3 ignored — no commit record, its two operations never promised; the second run re-assigns the same values, so twice lands exactly as once: idempotent.',
      ],
      [
        '9 · the design census',
        'The 12 direct pointers serve the 2-KB files in one metadata read (the 48-KB cover); indexed placement with clustered runs serves the giants — the double rung is the deepest a 500-MB file climbs; a hash directory with the dentry cache answers 10,000 names at O(1); the bitmap manages the free map; the FAT is rejected because random access walks the chain.',
      ],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Grade against the keys, not against familiarity',
    text: 'The temptation after a review is to grade yourself on recognition — the keys look familiar, so the unit feels owned. Recognition is not recall. Close the lesson, write the ladder from nothing, walk all four policies on a blank page, and only then compare. The keys are honest only if the comparison happens after the writing, never before.',
  },
  {
    kind: 'para',
    text: 'The doorstep itself is a contract coming due. This unit priced the file system on a teaching machine — our own inode ladder, our own bitmap, our own queue and journal. Chapter 8, the Linux Practice Pole, walks the same ground in production dress: the real ext4, where the metadata journal we met as a mode is the shipping default, where the contiguous idea returns as extents, where the directories, the caches and the free map arrive with names, source files and consequences — and where procfs and sysctl expose the very knobs this unit explained from first principles. When you open chapter 8, its first moves should feel like recognising furniture you already own: you know why the journal is there, what the flush is promising, and what each of these numbers is for.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The file-system register — GATE CSE and the UGC NET',
    text: 'This unit’s arithmetic is repeat marks on both lines, and the questions return with fresh numbers each year. The reach ladder: compute the rung a given file size touches — our witness, 5 MB on the double rung, priced 4,243,456 against 5,242,880. The allocation trades: pick the method for a described workload and name its bill — the contiguous fragmentation clause, the small-file index tax. The disk-scheduling arithmetic: walk a queue under a named policy and total the movement — our census, 324 / 112 / 131 / 84 on head 40. The journaling walk: which transactions replay, which are ignored, and why the redo is safe to repeat. All numerical, all one line each, all wrong in specific predictable ways. The register in one sentence: the numbers, produced cold.',
  },
  {
    kind: 'para',
    text: 'The unit is complete. The store chapter 6 promised has been opened: its contents were named and keyed (7.1), placed and priced (7.2), walked and scheduled (7.3), and made to survive the crash (7.4). Four seats, one chain, three bloodlines, four honest trades, ten questions, one drill week. Chapter 8 is waiting at the door with the practice pole in its hands.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Blocks are 4 KB and pointers are 4 bytes, so one indirect block holds 1,024 pointers. Which rungs of the inode ladder must a 5-MB file touch?',
        options: [
          'The 12 direct pointers cover 48 KB and the single-indirect rung lifts the cumulative reach to 4,243,456 bytes — short of the 5,242,880-byte file — so the double-indirect rung is touched: direct, single and double, and the triple is not.',
          'The 12 direct pointers alone — 48 KB is the design’s answer, and 5 MB of payload is an abuse of it.',
          'The direct and single-indirect rungs only — 48 KB + 4 MB rounds up past 5 MB, so the double rung is never reached.',
          'All four rungs — a file measured in megabytes necessarily climbs the whole ladder to the triple-indirect rung.',
          'The single- and double-indirect rungs only — the direct pointers are bypassed once a file outgrows 48 KB.',
        ],
        answer: 0,
        explain:
          'Option 0 is the census, priced: 12 × 4,096 = 49,152 bytes, and the single rung adds 1,024 × 4,096 = 4,194,304 more, so direct plus single reach 4,243,456 — while 5 MB is 5 × 1,048,576 = 5,242,880, overrunning that by 999,424 bytes: the double rung serves the overshoot, and the triple never stirs. Option 1 forgets the arithmetic — 48 KB is 49,152 bytes against a 5,242,880-byte file, more than a hundred times short. Option 2 is the rounding lie: 48 KB + 4 MB is 4,243,456 bytes, not 5 MB and more — the sum falls about a megabyte short, and rounding may not close it. Option 3 over-climbs: the double rung alone reaches 4 GB, hundreds of times the file — the triple rung is for terabytes. Option 4 invents a bypass: the direct pointers always serve the first 48 KB of every file, because the rungs are cumulative, never skipped.',
      },
      {
        q: 'The free-space bitmap holds 16 blocks with 9 free, in runs 0-3, 7-8 and 11-13. Which line is the engine-verified walk?',
        options: [
          'A 3-block file first-fits at 0-2; a 4-block file must then take 7-8 and spill into a neighbour; a 5-block file fits at 0-3.',
          'A 3-block file first-fits at 7-8 and grows into 9; a 4-block file fits at 11-13; a 5-block file fits at 0-3.',
          'A 3-block file first-fits at 0, 1, 2 (the engine’s alternative: 11, 12, 13); a 4-block file fits at 0-3; a 5-block file is refused — the longest run is 4.',
          'A 3-block file first-fits at 11-13, the only run exactly three long; a 4-block file is refused because the bitmap requires exact fits.',
          'A 5-block file borrows block 4 from a neighbour to extend the run 0-3; the 3-block and 4-block files fit at 0-2 and 0-3 respectively.',
        ],
        answer: 2,
        explain:
          'Option 2 is the walk: first fit scans from block 0, and the first run of three or more is 0-3 — so the 3-block file lands at 0, 1, 2, with 11, 12, 13 the engine’s named alternative; the 4-block file fits at 0-3, the only run of four; and the 5-block file is refused everywhere, because the longest free run is 4. Option 0 lets the 4-block file spill into a neighbour — the bitmap records free blocks, and used blocks cannot be annexed; the refusal is the honest answer, not the spill. Option 1 grows the run 7-8 into block 9, which is used, and then hands the 5-block file a run that does not exist. Option 3 invents an exactness rule — first fit takes the FIRST run that fits, never the exact-length run, and the 4-block fit at 0-3 proves no exactness is required. Option 4 is the fragmentation fantasy: borrowing used blocks is precisely what the free map forbids — 9 free blocks and no run of five is the whole lesson.',
      },
      {
        q: 'The disk head rests at cylinder 40 when requests arrive in the order 12, 78, 9, 90, 34, 58. Which line gives the engine’s four totals?',
        options: [
          'FCFS 324 · SSTF 131 · SCAN 112 · C-SCAN 84.',
          'FCFS 300 · SSTF 112 · SCAN 131 · C-SCAN 84.',
          'FCFS 324 · SSTF 112 · SCAN 174 · C-SCAN 131.',
          'FCFS 324 · SSTF 112 · SCAN 131 · C-SCAN 84 — the spread runs SSTF, then SCAN, then FCFS, with C-SCAN’s one-way sweep cheapest here.',
          'FCFS 324 · SSTF 112 · SCAN 131 · C-SCAN 174 — the wrap must be charged.',
        ],
        answer: 3,
        explain:
          'Option 3 is the census: FCFS walks the arrival order for 28 + 66 + 69 + 81 + 56 + 24 = 324; SSTF’s greed serves 34, 12, 9, 58, 78, 90 for 6 + 22 + 3 + 49 + 20 + 12 = 112; SCAN sweeps up 50 cylinders to 90 and down 81 more for 131; C-SCAN serves upward only — 50 up, the wrap uncharged, 34 up — for 84. Option 0 swaps the middle pair: the elevator’s 131 belongs to SCAN and the greed’s 112 to SSTF. Option 1 is the dropped-leg slip on FCFS: 28 + 66 + 69 + 81 + 56 is 300, and the final 34-to-58 hop of 24 cylinders is a leg like any other. Option 2 charges SCAN with a wrap it never makes — SCAN reverses at 90 and serves downward, both sweeps charged, total 131 — and hands C-SCAN SCAN’s number. Option 4 is the wrap-charging slip: C-SCAN’s empty return from 90 to 0 is deliberately uncharged travel — charge it, and 50 + 90 + 34 = 174 is a number the convention refuses to book.',
      },
      {
        q: 'The write-ahead log holds tx1 (inode size 4100, block 25 = data A) and tx2 (free-map clear, block 26 = data B), both committed; tx3 (inode size 4600, block 30 = data C) has no commit record. The crash lands after tx2’s commit. What does the reboot replay do?',
        options: [
          'It re-applies all three transactions — an uncommitted transaction is applied provisionally and rolled back later if a pass objects.',
          'It re-applies tx1 and tx2 — the size 4100 and block 25, then the free-map clear and block 26 — and ignores tx3’s two operations entirely: no commit record means never promised. Running the replay twice lands the same state.',
          'It re-applies tx1 only and defers tx2 to fsck — the replay stops at the newest structure-consistent transaction.',
          'It ignores all three and defers everything to fsck’s whole-disk walk — the journal only records, it never replays.',
          'It re-applies tx1, tx2 and tx3’s metadata but not tx3’s data block — half a transaction is better than none.',
        ],
        answer: 1,
        explain:
          'Option 1 is the replay: the commit record is the promise, so tx1 and tx2 are re-applied as assignments — the size becomes 4100, block 25 becomes data A, the map bit clears, block 26 becomes data B — while tx3, lacking a commit record, is ignored outright; and because the operations are assignments rather than increments, the second run lands exactly where the first did: idempotent. Option 0 breaks the all-or-nothing discipline: applying an uncommitted transaction is precisely the corruption the commit record exists to prevent — the log never promises what the flag has not marked. Option 2 invents a stop the design does not make: tx2 is committed, and committed transactions replay unconditionally — that is the point of writing the intent down. Option 3 reverses the history: the journal was built to replace fsck’s whole-disk minutes with one pass over a short log — a journal that never replays is a diary, not a recovery mechanism. Option 4 splits a transaction the discipline keeps whole — either the commit record promises both of tx3’s operations or neither; half-applying metadata without data is exactly the crash-window corruption 7.4 was built to prevent.',
      },
      {
        q: 'The unit’s three bloodlines. Which filing of the facts is honest?',
        options: [
          'METADATA owns the bitmap; LAYOUT owns the inode’s pointers; DURABILITY owns the directory hash.',
          'METADATA owns the page cache; LAYOUT owns the journal; DURABILITY owns the FAT.',
          'METADATA ends at the DAG and LAYOUT ends at the bitmap, but DURABILITY begins only at 7.4’s journal — the write path is layout work.',
          'METADATA owns the pointer ladder; LAYOUT owns the three methods; DURABILITY owns only the flush barrier.',
          'METADATA runs attributes → the inode → directories → the DAG; LAYOUT runs contiguous → linked → indexed → the FAT → the bitmap; DURABILITY runs write-through against write-back → the crash window → fsck → the journal → the flush.',
        ],
        answer: 4,
        explain:
          'Option 4 is the map: METADATA carries the facts and their keys — the census, the split, the directory and its DAG; LAYOUT carries placement — the methods, the FAT’s consolidated chain, the bitmap, reached from the inode’s own pointer ladder; DURABILITY carries survival, and it begins before the journal — at 7.3’s write-through-against-write-back fork, through the crash window, past fsck, into the journal and the flush. Option 0 scrambles the lines: the bitmap is the layout line’s free map, the inode’s pointers are the layout line’s map of the file’s blocks, and the directory hash is metadata’s structure. Option 1 misfiles three of the unit’s central structures: the page cache is the write path’s intercept, the journal is durability’s cure, and the FAT is the layout line’s cached chain. Option 2 gets two line-endings right and then amputates durability’s first two stations — write-through and write-back ARE durability’s fork, and the crash window they open is why 7.4 exists. Option 3 files the pointer ladder under metadata — but the ladder is the file’s own map of its blocks, placement by definition — and shrinks durability to the flush alone, forgetting the window, fsck and the journal.',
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
            q: 'Recite the name-inode split cold: which single fact lives in the directory, where does everything else live, and what exactly does a rename edit? Then walk the hard-link census to the data’s death.',
            solution: [
              'Take the split as a pair of residences: the NAME lives in the directory — one row of a table mapping names to inode numbers — and EVERYTHING ELSE lives in the inode: the type, the size, the timestamps, the protection, the block pointers.',
              'So read the identifier honestly: the inode number is the metadata key, and the name is just a directory entry pointing at it — the inode never knows its own name.',
              'Now price the rename: it deletes the old directory entry and adds the new one — same inode number, same link count, same timestamps — the cheapest possible metadata operation.',
              'Check the hard link: a second directory entry pointing at the SAME inode sends the link count from 1 to 2; deleting one entry decrements the count.',
              'Hence the data’s death has two conditions, both required: the count reaches zero AND no process holds the file open — while the symbolic link, a separate small file whose CONTENT is a path, simply dangles when its target dies.',
            ],
            answer:
              'The name lives in the directory, everything else in the inode; a rename edits one directory entry; a hard link raises the link count 1 → 2, and the data dies only at count zero with no process holding the file open — a symlink dangles instead.',
          },
          {
            q: 'Price the three allocation methods from nothing — contiguous, linked, indexed — each deal beside its bill. Then name the FAT echo and say exactly what it changes about the linked method.',
            solution: [
              'Take contiguous first: the file occupies one run — random access is arithmetic, file block i at start + i, nothing on the disk consulted — and sequential order equals store order, so the arm barely moves.',
              'So its bill: the run must EXIST — external fragmentation, 6.1’s disease back for files — and the size must be guessed at creation, because files cannot grow gracefully into their neighbours.',
              'Now linked: a block pointer rides in every block, any free block serves, and growth is one link on the tail — but random access walks the chain, the pointer eats payload, and one lost pointer orphans everything after it.',
              'Check indexed: one pointer array in a single index block makes random access arithmetic again — but small files pay a whole index block, and large files must chain or ladder the index, the multi-level echo of 6.2’s page tables.',
              'Hence the FAT echo: the linked method with the pointers pulled OUT of the data blocks into one in-memory table — the chain still walks, but through the cached table rather than the disk; the MS-DOS and USB-stick heritage, named.',
            ],
            answer:
              'Contiguous: arithmetic access, but the run must exist and the size is guessed. Linked: any block serves, but access walks and the pointer taxes. Indexed: arithmetic on the index, but the small-file tax and the chaining. The FAT pulls the chain into one cached table.',
          },
          {
            q: 'Recite the write-path census: where a write lands first, what marks the page, the two pushing policies with their prices, and what a read does on a hit. Close with the scheduling census’s two honest admissions.',
            solution: [
              'Take the landing: a write lands in the PAGE CACHE first, and the page is marked dirty — changed in memory, owed to the disk.',
              'So the two policies: write-through pushes through to the disk at each write — safe, slow, every write pays the chasm; write-back flushes lazily in batches — fast, and the durability question that 7.4’s journal answers.',
              'Now the read side: reads are served from the cache on hits — a hit never crosses — and the read-ahead prefetch is the anticipatory crossing.',
              'Check the admissions: SSTF’s closest-first greed can starve far requests, because a sustained stream of near arrivals keeps beating them; and on an SSD there is no seek arm at all, so the scheduling discipline degenerates toward simple FCFS with merging.',
              'Hence the census in one line: cache first, dirty marks, push or wait, hits never cross — and order matters only where an arm exists.',
            ],
            answer:
              'The page cache first, the page dirty; write-through pays the chasm per write, write-back batches and opens the crash window; hits never cross; SSTF can starve, and the SSD has no arm.',
          },
          {
            q: 'Recite the journaling three-step discipline, prove in one sentence why the replay is idempotent, and name the two journal modes with their trade.',
            solution: [
              'Take the discipline in order: write the intent — the transaction — to the log BEFORE the disk structures are touched; write the COMMIT record, the moment the transaction becomes a promise; later CHECKPOINT the real structures and free the log space.',
              'So the replay on our census: tx1 (inode size 4100, block 25 = data A) and tx2 (free-map clear, block 26 = data B) are both committed and re-applied; tx3 (inode size 4600, block 30 = data C) has no commit record and is ignored — its two operations were never promised.',
              'Now the idempotence in one sentence: the redo re-applies assignments, not increments — setting the size to 4100 twice lands the same state as setting it once — so running the replay twice lands exactly where running it once did.',
              'Check the modes: the metadata journal (ext4’s default) journals only the metadata and orders the data writes — throughput holds, the window narrows; the full-data journal (ext3’s original mode) journals both — safer, and the throughput pays.',
              'Hence the discipline’s point: the log is short, the promise is small, and recovery is one pass instead of fsck’s whole-disk minutes.',
            ],
            answer:
              'Intent, commit record, checkpoint; the replay re-applies committed assignments and ignores the uncommitted — twice lands as once; metadata-only keeps throughput, full-data buys safety.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Blocks are 4 KB and pointers are 4 bytes. Compute the pointers per block, then the cumulative reach in bytes after the direct rung and after the single-indirect rung — and place a 5-MB file on the ladder: which rungs are touched?',
            solution: [
              'Take the pointer census: a 4-KB block holds 4,096 ÷ 4 = 1,024 pointers.',
              'So the direct rung: 12 × 4,096 = 49,152 bytes — the census’s 48 KB — with ONE metadata read.',
              'Now the single-indirect rung: it adds 1,024 × 4,096 = 4,194,304 bytes, so the cumulative reach is 49,152 + 4,194,304 = 4,243,456 bytes.',
              'Now the file: 5 MB = 5 × 1,048,576 = 5,242,880 bytes.',
              'Check the comparison: 5,242,880 is greater than 4,243,456 — the direct and single rungs together fall 999,424 bytes short — so the file touches the double-indirect rung, whose 1,024 × 1,024 pointers reach 4 GB more.',
              'Hence the rungs touched are direct, single and DOUBLE — the census’s 5-MB witness — and the triple-indirect rung never stirs.',
            ],
            answer:
              '1,024 pointers per block; 49,152 B direct; 4,243,456 B after the single rung; the 5-MB file (5,242,880 B) overruns it by 999,424 B — direct, single and double rungs, the triple untouched.',
            figures: [
              {
                caption:
                  'The 5-MB reach witness: the four rungs priced in bytes (49,152; 4,243,456 cumulative after the single rung; 4,299,210,752 after the double), then the linear comparison — the file’s 5,242,880 bytes overrun the single rung’s reach by 999,424 bytes, and the double rung serves the overshoot.',
                svg: os7RReachWitnessSvg(),
              },
            ],
          },
          {
            q: 'The 16-block free-space bitmap holds 9 free blocks in runs 0-3, 7-8 and 11-13. Walk three arrivals against the fresh bitmap: a 3-block file under first fit, a 4-block file, and a 5-block file. Give the engine’s alternative for the first, and the refusal’s lesson.',
            solution: [
              'Take the census first: the free runs are 0-3 (four free), 7-8 (two) and 11-13 (three) — 9 free of 16, the rest held by neighbours.',
              'So the 3-block arrival under first fit: the scan starts at block 0, and the first run long enough is 0-3, so the file lands at 0, 1, 2 — leaving block 3 free; the engine’s alternative is 11, 12, 13, the only other run of three.',
              'Now the 4-block arrival: only the run 0-3 has four free, so the file fits at 0, 1, 2, 3 exactly.',
              'Now the 5-block arrival: the longest free run on the map is four — the file cannot fit anywhere contiguously, and is refused.',
              'Check the arithmetic of the refusal: 9 free blocks, and not one run of five — the free total suffices, the contiguity does not.',
              'Hence the lesson: fragmentation at the free-map level, 6.1’s disease one level down; the scattered methods would serve this file, and their walk-and-index prices are the cost of never being refused.',
            ],
            answer:
              '3-block: first fit 0-2 (alternative 11-13); 4-block: 0-3; 5-block: refused — the longest run is 4, though 9 blocks are free.',
            figures: [
              {
                caption:
                  'The free-map walk: the 16-block bitmap with runs 0-3, 7-8 and 11-13 against three arrivals — the 3-block file first-fitting at 0-2, the 4-block file fitting at 0-3, and the 5-block file refused because the longest run is 4.',
                svg: os7RFreshBitmapSvg(),
              },
            ],
          },
          {
            q: 'The disk head rests at cylinder 40 when requests arrive in the order 12, 78, 9, 90, 34, 58. Walk all four policies and compute each total, naming the SSTF service order and the two classic slips.',
            solution: [
              'Take FCFS first — the arrival order, honestly served: 40 to 12 is 28, 12 to 78 is 66, 78 to 9 is 69, 9 to 90 is 81, 90 to 34 is 56, 34 to 58 is 24 — total 324 cylinders.',
              'So SSTF, the closest-first greed: from 40 the nearest is 34 (6), then 12 (22), then 9 (3), then 58 (49), then 78 (20), then 90 (12) — total 112, service order 34, 12, 9, 58, 78, 90.',
              'Now SCAN, the elevator going up: 40 through 58 and 78 to 90 is 50 cylinders, then down through 34, 12 and 9 is 81 more — total 131.',
              'Now C-SCAN, one way only: up from 40 through 58 and 78 to 90 is 50, the wrap from 90 to 0 is uncharged, then up through 9, 12 and 34 is 34 — total 84, the uniform wait bought with an empty return.',
              'Check the two classic slips: dropping FCFS’s final leg gives 300 instead of 324, and charging C-SCAN’s wrap gives 174 instead of 84.',
              'Hence the spread — SSTF 112, SCAN 131, FCFS 324, C-SCAN 84 — with the honesty that greed’s 112 starved 90, which arrived fourth and was served last.',
            ],
            answer:
              'FCFS 324 · SSTF 112 (order 34, 12, 9, 58, 78, 90) · SCAN 131 (50 up, 81 down) · C-SCAN 84 (50 up, wrap free, 34 up); the slips are 300 and 174.',
            figures: [
              {
                caption:
                  'The four walks on one queue: FCFS services the arrival order for 324 cylinders, SSTF the greedy order 34, 12, 9, 58, 78, 90 for 112, SCAN sweeps up to 90 then down for 131, and C-SCAN serves upward with the wrap uncharged for 84 — every leg priced under its hop.',
                svg: os7RSchedulerSpreadSvg(),
              },
            ],
          },
          {
            q: 'Walk the journal replay on our census: the crash lands after tx2’s commit, and tx3 has no commit record. List the applied operations, tx3’s fate, and the proof that a second replay run is safe.',
            solution: [
              'Take the log as written: tx1 — inode size 4100, block 25 = data A — committed; tx2 — free-map clear, block 26 = data B — committed; tx3 — inode size 4600, block 30 = data C — no commit record; the crash lands after tx2’s commit.',
              'So the replay re-applies the committed pair: the applied list is (1, inode size), (1, block 25 = data A), (2, free-map clear), (2, block 26 = data B).',
              'Now tx3’s fate: ignored, entirely — without a commit record its two operations were never promised, and the replay neither applies nor undoes them.',
              'Check the second run: every applied operation is an assignment — the size becomes 4100, block 25 becomes data A, the map bit clears, block 26 becomes data B — and assigning the same values again lands the same state.',
              'Hence the replay is idempotent — twice lands exactly as once — which is what makes automatic recovery on every boot affordable.',
            ],
            answer:
              'Applied: (1, size 4100), (1, block 25 = A), (2, free-map clear), (2, block 26 = B); tx3 ignored — never promised; the second run re-assigns the same values: idempotent.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Design the file store for a measured census: ten thousand files of about 2 KB each, plus nightly giants streaming 500 MB apiece. Choose the pointer design, the allocation method and the directory structure — and defend each choice with the unit’s numbers.',
            solution: [
              'Take the census seriously: 10,000 files at 2 KB each, and a handful of 500-MB giants — two populations with opposite economics.',
              'So the pointer design: the 12 direct pointers reach 48 KB with ONE metadata read, and every 2-KB file sits inside that cover — the small-file honesty prices the common case; the indirect ladder stands by behind them.',
              'Check the giants on the ladder: 500 MB overruns the direct-plus-single reach of 4,243,456 bytes, so the double rung — 4 GB more — is the deepest a 500-MB file climbs, and the triple never stirs.',
              'Now the allocation method: pure contiguous dies twice — the size guess across 10,000 creations, and the free map shattering into runs too short for the giants (the census’s 5-block refusal, scaled up); pure linked walks; so indexed placement with clustered allocation — aim each file’s blocks at runs where the bitmap offers them, keep the index as the truth, and accept the index tax only where the file’s size amortises it.',
              'Check the giants honestly: 500 MB streamed nightly wants the arm still — clustered, run-seeking placement is contiguous in spirit without the creation-time size guess, and the indexed map absorbs whatever the free map can actually grant.',
              'Now the directory: 10,000 names make the linear list’s O(n) lookup the bottleneck of every open; the hash table answers with O(1) and the collision honesty, and the dentry cache rides above it for the hot names.',
              'Hence the defence in one line: the direct pointers buy the common case, the clustered index buys the giants’ throughput, the hash directory buys the names — every choice a pinned trade, taken on the side the workload census pays for.',
            ],
            answer:
              '12 direct pointers plus the ladder (2-KB files: one read; giants to the double rung); indexed placement with clustered runs (never refused, arm-friendly streams); hash directory plus the dentry cache (O(1) opens); the FAT rejected — random access walks the chain.',
          },
          {
            q: 'A transaction writer must survive crashes with every reported commit intact. Choose the write policy, the journal mode, and the placement of the flush — and price each choice against the unit’s numbers.',
            solution: [
              'Take the requirement: a commit, once reported, must survive the crash — the inverse of tx3, which was never reported and was rightly ignored.',
              'So the write policy: write-back — write-through would pay the chasm on every write, and the journal exists precisely to make waiting honest; the crash window is now the journal’s problem, not the caller’s.',
              'Now the journal: write-ahead — the intent first, the commit record second, the checkpoint later; the replay restores committed state in one pass where fsck walked the whole disk for minutes.',
              'Check the mode: the metadata journal (ext4’s default) orders the data writes but journals only the metadata — throughput holds, and the ordering covers the common append; the full-data journal (ext3’s original mode) journals both — take it when the workload cannot lose even an unflushed data page, and pay the throughput price.',
              'Now the flush placement: after the commit record is durable and BEFORE success is reported — because the wear-levelling translation layer reorders internally, the flush command is the only true barrier, and a commit the caller was told about must be past it.',
              'Check the failure honestly: a crash before the flush loses an unreported commit — retryable, honest; a crash after it loses nothing the caller was promised.',
              'Hence the pipeline: write-back for speed, the journal for honesty, the flush for the promise — the unit’s last three trades taken in the order the requirement ranks them.',
            ],
            answer:
              'Write-back + the write-ahead journal + the flush between the commit record and the reported success; metadata mode by default, full-data when every byte must land together; the flush is the only barrier flash honours.',
          },
          {
            q: 'Defend the unit’s most load-bearing trade in full sentences — the deal, the bill, and the flip condition under which you would take the other side. Then name the pole the trade refuses, honestly.',
            solution: [
              'Take the laziness trade as the unit’s most load-bearing: write-back buys microseconds on every write — the page turns dirty and the call returns — and batches the flusher’s crossings so the arm sweeps once for many pages.',
              'So the bill: between the return and the flush, the only copy of the new bytes lives in memory — the crash window — and a crash inside it leaves the data and its metadata disagreeing about what the file even is.',
              'Now the defence’s spine: the window is not a flaw but a priced loan — the journal does not close it, it makes the repayment plan survive interruption; the discipline is intent, commit, checkpoint, and the flush is the barrier the promise stands on.',
              'Check the flip condition: when every reported write must be durable at return — a transaction ledger, say — take write-through or pay the flush per commit, and let the throughput bill arrive on schedule; when writes are cheap and re-derivable — scratch files, rebuildable caches — take the window and never look back.',
              'Hence the refused pole, named honestly: write-through is not wrong, it is a different purchase — safety bought at chasm prices, one crossing per write — and the trade is real because both sides have buyers.',
            ],
            answer:
              'Write-back: microseconds and batched sweeps against the crash window; flip to write-through (or flush-per-commit) when reported writes must be durable at return; the refused pole is safety at chasm prices — a real purchase, differently priced.',
          },
        ],
      },
    ],
  },
]
