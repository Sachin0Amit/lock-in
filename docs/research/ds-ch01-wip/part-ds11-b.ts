import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* THE BINARY WALK — the same fifteen-cell roster halved: the four     */
/* probes at mid positions 8, 12, 10, 11 for Kiran PNR 47187, with     */
/* the narrowing low–high windows drawn (PIN A06: found at the 4th).   */
/* ------------------------------------------------------------------ */
function ds11BinaryWalkSvg(): string {
  const W = 780
  const H = 340
  const x0 = 34
  const pitch = 47
  const cellW = 45
  const pnrAt = (i: number): string => [
    '42917', '43118', '43452', '43780', '44019', '44296', '44603',
    '45264', '45905', '46546', '47187', '47731', '48264', '48918', '49357',
  ][i - 1]
  const probed = [8, 12, 10, 11]
  let strip = ''
  for (let i = 1; i <= 15; i++) {
    const x = x0 + (i - 1) * pitch
    const isP = probed.indexOf(i) >= 0
    strip +=
      '<rect x="' + x + '" y="52" width="' + cellW + '" height="34" rx="3" fill="' +
      (isP ? '#e2e8f0' : 'none') + '" stroke="' + (isP ? '#7c3aed' : '#94a3b8') +
      '" stroke-width="' + (isP ? '2' : '1') + '"/>' +
      '<text x="' + (x + cellW / 2) + '" y="67" text-anchor="middle" font-size="12" font-weight="' +
      (isP ? '700' : '400') + '" fill="' + (isP ? '#1e293b' : '#334155') + '">' + i + '</text>' +
      '<text x="' + (x + cellW / 2) + '" y="82" text-anchor="middle" font-size="12" fill="' +
      (isP ? '#1e293b' : '#64748b') + '">' + pnrAt(i) + '</text>'
  }
  const probes = [
    { n: 1, low: 1, high: 15, mid: 8, name: 'Harsh', pnr: '45264', verdict: 'too small — keep 9 to 15', color: '#2563eb' },
    { n: 2, low: 9, high: 15, mid: 12, name: 'Laxmi', pnr: '47731', verdict: 'too large — keep 9 to 11', color: '#2563eb' },
    { n: 3, low: 9, high: 11, mid: 10, name: 'Jayant', pnr: '46546', verdict: 'too small — keep 11 alone', color: '#2563eb' },
    { n: 4, low: 11, high: 11, mid: 11, name: 'Kiran', pnr: '47187', verdict: 'found — the 4th probe', color: '#059669' },
  ]
  let blocks = ''
  for (const p of probes) {
    const top = 104 + (p.n - 1) * 54
    const xLow = x0 + (p.low - 1) * pitch
    const xHigh = x0 + (p.high - 1) * pitch + cellW
    const xMid = x0 + (p.mid - 1) * pitch
    let b =
      '<rect x="' + xLow + '" y="' + top + '" width="' + (xHigh - xLow) + '" height="18" rx="3" fill="#e2e8f0" stroke="' + p.color + '" stroke-width="1.5"/>' +
      '<rect x="' + xMid + '" y="' + top + '" width="' + cellW + '" height="18" rx="3" fill="' + p.color + '"/>' +
      '<text x="' + (xMid + cellW / 2) + '" y="' + (top + 13) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">mid ' + p.mid + '</text>'
    if (p.high - p.low >= 2) {
      b +=
        '<text x="' + (xLow + 5) + '" y="' + (top + 13) + '" font-size="12" fill="#64748b">low</text>' +
        '<text x="' + (xHigh - 5) + '" y="' + (top + 13) + '" text-anchor="end" font-size="12" fill="#64748b">high</text>'
    }
    b +=
      '<text x="34" y="' + (top + 32) + '" font-size="12" fill="#1e293b">probe ' + p.n +
      ' · low ' + p.low + ' · high ' + p.high + ' · mid ' + p.mid + ' → ' + p.name + ', PNR ' + p.pnr + ' · ' + p.verdict + '</text>'
    blocks += b
  }
  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The binary walk for Kiran PNR 47187: probes at mid positions eight, twelve, ten and eleven, with the low-to-high window halving from fifteen cells to seven to three to one; found at the fourth probe." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="34" y="24" font-size="14" font-weight="700" fill="#1e293b">The binary walk — Kiran, PNR 47187, on the fifteen-cell ledger</text>' +
    '<text x="34" y="42" font-size="12" fill="#64748b">Each probe reads the mid of the live low–high window; each verdict halves it.</text>' +
    strip + blocks +
    '<text x="34" y="322" font-size="12" font-weight="700" fill="#334155">The window halves 15 → 7 → 3 → 1 — at most ⌈log₂ 15⌉ = 4 probes on fifteen rows.</text>' +
    '</svg>'
  )
}

export const blocks11b: Block[] = [
  { kind: 'heading', text: 'The sorted ledger: the walk that halves' },

  {
    kind: 'para',
    text: 'The Hadshi desk asks its question of the column that keeps the promise: is PNR 47187 — Kiran, the desk believes — booked on the 8:05? On a PNR-sorted ledger, one glance anywhere retires half the candidates, and that single fact is worth slowing down for. Open the roster at any row, read its PNR, compare it with the target once, and the ascending order certifies a verdict about *every* row on one side of your finger: all of them are too small, or all of them are too large. Sortedness is not a convenience. It is a licence to discard, and the halving walk that follows is the discipline of spending that licence one probe at a time.',
  },

  {
    kind: 'para',
    text: 'The walk keeps three names for the portion of the ledger still under suspicion — the **candidate window**. **low** is its first position, **high** its last, and **mid** the row the next probe reads: the computed middle of the window, interrogated on the spot. Before any probe, the window is the whole roster: low 1, high 15. Each probe reads mid, compares its PNR with the target once, and re-draws the window by verdict. The walk halts in one of two ways: the mid PNR equals the target — found — or the window empties, low overtaking high. And emptiness, on a sorted ledger, is an answer with an address, as the absent walk below will show.',
  },

  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'PNR at mid **equals** the target — found: the position is the answer, and the walk stops.',
      'PNR at mid is **smaller** than the target — the verdict is *too small*: the target, if booked, rides above mid, so mid and every row left of it are discarded unread.',
      'PNR at mid is **larger** than the target — the verdict is *too large*: the target rides below mid, so mid and every row right of it are discarded unread.',
    ],
  },

  {
    kind: 'para',
    text: 'Read the second and third verdicts again and notice what dares to happen: rows are thrown away unread. That is only sound because the ascending PNR order is a promise about every discarded row — each one is provably not the target, certified by a single comparison at mid. On the name column the identical sentence would be a guess, because no promise backs it; the warn callout of the previous section is the standing refutation. This is the entire difference between the two worlds of this lesson, and it compresses into one line: a verdict is only as strong as the promise that certified it.',
  },

  {
    kind: 'algorithm',
    title: 'BINARY-SEARCH — the halving walk on the sorted ledger',
    lines: [
      { code: 'binarySearch(manifest, targetPNR):', note: 'the window low..high is the live suspicion' },
      { code: '  low = 1;  high = length(manifest)' },
      { code: '  while low <= high:' },
      { code: '    mid = (low + high) / 2, rounded down    # the probe reads this row' },
      { code: '    read manifest[mid].pnr                  # one probe: one read, one compare' },
      { code: '    if manifest[mid].pnr == targetPNR:' },
      { code: '      return mid                           # found — the position' },
      { code: '    else if manifest[mid].pnr < targetPNR:' },
      { code: '      low = mid + 1                         # too small: ride higher' },
      { code: '    else:' },
      { code: '      high = mid - 1                        # too large: ride lower' },
      { code: '  return "absent"                          # window empty: absence certified' },
    ],
    note: 'Termination is structural: every probe discards mid itself, so the window shrinks by at least one row each time; on fifteen rows the walk cannot run past four probes.',
  },

  {
    kind: 'para',
    text: 'Now walk it aloud, exactly as an examination will one day ask you to. The target is 47187; the ledger is the same fifteen-row roster; every probe below names its window, its mid, the PNR read, and the verdict that PNR earned. The refunds desk believes the booking belongs to Kiran, and the walk will confirm this only when Kiran’s own row is finally read — organisation accelerates the *search*, never the *proof*. Four probes follow, each with its window drawn; the figure beneath the ledger draws the same walk as a picture of windows collapsing.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Kiran, PNR 47187 — the halving walk on the sorted ledger',
    steps: [
      'Take the PNR-sorted roster, positions 1 through 15, and the target 47187. The window opens as the whole ledger: low 1, high 15.',
      'Now, probe 1: low 1, high 15, mid 8 — read Harsh, PNR 45264. Since 45264 < 47187, the verdict is *too small*: Kiran rides higher, so positions 1 to 8 are discarded and the window narrows to 9 through 15.',
      'So, probe 2: low 9, high 15, mid 12 — read Laxmi, PNR 47731. Since 47731 > 47187, the verdict is *too large*: keep positions 9 through 11.',
      'Now, probe 3: low 9, high 11, mid 10 — read Jayant, PNR 46546. Since 46546 < 47187, the verdict is *too small*: keep position 11 alone.',
      'Check, probe 4: low 11, high 11, mid 11 — read Kiran, PNR 47187. Equal — found, on the fourth probe.',
    ],
    answer: 'Kiran rides at position 11; the halving walk read positions 8, 12, 10, 11 — found at the 4th probe.',
  },

  {
    kind: 'table',
    caption: 'The probe ledger of the halving walk — four probes, each naming its window, its mid, the PNR read and the verdict earned.',
    head: ['Probe', 'low', 'high', 'mid', 'PNR read', 'Verdict'],
    rows: [
      ['1', '1', '15', '8', 'Harsh — 45264', 'too small → keep 9 to 15'],
      ['2', '9', '15', '12', 'Laxmi — 47731', 'too large → keep 9 to 11'],
      ['3', '9', '11', '10', 'Jayant — 46546', 'too small → keep 11'],
      ['4', '11', '11', '11', 'Kiran — 47187', 'found — position 11'],
    ],
  },

  {
    kind: 'figure',
    caption: 'The binary walk. The fifteen-cell ledger with the four probes at mid positions 8, 12, 10 and 11; each row beneath draws the live low–high window — fifteen cells, then seven, then three, then one — with the mid cell filled and every verdict labelled.',
    svg: ds11BinaryWalkSvg(),
  },

  {
    kind: 'para',
    text: 'Put the four probes side by side and read the windows: fifteen cells under suspicion, then seven, then three, then one. Every verdict halves the window — at best halves it; that is the ceiling of what one comparison can buy — and four probes is what fifteen rows cost under that law. Even Omkar, the by-name worst case at fifteen probes, sits inside this law: organised by PNR, the deepest target on this roster is still found, or refuted, within four reads. The chain 15 → 7 → 3 → 1 is worth memorising as a shape, because it is the shape of every halving argument this book will ever make.',
  },

  {
    kind: 'para',
    text: 'A discipline note, because the walk invites improvisation. The mid is not a suggestion — it is the computed middle of the live window, and every trace in this book reads exactly that row. A clerk who "skips ahead" to a promising row has not sped the walk up; he has left the licence behind, because the halving argument prices only the computed mid. The examination form tests precisely this: a trace question hands you a roster, a target and a mid convention, and the probes follow mechanically — positions 8, 12, 10, 11 are not cleverness, they are arithmetic. Learn to run that arithmetic cold, and no trace question can surprise you.',
  },

  {
    kind: 'para',
    text: 'The desk’s second query looks harder: PNR 46000 — a booking cancelled in the system, refund pending — must be shown to be *absent*, and absence is exactly what brute force certifies worst. The halving walk answers it in the same four probes. Probe 1 reads mid 8: Harsh, 45264 — too small, keep 9 to 15. Probe 2 reads mid 12: Laxmi, 47731 — too large, keep 9 to 11. Probe 3 reads mid 10: Jayant, 46546 — too large, keep 9 alone. Probe 4 reads mid 9: Indrayani, 45905 — too small, so low moves to 10 and overtakes high at 9. The window is empty: 46000 books no berth on the 8:05.',
  },

  {
    kind: 'table',
    caption: 'The absent walk for PNR 46000 — four probes, the window emptying to nothing between Indrayani and Jayant.',
    head: ['Probe', 'low', 'high', 'mid', 'PNR read', 'Verdict'],
    rows: [
      ['1', '1', '15', '8', 'Harsh — 45264', 'too small → keep 9 to 15'],
      ['2', '9', '15', '12', 'Laxmi — 47731', 'too large → keep 9 to 11'],
      ['3', '9', '11', '10', 'Jayant — 46546', 'too large → keep 9'],
      ['4', '9', '9', '9', 'Indrayani — 45905', 'too small → low 10 > high 9: window empty, absent'],
    ],
  },

  {
    kind: 'para',
    text: 'Notice what the empty window is: not a shrug, but an address. The walk’s last live suspicion sat between Indrayani at 45905 and Jayant at 46546, and 46000 falls precisely in that gap — so the verdict names the **insertion point**: the position where a 46000 booking would sit, behind Indrayani and ahead of Jayant, had it existed. The halving walk therefore answers two questions for the price of one — is the key present, and if not, where does it belong — and the second answer is not a curiosity. Chapter 2 prices insertion into sorted structures, and the insertion point is exactly where that price is paid. On the refunds desk, the address settles the dispute the telegraph could not: the booking was cancelled before the manifest was printed, and the manifest is right.',
  },

  {
    kind: 'derivation',
    title: 'The worst-case law on fifteen rows',
    statement: 'Why can no target on the fifteen-row PNR-sorted ledger — present or absent — ever cost the halving walk more than 4 probes?',
    steps: [
      { label: 'Take', explanation: 'the best any single probe can do is halve the candidate window: one read, one comparison, and the half that cannot contain the target is discarded unread.' },
      { label: 'So,', formula: '15 \\to 7 \\to 3 \\to 1', explanation: 'the window shrinks at least this fast — fifteen rows, then the seven above the first mid, then three, then one. Both pinned walks traced exactly this chain.' },
      { label: 'Now,', formula: '2^3 = 8 < 15 \\le 16 = 2^4', explanation: 'a walk of $k$ probes conquers every ledger of at most $2^k$ rows: three probes conquer only 8 rows, four conquer 16.' },
      { label: 'Hence', formula: '\\lceil \\log_2 15 \\rceil = 4', explanation: 'the worst case is the ceiling of log₂ 15 — and both walks of this section, the found walk and the absent walk, paid exactly 4.' },
    ],
    result: '**⌈log₂ 15⌉ = 4 probes** — the ceiling law, pinned by the power sandwich $2^3 = 8 < 15 \\le 16 = 2^4$; both walks paid exactly 4.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The halving law',
    text: 'On a sorted ledger of $n$ rows, the halving walk’s worst case is $\\lceil \\log_2 n \\rceil$ probes — the ceiling of the base-two logarithm. On the 8:05’s fifteen rows the law reads ⌈log₂ 15⌉ = 4, and both walks of this section paid exactly 4: the found walk and the absent walk alike. The same law scales without sentiment — 6 probes on the Diwali Special’s sixty rows, 11 on the Mela’s twelve hundred — the numbers the next section counts carefully. Every doubling of the ledger adds at most one probe to the worst case.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'candidate window', def: 'The live suspicion — the contiguous run of positions that could still hold the target, named by its ends low and high.' },
      { term: 'low / high', def: 'The first and last positions of the candidate window; the walk certifies absence when low overtakes high.' },
      { term: 'mid', def: 'The position the next probe reads: the computed middle of the window, rounded down — never a guess.' },
      { term: 'insertion point', def: 'The gap an absent key would occupy — the address the empty window names between two neighbouring rows.' },
      { term: 'ceiling ⌈ ⌉', def: 'The smallest whole number at least as large as the value beneath — ⌈log₂ 15⌉ = 4 because 15 sits strictly between 8 and 16.' },
    ],
  },

  {
    kind: 'para',
    text: 'The unit never changed. Every probe in this section was one read plus one compare, priced identically to the linear scan’s probes; only the *order* of reads differed, and the order was licensed by the sort. Nine probes for Indrayani by name, four for Kiran by PNR, on the same sheet, in the same unit — that is the whole difference organisation made, and it is already countable. The vocabulary for the pattern — a walk whose worst case grows like $O(\\log n)$ against one that grows like $O(n)$ — is borrowed from the shelf’s Algorithms book, and lesson 1.3 opens that loan properly: what the notation promises, what it hides, and why this book returns the analysis craft and keeps the per-structure price table.',
  },

  {
    kind: 'para',
    text: 'Two honesty notes close the section, because the ledger’s power was bought, not found. Someone sorted the manifest — the reservation system paid that cost once, at print time, and every query since has been drawing down the single payment; what the sort itself costs is a question the Algorithms book owns, and we cross-reference it rather than duplicate it. And a ledger that outgrows paper is a different engineering world — the disk-scale structures of Database Management Systems, where the same halving idea grows into B+ trees, cross-referenced at chapter 5 of this book’s tour. For the AVR’s fifteens and sixties, paper suffices; for the Mela’s twelve hundred, we need only count. Before the section closes, set the two ledgers side by side at their worst cases — fifteen probes against four on the 8:05 — and notice that the comparison is not complete until the bigger rosters are counted, because brute force’s price and organisation’s price diverge precisely as the crowds grow. The counting is next.',
  },
]
