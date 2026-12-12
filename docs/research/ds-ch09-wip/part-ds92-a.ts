import type { Block } from '../../../src/data/library/types'

/* Seat 9.2 — “The Craft Census”. Part A: the four builders —
   ds92TraceFamiliesSvg() (the family map: eight chapter cards, each
   naming its trace families with their flagship witnesses, the census
   strip below), ds92WeekPlanSvg() (the four-week revision ladder: four
   banded weeks with family chips and witnesses to name cold, the ladder
   rail on the left), ds92DrillLedgerSvg() (solution — the drill ledger,
   twelve rows, one per trace family, with chapter of origin, flagship
   witness and the move the drill trained) and ds92RegisterSvg()
   (solution — the two registers side by side: the GATE multiple-choice
   face against the university laboratory face, one census spine below)
   — plus the FIRST third of the lesson: the census taker’s question,
   the synthesis law restated for traces, the terms, and the founding
   crafts of chapters 1 to 4 re-censed with their one-step
   re-derivations (B01, first half). */

/* ------------------------------------------------------------------ */
/* THE FAMILY MAP — the craft census’s own plate: eight chapter cards   */
/* in two rows, every family name bold in ink, every witness a shipped  */
/* number. The census strip beneath closes the count: twelve trace      */
/* families, eight chapters of origin, one railway.                    */
/* ------------------------------------------------------------------ */
function ds92TraceFamiliesSvg(): string {
  const W = 1060
  const H = 622
  const cardW = 246
  const cardH = 192
  const gap = 14
  const x0 = (W - 4 * cardW - 3 * gap) / 2

  const cards: { tag: string; title: string; accent: string; lines: { t: string; b?: boolean }[] }[] = [
    {
      tag: 'CH. 1', title: 'THE SEARCH WALK', accent: '#2563eb',
      lines: [
        { t: 'the binary search walk', b: true },
        { t: 'Kiran 47187 at 4 probes ·' },
        { t: 'windows 15 → 7 → 3 → 1' },
        { t: 'the absence proof — 46000’s' },
        { t: 'gap: Indrayani 45905 before' },
        { t: 'Jayant 46546' },
      ],
    },
    {
      tag: 'CH. 2', title: 'THE ARRAY', accent: '#059669',
      lines: [
        { t: 'the address arithmetic', b: true },
        { t: 'berth 37 at base + 144 ·' },
        { t: 'the grid dialects 168 vs 194 —' },
        { t: 'a 26-element disagreement' },
        { t: 'the ripple: 67 shifts to seat' },
        { t: 'one berth mid-coach' },
      ],
    },
    {
      tag: 'CH. 3', title: 'THE LINKED LIST', accent: '#7c3aed',
      lines: [
        { t: 'the pointer walks', b: true },
        { t: 'the reversal M4-M3-M2-M1 —' },
        { t: 'four turns, no coach moves' },
        { t: 'insert at a known node: two' },
        { t: 're-couplings, against 67 shifts' },
        { t: 'access: the walk to C5' },
      ],
    },
    {
      tag: 'CH. 4', title: 'THE DISCIPLINES', accent: '#d97706',
      lines: [
        { t: 'the ring arithmetic', b: true },
        { t: '(7 + 1) mod 8 = 0 · the' },
        { t: 'false-full trap: front 2, rear 1' },
        { t: 'the expression conversions', b: true },
        { t: 'the fares 104 and 64 · the' },
        { t: 'shunting yard' },
      ],
    },
    {
      tag: 'CH. 5', title: 'THE TREES', accent: '#2563eb',
      lines: [
        { t: 'the traversal censuses', b: true },
        { t: 'pre · post · level on the' },
        { t: '12-node zone tree · 11 edges' },
        { t: 'the BST walks', b: true },
        { t: 'the delete: successor 45905' },
        { t: 'the rotations', b: true },
        { t: 'RR 41207 → 43952 → 46546 ·' },
        { t: 'the four cases' },
      ],
    },
    {
      tag: 'CH. 6', title: 'THE HEAP', accent: '#059669',
      lines: [
        { t: 'the heapify traces', b: true },
        { t: 'the build: seven swaps' },
        { t: 'the insert: Kiran 91 rides' },
        { t: '11 → 5 → 2 in two swaps' },
        { t: 'the extract: 96 served · 26' },
        { t: 'promoted · two sift hops' },
      ],
    },
    {
      tag: 'CH. 7', title: 'THE HASH TABLE', accent: '#7c3aed',
      lines: [
        { t: 'the hash censuses', b: true },
        { t: 'the chains: m = 7 · three' },
        { t: 'chains of three · the waste:' },
        { t: '49,752 slots · the rehash' },
        { t: '7 → 31' },
        { t: 'the probe ledgers', b: true },
        { t: '2.0 against 1.53' },
      ],
    },
    {
      tag: 'CH. 8', title: 'THE GRAPH', accent: '#d97706',
      lines: [
        { t: 'the BFS / DFS orders', b: true },
        { t: 'the frontier levels 1 + 3 + 4 = 8' },
        { t: 'the deepest-first dive — the' },
        { t: 'eight-station corridor' },
        { t: 'the union ledger', b: true },
        { t: '6 merges + 1 refused' },
      ],
    },
  ]

  let body = ''
  cards.forEach((c, i) => {
    const col = i % 4
    const row = Math.floor(i / 4)
    const x = x0 + col * (cardW + gap)
    const y = row === 0 ? 62 : 264
    let s =
      '<rect x="' + x + '" y="' + y + '" width="' + cardW + '" height="' + cardH + '" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + cardW + '" height="6" rx="3" fill="' + c.accent + '"/>' +
      '<rect x="' + (x + 12) + '" y="' + (y + 16) + '" width="46" height="20" rx="10" fill="' + c.accent + '"/>' +
      '<text x="' + (x + 35) + '" y="' + (y + 30.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + c.tag + '</text>' +
      '<text x="' + (x + 66) + '" y="' + (y + 30.5) + '" font-size="12.5" font-weight="700" fill="#1e293b">' + c.title + '</text>'
    let ly = y + 52
    let first = true
    for (const ln of c.lines) {
      if (!first && ln.b) ly += 5
      s +=
        '<text x="' + (x + 12) + '" y="' + ly + '" font-size="12"' +
        (ln.b ? ' font-weight="700" fill="#1e293b"' : ' fill="#334155"') + '>' + ln.t + '</text>'
      ly += 16
      first = false
    }
    body += s
  })

  const strip =
    '<rect x="16" y="472" width="1028" height="138" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="496" font-size="13" font-weight="700" fill="#1e293b">THE CENSUS STRIP — twelve trace families · eight chapters of origin · one railway</text>' +
    '<text x="32" y="520" font-size="12" fill="#334155">every number on this plate is a shipped witness — pinned by the engine, drawn by its home chapter’s figures, drilled by its home chapter’s exercises</text>' +
    '<text x="32" y="540" font-size="12" fill="#334155">the census names the family · pins its chapter of origin · names its flagship witness cold · points at the drill that trained the hand</text>' +
    '<text x="32" y="564" font-size="12" font-weight="700" fill="#1e293b">the founding crafts — the binary search walk · the address arithmetic · the pointer walks · the ring arithmetic · the conversions</text>' +
    '<text x="32" y="584" font-size="12" font-weight="700" fill="#1e293b">the branching crafts — the traversals · the BST walks · the rotations · the heapify traces · the hash censuses · the orders · the union ledger</text>' +
    '<text x="32" y="604" font-size="12" font-weight="700" fill="#059669">twelve families · eight chapters · one railway — the book’s whole craft on one plate</text>'

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The craft census family map: eight chapter cards naming the twelve trace families with their flagship witnesses — chapter one the binary search walk with Kiran 47187 at four probes and the absent 46000’s gap between Indrayani 45905 and Jayant 46546, chapter two the address arithmetic with berth 37 at base plus 144 and the grid dialects 168 against 194, chapter three the pointer walks with the reversal M4-M3-M2-M1, chapter four the ring arithmetic with seven plus one mod eight equals zero and the expression conversions with the fares 104 and 64, chapter five the traversals, the BST walks and the rotations including the RR witness, chapter six the heapify traces with the seven-swap build, chapter seven the hash censuses with the probe ledgers 2.0 against 1.53, and chapter eight the frontier census with levels one plus three plus four equals eight and the union ledger of six merges plus one refused — with a census strip closing the count below." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The craft census — the trace families with their chapters of origin</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Eight chapters built the book’s craft; the census re-names each family where it was born, with the flagship witness its drills made famous.</text>' +
    body +
    strip +
    '</svg>'
}

/* ------------------------------------------------------------------ */
/* THE WEEK PLAN — the four-week revision ladder: four banded weeks,   */
/* each with its title, its opening line, its family chips and its     */
/* NAME COLD box of flagship witnesses; a ladder rail with numbered    */
/* rungs climbs the left edge; the ladder’s law closes the plate.      */
/* ------------------------------------------------------------------ */
function ds92WeekPlanSvg(): string {
  const W = 1000
  const H = 704

  const weeks: {
    n: string; color: string; title: string; sub: string
    chips: string[]; cold: string[]
  }[] = [
    {
      n: '1', color: '#d97706',
      title: 'WEEK 1 — the linear structures · chapters 2 to 4',
      sub: 'opened by the binary search walk of chapter 1 — the halving and the absence proof',
      chips: ['the binary search walk', 'the address arithmetic', 'the pointer walks', 'the ring arithmetic', 'the expression conversions'],
      cold: ['berth 37 at base + 144', 'M4-M3-M2-M1 · (7 + 1) mod 8 = 0', 'the fares 104 and 64'],
    },
    {
      n: '2', color: '#059669',
      title: 'WEEK 2 — the trees · chapters 5 to 6',
      sub: 'the branching crafts — the walks that descend, the turns that balance, the sifts that serve',
      chips: ['the traversal censuses', 'the BST walks', 'the rotations', 'the heapify traces'],
      cold: ['the successor swap 45905', 'RR: 41207 → 43952 → 46546', 'the 7-swap build · Kiran 91'],
    },
    {
      n: '3', color: '#7c3aed',
      title: 'WEEK 3 — the hash and the graph · chapters 7 to 8',
      sub: 'one probe when the hash is kind — the frontier and the flood when the question is reach',
      chips: ['the hash censuses', 'the probe ledgers', 'the BFS / DFS orders', 'the union ledger'],
      cold: ['m = 7 · the ledger 2.0 vs 1.53', 'the levels 1 + 3 + 4 = 8', '6 merges + 1 refused'],
    },
    {
      n: '4', color: '#2563eb',
      title: 'WEEK 4 — the synthesis · chapter 9',
      sub: 'the whole map at once — the cost plate of 9.1, this census, the doorstep of 9.3',
      chips: ['the structure map and costs', 'the craft census', 'the doorstep'],
      cold: ['the choice table', 'the doubling ladder', 'the two registers'],
    },
  ]

  /* family chips flow inside a max width, wrapping at 30px pitch */
  const chips = (labels: string[], x0: number, y0: number, maxW: number, color: string): string => {
    let s = ''
    let x = x0
    let y = y0
    labels.forEach((lb) => {
      const w = lb.length * 6.3 + 16
      if (x + w > x0 + maxW) {
        x = x0
        y += 30
      }
      s +=
        '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="22" rx="11" fill="#e2e8f0" stroke="' + color + '" stroke-width="1.4"/>' +
        '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + 15) + '" text-anchor="middle" font-size="12" fill="#1e293b">' + lb + '</text>'
      x += w + 8
    })
    return s
  }

  const yBand = [64, 196, 328, 460]

  /* the ladder rail: two rails and evenly spaced rungs, the week discs */
  let ladder = ''
  ladder += '<line x1="46" y1="90" x2="46" y2="556" stroke="#94a3b8" stroke-width="1.5"/>'
  ladder += '<line x1="66" y1="90" x2="66" y2="556" stroke="#94a3b8" stroke-width="1.5"/>'
  for (let ry = 100; ry <= 548; ry += 32) {
    ladder += '<line x1="46" y1="' + ry + '" x2="66" y2="' + ry + '" stroke="#94a3b8" stroke-width="1.2"/>'
  }

  weeks.forEach((wk, i) => {
    const y = yBand[i]
    const cy = y + 60
    ladder +=
      '<line x1="72" y1="' + cy + '" x2="96" y2="' + cy + '" stroke="' + wk.color + '" stroke-width="1.6"/>' +
      '<circle cx="56" cy="' + cy + '" r="16" fill="' + wk.color + '"/>' +
      '<text x="56" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + wk.n + '</text>'
  })

  let bands = ''
  weeks.forEach((wk, i) => {
    const x = 96
    const y = yBand[i]
    bands +=
      '<rect x="' + x + '" y="' + y + '" width="884" height="120" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<rect x="' + x + '" y="' + y + '" width="6" height="120" rx="3" fill="' + wk.color + '"/>' +
      '<text x="' + (x + 20) + '" y="' + (y + 27) + '" font-size="13" font-weight="700" fill="#1e293b">' + wk.title + '</text>' +
      '<text x="' + (x + 20) + '" y="' + (y + 47) + '" font-size="12" fill="#64748b">' + wk.sub + '</text>' +
      '<rect x="' + (x + 624) + '" y="' + (y + 14) + '" width="250" height="92" rx="6" fill="none" stroke="' + wk.color + '" stroke-width="1.2"/>' +
      '<text x="' + (x + 636) + '" y="' + (y + 34) + '" font-size="12" font-weight="700" fill="' + wk.color + '">NAME COLD</text>' +
      '<text x="' + (x + 636) + '" y="' + (y + 54) + '" font-size="12" fill="#334155">' + wk.cold[0] + '</text>' +
      '<text x="' + (x + 636) + '" y="' + (y + 72) + '" font-size="12" fill="#334155">' + wk.cold[1] + '</text>' +
      '<text x="' + (x + 636) + '" y="' + (y + 90) + '" font-size="12" fill="#334155">' + wk.cold[2] + '</text>' +
      chips(wk.chips, x + 20, y + 58, 580, wk.color)
  })

  const strip =
    '<rect x="16" y="600" width="968" height="88" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="624" font-size="13" font-weight="700" fill="#1e293b">THE LADDER’S LAW — each week one pass, two drills, one re-pricing</text>' +
    '<text x="32" y="646" font-size="12" fill="#334155">each week re-censuses its families once, names its flagship witnesses cold, and re-runs two of its home chapters’ drills — fresh numbers, the same family</text>' +
    '<text x="32" y="664" font-size="12" fill="#334155">week 4 runs the whole map at once: the synthesis plate of 9.1, this census, and the doorstep of 9.3 — the ladder’s last rung</text>'

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The four-week revision ladder: week one the linear structures of chapters two through four opened by chapter one’s binary search walk, week two the trees of chapters five and six, week three the hash table and the graph of chapters seven and eight, and week four the synthesis plate and the full trace census — each band carrying its family chips and the flagship witnesses to name cold, with a numbered ladder rail on the left and the ladder’s law beneath." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The week plan — the four-week revision ladder</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The census names the families; the ladder schedules the owning of them — the weeks follow the book’s dependency order, week 4 the whole map at once.</text>' +
    ladder +
    bands +
    strip +
    '</svg>'
}

/* ------------------------------------------------------------------ */
/* THE DRILL LEDGER (solution figure) — twelve rows, one per trace     */
/* family: chapter of origin, flagship witness, and the move the       */
/* home chapter’s exercises drilled until it was reflex. The fresh      */
/* drills law is the footer: the ledger names, the drills own the      */
/* walk, and the re-walk stays home.                                   */
/* ------------------------------------------------------------------ */
function ds92DrillLedgerSvg(): string {
  const W = 1030
  const H = 548
  const rows: [string, string, string, string][] = [
    ['the binary search walk', '1', '47187 at 4 probes · 46000’s gap — 45905 to 46546', 'name the mid · halve the suspicion'],
    ['the address arithmetic', '2', 'berth 37 at base + 144 · the dialects 168 vs 194', 'the offset is the algorithm — one multiply, one add'],
    ['the pointer walks', '3', 'the reversal M4-M3-M2-M1 · the insert’s two re-couplings', 'the links carry the cost — the cells never move'],
    ['the ring arithmetic', '4', '(7 + 1) mod 8 = 0 · the false-full trap', 'wrap the index · fence the ends · count the truth'],
    ['the expression conversions', '4', 'the fares 104 and 64 · the shunting yard', 'precedence is the grammar — the stack reads it'],
    ['the traversal censuses', '5', 'pre · post · level on the 12-node zone tree', 'every node twice, every edge once — the walk is free'],
    ['the BST walks', '5', 'the successor swap — Indrayani 45905 takes the seat', 'one comparison per level — the price is the height'],
    ['the rotations', '5', 'the RR witness 41207 → 43952 → 46546 · four cases', 'one O(1) turn restores the balance law'],
    ['the heapify traces', '6', 'the 7-swap build · Kiran 91 rides 11 → 5 → 2', 'the shape is the invariant — the sift polices it'],
    ['the hash censuses', '7', 'm = 7, chains of three · the ledgers 2.0 vs 1.53', 'the hash buys one probe — the cluster sells it back'],
    ['the BFS / DFS orders', '8', 'the levels 1 + 3 + 4 = 8 · the deepest-first corridor', 'the container’s service law is the order'],
    ['the union ledger', '8', '6 merges + 1 refused · components 8 → 2', 'find before merge — the refusal certifies the cycle'],
  ]

  const yTab = 58
  const hHead = 30
  const hRow = 34
  let s =
    '<rect x="16" y="' + yTab + '" width="1002" height="' + (hHead + rows.length * hRow) + '" fill="none" stroke="#94a3b8" stroke-width="1"/>' +
    '<rect x="16" y="' + yTab + '" width="1002" height="' + hHead + '" fill="#334155"/>' +
    '<text x="26" y="' + (yTab + 19.5) + '" font-size="12.5" font-weight="700" fill="#ffffff">THE FAMILY</text>' +
    '<text x="256" y="' + (yTab + 19.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">CH.</text>' +
    '<text x="286" y="' + (yTab + 19.5) + '" font-size="12.5" font-weight="700" fill="#ffffff">THE FLAGSHIP WITNESS</text>' +
    '<text x="690" y="' + (yTab + 19.5) + '" font-size="12.5" font-weight="700" fill="#ffffff">WHAT THE DRILL TRAINED</text>'

  rows.forEach((r, i) => {
    const top = yTab + hHead + i * hRow
    const base = top + 21
    if (i % 2 === 1) {
      s += '<rect x="16" y="' + top + '" width="1002" height="' + hRow + '" fill="#e2e8f0"/>'
    }
    s +=
      '<text x="26" y="' + base + '" font-size="12" font-weight="700" fill="#1e293b">' + r[0] + '</text>' +
      '<text x="256" y="' + base + '" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">' + r[1] + '</text>' +
      '<text x="286" y="' + base + '" font-size="12" fill="#334155">' + r[2] + '</text>' +
      '<text x="690" y="' + base + '" font-size="12" fill="#334155">' + r[3] + '</text>'
  })

  for (let i = 1; i < rows.length; i++) {
    const yy = yTab + hHead + i * hRow
    s += '<line x1="16" y1="' + yy + '" x2="1018" y2="' + yy + '" stroke="#94a3b8" stroke-width="1"/>'
  }
  s +=
    '<line x1="226" y1="' + yTab + '" x2="226" y2="' + (yTab + hHead + rows.length * hRow) + '" stroke="#94a3b8" stroke-width="1"/>' +
    '<line x1="278" y1="' + yTab + '" x2="278" y2="' + (yTab + hHead + rows.length * hRow) + '" stroke="#94a3b8" stroke-width="1"/>' +
    '<line x1="684" y1="' + yTab + '" x2="684" y2="' + (yTab + hHead + rows.length * hRow) + '" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="16" y="518" font-size="12" fill="#64748b">the fresh drills law — the ledger names the family and its drill; the walk itself stays with the home chapter’s own exercises</text>' +
    '<text x="16" y="536" font-size="12" font-weight="700" fill="#059669">twelve rows · eight chapters of origin · every witness shipped — the census is the map the drills made walkable</text>'

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The drill ledger for the fresh drills law: twelve rows, one per trace family, each naming its chapter of origin, its flagship witness and the move the drill trained — from the binary search walk of chapter one with 47187 at four probes to the union ledger of chapter eight with six merges plus one refused — with the fresh drills law as its footer." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The drill ledger — the census names the family, the drills trained the hand</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">One row per trace family: its chapter of origin, its flagship witness, and the move the home chapter’s exercises drilled until it was reflex.</text>' +
    s +
    '</svg>'
}

/* ------------------------------------------------------------------ */
/* THE TWO REGISTERS (solution figure) — the GATE register’s five     */
/* recognition faces against the laboratory register’s five           */
/* construction faces, panel beside panel, with one census spine      */
/* closing the plate: neither face invents a number the other has      */
/* not pinned.                                                         */
/* ------------------------------------------------------------------ */
function ds92RegisterSvg(): string {
  const W = 1040
  const H = 538

  const gate: [string, string][] = [
    ['given the workload, name the structure', 'the choice table of 9.1, printed as five options'],
    ['name the next move of a pinned trace', 'the walk families, window by window — probe, turn, swap'],
    ['which orders can this container produce?', 'the frontier levels against the deepest-first corridor'],
    ['which repair fixes this witness?', 'BF −2 on a right-right chain — one left rotation, O(1)'],
    ['read the ledger: 2.0 against 1.53', 'what the second hash breaks — the cluster itself'],
  ]
  const lab: [string, string][] = [
    ['build the ring and fence the trap', 'wrap (7 + 1) mod 8 = 0 · front 2, rear 1'],
    ['run the shunting yard', 'the fares 104 and 64 read out as postfix'],
    ['code the rebalance', 'the RR witness 41207 → 43952 → 46546 · four cases'],
    ['grow the table under load', 'the rehash 7 → 31 · the load factor fenced'],
    ['run the flood', 'find before merge · 6 merges + 1 refused · 8 → 2'],
  ]

  const panel = (x: number, head: string, color: string, rows: [string, string][]): string => {
    const y = 62
    const h = 336
    let s =
      '<rect x="' + x + '" y="' + y + '" width="500" height="' + h + '" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<rect x="' + (x + 10) + '" y="' + (y + 14) + '" width="' + (head.length * 7 + 24) + '" height="26" rx="13" fill="' + color + '"/>' +
      '<text x="' + (x + 10 + (head.length * 7 + 24) / 2) + '" y="' + (y + 31) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + head + '</text>'
    rows.forEach((r, i) => {
      const rowY = y + 62 + i * 54
      s +=
        '<circle cx="' + (x + 30) + '" cy="' + (rowY + 7) + '" r="11" fill="#e2e8f0" stroke="' + color + '" stroke-width="1.4"/>' +
        '<text x="' + (x + 30) + '" y="' + (rowY + 11.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + (i + 1) + '</text>' +
        '<text x="' + (x + 52) + '" y="' + (rowY + 11) + '" font-size="12.5" font-weight="700" fill="#1e293b">' + r[0] + '</text>' +
        '<text x="' + (x + 52) + '" y="' + (rowY + 29) + '" font-size="12" fill="#334155">' + r[1] + '</text>'
    })
    return s
  }

  const spine =
    '<rect x="16" y="414" width="1008" height="108" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="438" font-size="13" font-weight="700" fill="#1e293b">ONE CENSUS, TWO FACES</text>' +
    '<text x="32" y="462" font-size="12" fill="#334155">the GATE register reads the map — recognition under a clock; the laboratory register builds it — construction at a bench</text>' +
    '<text x="32" y="480" font-size="12" fill="#334155">both ride the same census: twelve families, eight chapters of origin, every number a shipped witness — neither face invents what the other pinned</text>' +
    '<text x="32" y="502" font-size="12" font-weight="700" fill="#059669">the two registers are the one craft seen twice — and the doorstep of 9.3 sends both through it</text>'

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The two registers side by side: the GATE register’s five multiple-choice faces of the census — name the structure for the workload, the next move of a trace, the orders a container can produce, the rotation that repairs a witness, and the ledger read — beside the laboratory register’s five implementation faces, from building the ring and fencing the false-full trap to running the flood, with a spine naming one census in two faces." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The two registers — the examination face and the laboratory face</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">One census, two examinations: the GATE traces ask the reader to recognise the family; the implementation sets ask the reader to perform it.</text>' +
    panel(16, 'THE GATE REGISTER — the multiple-choice face', '#2563eb', gate) +
    panel(524, 'THE LABORATORY REGISTER — the implementation face', '#059669', lab) +
    spine +
    '</svg>'
}

export const blocks92a: Block[] = [
  { kind: 'heading', text: 'The census taker’s question — what the hand actually does' },

  {
    kind: 'para',
    text: 'Lesson 9.1 priced the structures: the choice table named the structure for each workload, the growth census named the price each family pays, and the cost plate set every verb the book owns beside its bill. This lesson censuses something quieter — the craft itself. Every verb on that plate is performed by a hand running one of a small number of named trace families: the halving walk that reads a sorted manifest, the address arithmetic that lands a berth in one multiply and one add, the pointer walk that turns links without moving cells, the ring wrap that fences a queue’s ends, the conversion that reads precedence with a stack. The census taker’s question is not what the structure costs but what the hand actually does — and the book’s answer, laid end to end, is shorter than any chapter made it feel.',
  },
  {
    kind: 'para',
    text: 'The synthesis law binds this census exactly as it bound the cost plate: every number printed here is a number an earlier chapter already pinned. Kiran’s 47187 at four probes, berth 37 at base + 144, the reversal M4-M3-M2-M1, the ring’s (7 + 1) mod 8 = 0, the fares 104 and 64, the successor swap 45905, the RR rotation 41207-43952-46546, the seven-swap build, the m = 7 chains of three, the probe ledgers 2.0 and 1.53, the frontier levels 1 + 3 + 4 = 8, the six merges and one refusal — each is a witness a shipped chapter pinned and a shipped figure drew. Nothing here is invented; what is new is only the arrangement: the families lifted out of their home chapters and laid side by side, so the reader can see how few shapes of work the whole book actually contains.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Trace family',
    text: 'A trace family is a named shape of hand-work — a fixed sequence of comparisons, pointer turns, index wraps or swaps — that survives across structures and chapters. The binary search walk of chapter 1 and the BST search of chapter 5 are one family, the comparison-descend walk, wearing two structures; the ring wrap of chapter 4 and the division hash of chapter 7 are one arithmetic wearing two masks. The census counts families, not instances, because the examination — and the engineer — always meets the family first and only then asks which structure is wearing it.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'Trace family', def: 'A named shape of hand-work — comparisons, pointer turns, wraps, swaps — that recurs across structures; the census counts families, not instances.' },
      { term: 'Craft census', def: 'This lesson’s plate: the book’s trace families re-named with their chapters of origin and their flagship witnesses, one map to revise from.' },
      { term: 'Flagship witness', def: 'The shipped number a family is remembered by — Kiran 47187 at four probes for the halving walk, the rotation 41207-43952-46546 for the repair family.' },
      { term: 'Chapter of origin', def: 'The chapter whose figures pinned the family’s witnesses — the census pins one chapter per family, even where the family reappears later wearing other structures.' },
      { term: 'Fresh drill', def: 'An exercise run on new numbers over an old family — the drills’ standing law: the family stays, the witnesses change.' },
      { term: 'Register', def: 'One of the two faces the census is examined in: the GATE register’s multiple-choice traces and the university register’s implementation sets.' },
    ],
  },
  {
    kind: 'para',
    text: 'The census is a review instrument, and it must be honest about what review is. Its job is to name each family, pin its chapter of origin, and point at the drills that already trained the hand — not to re-walk every flagship trace at full length. When a family’s logic can be re-derived in one step, the census pays that step and moves on; the full walks live in their home chapters, and the drills that built them live in the home chapters’ exercise sets. The formal statement of that discipline — the fresh drills law — comes in the middle third, and the week plan that schedules it comes after. For now the working rule is enough: one step of logic per family, then the name, the chapter and the witness.',
  },
  {
    kind: 'para',
    text: 'The Amba Valley Railway rides the census one last time, because the witnesses are its own. The 8:05’s manifest, the reservation grid, the maintenance rake, the parcel ring, the fare register, the zone tree, the roster, the priority heap, the booking hash, the maintenance map, the flood — each chapter of origin built its families on this one world, and the census keeps the world’s numbers so the revision never memorises strangers. When the reader meets 47187 below, it is Kiran’s booking again; when the reader meets 45905, it is Indrayani’s; when the ledger says the refusal is Ambavane to Fagane, it is the ring’s closing track again. The census is the book’s own craft re-read in its own digits — which is the only way a synthesis chapter can honestly re-read anything.',
  },
  {
    kind: 'figure',
    caption: 'The craft census’s family map: eight chapter cards, each naming its trace families with their flagship witnesses — from chapter 1’s binary search walk (Kiran 47187 at four probes, the absent 46000’s gap between Indrayani 45905 and Jayant 46546) to chapter 8’s union ledger (six merges, one refused). Twelve families, eight chapters of origin, one railway.',
    svg: ds92TraceFamiliesSvg(),
  },

  { kind: 'heading', text: 'The founding crafts — halves, addresses, links and rings' },

  {
    kind: 'para',
    text: 'The first four chapters built the founding crafts, and their census is short enough to hold in one table. Read it by rows: the family, its chapter of origin, its flagship witness, and the law the drills trained. The table is deliberately the re-walk the census refuses to perform at length — but every row can be re-derived in one step, and the paragraphs after the table pay exactly those steps. A reader who can reproduce each one-step derivation owns the family; a reader who can only recite the witness owns a page number.',
  },
  {
    kind: 'table',
    caption: 'The founding crafts — the census of chapters 1 to 4. Every witness is a shipped number; the last column names what the family’s drills trained the hand to do.',
    head: ['Trace family', 'Chapter of origin', 'The flagship witness', 'The law the drills trained'],
    rows: [
      ['the binary search walk', 'ch. 1 — the manifest', 'Kiran 47187 at 4 probes, windows 15 → 7 → 3 → 1; the absent 46000’s gap between Indrayani 45905 and Jayant 46546', 'name the mid, halve the suspicion — two verdicts: found names a row, absent names a gap'],
      ['the address arithmetic', 'ch. 2 — the array', 'berth 37 at base + 144; the grid dialects 168 against 194 — a 26-element disagreement', 'the offset is the algorithm — one multiply, one add; and 67 shifts when the middle is wanted'],
      ['the pointer walks', 'ch. 3 — the linked list', 'the reversal M4-M3-M2-M1; the insert’s two re-couplings against those 67 shifts; the four-coupling walk to C5', 'the links carry the cost — the cells never move, and access still pays the walk'],
      ['the ring arithmetic', 'ch. 4 — the disciplines', '(7 + 1) mod 8 = 0; the false-full trap with front 2 and rear 1', 'wrap the index, fence the ends — count the truth, never infer it from the ends'],
      ['the expression conversions', 'ch. 4 — the disciplines', 'the fares 104 and 64 — the infix (40 + 12) × 2 against 40 + 12 × 2, read by the shunting yard', 'precedence is the grammar, the stack is the reader — the same tokens, two fares'],
    ],
  },
  {
    kind: 'para',
    text: 'The binary search walk, in one step: suspicion is a window of sorted rows, a probe reads the row at the window’s middle, and the verdict — too small, too large, the row itself — deletes the half the booking cannot live in. That single move is the whole family; everything else in the search chapter was bookkeeping around it. The price of the move is the logarithm, because the window halves every probe, and the shipped witnesses pay exactly the bound on both of its faces — the found walk and the absent walk. The derivation below is the one step the census pays; the manifest’s own digits carry it.',
  },
  {
    kind: 'derivation',
    title: 'Why fifteen rows cost at most four probes',
    statement: 'The halving walk’s price on the 8:05’s fifteen-row manifest, re-derived from the window law the drills trained.',
    steps: [
      {
        label: 'Probe the middle',
        formula: 'w_{i+1} = \\lceil (w_i - 1)/2 \\rceil',
        explanation: 'each probe reads the middle row and deletes it together with the half the booking cannot live in — fifteen rows of suspicion fall to seven, seven to three, three to one',
      },
      {
        label: 'Count the halvings',
        formula: '\\text{probes} \\le \\lceil \\log_2(n + 1) \\rceil',
        explanation: 'the window reaches the empty verdict after at most the ceiling of the base-two logarithm of n + 1 probes — the logarithm whose algebra the Discrete Mathematics book owns',
      },
      {
        label: 'Evaluate at fifteen',
        formula: '\\lceil \\log_2 16 \\rceil = 4',
        explanation: 'sixteen is the first power of two past fifteen, so the bound reads four — and both shipped walks pay exactly four: the found booking and the absent one alike',
      },
    ],
    result: 'Fifteen rows cost at most 4 probes — Kiran 47187 found at mid positions 8, 12, 10 and 11, and the absent 46000 paying the same four to certify a gap instead of a row.',
  },
  {
    kind: 'para',
    text: 'The absence proof is the same family’s second verdict, and the census insists on it because examinations do. The walk for the absent 46000 halves identically until the window is exhausted and the verdict still reads absent — the booking books no berth on the 8:05 — and the honest answer then names the gap: behind Indrayani 45905 at row 9, ahead of Jayant 46546 at row 10, the insertion point where a 46000 booking would sit. Found names a row; absent names a gap; and the bill is the same either way. That symmetry — the same price for presence and for absence — is the family’s signature, and chapter 5 will pin it a second time on the tree.',
  },
  {
    kind: 'para',
    text: 'The address arithmetic, in one step: the cell’s index times the cell’s width plus the base is the whole algorithm. Berth 37 sits at base + 144 because the coach’s berths are four bytes wide and the numbering starts at one — base + (37 − 1) × 4 — and every neighbour costs the same one multiply and one add: berth 1 rides at the base itself, berth 72 rides 284 bytes in. The grid dialects are the same arithmetic run twice: one reservation, berth (3, 25) of the eight-by-seventy-two grid — 576 cells — sits at element offset 168 in the row-major street and 194 in the column-major street, a 26-element, 104-byte disagreement between two honest arithmetics. And the ripple is the price the same arithmetic charges for the middle seat: the berth-5 insert on the full seventy-two-berth coach rolls 67 shifts, because the slab must close ranks to keep the address law true. The address buys its constant-time read with a linear-time middle write — the trade 9.1’s plate priced and this census re-names.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. One berth, two streets',
    steps: [
      'Take the reservation grid as chapter 2 shipped it: eight coaches by seventy-two berths — 576 cells — each cell four bytes, one reservation to a cell.',
      'So, the row-major street: berth (3, 25) sits at element offset $(3 - 1) \\times 72 + (25 - 1) = 144 + 24 = 168$ — that is, byte 672 from the base.',
      'Now, the column-major street: the same reservation sits at $(25 - 1) \\times 8 + (3 - 1) = 192 + 2 = 194$ — byte 776.',
      'Check the disagreement: $194 - 168 = 26$ elements — 104 bytes of drift between the two dialects — while the corners agree: berth (1, 1) at element offset 0 in both streets, berth (8, 72) at 575 in both.',
      'Hence the family’s law: the address is a decision, not a fact — one grid, two arithmetics, and the dialect must be pinned before any pointer is computed. The machine’s own view of these streets belongs to the CS:APP ground the cross-shelf contract names; the craft that matters here is the arithmetic itself.',
    ],
    answer: 'Berth (3, 25) prices 168 row-major against 194 column-major — a 26-element, 104-byte disagreement — with both dialects agreeing only at the corners, offsets 0 and 575.',
  },
  {
    kind: 'para',
    text: 'The pointer walks, in one step: the link carries the cost, and the cells never move. The reversal walk visits the maintenance rake once — M1, M2, M3, M4 — turning one coupling around at each visit, and the rake reads M4-M3-M2-M1 without a single coach leaving its siding: four coupling turns and one head re-assignment, O(n) over the rake and O(1) per coach. The insert at a known node pays exactly two re-couplings — the new node’s next and the predecessor’s next — where the same seat on the array slab costs the 67-shift ripple. The census line is the trade, not a winner: access still pays the walk, witnessed by the four-coupling walk out to C5, so the list buys its O(1) insert with an O(n) reach — the price 9.1’s map already pinned and the exercises drilled from both sides.',
  },
  {
    kind: 'para',
    text: 'The ring arithmetic, in one step: wrap the index and fence the ends. The parcel ring holds eight slots; when the rear stands at 7 the next landing is (7 + 1) mod 8 = 0, the wrap that lets a bounded circle serve an unbounded shift. The false-full trap is the family’s honesty test: with front 2 and rear 1, the naive test — the rear’s next equals the front — reports full while one seat still stands empty, because a ring of n slots can hold at most n − 1 residents if the ends are to be told apart at all. The drill trained the cure: keep the count, count the steps, or spend a slot — but never infer the truth from the ends alone. It is the smallest witness in the founding census and one of the most examined: the trap and its cure ride every implementation register in the last third.',
  },
  {
    kind: 'para',
    text: 'The expression conversions, in one step: precedence is the grammar and the stack is the reader. The fare register’s two fares are the family’s witnesses: (40 + 12) × 2 prices 104 and reads 40 12 + 2 × in postfix, while 40 + 12 × 2 prices 64 and reads 40 12 2 × + — the same four tokens, two fares, and the entire difference is the grammar the reader applies. The shunting yard runs the conversion: operands roll straight to the output, operators wait on a stack, and a waiting operator of higher or equal precedence is shunted out when a newcomer of lower rank arrives. The discipline the drills trained is seeing the stack wherever a grammar is read — the yard of chapter 4, the call stacks of chapter 5’s recursions, the flood’s frames in chapter 8 — and that is why this family is founding even though it looks like a speciality: it is the book’s first grammar, and every later structure that parses anything rides it.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The yard is a railway name',
    text: 'The shunting-yard algorithm is Dijkstra’s — the same hand that returns at this book’s doorstep riding the priority queue. The name is the craft: a marshalling yard converts a mixed arrival into an ordered departure by holding rolling stock on sidings, exactly as the operator stack converts infix arrivals into a postfix departure. The census keeps the railway name because the family’s discipline is the valley’s own — the stack is a siding, and precedence is the timetable.',
  },
]
