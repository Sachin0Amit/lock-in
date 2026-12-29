import type { Lesson } from '../../src/data/library/types'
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
    text: 'Lesson 9.1 priced the structures. The choice table named the structure for each workload. The growth census named the price each family pays. The cost plate set every verb the book owns beside its bill. This lesson counts something quieter — the craft itself. Not the prices. The hands. Watch the shunter’s hands, not the yard’s price board. Every verb on that plate is performed by a hand running one of a small number of named **trace families** — the same few shapes of hand-work, reused chapter after chapter. The halving walk reads a sorted manifest. The address arithmetic lands a berth in one multiply and one add. The pointer walk turns links without moving cells. The ring wrap fences a queue’s ends. The conversion reads precedence with a stack. So the census taker’s question is not what the structure costs. It is what the hand actually does — and the book’s answer, laid end to end, is shorter than any chapter made it feel.',
  },
  {
    kind: 'para',
    text: 'The synthesis law binds this census exactly as it bound the cost plate. Every number printed here is a number an earlier chapter already pinned. Look at the guest list. Kiran’s 47187 at four probes. Berth 37 at base + 144. The reversal M4-M3-M2-M1. The ring’s (7 + 1) mod 8 = 0. The fares 104 and 64. The successor swap 45905. The RR rotation 41207-43952-46546. The seven-swap build. The m = 7 chains of three. The probe ledgers 2.0 and 1.53. The frontier levels 1 + 3 + 4 = 8. The six merges and one refusal. Each one is a **flagship witness** — a number a shipped chapter pinned and a shipped figure drew. Nothing here is invented. The census only collects. What is new is the arrangement: the families lifted out of their home chapters and laid side by side. Now the reader can see how few shapes of work the whole book actually contains.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Trace family',
    text: 'A trace family is a named shape of hand-work — a fixed sequence of comparisons, pointer turns, index wraps or swaps — that survives across structures and chapters. In five-year-old words: it is a named move your hand makes over and over, like the one coupling trick that works on every coach in the rake. The binary search walk of chapter 1 and the BST search of chapter 5 are one family, the comparison-descend walk, wearing two structures. The ring wrap of chapter 4 and the division hash of chapter 7 are one arithmetic wearing two masks. The census counts families, not instances, because the examination — and the engineer — always meets the family first, and only then asks which structure is wearing it.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'Trace family', def: 'A named shape of hand-work — comparisons, pointer turns, wraps, swaps — that comes back across structures and chapters; the census counts families, not instances.' },
      { term: 'Craft census', def: 'This lesson’s plate: the book’s trace families re-named with their home chapters and their flagship witnesses — one map to revise from.' },
      { term: 'Flagship witness', def: 'The shipped number a family is remembered by — Kiran 47187 at four probes for the halving walk, the rotation 41207-43952-46546 for the repair family.' },
      { term: 'Chapter of origin', def: 'The home chapter whose figures pinned the family’s witnesses — the census pins one chapter per family, even where the family shows up later wearing other structures.' },
      { term: 'Fresh drill', def: 'An exercise run on new numbers over an old family — the drills’ standing law: the family stays, the witnesses change.' },
      { term: 'Register', def: 'One of the two faces the census is examined in: the GATE register’s multiple-choice traces and the university register’s implementation sets.' },
    ],
  },
  {
    kind: 'para',
    text: 'The census is a review instrument. It must be honest about what review is. Its job is to name each family, pin its **chapter of origin**, and point at the drills that already trained the hand — not to re-walk every flagship trace at full length. When a family’s logic can be re-derived in one step, the census pays that step and moves on. The full walks live in their home chapters. The drills that built them live in those chapters’ exercise sets. The formal statement of that discipline — the **fresh drills law** — comes in the middle third. The week plan that schedules it comes after. For now the working rule is enough: one step of logic per family, then the name, the chapter and the witness. Can you hold that rule in one breath? Good. It is the whole lesson’s rhythm.',
  },
  {
    kind: 'para',
    text: 'The Amba Valley Railway rides the census one last time, because the witnesses are its own. The 8:05’s manifest. The reservation grid. The maintenance rake. The parcel ring. The fare register. The zone tree. The roster. The priority heap. The booking hash. The maintenance map. The flood. Each chapter of origin built its families on this one world, and the **craft census** keeps the world’s numbers so the revision never memorises strangers. You already know every face on this roster. When the reader meets 47187 below, it is Kiran’s booking again. When the reader meets 45905, it is Indrayani’s. When the ledger says the refusal is Ambavane to Fagane, it is the ring’s closing track again. The census is the book’s own craft re-read in its own digits — which is the only way a synthesis chapter can honestly re-read anything.',
  },
  {
    kind: 'figure',
    caption: 'The craft census’s family map: eight chapter cards, each naming its trace families with their flagship witnesses — from chapter 1’s binary search walk (Kiran 47187 at four probes, the absent 46000’s gap between Indrayani 45905 and Jayant 46546) to chapter 8’s union ledger (six merges, one refused). Twelve families, eight chapters of origin, one railway.',
    svg: ds92TraceFamiliesSvg(),
  },

  { kind: 'heading', text: 'The founding crafts — halves, addresses, links and rings' },

  {
    kind: 'para',
    text: 'The first four chapters built the founding crafts. Their census is short enough to hold in one table. Read it by rows. First the family. Then its chapter of origin. Then its flagship witness. Then the law the drills trained. The table is deliberately the re-walk the census refuses to perform at length. But every row can be re-derived in one step, and the paragraphs after the table pay exactly those steps. A reader who can reproduce each one-step derivation owns the family. A reader who can only recite the witness owns a page number. Which reader do you want to be? The census is for the first one.',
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
    text: 'The binary search walk, in one step. Suspicion is a window of sorted rows. A probe reads the row at the window’s middle. The verdict — too small, too large, the row itself — deletes the half the booking cannot live in. That single move is the whole family. Everything else in the search chapter was bookkeeping around it. One move. That is all. The price of the move is the logarithm, because the window halves every probe. And the shipped witnesses pay exactly the bound on both of its faces — the found walk and the absent walk. The derivation below is the one step the census pays. The manifest’s own digits carry it.',
  },
  {
    kind: 'derivation',
    title: 'Why fifteen rows cost at most four probes',
    statement: 'The halving walk’s price on the 8:05’s fifteen-row manifest, re-derived from the window law the drills trained.',
    steps: [
      {
        label: 'Probe the middle',
        formula: 'w_{i+1} = \\lceil (w_i - 1)/2 \\rceil',
        explanation: 'each probe reads the middle row and deletes it, together with the half the booking cannot live in. Fifteen rows of suspicion fall to seven. Seven fall to three. Three fall to one.',
      },
      {
        label: 'Count the halvings',
        formula: '\\text{probes} \\le \\lceil \\log_2(n + 1) \\rceil',
        explanation: 'the window reaches its empty verdict after at most the ceiling of the base-two logarithm of n + 1 probes. That logarithm’s algebra belongs to the Discrete Mathematics book.',
      },
      {
        label: 'Evaluate at fifteen',
        formula: '\\lceil \\log_2 16 \\rceil = 4',
        explanation: 'sixteen is the first power of two past fifteen, so the bound reads four. And both shipped walks pay exactly four — the found booking and the absent one alike.',
      },
    ],
    result: 'Fifteen rows cost at most 4 probes — Kiran 47187 found at mid positions 8, 12, 10 and 11, and the absent 46000 paying the same four to certify a gap instead of a row.',
  },
  {
    kind: 'para',
    text: 'The absence proof is the same family’s second verdict. The census insists on it because examinations do. The walk for the absent 46000 halves identically until the window is exhausted. The verdict still reads absent — the booking books no berth on the 8:05. And the honest answer then names the gap: behind Indrayani 45905 at row 9, ahead of Jayant 46546 at row 10, the insertion point where a 46000 booking would sit. Found names a row. Absent names a gap. The bill is the same either way. Found or absent — the walk does not care. That symmetry — the same price for presence and for absence — is the family’s signature, and chapter 5 will pin it a second time on the tree.',
  },
  {
    kind: 'para',
    text: 'The address arithmetic, in one step. The cell’s index times the cell’s width, plus the base — that is the whole algorithm. Berth 37 sits at base + 144 because the coach’s berths are four bytes wide and the numbering starts at one: base + (37 − 1) × 4. And every neighbour costs the same one multiply and one add. Berth 1 rides at the base itself. Berth 72 rides 284 bytes in. Same two little sums, every time. The grid dialects are the same arithmetic run twice. One reservation — berth (3, 25) of the eight-by-seventy-two grid, 576 cells — sits at element offset 168 in the row-major street and 194 in the column-major street. That is a 26-element, 104-byte disagreement between two honest arithmetics. And the ripple is the price the same arithmetic charges for the middle seat: the berth-5 insert on the full seventy-two-berth coach rolls 67 shifts, because the slab must close ranks to keep the address law true. So the address buys its constant-time read with a linear-time middle write — the trade 9.1’s plate priced and this census re-names.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. One berth, two streets',
    steps: [
      'Take the reservation grid as chapter 2 shipped it: eight coaches by seventy-two berths — 576 cells — each cell four bytes, one reservation to a cell.',
      'So, the row-major street: berth (3, 25) sits at element offset $(3 - 1) \\times 72 + (25 - 1) = 144 + 24 = 168$ — that is, byte 672 from the base.',
      'Now, the column-major street: the same reservation sits at $(25 - 1) \\times 8 + (3 - 1) = 192 + 2 = 194$ — byte 776.',
      'Check the disagreement: $194 - 168 = 26$ elements — 104 bytes of drift between the two dialects — while the corners agree: berth (1, 1) at element offset 0 in both streets, berth (8, 72) at 575 in both.',
      'Hence the family’s law: the address is a decision, not a fact. One grid, two arithmetics — and the dialect must be pinned before any pointer is computed. The machine’s own view of these streets belongs to the CS:APP ground the cross-shelf contract names. The craft that matters here is the arithmetic itself.',
    ],
    answer: 'Berth (3, 25) prices 168 row-major against 194 column-major — a 26-element, 104-byte disagreement — with both dialects agreeing only at the corners, offsets 0 and 575.',
  },
  {
    kind: 'para',
    text: 'The pointer walks, in one step. The link carries the cost, and the cells never move. No coach is lifted. No siding is changed. The reversal walk visits the maintenance rake once — M1, M2, M3, M4 — turning one coupling around at each visit. The rake then reads M4-M3-M2-M1 without a single coach leaving its siding. Four coupling turns and one head re-assignment: O(n) over the rake, O(1) per coach. The insert at a known node pays exactly two re-couplings — the new node’s next and the predecessor’s next. The same seat on the array slab costs the 67-shift ripple. And the census line is the trade, not a winner. Access still pays the walk, witnessed by the four-coupling walk out to C5. So the list buys its O(1) insert with an O(n) reach — the price 9.1’s map already pinned, and the exercises drilled from both sides.',
  },
  {
    kind: 'para',
    text: 'The ring arithmetic, in one step. Wrap the index, and fence the ends. The parcel ring holds eight slots. When the rear stands at 7, the next landing is (7 + 1) mod 8 = 0 — the wrap that lets a bounded circle serve an unbounded shift. The circle stays small. The work keeps rolling. The false-full trap is the family’s honesty test. With front 2 and rear 1, the naive test — the rear’s next equals the front — reports full while one seat still stands empty. Why? A ring of n slots can hold at most n − 1 residents if the ends are to be told apart at all. The drill trained the cure: keep the count, count the steps, or spend a slot — but never infer the truth from the ends alone. It is the smallest witness in the founding census, and one of the most examined. The trap and its cure ride every implementation register in the last third.',
  },
  {
    kind: 'para',
    text: 'The expression conversions, in one step. Precedence is the grammar, and the stack is the reader. The fare register’s two fares are the family’s witnesses. (40 + 12) × 2 prices 104 and reads 40 12 + 2 × in postfix. 40 + 12 × 2 prices 64 and reads 40 12 2 × +. The same four tokens, two fares — and the entire difference is the grammar the reader applies. Read them again and see. The shunting yard runs the conversion. Operands roll straight to the output. Operators wait on a stack. And a waiting operator of higher or equal precedence is shunted out when a newcomer of lower rank arrives. The discipline the drills trained is seeing the stack wherever a grammar is read: the yard of chapter 4, the call stacks of chapter 5’s recursions, the flood’s frames in chapter 8. That is why this family is founding even though it looks like a speciality. It is the book’s first grammar, and every later structure that parses anything rides it.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The yard is a railway name',
    text: 'The shunting-yard algorithm is Dijkstra’s — the same hand that returns at this book’s doorstep riding the priority queue. And the name is the craft itself. A marshalling yard converts a mixed arrival into an ordered departure by holding rolling stock on sidings. The operator stack does exactly the same: it converts infix arrivals into a postfix departure. The census keeps the railway name because the family’s discipline is the valley’s own. The stack is a siding. Precedence is the timetable.',
  },
]

/* Seat 9.2 — “The Craft Census”. Part B: the MIDDLE third: the
   branching crafts of chapters 5 to 8 re-censed (B01, second half) with
   the traversal censuses, the BST walks and the parting at 46546, the
   rotations with the RR witness, the heapify traces, the hash censuses
   with the two probe ledgers, the BFS / DFS orders and the union
   ledger; then THE FRESH DRILLS LAW (B02 — the census names the
   family, the exercises drilled it; the review owns the map, not the
   re-walk), and THE WEEK PLAN (B03 — the four-week revision ladder with
   its weekly census pass). */

export const blocks92b: Block[] = [
  { kind: 'heading', text: 'The branching crafts — walks, rotations, sifts and frontiers' },

  {
    kind: 'para',
    text: 'Chapters 5 through 8 built the branching crafts. Their census is the larger half of the book’s hand-work. The tree walks descend by comparison. The rotations keep the descent short. The sifts maintain the heap’s shape. The hash’s probing lands on a slot. The graph’s two orders cross the map. The union ledger counts components. The same table shape carries it all — family, chapter of origin, flagship witness, the law the drills trained. And the same one-step honesty governs the paragraphs that follow. A founding family’s step was a wrap or a multiply. A branching family’s step is a descent or a repair. That is the whole catalogue. The census’s promise: there is nothing else in the book.',
  },
  {
    kind: 'table',
    caption: 'The branching crafts — the census of chapters 5 to 8. The tree families carry the balance law between them; the graph families close the book’s hand.',
    head: ['Trace family', 'Chapter of origin', 'The flagship witness', 'The law the drills trained'],
    rows: [
      ['the traversal censuses', 'ch. 5 — the trees', 'pre, post and level on the zone tree — 12 nodes, 11 edges', 'every node twice, every edge once — the walk is the report'],
      ['the BST walks', 'ch. 5 — the trees', '47187 found at 45264 → 47828 → 46546; 46000 absent, parting at 46546; the delete — Harsh 45264 cancels and the successor Indrayani 45905 takes the seat', 'one comparison per level — the price is the height, honest at O(h)'],
      ['the rotations', 'ch. 5 — the trees', 'the RR witness 41207-43952-46546 — BF −2 to every BF 0 in one left turn; the spine’s 14 against the median-first 3', 'one O(1) turn restores the balance law — the 1.44 · log₂(n + 2) fence'],
      ['the heapify traces', 'ch. 6 — the heap', 'the 7-swap build; Kiran 91’s insert riding 11 → 5 → 2; the extract — Indrayani 96 served, Jayant 26 promoted, two sift hops', 'the shape is the invariant — the sift is the police'],
      ['the hash censuses', 'ch. 7 — the hash table', 'm = 7 with chains of three; the probe ledgers 2.0 against 1.53; the 49,752-slot waste; the rehash 7 → 31', 'the hash buys one probe — the cluster sells it back'],
      ['the BFS / DFS orders', 'ch. 8 — the graph', 'the frontier levels 1 + 3 + 4 = 8; the deepest-first dive — the eight-station corridor', 'the container’s service law is the walk’s order'],
      ['the union ledger', 'ch. 8 — the graph', 'six merges and one refused — Ambavane to Fagane, the ring’s closing track; components 8 → 2', 'find before merge — the refusal certifies the cycle'],
    ],
  },
  {
    kind: 'para',
    text: 'The traversal censuses, in one step. The walk is the report. The zone tree’s preorder reads HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi — the root first, each zone before its stations. The postorder reads the stations first and HQ last. The level order reads the whole width before the next depth: HQ, West, East, North, then the eight stations. Each of the three walks is the same twelve visits over the same eleven edges, walked twice — once down, once up. So the census itself is free: the report costs exactly the traversal, no more. The walk writes its own receipt. What changes is what the report is for. Preorder seats each zone before its stations for an audit. Level order is chapter 4’s queue wearing a tree. Postorder frees the children before the parent — the order a destructor wants.',
  },
  {
    kind: 'para',
    text: 'The BST walks, in one step. One comparison per level, and the height is the honest bill. The roster’s root is Harsh 45264. The found walk for Kiran 47187 reads: too small — right, to 47828; too large — left, to 46546; too small — right, onto 47187 itself. Four probes. The booking is found. The absent walk for the cancelled 46000 pays the same first three hops, then parts at 46546 — too large, left, down to Indrayani 45905, whose right link reads null. Absent after four probes. Same count, other verdict. And the verdict names the null link exactly where the manifest named the gap. The delete census is the family’s third verb. The leaf 47187 detaches under 46546 with one pointer write. The one-child node 45905 splices her child 46000 up. And the two-child root Harsh 45264 cancels by the successor swap — the right subtree’s leftmost, Indrayani 45905, takes the seat. Three cases, one craft. The walk descends, and what it descends through is the price.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The gap, certified twice',
    text: 'The manifest’s gap and the tree’s null link are one absence wearing two structures. Chapter 1’s walk proved 46000 absent by ending at a window between Indrayani 45905 and Jayant 46546. Chapter 5’s walk proved the same booking absent by ending at 45905’s null right link. And 46546 was the parting node both times. The census reads this as the family’s signature. An absent key is never merely missing. It is located — between two sorted neighbours on the slab, at a null link in the tree. And both certificates name the same two witnesses.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The parting of the walks at 46546',
    steps: [
      'Take the roster’s root, Harsh 45264, and the two bookings the census follows: Kiran 47187, riding found, and the cancelled 46000, riding absent.',
      'So, the found walk: 47187 against 45264 reads too small — right, to 47828; against 47828 reads too large — left, to 46546; against 46546 reads too small — right, onto 47187 itself. Four probes. The booking is found.',
      'Now, the absent walk: 46000 pays the same three hops — 45264, 47828, 46546 — and parts there: too large, left, down to Indrayani 45905; too small, right, onto a null link. Four probes. The verdict is absent.',
      'Check the certificate: 45905’s null right link sits exactly where the manifest’s gap sits — between Indrayani 45905 and Jayant 46546 — the same two witnesses chapter 1 named at rows 9 and 10.',
      'Hence the census line: found and absent pay the same bill, the walk’s height, and the verdict differs only in what it names — a node against a gap. O(h) buys both, and h is the tree’s honesty.',
    ],
    answer: 'Both walks pay four probes on this roster and part at 46546: 47187 found to its right, 46000 absent at 45905’s null right link — the manifest’s gap certified a second time.',
  },
  {
    kind: 'para',
    text: 'The rotations, in one step. The **balance factor** — BF for short, the lean of one node’s two subtrees — reads the offence. One turn repairs it. The RR witness is the straight right case. The chain 41207 → 43952 → 46546 puts BF −2 at the top. One left rotation at 41207 promotes 43952 to the root. Now 41207 sits at its left and 46546 at its right. Height 1. Every BF 0. Three nodes, two links re-directed, one head change — and no data moved. The four cases are the family’s complete census. The two straight chains take one turn. The two crooked zigzags take two. Nothing else can go wrong. And the fence the turns buy is the **AVL** bound — the height limit a self-balancing tree lives inside.',
  },
  {
    kind: 'equation',
    latex: 'h \\;\\le\\; 1.44 \\cdot \\log_2(n + 2)',
    note: 'The AVL fence: the worst balanced tree’s height stays inside a constant of the logarithm. The shipped builds price the fence from both sides. The sorted fifteen grow a spine of height 14, with Kiran eleven hops deep. The median-first fifteen build the perfect tree of height 3, with Kiran four hops in. And the AVL holds the sorted fifteen at height 4 — inside the fence, with headroom.',
  },
  {
    kind: 'para',
    text: 'The heapify traces, in one step. The shape is the invariant — the rule that never bends. The sift is the police. The build walks the roster’s parents from the last one backward and sifts each one down. Seven swaps turn the arbitrary array into a heap. And the honest build bound is O(n) — not the n sift-ups’ price a naive insert-by-insert would pay. The insert is the failed swim. Kiran 91 lands fresh at index 11 and rides 11 → 5 → 2 in two swaps, stopping just under the root Indrayani 96. The extract is the family’s third verb. The root is served — Indrayani 96. The last leaf Jayant 26 is promoted into the vacated seat. Then the sift-down takes two hops: Jayant swaps with the larger child Kiran 91 from 1 to 2, then with the larger child Bhaskar 87 from 2 to 5, stopping above his only child Esha 8. Every swap obeys the shape. And Kiran 91 lands at the root where Indrayani stood. The serve reads the most urgent in one probe — the retirement of chapter 4’s ten-candidate scan, the debt lesson 4.2 promised the heap would pay.',
  },
  {
    kind: 'para',
    text: 'The hash censuses, in one step. The slot is the question. The chain or the probe is the answer. The division census files the fifteen PNRs by $h(k) = k \\bmod m$ on m = 7. Kiran 47187 = 7 × 6741, so she files at slot 0, third in her chain. The census draws its chains of three where the birthdays collide. Same birthday, same slot — that is all a collision is. The probe ledgers are the family’s second face, on the same fifteen keys. Linear probing pays 30 probes for an average of 2.0 — Omkar’s five-probe wrap past the table’s edge is the itemised bill of the six-cluster. Double hashing pays 23 for about 1.53, with no passenger paying more than three. The waste witness prices the direct-address alternative the hash retires: 49,752 slots with 15 seated and 49,737 empty. And the growth witness is the rehash 7 → 31. When the load climbs, the table is rebuilt and every key re-filed. The amortized line keeps the verbs O(1) anyway. One family, four witnesses — the census’s widest.',
  },
  {
    kind: 'formula',
    name: 'The two ledger averages',
    latex: '\\bar{p} = \\frac{\\text{probes}}{\\text{inserts}} \\;\\Rightarrow\\; \\frac{30}{15} = 2.0, \\;\\; \\frac{23}{15} \\approx 1.53',
    note: 'Linear probing’s thirty probes over fifteen inserts, against double hashing’s twenty-three. The same keys. The same slots. And the whole difference is the cluster — the run of neighbours the second hash’s stride refuses to walk through.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Two ledgers, one cluster',
    steps: [
      'Take the ledger family’s control as chapter 7 pinned it: the same fifteen keys, the same table, two open-addressing disciplines.',
      'So, the linear ledger: each landing probes forward cell by cell. Thirty probes in all across the fifteen inserts, an average of $30 / 15 = 2.0$ — with Omkar’s five-probe wrap past the table’s edge as the six-cluster’s itemised bill.',
      'Now, the double-hashing ledger: each landing probes by its own stride — a second hash of the key. Twenty-three probes, an average of $23 / 15 \\approx 1.53$, and no passenger pays more than three.',
      'Check the difference: $30 - 23 = 7$ probes saved by nothing but the stride. The runs of consecutive occupied cells that linear probing grows are exactly what the second hash’s per-key step refuses to walk through.',
      'Hence the census line: the ledger pair is the family’s honesty — the hash buys one probe, the cluster sells it back, and the second hash fences the sale. The growth census of 9.1 priced the amortized rehash, 7 → 31, that keeps the ledgers honest at scale.',
    ],
    answer: 'Linear probing: 30 probes, average 2.0, Omkar paying 5 of them; double hashing: 23 probes, average about 1.53, no bill over three — the same keys, and the cluster is the whole difference.',
  },
  {
    kind: 'para',
    text: 'The BFS / DFS orders, in one step. The container’s service law is the walk’s order. The breadth-first walk from Ambavane seats the frontier in bands. A single source first. Then the three one-hop stations: Bhorgiri, Cheladi and Fagane. Then the four two-hop stations. And 1 + 3 + 4 = 8 — the whole network within two hops. The level census is the queue’s own discipline read aloud. The deepest-first dive is the stack’s. From Ambavane the corridor runs Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane. Eight visits. Seven descents. The whole network in one corridor, with the stack never popping before the last push. The same map. The same twenty-two entry scans — the handshake 22 = 2E. Two honest orders. One map, two containers. And the order is not noise: the queue’s bands are hop distances, the stack’s corridor is a spanning tree — each walk handing back a structure report the container wrote for free.',
  },
  {
    kind: 'para',
    text: 'The union ledger, in one step. Find before merge, and the refusal is the certificate. The flood walks the cut map’s surviving tracks in weight order and merges whatever it finds apart. Six merges carry the component count from eight stations down to two. Then the seventh track arrives — Ambavane to Fagane, the ring’s closing track. It is refused, because its two ends are already connected by the time it arrives. The refusal is not an error. It is the algorithm’s testimony that a cycle has been met. A refusal is proof of work already done. The after-state census reads the two components. The East pair, Dhamane and Ekveera, stands alone. The six-station West, with North, is still one. And the count holds at 2 through the refusal — exactly the fall the flood made possible, and exactly where it stops, because the seventh track has nothing left to join. The ledger that ends six merges plus one refused is the minimum spanning tree’s own census — the Kruskal door that 9.3 will open.',
  },

  { kind: 'heading', text: 'The fresh drills law — the map, not the re-walk' },

  {
    kind: 'para',
    text: 'Now the law that keeps this census honest about what it is. Every family in the two tables above has ridden the exercises since its chapter of origin. Chapter 1’s sets drilled the halving walk on fresh keys. Chapter 3’s drilled the reversal coach by coach. Chapter 5’s drilled the four rotation cases until the turn was reflex. Chapter 7’s drilled the ledger averages until the cluster could be felt in the digits. Chapter 8’s drilled the flood’s find-before-merge. The drills were always fresh — new numbers, the same family. And that freshness was the point: a drill that merely re-runs its own chapter’s flagship witness trains the page’s memory, not the hand. The exercise sets have been running the census’s law since long before this chapter named it. The family stays. The witnesses change. That single line is the whole law.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The fresh drills law',
    text: 'The census names the trace family, pins its chapter of origin, and names its flagship witness; the home chapter’s exercise sets own the walk. In five-year-old words: the census draws the map, and the home chapter’s exercises are the legs that walk it — so revision keeps the map fresh and practises the walking on new numbers. Revision maintains the map — which family, which chapter, which witness, which law — and re-runs at most a drill’s worth of the family on fresh numbers. The full re-walk of every flagship trace is not revision; it is re-reading.',
  },
  {
    kind: 'para',
    text: 'The law divides the labour, because recognition and recall are different possessions. Recall — performing the family’s walk on new numbers — is what the drills built. And it is already built. Recognition — seeing the family inside a fresh witness — is what the census maintains. A reader who revises by re-performing every flagship trace at full length is re-buying what the exercise sets already own. And the quiet failure is worse than the wasted hours. The rehearsal trains the instance. And the instance is exactly what the examination does not print. The register’s witnesses are always fresh — a new probe sequence, a new before-and-after pair, a new component count. The only thing that transfers across fresh witnesses is the family. The census is the transfer’s maintenance schedule. That is its whole job.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The re-walk trap',
    text: 'The commonest revision failure is performing the flagship trace until it feels known, then meeting the same family wearing new numbers and stalling. Diagnose honestly. Can you name the family but not run a fresh drill? You need a drill, not a re-read — go to the home chapter’s exercises. Can you run the drills but not name the family or its chapter of origin? You need the census. You are already holding the craft and calling it a stranger. The one skill the examination buys is the transfer: family in, fresh witness out.',
  },

  { kind: 'heading', text: 'The week plan — the four-week revision ladder' },

  {
    kind: 'para',
    text: 'The census closes with a schedule, because a map needs a road. The four-week revision ladder assigns the families where their dependencies live. Week 1 takes the linear structures — chapters 2 to 4, opened by chapter 1’s binary search walk: the halving and the absence proof. Week 2 takes the trees — chapters 5 and 6: the walks that descend, the turns that balance, the sifts that serve. Week 3 takes the hash and the graph — chapters 7 and 8: the by-key crafts and the reach crafts. Week 4 takes the synthesis plate — the structure map and costs of 9.1, this census, and the doorstep of 9.3: the whole map run at once. Four weeks. Twelve families. One ladder. And no week re-opens a chapter whose dependencies the reader does not already own.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Week 1 — the linear structures, chapters 2 to 4, opened by chapter 1’s binary search walk. The families: the address arithmetic, the pointer walks, the ring arithmetic, the expression conversions. The witnesses to name cold: berth 37 at base + 144, the reversal M4-M3-M2-M1 with its two re-couplings against 67 shifts, the wrap (7 + 1) mod 8 = 0 with its trap, the fares 104 and 64.',
      'Week 2 — the trees, chapters 5 and 6. The families: the traversal censuses, the BST walks, the rotations, the heapify traces. The witnesses to name cold: the three orders on the twelve-node zone tree, the successor swap 45905, the RR witness 41207-43952-46546 among the four cases, the 7-swap build with Kiran 91’s two-swap insert and the extract that serves Indrayani 96.',
      'Week 3 — the hash and the graph, chapters 7 and 8. The families: the hash censuses with their probe ledgers, the BFS / DFS orders, the union ledger. The witnesses to name cold: m = 7 with its chains of three and the ledgers 2.0 against 1.53, the frontier levels 1 + 3 + 4 = 8 beside the deepest-first corridor, the six merges and the one refusal.',
      'Week 4 — the synthesis plate and the full trace census, chapter 9. The families: all twelve at once. The witnesses to name cold: the choice table and the doubling ladder of 9.1, this lesson’s twelve rows, and the two registers — with the doorstep of 9.3 as the last rung.',
    ],
  },
  {
    kind: 'algorithm',
    title: 'THE WEEKLY CENSUS PASS — one week of the ladder, honestly spent',
    lines: [
      { code: 'for each family on the week’s plate:', note: 'the ladder names the week’s families before the week begins' },
      { code: '  name the family and its chapter of origin', note: 'recognition — the census’s own possession' },
      { code: '  name its flagship witness cold', note: 'the witness is the family’s handle, never the family itself' },
      { code: '  re-derive the family’s law in one step', note: 'why the window halves, why the turn repairs — one step, not the full walk' },
      { code: '  point at the drill that trained it — do not re-walk', note: 'the fresh drills law: the home chapter’s sets own the walk' },
      { code: 're-run two drills from the home chapters’ own sets', note: 'fresh numbers, the same family — recall, kept honest' },
      { code: 're-price the week’s verbs on the cost plate of 9.1', note: 'every family ends beside its bill' },
      { code: 'in week 4: run the whole map at once', note: 'the synthesis plate, this census, the doorstep — the ladder’s last rung' },
    ],
    note: 'One pass, two drills, one re-pricing — the week is short by design, and the re-walk is not in it.',
  },
  {
    kind: 'para',
    text: 'The ladder’s order is the book’s own dependency order, not a preference. The linear structures come first because the trees and the graph stand on them. The level order walk is chapter 4’s queue. The heap’s array is chapter 2’s slab. The flood’s union-find is a forest of linked trees. The hash’s chains are chapter 3’s lists. Break any one of those legs, and the later weeks wobble. The trees hold a week of their own because the branching crafts are the book’s deepest cluster: the traversal censuses, the BST walks with their three-case delete, the rotations with their four cases and the 1.44 fence, the heapify traces. Four families whose drills deserve a week’s spacing from the linear crafts they ride. The hash and the graph come third, as the by-key and reach crafts that generalise the walk. And week 4 is synthesis precisely because it can be nothing else: the plate needs every family on the table at once, and no earlier week owns them all.',
  },
  {
    kind: 'figure',
    caption: 'The four-week revision ladder: week 1 the linear structures (chapters 2 to 4, opened by the binary search walk of chapter 1), week 2 the trees (chapters 5 and 6), week 3 the hash and the graph (chapters 7 and 8), week 4 the synthesis plate and the full trace census — each band carrying its family chips and the flagship witnesses to name cold.',
    svg: ds92WeekPlanSvg(),
  },
  {
    kind: 'para',
    text: 'One warning belongs to the ladder itself. The weeks are a floor for spacing, not a licence for cramming. A family that survives week 1’s pass untouched until the examination will not still be cold-named in week 4. The census pass is cheap precisely so it can be re-run. Cheap things get done. That is the design. The honest rhythm is the ladder’s shape. A full pass in its week. A light pass of the names before the next. And the drills chosen fresh each time. So by week 4 the reader has run the map whole, and the families have been met at least twice under at least two sets of numbers. That is what the synthesis week assumes — and it is all it assumes.',
  },
]

/* Seat 9.2 — “The Craft Census”. Part C: the LAST third: the two
   registers — the GATE multiple-choice face named alongside the
   university implementation face, both riding the one census (B04, the
   GATE lens at book scale); Illustration 4 reads the union ledger’s
   refusal in both registers; the close hands the census toward 9.3’s
   doorstep; then the quiz (pinned key [1, 0, 3, 2, 0]) and the
   exercises — six questions across L1 / L2 / L3, with the drill-ledger
   and two-registers solution figures. */

export const blocks92c: Block[] = [
  { kind: 'heading', text: 'The two registers — and the door they open' },

  {
    kind: 'para',
    text: 'The census has one more division to draw, and it is the one the examination rides. The book’s sources stand in two **registers** — two faces the same craft is examined in. Think of one railway, inspected twice. The GATE CSE Section 4 register asks its traces as multiple choice: a pinned workload, five options, one structure. The university-implementation register asks its sets in the laboratory: build the ring, run the yard, code the rebalance, instrument the flood. The census’s claim — this lesson’s last structural point — is that these are two faces of one body. The GATE trace asks you to recognise the family inside a fresh witness. The laboratory set asks you to perform the family until it runs. Both ride the same twelve families, the same eight chapters of origin, the same shipped witnesses. One craft. Two exams. And neither face can invent a number the other has not pinned.',
  },
  {
    kind: 'para',
    text: 'Read the GATE register through the census, and its questions stop being a syllabus and become a pattern-book. Given this workload, name the structure — the choice table of 9.1 printed as five options. Name the next move of this trace — the walk families, window by window, hop by hop. Which of these orders can this container produce — the frontier bands against the deepest-first corridor. Which repair fixes this tree — the four cases read off a balance factor. What does this ledger’s average price — the cluster against the stride. The register never asks for a paragraph. It asks you to see the family fast. Spot the shape. Pick the name. Move on. And the census is the training for exactly that sight. Its witnesses are always fresh. That is why the fresh drills law and this register were made for each other.',
  },
  {
    kind: 'para',
    text: 'Read the laboratory register through the census and the same families appear as build targets. Reading becomes building. The ring is built to be wrapped and trapped — (7 + 1) mod 8 = 0 and the front 2, rear 1 state as unit tests, not trivia. The yard is run until the two fares print as postfix. The rebalance is coded against the four cases, with the RR witness as the regression test. The table is grown through the rehash 7 → 31 under load. The flood is instrumented find-before-merge, six merges and one refusal in the log. The laboratory’s discipline is the census’s discipline with the hands attached. And a reader who owns the map of this lesson and the drills of the home chapters walks into either register already holding the other. The two faces meet on every family, from the halving walk to the flood. That double service is what one census means.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: the families at book scale',
    text: 'The Section 4 register compresses the whole book into the census’s twelve families. And its most reliable questions are family questions. A probe sequence is the halving walk or the probe ledger. An order list is the frontier or the corridor. A before-and-after pair is a rotation. A component count is the union ledger. Train the transfer, not the recall — the register’s witnesses are always fresh, and the family is the only thing that transfers. The register’s quietest member — which structure does a named algorithm ride — is the doorstep family. And lesson 9.3 owns that door.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. The refusal, read in both registers',
    steps: [
      'Take the flood’s closing witness as chapter 8 pinned it: the seventh track, Ambavane to Fagane, arrives with both FINDs returning the same root — the merge is refused.',
      'So, the GATE face: the item prints the ledger — six merges accepted, the seventh refused — and asks what the refusal certifies. The family is the union ledger, chapter 8; the answer is the cycle: same root means already connected, and the ring’s closing track is precisely the edge a spanning tree must refuse.',
      'Now, the laboratory face: the same witness as a logging exercise — instrument find before merge, run the flood over the cut map, and read the log. The refusal line is not an error; it is the certificate the instrumentation exists to emit.',
      'Check both faces against the census: the component count reads 8 → 2 across the six merges and holds at 2 through the refusal — the East pair alone, the six-station West with North still one — and no fresh witness changes that reading, because the family does not change.',
      'Hence the register law: one witness, two examinations — recognition and construction — and both are the same craft, seen twice. Neither face prints a number the census has not pinned; that is what makes both honest.',
    ],
    answer: 'The refusal of Ambavane to Fagane certifies the cycle — same root, already connected; the GATE item asks what it certifies, the laboratory set asks that it be logged, and the census holds both faces to the same ledger: six merges, one refused, components 8 → 2.',
  },
  {
    kind: 'para',
    text: 'The review now owns its two plates. The structure map of 9.1 named the structures and their prices — the choice table, the growth census, the cost plate. That is the what to choose. The craft census of 9.2 has named the hand-work that runs inside those prices — the twelve families, their chapters of origin, their flagship witnesses, the law each drill trained. That is the what the chosen thing does. Together they are the book’s whole content in reviewable form, and the week plan schedules the owning of them. What remains is not content at all. It is a door.',
  },
  {
    kind: 'para',
    text: 'One door remains, and the next lesson opens it. The census has counted structures no rider has yet mounted. The heap that heapsort will lay sideways. The priority queue that Dijkstra’s shortest path will serve frontier by frontier. The union-find that Kruskal’s minimum spanning tree will refuse cycles with. The red-black tree that carries the AVL’s balance law into the examination register under its own name. Those families belong to the Algorithms book — the shelf’s contract is cross-referenced, never duplicated. And the doorstep’s whole business is the hand-off: which structure each named algorithm rides, and what exactly it asks of the structure. So the census’s last line is a pointer. The map is drawn. The craft is named. The drills are ridden. Step through.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The census pairs each founding family with its flagship witness. Which pairing is the honest one?',
        options: [
          'The binary search walk’s witness is the 67-shift ripple, and the insert ripple’s witness is Kiran 47187 at four probes.',
          'The binary search walk’s witness is Kiran 47187 at four probes, and the insert ripple’s witness is the 67-shift seating of one mid-coach berth.',
          'The grid dialects’ witness is the reversal M4-M3-M2-M1, and the pointer walks’ witness is the 26-element disagreement.',
          'The ring wrap’s witness is the fare 104, and the expression conversions’ witness is (7 + 1) mod 8 = 0.',
          'The address arithmetic’s witness is the frontier census 1 + 3 + 4 = 8, and the BST walk’s witness is berth 37 at base + 144.',
        ],
        answer: 1,
        explain:
          'Option 1 is the census’s own pairing. The halving walk was pinned by Kiran 47187 found at four probes — the windows 15 → 7 → 3 → 1. The ripple was pinned by the 67 shifts a full seventy-two-berth coach rolls for one mid-coach insert. Option 0 swaps the two witnesses. Both numbers are real. Both attachments are wrong. And that swap is exactly the error the census exists to prevent. Option 2 swaps the dialects with the reversal. 168 against 194 is the address arithmetic’s grid witness. M4-M3-M2-M1 is the pointer walk’s. Option 3 swaps the ring with the conversions. The wrap is (7 + 1) mod 8 = 0 with its false-full trap. The conversions own the fares 104 and 64. Option 4 crosses chapters entirely. The frontier census is chapter 8’s witness, and berth 37 is chapter 2’s. Neither belongs to the family named beside it. Name the witness, and you name the family.',
      },
      {
        q: 'Under the fresh drills law, what is the review’s job?',
        options: [
          'The census names the family, pins its chapter of origin, and points at the drills that trained it — the map, not the re-walk.',
          'The review re-walks every flagship trace at full length, chapter by chapter, until each one feels known again.',
          'The review re-prices only the structures the reader likes, leaving the rest to be met for the first time in the examination.',
          'The census replaces the drills: once the family is named, the hand needs no further practice at running it.',
          'The review memorises the flagship witnesses’ digits verbatim, since the examination prints the same numbers in its options.',
        ],
        answer: 0,
        explain:
          'Option 0 is the law’s statement. The drills already built the recall. The census maintains the recognition — the family, the chapter, the witness, the law. Revision that re-performs every trace re-buys what the exercise sets own. Option 1 is the re-walk trap the law exists to prevent. Performing the flagship instance trains the page’s memory, not the transfer. And a fresh witness in the examination exposes the difference at once. Option 2 abandons families to chance — and the examination’s workloads are precisely the ones a reader skips. Option 3 overstates the census. Naming the family without running drills loses the recall the drills built. The map needs the legs. Option 4 misreads the register. The examination’s witnesses are fresh numbers in the family’s shape, and digits memorised are exactly what does not transfer.',
      },
      {
        q: 'The four-week ladder assigns the chapters to the weeks. Which assignment is the pinned one?',
        options: [
          'Week 1 the trees, week 2 the linear structures, week 3 the synthesis plate, week 4 the hash and the graph.',
          'Week 1 the hash, week 2 the graph, week 3 the trees, week 4 the linear structures and the synthesis together.',
          'Week 1 the linear structures, week 2 the hash and the graph, week 3 the trees, week 4 the synthesis plate.',
          'Week 1 the linear structures of chapters 2 to 4, week 2 the trees of chapters 5 and 6, week 3 the hash and the graph of chapters 7 and 8, week 4 the synthesis plate and the full trace census.',
          'Week 1 the synthesis plate, week 2 the trees, week 3 the linear structures, week 4 the hash and the graph — synthesis first, so the map frames every family.',
        ],
        answer: 3,
        explain:
          'Option 3 is the pinned ladder, and its order is the book’s dependency order. The linear structures come first because the trees and the graph stand on them — the level order walk is chapter 4’s queue, the heap’s array chapter 2’s slab. Then come the trees with the balance law. Then the by-key and reach crafts. And only then the synthesis, which needs every family on the table at once. Option 0 inverts the first two weeks and puts the synthesis before the hash and graph it must synthesise. Option 1 leaves the synthesis to share a week with the linear structures, starving both, and opens with the hash whose chains ride the lists of week 1. Option 2 swaps weeks 2 and 3, so the graph’s traversals arrive before the tree walks they generalise. Option 4 puts the synthesis first — impossible, since a map of families is owned only after the families. The ladder’s whole point is that week 4 must be earned.',
      },
      {
        q: 'The census rides two registers. Which statement names them honestly?',
        options: [
          'The GATE register owns the craft outright, and the university register borrows simplified copies of it — the two faces never meet.',
          'The university register is the theoretical face and the GATE register the practical one, so the laboratory owns the map and the examination owns the build.',
          'The GATE traces are the multiple-choice face and the university implementation sets the laboratory face — and both ride the same census.',
          'The registers divide the families between them: the heap and the hash belong to the laboratory, the walks and the trees to the examination.',
          'The registers meet only on the synthesis plate, since every other chapter’s families belong to exactly one of the two faces.',
        ],
        answer: 2,
        explain:
          'Option 2 is the census’s claim. Recognition and construction are two faces of one body — the same twelve families, the same chapters of origin, the same shipped witnesses, examined two ways. Option 0 makes the laboratory a copy-shop. But the implementation sets do not simplify the craft; they perform it. The ring is built to be trapped, not admired. Option 1 inverts the faces. The GATE register is the recognition face, the laboratory the construction face, and neither owns the map alone. Option 3 partitions the families, but no family belongs to one register. The RR witness is a multiple-choice repair and a regression test in the same afternoon. Option 4 confines the meeting to the synthesis plate. Yet every family, from the halving walk to the flood, is examined in both registers — that double service is what one census means.',
      },
      {
        q: 'At book scale, the probe ledger family reads 2.0 against 1.53 on the same fifteen keys. What does the census read from the pair?',
        options: [
          'The same keys and the same slots, two ledgers — the cluster linear probing builds is what the second hash’s stride breaks: Omkar’s five-probe wrap against no passenger paying more than three.',
          'A luckier draw of keys — double hashing’s fifteen happened to hash apart, and a different fifteen would restore the 2.0 average.',
          'A verdict on the structures: the pair retires the BST, since hashing’s ledgers beat the tree’s four probes at every workload and every key shape.',
          'A fixed law of linear probing: the 2.0 average cannot be moved by load factor, table size or tuning — the cluster is the arithmetic’s fate.',
          'The direct-address census itself: the 49,752-slot register priced at one probe each, with the two ledgers as its rounding error.',
        ],
        answer: 0,
        explain:
          'Option 0 is the ledger’s lesson. Thirty probes over fifteen inserts price 2.0. Twenty-three price about 1.53. The keys and the slots are the same. So the seven-probe difference is nothing but the cluster — the runs linear probing grows, which the second hash’s per-key stride refuses to walk through. Omkar’s five-probe wrap is the itemised bill on one side. The cap of three is on the other. Option 1 misreads the control. The keys are pinned and identical, so luck is not a variable the census allows. Option 2 overreaches. The pair compares two hashing disciplines, not hashing against the tree — and the worst-case hash walk is the list’s walk. Option 3 denies the rehash. The growth witness 7 → 31 exists precisely because the load factor is the knob the cluster turns. Option 4 confuses the family. The 49,752-slot waste is the direct-address witness the hash retires, not the open-addressing ledger. The stride, not the luck, is the lesson.',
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
            q: 'The founding crafts, named cold. (a) Name the chapter of origin of each founding family: the binary search walk, the address arithmetic, the pointer walks, the ring arithmetic, the expression conversions. (b) Name each family’s flagship witness. (c) Which two families share a chapter of origin, and which two chapters share the witness pair 45905 and 46546?',
            solution: [
              'Take the families in the census table’s order: the binary search walk, the address arithmetic, the pointer walks, the ring arithmetic, the expression conversions.',
              'So, the chapters of origin. The walk is chapter 1’s — the manifest’s halving. The arithmetic is chapter 2’s — the berth addresses and the grid. The pointer walks are chapter 3’s — the rake and its couplings. And both the ring arithmetic and the expression conversions are chapter 4’s — the queue and the stack, the two disciplines of one chapter.',
              'Now, the flagship witnesses: Kiran 47187 found at four probes with windows 15 → 7 → 3 → 1, beside the absent 46000’s gap; berth 37 at base + 144 with the dialects 168 against 194; the reversal M4-M3-M2-M1 with the insert’s two re-couplings against 67 shifts; the wrap (7 + 1) mod 8 = 0 with the false-full trap at front 2, rear 1; and the fares 104 and 64 read by the shunting yard.',
              'Check the shared chapter: the ring arithmetic and the expression conversions both open their homes in chapter 4 — the queue’s wrap and the stack’s grammar.',
              'Hence the shared witnesses: 45905 and 46546 — Indrayani and Jayant — ride chapter 1’s gap (the absent 46000 falls between them at rows 9 and 10) and chapter 5’s parting (the found and absent walks divide at 46546, with the null link hanging from 45905). One pair of bookings, two chapters, two certificates of the same absence.',
            ],
            answer:
              'Chapters 1, 2, 3, 4 and 4; the witnesses as pinned above; the ring arithmetic and the expression conversions share chapter 4, and chapters 1 and 5 share Indrayani 45905 and Jayant 46546 — the gap’s two ends and the tree’s parting pair.',
          },
          {
            q: 'The ladder, assigned cold. (a) Assign the book’s chapters to the four weeks. (b) Why do the trees hold a week of their own? (c) What does week 4 own that no earlier week can own?',
            solution: [
              'Take the ladder’s law first: each week takes the families where their dependencies live, and no week re-opens what an earlier week has not fenced.',
              'So, the assignment: week 1 the linear structures — chapters 2 to 4, opened by chapter 1’s binary search walk; week 2 the trees — chapters 5 and 6; week 3 the hash and the graph — chapters 7 and 8; week 4 the synthesis plate and the full trace census — chapter 9.',
              'Now, the trees’ week: the branching crafts are the book’s deepest cluster — the traversal censuses, the BST walks with their three-case delete, the rotations with their four cases and the 1.44 · log₂(n + 2) fence, the heapify traces with the sift — four families whose drills deserve a week’s spacing from the linear crafts they ride.',
              'Check the dependency: the heap’s array is chapter 2’s slab, and the level order walk is chapter 4’s queue — the trees’ week must follow the linear week, or the drills re-open chapters the reader has not revised.',
              'Hence week 4: the synthesis plate needs every family on the table at once — the choice table and the growth census of 9.1, this census’s twelve rows, and the doorstep of 9.3 — a whole-map pass no single-family week can imitate.',
            ],
            answer:
              'Week 1 chapters 2 to 4 opened by chapter 1’s walk; week 2 chapters 5 and 6; week 3 chapters 7 and 8; week 4 chapter 9. The trees hold a week for their four-family depth, and week 4 alone owns the whole map at once.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The drill ledger, walked. (a) For each of the twelve families, name the chapter of origin and the flagship witness. (b) State the fresh drills law, and apply it: a classmate plans week 4 as a full re-walk of all twelve flagship traces — correct the plan. (c) The PNR 47187 rides three rows of the ledger — name them.',
            solution: [
              'Take the ledger row by row: the binary search walk (ch. 1), the address arithmetic (ch. 2), the pointer walks (ch. 3), the ring arithmetic (ch. 4), the expression conversions (ch. 4), the traversal censuses (ch. 5), the BST walks (ch. 5), the rotations (ch. 5), the heapify traces (ch. 6), the hash censuses (ch. 7), the BFS / DFS orders (ch. 8), the union ledger (ch. 8).',
              'So, the witnesses in the same order: 47187 at four probes beside 46000’s gap; berth 37 at base + 144 beside the dialects 168 against 194; the reversal M4-M3-M2-M1 with its two re-couplings; the wrap (7 + 1) mod 8 = 0 with the false-full trap; the fares 104 and 64; the three orders on the twelve-node zone tree; the successor swap 45905; the RR witness 41207-43952-46546; the 7-swap build beside Kiran 91’s insert; m = 7 with the ledgers 2.0 against 1.53; the levels 1 + 3 + 4 = 8 beside the corridor; and the six merges plus one refused.',
              'Now, the law: the census names the family, pins its chapter and witness, and points at the drills that trained the hand — the review’s job is the map, not the re-walk.',
              'Check the correction: the classmate’s plan re-buys the walks the exercise sets already own. Week 4 should run the whole map at once — each family named, its witness named cold, its law re-derived in one step — with at most a drill’s worth of fresh practice per family. Never twelve full re-walks.',
              'Hence the three rows 47187 rides: chapter 1’s halving walk (the found probe), chapter 5’s BST walk (the found path 45264 → 47828 → 46546 → 47187), and chapter 7’s hash census (47187 = 7 × 6741, so slot 0, third in her chain) — one booking, three families, three chapters of origin.',
            ],
            answer:
              'The twelve rows as pinned; the law as stated, with week 4 re-censused rather than re-walked; and 47187 riding the halving walk, the BST walk and the division hash — three rows, one booking.',
            figures: [
              {
                caption:
                  'The drill ledger for this solution: twelve rows — one per trace family — each naming its chapter of origin, its flagship witness and the move the drill trained, from the halving walk of chapter 1 to the union ledger of chapter 8.',
                svg: ds92DrillLedgerSvg(),
              },
            ],
          },
          {
            q: 'Two ledgers, one cluster. (a) Re-derive linear probing’s average of 2.0 from its thirty probes. (b) Re-derive double hashing’s 1.53 from its twenty-three. (c) What exactly does the second hash break, and which witness names it on each side? (d) Where does the census put the waste this table retires, and the growth it buys?',
            solution: [
              'Take the ledger family’s control as chapter 7 pinned it: the same fifteen keys, the same table, two open-addressing disciplines.',
              'So, the linear ledger: thirty probes across the fifteen inserts give $30 / 15 = 2.0$ — and the itemised extreme is Omkar’s five-probe wrap past the table’s edge, the six-cluster’s bill.',
              'Now, the double-hashing ledger: twenty-three probes across the same fifteen give $23 / 15 \\approx 1.53$ — and the cap is the witness: no passenger pays more than three.',
              'Check what the stride breaks: the cluster — the runs of consecutive occupied cells that linear probing grows, and that the second hash’s per-key step refuses to walk through. The seven-probe difference between the ledgers is nothing else. And Omkar’s 5 against the cap of 3 names it on the two sides.',
              'Hence the frame: the waste this table retires is the direct-address register — 49,752 slots with 15 seated and 49,737 empty — and the growth it buys is the rehash 7 → 31 when the load climbs, the amortized line that keeps the verbs O(1) anyway.',
            ],
            answer:
              '30 / 15 = 2.0 with Omkar paying 5; 23 / 15 ≈ 1.53 with no bill over three; the second hash’s stride breaks the cluster; the retired waste is the 49,752-slot register, and the growth is the rehash 7 → 31.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The registers, side by side. (a) Write the GATE-register face of the RR witness. (b) Write the laboratory face of the same witness. (c) What does each face take for granted that the other supplies? (d) Why does the census insist both ride one body?',
            solution: [
              'Take the witness as chapter 5 pinned it: the chain 41207 → 43952 → 46546, BF −2 at the top, the straight right-right case.',
              'So, the GATE face: a before-and-after pair with five options — the repair is one left rotation at 41207, promoting 43952 to the root with 41207 at its left and 46546 at its right; height 1, every BF 0, and the census strip reads three nodes, two links re-directed, one head change, no data moved.',
              'Now, the laboratory face: the same witness as a build target — code the four cases, take the RR chain as the regression test, and assert the after-state: every balance factor zero and the head re-assigned in constant pointer work.',
              'Check the division of labour: the examination face takes the pointer mechanics for granted and tests recognition — which turn, which case; the laboratory face supplies exactly those mechanics and tests construction — the turn that runs. What one assumes, the other builds.',
              'Hence the one-body claim: the family does not change between the registers — a reader who can recognise the repair but not write it, or write it but not name its case, owns half a craft; the census maintains both halves because the examination and the bench both draw from it.',
            ],
            answer:
              'The GATE face: name the one-turn repair of the RR chain (41207-43952-46546, BF −2 to every BF 0, O(1) pointer work); the laboratory face: implement and regression-test the four cases; each face assumes what the other supplies — recognition against construction — and one census holds both.',
            figures: [
              {
                caption:
                  'The two registers for this solution: the GATE register’s five recognition faces — workload to structure, the next move of a trace, the orders a container can produce, the repair a witness needs, the ledger read — beside the laboratory register’s five construction faces, from building the ring to running the flood, on one census.',
                svg: ds92RegisterSvg(),
              },
            ],
          },
          {
            q: 'An examiner’s full census, GATE style. Five bare witnesses arrive with no names attached: (i) 104, (ii) (7 + 1) mod 8 = 0, (iii) 45905, (iv) the levels 1 + 3 + 4 = 8, (v) six merges plus one refused. Name each witness’s family and chapter of origin, and say in one step what it certifies. (vi) Which witness names a number the census counts twice, and why twice?',
            solution: [
              'Take the witnesses one at a time and read the family off the shape, not the digits. That is the transfer the register pays for.',
              'So, (i): 104 is a fare — the expression conversions of chapter 4. The infix (40 + 12) × 2 read by the shunting yard as 40 12 + 2 ×, and its partner fare 64 (from 40 + 12 × 2) is the same four tokens under a different grammar: precedence certified in digits.',
              'Now, (ii): the wrap is the ring arithmetic of chapter 4 — the rear at 7 lands at slot 0 — and its partner witness is the false-full trap at front 2, rear 1: the fence that keeps a bounded circle’s ends legible.',
              'So, (iii): 45905 is Indrayani — chapter 1’s manifest row 9, the left end of the absent 46000’s gap — and chapter 5’s successor, the right subtree’s leftmost, who takes the root’s seat when Harsh 45264 cancels. Now (iv): the levels are the BFS order of chapter 8 — the single source, the three one-hop stations, the four two-hop stations, 1 + 3 + 4 = 8, the whole network within two hops. And (v): the ledger is chapter 8’s union ledger — six merges carrying the components 8 → 2, with the refusal of Ambavane to Fagane certifying the cycle.',
              'Check (vi): 45905 is counted twice — the same PNR is the gap’s left end on the manifest and the delete’s stand-in on the tree — and its partner 46546 rides the same double duty: the gap’s right end and the parting node of the two search walks.',
              'Hence the census rule the examiner is drilling: identify the family first — a fare is a conversion, a wrap is a ring, a level sum is a frontier, a refusal is a union — and the digits then name themselves.',
            ],
            answer:
              '(i) the expression conversions, ch. 4; (ii) the ring arithmetic, ch. 4; (iii) the binary search walk’s absence proof, ch. 1, and the BST walk’s delete, ch. 5; (iv) the BFS order, ch. 8; (v) the union ledger, ch. 8; and 45905 — with 46546 — counts twice: the manifest’s gap and the tree’s parting and successor.',
          },
        ],
      },
    ],
  },
]


export const lesson92: Lesson = {
  id: 'ds-craft-census',
  number: '9.2',
  title: 'The Craft Census',
  concepts: [
          'THE TRACE FAMILIES re-censed by family with their chapter of origin',
          'THE FRESH DRILLS LAW: the census names the family, the exercises drilled it',
          'THE WEEK PLAN: the four-week revision ladder',
          'The university-implementation register named alongside the GATE traces',
          'The two registers as one census: the multiple-choice face and the laboratory face',
  ],
  objectives: [
          'Census the founding crafts: the search walk, the address arithmetic, the pointer walks, the ring',
          'Census the branching crafts: the traversals, the BST walks, the rotations, the heapify traces',
          'Census the later crafts: the hash censuses, the probe ledgers, the BFS/DFS orders, the union ledger',
          'Walk the four-week revision ladder',
          'Read the two registers: the GATE traces and the implementation sets',
  ],
  prerequisites: ['ds-structure-map-costs'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks92a,
    ...blocks92b,
    ...blocks92c,
  ],
}
