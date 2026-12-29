import type { Lesson } from '../../src/data/library/types'
function ds2RConceptMapSvg(): string {
  const ink = '#1e293b', mid = '#334155', sec = '#64748b', light = '#94a3b8',
    panel = '#e2e8f0', blue = '#2563eb', green = '#059669', violet = '#7c3aed',
    amber = '#d97706'
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const p: string[] = []
  const stations = [
    { tag: 'seat 2.1 · the contract', name: 'The Contiguous Coach', wit1: 'berth 37 → base + 144', wit2: 'the 67-shift · 73rd refused', q: 'asks: what does contiguity buy and charge?' },
    { tag: 'seat 2.2 · the arithmetic', name: 'The Address Arithmetic', wit1: '(3,25) → 168 vs 194 · 104 bytes', wit2: '576 cells · 2,304 bytes', q: 'asks: how does memory map the grid?' },
    { tag: 'seat 2.3 · the bytes', name: 'The String Boards', wit1: 'Ghodegoan 9 + NUL = 10 bytes', wit2: 'Fagane + Hadshi = 13 bytes', q: 'asks: where does the string end?' },
  ]
  const xs = [36, 424, 812], w = 250, y = 66, h = 138
  p.push('<text x="36" y="26" ' + F + ' font-size="13" fill="' + ink + '" font-weight="600">Unit 2 in one frame — three stations, three named edges</text>')
  p.push('<text x="36" y="45" ' + F + ' font-size="11.5" fill="' + sec + '">each station carries its question and its pinned witnesses · the ch.3 doorstep waits at the end of the line</text>')
  for (let i = 0; i < 3; i++) {
    const x = xs[i], cx = x + w / 2
    p.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + blue + '" opacity="0.08"/>')
    p.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="none" stroke="' + blue + '" stroke-width="1.4"/>')
    p.push('<text x="' + cx + '" y="' + (y + 24) + '" ' + F + ' font-size="11.5" fill="' + amber + '" text-anchor="middle" font-weight="600">' + stations[i].tag + '</text>')
    p.push('<text x="' + cx + '" y="' + (y + 48) + '" ' + F + ' font-size="13.5" fill="' + ink + '" text-anchor="middle" font-weight="600">' + stations[i].name + '</text>')
    p.push('<text x="' + cx + '" y="' + (y + 73) + '" ' + F + ' font-size="11.5" fill="' + green + '" text-anchor="middle" font-weight="600">' + stations[i].wit1 + '</text>')
    p.push('<text x="' + cx + '" y="' + (y + 91) + '" ' + F + ' font-size="11.5" fill="' + green + '" text-anchor="middle" font-weight="600">' + stations[i].wit2 + '</text>')
    p.push('<line x1="' + (x + 16) + '" y1="' + (y + 103) + '" x2="' + (x + w - 16) + '" y2="' + (y + 103) + '" stroke="' + panel + '" stroke-width="1"/>')
    p.push('<text x="' + cx + '" y="' + (y + 122) + '" ' + F + ' font-size="10.5" fill="' + sec + '" text-anchor="middle">' + stations[i].q + '</text>')
  }
  const edges = [['the arithmetic', 'beneath the promise'], ['the boards', 'the berths hold']]
  for (let i = 0; i < 2; i++) {
    const x1 = xs[i] + w + 8, x2 = xs[i + 1] - 18, ym = y + 69, c = (x1 + x2) / 2
    p.push('<line x1="' + x1 + '" y1="' + ym + '" x2="' + x2 + '" y2="' + ym + '" stroke="' + blue + '" stroke-width="1.6"/>')
    p.push('<polygon points="' + (x2 + 10) + ',' + ym + ' ' + x2 + ',' + (ym - 5) + ' ' + x2 + ',' + (ym + 5) + '" fill="' + blue + '"/>')
    p.push('<text x="' + c + '" y="' + (ym - 16) + '" ' + F + ' font-size="10" fill="' + sec + '" text-anchor="middle">' + edges[i][0] + '</text>')
    p.push('<text x="' + c + '" y="' + (ym + 24) + '" ' + F + ' font-size="10" fill="' + sec + '" text-anchor="middle">' + edges[i][1] + '</text>')
  }
  p.push('<line x1="937" y1="' + (y + h + 4) + '" x2="937" y2="244" stroke="' + blue + '" stroke-width="1.6"/>')
  p.push('<polygon points="937,252 932,244 942,244" fill="' + blue + '"/>')
  p.push('<text x="925" y="222" ' + F + ' font-size="10" fill="' + sec + '" text-anchor="end">the coupling</text>')
  p.push('<text x="925" y="238" ' + F + ' font-size="10" fill="' + sec + '" text-anchor="end">answers</text>')
  p.push('<rect x="36" y="252" width="1026" height="58" rx="9" fill="' + violet + '"/>')
  p.push('<text x="549" y="275" ' + F + ' font-size="12.5" fill="#ffffff" text-anchor="middle" font-weight="600">THE DOORSTEP · ch.3 Linked Lists — the coupling answers the fixed-capacity honesty</text>')
  p.push('<text x="549" y="296" ' + F + ' font-size="11.5" fill="#ffffff" text-anchor="middle">a coach that grows by re-coupling · inserts without shifting a full house · walks instead of computing</text>')
  p.push('<text x="36" y="338" ' + F + ' font-size="11.5" fill="' + mid + '">the register this unit paid: access O(1) · update O(1) · head insert O(n) · tail delete O(1) — the cost table drawn in full below</text>')
  return '<svg viewBox="0 0 1120 352" role="img" aria-label="Unit 2 as a concept map: three stations — the contiguous coach, the address arithmetic, the string boards — each carrying its pinned witnesses and its question, joined by three named edges to the linked-list doorstep of chapter 3, where the coupling answers the fixed-capacity honesty.">' + p.join('') + '</svg>'
}

export const blocks2Ra: Block[] = [
  { kind: 'heading', text: 'The Unit Recited' },
  { kind: 'para', text: 'Unit 2 asked one big question, in three moves. This review is the fourth move. Count it on your fingers. Three content seats plus this completion review make four lessons — the unit census. Seat 2.1, *Arrays: the Contiguous Contract*, walked the book’s first structure onto the table. Picture a coach with 72 berths. The berths are numbered 1..72. Each berth holds one roster record — a 4-byte PNR — per berth. The contract was named honestly, in three clauses. Clause one: **CONTIGUOUS**, so berth i+1 sits immediately after berth i in memory. Clause two: **FIXED CAPACITY**, so the 72 cells are declared at build time and the coach never grows mid-journey. Clause three: **CONSTANT-TIME ACCESS**, so berth i is computed, never searched — chapter 1’s $O(1)$ witness, made mechanical. The witnesses followed the clauses. Berth 37 sits at base + 4·(37−1) = base + 144. The adjacency is symmetric arithmetic — 23 berths forward from berth 37 to berth 60, 36 berths back to berth 1. And the **insert trap** charged the contract its fee: seating a walk-up at berth 5 of the full coach shifts berths 6..72, which is 72 − 5 = 67 shifts. The 73rd passenger is refused at the door. That is the whole unit in one paragraph. Take it slowly. Every number will come back below, with its own little walk.' },
  { kind: 'para', text: 'Seat 2.2, *The Address Arithmetic*, opened the machine level beneath the contract. Down there, memory is a numbered byte street. The 1D law locates any cell in one multiply and one add — $\\mathrm{LOC}(A[i]) = \\mathrm{base} + w \\cdot (i-1)$, with $w = 4$ bytes pinned — and on the 15-name roster it seats Indrayani, position 9, at base + 32. One multiply, one add. That is the whole machine trick. Next came the reservation grid $R[1..8][1..72]$ — 8 coaches × 72 berths. It holds 576 cells, 2,304 bytes. And here is the seat’s central honesty. Memory does not store a grid at all. It stores a line. A **dialect** — the folding rule that lays a grid onto the line — decides the fold. **Row-major** lays coach by coach. It seats berth (3,25) at element offset 72·(3−1) + (25−1) = 168, byte offset 672. **Column-major** lays berth by berth. It seats the very same berth at 8·(25−1) + (3−1) = 194, byte offset 776. The two maps disagree by 26 elements, 104 bytes, on one berth. The exam’s two formula families were walked on that same berth: 0-based (2,24) and 1-based (3,25) name the SAME cell at byte offset 672. Then the traps. The **w-trap** doubled the record to 8 bytes, and the grid to 4,608 bytes, without touching its 576 cells. The **bay extension** stacked 8 × 72 × 3 = 1,728 cells, with level 2 of coach 3 berth 25 at element offset 744.' },
  { kind: 'para', text: 'Seat 2.3, *Strings as Structures*, asked the one question a character array cannot dodge: where does the string end? The station-name board answered twice. Two ways to mark the end, and each way has its own price tag. The **NUL sentinel** — C’s answer — ends every string with a zero byte. So the byte census is always len + 1. The eight names Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan and Hadshi hold 8, 8, 7, 7, 7, 6, 9 and 6 characters. With the sentinel riding, they take 9, 9, 8, 8, 8, 7, 10 and 7 bytes — the sentinel always rides. The **length prefix** — Pascal’s answer — stores the length in a leading byte. It ties the sentinel on space for this board, and it wins the length access. The prefix reads Ghodegoan’s 9 in one. strlen on Ghodegoan walks 9 probes to find the NUL. The witnesses closed the census honestly. A NUL inside the payload truncates: a board holding Amba NUL vane reads as Amba, 4 characters — the census silently wrong. Fagane + Hadshi concatenate to 12 characters, 13 bytes null-terminated. A 16-slot board holds Ghodegoan at 10 of 16 slots, but a concatenation needing 20 slots overflows it. And the roster’s longest name, Indrayani, takes 9 characters and 10 bytes with the sentinel riding.' },
  { kind: 'para', text: 'The unit is examinable, and its register is standing. GATE CSE Section 4, *Programming and Data Structures*, names arrays, address arithmetic and string walks among its permanent families. The address trace and the formula census are the exam’s two honest forms. The complexity identification rides behind them. Unit 1 opened that register with the probe walks and the ADT contract. This unit paid the register’s first rows. Access is $O(1)$. Update is $O(1)$. Head insert is $O(n)$, with the 67-shift witness. Tail delete is $O(1)$. If the review has one exam-facing promise, it is this. By the weekend you can compute any berth’s address in either dialect, cold. You can count any insert’s shifts. You can census any string board. And you can do it all with the coach, the grid and the board in your head, rather than on your screen. That promise is the goal of this review. Keep score as you read.' },
  { kind: 'callout', tone: 'insight', title: 'The unit in one sentence', text: 'The array is a promise about addresses, and every promise has a price. Contiguity buys the arithmetic: any cell is computed in one multiply and one add, first berth or last. And contiguity charges fees: the shifting, the refusal, and the end-marker discipline. Or in one line: the array computes where other structures must walk, and it pays for that every time the data must move. The string is the same promise in miniature. It is an array of characters, plus a policy for where the ending is kept. Read the sentence twice. Once for the promise, once for the price.' },
  { kind: 'para', text: 'How does this review work? Five moves, in the order the unit taught them. First, the world is recited whole. Then every number which follows has an address, not a footnote. Second, the concept map is walked edge by edge — three stations, three named edges, and each edge is a question. Third, every pinned witness is re-run, not merely named. The offsets are recomputed. The shifts are recounted. The byte boards are re-censused. Fourth, the craft census drills the three standing exam forms on a fresh berth no seat has walked — and lays out the week plan. Fifth, the doorstep: chapter 3, *Linked Lists*, where the coupling answers the fixed-capacity honesty this unit kept refusing to hide. Read with a pencil. A review is a re-run, or it is nothing.' },
  { kind: 'heading', text: 'The World, Recited Whole' },
  { kind: 'para', text: 'Let me show you our world once more. The Amba Valley Railway is a narrow-gauge heritage line in the Sahyadri foothills, and it is ours. It has eight stations — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan and Hadshi. A morning service departs Ambavane at 8:05. It carries fifteen passengers on its roster, and each passenger holds a five-digit PNR. Chapter 1 walked that roster as a ledger of probes. This unit gave every record an address. The service’s rake carries eight coaches, C1 through C8. Each is a 72-berth coach, with berths numbered 1..72 and one 4-byte PNR record per berth. Beneath the rake sits the reservation grid — 8 coaches × 72 berths = 576 cells, 2,304 bytes. Above the platforms hangs the station-name board, and its eight names are the string world’s whole cast. Four structures carry the unit: the coach, the grid, the board and the roster. Say the station names out loud once. They will feel like old friends by the weekend.' },
  { kind: 'para', text: 'Why this world, again? Because every number in the unit is a measurement on it. And every measurement is re-derivable by hand. Seventy-two berths is a census you can check cell by cell in under a minute. 576 cells and 2,304 bytes is one multiplication. The eight-name board is short enough to census aloud. The discipline is the study-never-reproduce law. The books whose arcs this unit absorbed — Skiena’s structure trade-offs, CS:APP’s machine-level arrays, the web register’s formula census — are cited as sources and walked on our own railway, never copied. So the reviews of this book re-run witnesses on the coach, the grid, the board and the roster every time. The same four structures, again and again, until the world itself becomes the mnemonic. Small world, honest numbers. That is the trick.' },
  { kind: 'para', text: 'The world is chapter 1’s world, carried whole — and now priced as memory. The 15-roster that chapter 1’s probe walks searched? It is the same roster the 1D law now seats at base + 32 for Indrayani. The berth arithmetic that stood quietly under chapter 1’s $O(1)$ promise is now the contract’s first clause, written in bytes. And the cost table chapter 1 previewed has its first real rows, priced on a structure that exists. The cross-references stand as before. The Mathematics shelf’s Discrete Mathematics owns the matrix theory the grid gestures at — cross-referenced, never duplicated. The Algorithms book owns the sorting families that ride on arrays. The C Programming and Java books own their language-level string libraries; this book owns the structures beneath them. And the machine-level view — memory as bytes, locality named honestly and lightly — is the CS:APP ground this unit stands on. The census below is the whole cast, with every pinned number attached. Recite it until the platform feels familiar.' },
  { kind: 'table', caption: 'The world census — four structures, every row a pinned witness the review will re-run.', head: ['the world object', 'the census', 'the pinned witness it carries'], rows: [
    ['the coach', '72 berths · 4 bytes each', 'berth 37 at base + 144 · berth 72 at base + 284'],
    ['the rake’s coaches', 'C1–C8', 'the 8 × 72 reservation grid beneath the rake'],
    ['the reservation grid', '576 cells · 2,304 bytes', 'berth (3,25) at 168 row-major vs 194 column-major'],
    ['the bay levels', '3 levels per coach · 1,728 cells', 'level 2 of coach 3 berth 25 at element offset 744'],
    ['the station board', '8 names · 9/9/8/8/8/7/10/7 bytes', 'Ghodegoan 9 characters · the NUL sentinel always rides'],
    ['the roster', '15 records · 4 bytes each', 'Indrayani at position 9, at base + 32'],
  ] },
  { kind: 'para', text: 'Notice what the census table quietly says. The four structures are one structure. The roster is a one-dimensional array of 15 cells. The coach is a one-dimensional array of 72 cells. The grid is the coach array repeated eight times, then laid onto one line by a dialect. The board is an array of characters per name, with a policy for the end. The same law prices all four: base, plus four bytes per cell walked. And that law is the unit’s true subject. When the witnesses are re-run below, watch how often the same subtraction, 4·(i−1), does all the work. The variety is in the worlds, not in the arithmetic. One law, four costumes. That is a small thing to hold in your head, and it prices everything in the unit.' },
  { kind: 'example',
    title: 'Illustration 1. Re-walk the contract whole',
    steps: [
      'Take the 72-berth coach and the 1D law with $w = 4$: $\\mathrm{LOC}(\\text{berth } i) = \\mathrm{base} + 4 \\cdot (i-1)$.',
      'So, berth 37 sits at base + 4·(37−1) = base + 4 × 36 = base + 144. That is thirty-six berths walked, four bytes each, from the first cell.',
      'Now, the position-blind honesty. Berth 1 sits at base + 4·0 = base + 0. Berth 72 sits at base + 4·71 = base + 284. And both cost exactly one probe, because the arithmetic computes and never walks.',
      'Check the charge side of the same contract. Seat a walk-up at berth 5 of the full coach, and berths 6..72 must shift — 72 − 5 = 67 moves. The 73rd passenger is refused outright. But cancel berth 72 instead, and nothing moves at all: the one-cheap-seat case.',
      'Hence the contract whole. Contiguity buys the arithmetic: base + 0, base + 144, base + 284 — all computed. It charges the shift: 67 moves for one head-seat. And it refuses to grow: the 73rd turned away. That is the cost census $O(1)$ · $O(1)$ · $O(n)$ · $O(1)$, re-walked in one move.',
    ],
    answer: 'The contract re-walked: berth 37 at base + 144, berth 72 at base + 284, one probe each. A head-seat costs 67 shifts. The 73rd passenger is refused. Contiguity buys the arithmetic and charges the shift.' },
  { kind: 'para', text: 'The unit is one argument, and the map below is that argument in a single frame. Three stations, joined by three named edges. Each station carries its question and its pinned witnesses. The stations are the contract, the arithmetic and the bytes. In plain words: what the array promises, how memory keeps the promise, and what the cells hold. The edges name the dependencies. The arithmetic sits beneath the promise. The boards are what the berths hold. And the coupling waits at the doorstep, to answer what the contract cannot. Keep the frame within reach while you audit yourself. The next section walks each edge slowly. The one after re-runs every witness. And the craft census drills the lot. If you can draw the frame from memory, the unit is yours.' },
  { kind: 'figure', caption: 'Unit 2 as a concept map: three stations — the contiguous coach, the address arithmetic, the string boards — each carrying its question and its pinned witnesses (144 and the 67-shift; 168 vs 194 and the 104-byte disagreement; Ghodegoan 9 + NUL = 10 and Fagane + Hadshi = 13 bytes), joined by named edges to the chapter 3 doorstep, where the coupling answers the fixed-capacity honesty.', svg: ds2RConceptMapSvg() },
  { kind: 'para', text: 'Read the frame left to right, and the unit’s questions hang off its stations. What does contiguity buy and charge? The arithmetic sits on one side of the ledger. The 67-shift sits on the other. How does memory map the grid? Two dialects, 104 bytes apart on a single berth. Where does the string end? At a sentinel or a prefix — and the two answers price their lengths differently, $O(n)$ against $O(1)$. A fourth question is already waiting off the frame’s right edge, at the violet bar. What grows? Chapter 3’s coupling is its named answer. Four questions. Three on the map, one at the violet bar. The next section walks the map edge by edge, question by question.' },
]

function ds2RCostTableSvg(): string {
  const ink = '#1e293b', mid = '#334155', sec = '#64748b', light = '#94a3b8',
    panel = '#e2e8f0', green = '#059669', violet = '#7c3aed', warning = '#dc2626'
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const p: string[] = []
  p.push('<text x="36" y="26" ' + F + ' font-size="13" fill="' + ink + '" font-weight="600">The unit’s cost table — four operations priced on the 72-berth coach</text>')
  p.push('<text x="36" y="45" ' + F + ' font-size="11.5" fill="' + sec + '">the O(1) prices in emerald · the O(n) shift in red · every witness a pinned number</text>')
  p.push('<text x="36" y="66" ' + F + ' font-size="11" fill="' + sec + '" font-weight="600">operation</text>')
  p.push('<text x="575" y="66" ' + F + ' font-size="11" fill="' + sec + '" font-weight="600" text-anchor="middle">price</text>')
  p.push('<text x="660" y="66" ' + F + ' font-size="11" fill="' + sec + '" font-weight="600">the pinned witness</text>')
  p.push('<line x1="36" y1="76" x2="1004" y2="76" stroke="' + light + '" stroke-width="1"/>')
  const rows = [
    { op: 'access(i) — read berth i', sub: 'any berth, one probe', price: 'O(1)', cheap: true, w1: 'berth 37 → base + 144 · berth 72 → base + 284', w2: 'computed, never walked' },
    { op: 'update(i, x) — swap the passenger', sub: 'in place, no shifts', price: 'O(1)', cheap: true, w1: 'berth 40’s record overwritten', w2: 'zero shifts — re-seated, not moved' },
    { op: 'insert at berth 5, coach full', sub: 'the shift ripples tailward', price: 'O(n)', cheap: false, w1: '67 shifts (72 − 5) · berths 6..72 move', w2: 'the 73rd passenger refused' },
    { op: 'delete at berth 72 — the tail', sub: 'the one-cheap-seat case', price: 'O(1)', cheap: true, w1: 'the last berth empties', w2: 'zero shifts' },
  ]
  for (let r = 0; r < 4; r++) {
    const y = 90 + r * 46, row = rows[r], col = row.cheap ? green : warning
    p.push('<text x="36" y="' + (y + 19) + '" ' + F + ' font-size="12.5" fill="' + ink + '" font-weight="600">' + row.op + '</text>')
    p.push('<text x="36" y="' + (y + 35) + '" ' + F + ' font-size="10.5" fill="' + sec + '">' + row.sub + '</text>')
    p.push('<rect x="520" y="' + (y + 8) + '" width="110" height="26" rx="13" fill="' + col + '"/>')
    p.push('<text x="575" y="' + (y + 25) + '" ' + F + ' font-size="12.5" fill="#ffffff" text-anchor="middle" font-weight="600">' + row.price + '</text>')
    p.push('<text x="660" y="' + (y + 19) + '" ' + F + ' font-size="11" fill="' + mid + '">' + row.w1 + '</text>')
    p.push('<text x="660" y="' + (y + 35) + '" ' + F + ' font-size="10.5" fill="' + sec + '">' + row.w2 + '</text>')
    if (r < 3) p.push('<line x1="36" y1="' + (y + 46) + '" x2="1004" y2="' + (y + 46) + '" stroke="' + panel + '" stroke-width="1"/>')
  }
  p.push('<rect x="36" y="284" width="968" height="46" rx="7" fill="' + panel + '" stroke="' + violet + '" stroke-width="1.3"/>')
  p.push('<text x="52" y="303" ' + F + ' font-size="11" fill="' + ink + '">the boards priced alongside: sentinel length O(n) — strlen walks 9 probes on Ghodegoan · prefix length O(1) — the 9 reads in one</text>')
  p.push('<text x="52" y="320" ' + F + ' font-size="11" fill="' + mid + '">the two verdicts: the prefix buys the O(1) length and the safe concat accounting · the sentinel ties on space here, pays the walk, cannot hold a NUL</text>')
  p.push('<text x="36" y="348" ' + F + ' font-size="11" fill="' + sec + '">the trade named once: contiguity buys the arithmetic and charges the shifting — every row above is that one sentence priced.</text>')
  return '<svg viewBox="0 0 1040 360" role="img" aria-label="The unit’s cost table: four operations priced on the 72-berth coach — access O(1) with berths 37 and 72 as witnesses, update O(1) with berth 40, head insert O(n) with the 67-shift and the refused 73rd passenger, tail delete O(1) with berth 72 — with the string-board prices alongside: sentinel length O(n) at 9 probes on Ghodegoan, prefix length O(1).">' + p.join('') + '</svg>'
}

export const blocks2Rb: Block[] = [
  { kind: 'heading', text: 'The Concept Map, Edge by Edge' },
  { kind: 'para', text: 'A concept map earns its keep only if its edges carry questions. Otherwise it is furniture. The unit’s map has three stations and three named edges. And each station asks one question. You should be able to answer it standing up, without notes, before you call the unit finished. The table recites the three stations, their questions, and the witnesses that answer them. The paragraphs after walk them one at a time, slowly enough to audit. Can you answer each question standing up? Try it after the walk below.' },
  { kind: 'table', caption: 'The three stations of the unit’s concept map, each with its question and the pinned witness that answers it.', head: ['the station', 'the question it asks', 'the pinned witness that answers'], rows: [
    ['1 · the contract — contiguous, fixed capacity', 'what does contiguity buy and charge?', 'buys: berth 37 at base + 144, berth 72 at base + 284, both one probe · charges: the 67-shift, the 73rd refused'],
    ['2 · the arithmetic — base + w·(i−1), the dialects', 'how does memory map the grid?', 'row-major (3,25) → 168 elements · column-major → 194 · 26 elements, 104 bytes apart'],
    ['3 · the bytes — the sentinel vs the prefix', 'where does the string end?', 'the census 9/9/8/8/8/7/10/7 bytes · Ghodegoan 9 + NUL = 10 · Fagane + Hadshi 13 bytes'],
  ] },
  { kind: 'para', text: 'Edge one — the contract. Its question: what does contiguity buy and charge? What it buys is the arithmetic. Berth i+1 sits immediately after berth i, so the whole coach is one address computation. Berth 37 is 36 cells — 144 bytes — past the base. The answer arrives in one multiply and one add, never a walk. And the purchase is position-blind. Berth 1 at base + 0 and berth 72 at base + 284 cost the same single probe. That is the whole meaning of $O(1)$: work that does not grow. What it charges is movement. A head-seat in a full house ripples 67 berths tailward. A 73rd passenger meets a closed door, because 72 was declared at build time. The two halves are not separable. The same contiguity that makes berth 37 computable makes berth 5 expensive. And the honest name for that coupling is the cost table, drawn in full at the end of this section. That is the honest ledger. One side is cheap. One side is dear.' },
  { kind: 'para', text: 'Edge two — the arithmetic. Its question: how does memory map the grid? Memory is a line of bytes. The reservation grid is two-dimensional. A dialect decides the fold. Row-major lays coach after coach — berth (3,25) at element offset 168. Column-major lays berth after berth — the same cell at 194. The two dialects disagree on that one berth by 26 elements, 104 bytes. And by different amounts on almost every other. The arithmetic’s honesty has three named traps. The dialect trap: never mix a 0-based index into a 1-based formula. 0-based (2,24) and 1-based (3,25) name the same berth at byte offset 672 — but (2,24) fed to the 1-based formula names somewhere else entirely. The w-trap: the element size is the formula’s silent partner. Records at 8 bytes keep the 576 cells but double the grid to 4,608 bytes. And the bay extension folds a third dimension — 1,728 cells, level 2 of coach 3 berth 25 at element offset 744 — the same law, one dimension up. The grid is a matrix, and the matrix theory lives in the Mathematics shelf’s Discrete Mathematics, cross-referenced. What this unit owns is the storage order and its price. One more honesty, named lightly. Row-major keeps a coach’s berths adjacent, so a machine that walks rows walks kindly. The deep cache story is the computer-organisation book’s, not ours. And a small comfort: the traps are not there to scare you. They are there to be named. A named trap cannot surprise you.' },
  { kind: 'para', text: 'Edge three — the bytes. Its question: where does the string end? A string is an array of characters, and its length is not stored in the array. So the ending must be marked somewhere. The two classic answers price differently. The sentinel marks the end inside the data. A NUL byte rides after every name, the census is len + 1, and finding the length is a walk — strlen on Ghodegoan reads 9 cells before the NUL answers. The prefix marks the end before the data. A leading byte holds the length, read in one. On this board the two answers tie on space — 9 bytes for Bhorgiri either way — and differ on everything else. On the length access: $O(n)$ against $O(1)$. On the payload: an embedded NUL truncates a sentinel string to Amba at 4 characters, while a prefix string has no forbidden byte. On the concatenation: the prefix knows its room before it builds — the 16-slot board refuses the 20-slot demand up front. The trade-off table is recited whole in the witnesses below. Two policies, one question. Hold that little shape in your head.' },
  { kind: 'formula', name: 'The 1D law, recited', latex: '\\mathrm{LOC}(A[i]) = \\mathrm{base} + w \\cdot (i-1)', note: 'With $w = 4$ bytes pinned. Berth 37 sits at base + 144, berth 72 at base + 284, and roster position 9 (Indrayani) at base + 32.' },
  { kind: 'formula', name: 'The row-major law, recited', latex: '\\mathrm{LOC}(R[i][j]) = \\mathrm{base} + w \\cdot \\big(72 \\cdot (i-1) + (j-1)\\big)', note: 'Coach by coach, 1-based, on $R[1..8][1..72]$. Berth (3,25) sits at element offset 168, byte offset 672.' },
  { kind: 'formula', name: 'The column-major law, recited', latex: '\\mathrm{LOC}(R[i][j]) = \\mathrm{base} + w \\cdot \\big(8 \\cdot (j-1) + (i-1)\\big)', note: 'Berth by berth, 1-based. The same berth (3,25) sits at element offset 194, byte offset 776 — exactly 104 bytes from its row-major address.' },
  { kind: 'formula', name: 'The bay extension, recited', latex: '\\mathrm{LOC}(R[k][i][j]) = \\mathrm{base} + w \\cdot \\big(576 \\cdot (k-1) + 72 \\cdot (i-1) + (j-1)\\big)', note: 'The 3D walk. Level 2 of coach 3 berth 25 sits at $1 \\cdot 576 + 168 = 744$ elements from base.' },
  { kind: 'heading', text: 'The Witnesses Re-Run' },
  { kind: 'para', text: 'A witness re-run is not a summary. It is the number performed again, on the world, aloud. The unit’s witnesses come in three tranches. The contract’s witnesses live on the coach. The arithmetic’s live on the grid. The bytes’ live on the board. Take them in order, pencil in hand. Treat any witness you cannot re-derive as a debt. The week plan in the craft census is where such debts get paid. Nothing below is new. Everything below is re-run — and that is the review’s whole method. Ready? Take the pencil.' },
  { kind: 'para', text: 'Tranche one: the coach. The offset ledger re-prices the landmark berths, one subtraction each. The law does the same work at every row. That is the position-blind honesty, drawn as a table.' },
  { kind: 'table', caption: 'The offset ledger re-run — the 1D law with w = 4 on the coach and the roster.', head: ['the cell', 'the law', 'the offset'], rows: [
    ['berth 1 — the first cell', 'base + 4·(1−1)', 'base + 0'],
    ['berth 37 — the contract witness', 'base + 4·36', 'base + 144'],
    ['berth 40 — the update witness', 'base + 4·39', 'base + 156'],
    ['berth 72 — the tail', 'base + 4·71', 'base + 284'],
    ['roster position 9 — Indrayani', 'base + 4·8', 'base + 32'],
  ] },
  { kind: 'para', text: 'The adjacency witnesses ride the same ledger. Berth 37 to berth 60 is 60 − 37 = 23 berths forward. Berth 37 to berth 1 is 37 − 1 = 36 berths back. Contiguity is symmetric arithmetic. Both directions are one subtraction. And neither walk ever touches the cells in between. Priced in bytes, the two hops are 23 × 4 = 92 bytes forward and 36 × 4 = 144 bytes back. Notice: the backward figure is exactly the offset that seats berth 37 at base + 144 from berth 1. The adjacency law and the offset law are one law wearing two uniforms. The insert trap and its two quiet siblings complete the tranche.' },
  { kind: 'derivation',
    title: 'The insert trap, re-run',
    statement: 'A full 72-berth coach gets a walk-up passenger who must sit at berth 5. Count the shifts. Then name what happens to the 73rd passenger.',
    steps: [
      { label: 'Open the coach', formula: 'n = 72, \\text{ full}', explanation: 'The coach declared 72 berths at build time. Every berth is taken. The fixed-capacity contract has no spare cell.' },
      { label: 'Insert at berth 5', formula: 'i = 5', explanation: 'The newcomer must occupy berth 5. So every passenger from berth 6 to berth 72 must move one cell toward the tail. That is what opens the seat.' },
      { label: 'Count the shift', formula: '72 - 5 = 67', explanation: 'Berths 6..72 is 67 berths. Each one shifts a cell. The contiguous contract charges the full tail for one head-seat.' },
      { label: 'The 73rd passenger', formula: '72 \\text{ stays } 72', explanation: 'The coach cannot grow mid-journey. The 73rd passenger is refused at the door. That is the full-coach honesty.' },
    ],
    result: '67 shifts and one refusal. Inserting at berth 5 of a full coach moves berths 6..72 and turns the 73rd passenger away: the price $O(n)$, named in witnesses.' },
  { kind: 'para', text: 'The two cheap siblings deserve their re-run too, because the exam loves the contrast. Cancel berth 72 — the tail — and the last berth simply empties. Zero shifts. That is the one-cheap-seat case, priced $O(1)$. Swap the passenger at berth 40 — the in-place update — and one record at base + 156 is overwritten. Zero shifts again. The record is re-seated exactly where it sat. Here is the pattern to carry forward. The arithmetic is free. Movement is expensive. Growth is impossible. Three facts, one contract.' },
  { kind: 'para', text: 'Tranche two: the grid. The reservation grid $R[1..8][1..72]$ holds 8 × 72 = 576 cells. At 4 bytes a record, the whole grid is 2,304 bytes. One contiguous run, however it is folded. The probe census re-priced the chapter 1 register on it. Berth (3,25) row-major sits 168 elements — 672 bytes — from base. The arithmetic computes that in one. Walking it cell by cell would cost the walk: all 168 reads. That is exactly the trade the contract names. The two dialects are re-walked side by side on the same berth, then compared.' },
  { kind: 'derivation',
    title: 'Row-major, re-run on (3,25)',
    statement: 'The reservation grid is stored row-major. Base sits at the first cell, and $w = 4$. Compute berth (coach 3, berth 25).',
    steps: [
      { label: 'Name the dialect', explanation: 'Row-major lays the grid coach by coach. First all 72 berths of coach 1, then all 72 of coach 2, and so on. C1’s street, then C2’s.' },
      { label: 'Skip the earlier coaches', formula: '72 \\cdot (3-1) = 144', explanation: 'Two whole coaches precede coach 3 in the row-major line. That is 2 × 72 = 144 cells already passed.' },
      { label: 'Walk into the coach', formula: '144 + (25-1) = 168', explanation: 'Berth 25 is the 24th cell of coach 3’s run. Element offset 168 from base.' },
      { label: 'Price the bytes', formula: '168 \\times 4 = 672', explanation: 'Each cell holds a 4-byte PNR record. So the byte offset is 672 — one multiply and two adds, never a walk.' },
    ],
    result: 'Row-major, berth (3,25) sits at element offset 168 — byte offset 672 from base.' },
  { kind: 'derivation',
    title: 'Column-major, re-run on the same berth',
    statement: 'The same grid, the same berth — but stored column-major. Compute (3,25) again. Then measure the disagreement.',
    steps: [
      { label: 'Name the dialect', explanation: 'Column-major lays the grid berth by berth. First berth 1 of all eight coaches, then berth 2, and so on. The berth columns, laid end to end.' },
      { label: 'Skip the earlier berths', formula: '8 \\cdot (25-1) = 192', explanation: 'Twenty-four berth-columns precede berth 25 in the column-major line. That is 24 × 8 = 192 cells already passed.' },
      { label: 'Walk into the column', formula: '192 + (3-1) = 194', explanation: 'Coach 3 is the third entry in berth 25’s column. Element offset 194 from base.' },
      { label: 'Price and compare', formula: '194 \\times 4 = 776', explanation: 'Byte offset 776. Against row-major’s 672, the two dialects disagree by 26 elements, 104 bytes, on this single berth.' },
    ],
    result: 'Column-major, the same berth (3,25) sits at element offset 194 — byte offset 776, exactly 104 bytes from its row-major address.' },
  { kind: 'para', text: 'The corner witnesses bracket both walks. Berth (1,1) is the base in both dialects — zero coaches and zero berths walked either way. Berth (8,72) is the last element of the row-major line, at offset 575. All 576 cells accounted. The dialect trap re-runs on the same stage. The 0-based formula computes base + 4·(72·i + j). 0-based (2,24) lands at 72·2 + 24 = 168 elements, byte offset 672. That is the identical cell the 1-based formula names for (3,25), through 72·(3−1) + (25−1) = 168. Two counting conventions, one berth, 672 bytes. But feed (2,24) carelessly into the 1-based formula, and the arithmetic dutifully computes 72·1 + 23 = 95. A different cell entirely. That is why the trace discipline always names the counting convention first.' },
  { kind: 'table', caption: 'The two dialects on one berth — the disagreement drawn in both units.', head: ['the dialect', 'the formula on (3,25)', 'element offset', 'byte offset'], rows: [
    ['row-major — coach by coach', '72·(3−1) + (25−1)', '168', '672'],
    ['column-major — berth by berth', '8·(25−1) + (3−1)', '194', '776'],
    ['the disagreement', '194 − 168 = 26 elements', '26', '104'],
  ] },
  { kind: 'para', text: 'The w-trap and the bay extension close the tranche. Double the record to $w = 8$, and the cell census does not move. Still 576 cells. But the byte census doubles to 4,608. The element size is the formula’s silent partner. Every byte answer in the ledger above silently multiplied by it. Stack the bays three levels high, and the census triples its dimensions, not its law. 8 × 72 × 3 = 1,728 cells. Level 2 of coach 3 berth 25 sits one full level of 576 cells past the grid’s base row, at 1·576 + 168 = 744 elements. The same two moves, one dimension up. Skip the slabs, then walk within the slab. Two moves each time: skip the slab, then walk inside it.' },
  { kind: 'para', text: 'Tranche three: the board. The station-name census re-counts every name with the sentinel riding. The byte column is the character column plus one, all the way down. The NUL always rides.' },
  { kind: 'table', caption: 'The station-name board, re-censused — characters, then bytes null-terminated (len + 1).', head: ['the station', 'characters', 'bytes null-terminated'], rows: [
    ['Ambavane', '8', '9'],
    ['Bhorgiri', '8', '9'],
    ['Cheladi', '7', '8'],
    ['Dhamane', '7', '8'],
    ['Ekveera', '7', '8'],
    ['Fagane', '6', '7'],
    ['Ghodegoan', '9', '10'],
    ['Hadshi', '6', '7'],
  ] },
  { kind: 'para', text: 'The board’s witnesses re-run in one breath. The length census: strlen on Ghodegoan walks 9 probes to find the NUL — $O(n)$. A board with no sentinel at all over-reads until it happens on some zero byte. The sentinel’s absence is the only evidence the walk has. The prefix on the same board: the leading byte reads the 9 in one — $O(1)$ — at the same byte count, len + 1. So space ties here. Only the accesses differ. The sentinel honesty: a board holding Amba NUL vane reads as Amba — 4 characters, though 9 cells are occupied. The census is silently wrong. And the embedded-NUL restriction is named: the sentinel cannot hold in its payload the very byte it uses as its mark. The comparison honesty: equality walks both strings to the FIRST difference. Bhorgiri against Bhorgiri agrees everywhere. Bhorgiri against a one-typo copy stops at the 8th byte. And the roster census: the longest passenger name, Indrayani, is 9 characters — 10 bytes with the sentinel riding. Exactly Ghodegoan’s arithmetic, on a different board. Each sentence above is a walk you can repeat with a finger on the board.' },
  { kind: 'derivation',
    title: 'Fagane + Hadshi, re-run',
    statement: 'Concatenate the two shortest station names on a null-terminated board. Then ask a 16-slot board holding Ghodegoan to hold two such names.',
    steps: [
      { label: 'Take the names', formula: '6 + 6 = 12', explanation: 'Fagane holds 6 characters. Hadshi holds 6. Together that is 12 characters of payload.' },
      { label: 'Add the sentinel', formula: '12 + 1 = 13', explanation: 'The NUL rides once, at the end of the pair. So 13 bytes null-terminated.' },
      { label: 'Check the capacity honesty', formula: '10 + 10 = 20 > 16', explanation: 'A 16-slot board holds Ghodegoan at 10 of 16 slots. But two such names demand 20 slots against 16 declared. The concatenation overflows.' },
      { label: 'Name the class', formula: 'O(n)', explanation: 'The copy reads every character of both names once. That is linear work in the payload copied. And the overflow verdict arrives only after the counting is done.' },
    ],
    result: 'Fagane + Hadshi: 12 characters, 13 bytes null-terminated. And the 20-slot demand overflows a 16-slot board.' },
  { kind: 'para', text: 'The two verdicts, recited whole, close the board. The prefix wins the $O(1)$ length and the safe concat accounting. It knows its room before it builds. But it pays a byte per string for the privilege. The sentinel saves that byte on ASCII boards and ties the prefix on space here. Yet it costs the $O(n)$ walk for every length question. And it cannot hold a NUL in its payload. Neither verdict is a winner. The trade-off is priced, and the engineer buys the pair of prices that fits the board at hand. The language libraries that chose between them — C’s sentinel, Pascal’s prefix — are the C Programming and Java books’ territory. This book owns the structure underneath. And that structure is now recited. No winners here. Only prices.' },
  { kind: 'para', text: 'The cost table gathers the whole re-run into the chapter’s four priced rows, with the string boards priced alongside. Three of the four rows ride the arithmetic. One row rides the shift. And the exam’s eye goes straight to the one red cell. That asymmetry is the unit’s argument in a single picture. Read it once as a table. Then read it once as a sentence. Contiguity buys the arithmetic and charges the shifting. The picture and the sentence say the same thing.' },
  { kind: 'figure', caption: 'The unit’s cost table: four operations priced on the 72-berth coach — access $O(1)$ (berth 37 at base + 144, berth 72 at base + 284), update $O(1)$ (berth 40, zero shifts), head insert $O(n)$ (the 67-shift, the 73rd refused), tail delete $O(1)$ (berth 72, zero shifts) — with the string boards priced alongside: sentinel length $O(n)$ at 9 probes on Ghodegoan, prefix length $O(1)$.', svg: ds2RCostTableSvg() },
  { kind: 'terms', items: [
    { term: 'contiguity', def: 'The promise that cell i+1 sits immediately after cell i in memory. The whole address arithmetic stands on this one fact.' },
    { term: 'fixed capacity', def: 'The 72 berths are declared at build time and never grow. The 73rd passenger is refused at the door.' },
    { term: 'address arithmetic', def: 'Computing a cell’s address instead of searching for it: $\\mathrm{LOC}(A[i]) = \\mathrm{base} + w \\cdot (i-1)$ — one multiply and one add.' },
    { term: 'row-major', def: 'The grid laid onto the line coach by coach. Berth (3,25) lands at element offset 168, byte offset 672.' },
    { term: 'column-major', def: 'The grid laid onto the line berth by berth. The same berth lands at element offset 194, byte offset 776 — 104 bytes away.' },
    { term: 'the w-trap', def: 'The element size is the formula’s silent partner. 576 cells at 8 bytes each double the grid to 4,608 bytes, without moving a single cell.' },
    { term: 'sentinel', def: 'The NUL byte that ends a string inside the data. The census is len + 1, and finding the length is an $O(n)$ walk.' },
    { term: 'length prefix', def: 'The leading byte that stores the length up front. It reads in one, $O(1)$, at the price of a byte per string.' },
    { term: 'the insert trap', def: 'One head-seat in a full coach costs 67 shifts. That is contiguity’s charge for making room in the middle of a line.' },
    { term: 'the cost table', def: 'Operations priced by growth class on the contract-plus-implementation pair. It is the honest difference between futures.' },
  ] },
  { kind: 'para', text: 'That is the whole re-run. Three tranches. Every pinned number performed again. The ledger subtracted. The shifts recounted. Both dialects walked on the one berth. The board re-censused byte by byte. Now ask yourself: does any witness above still feel like a fact to memorise, rather than a walk you can repeat? Then that witness is your study debt. The week plan two sections ahead is the schedule for paying it. Nothing in the unit is beyond re-derivation from the coach, the grid, the board and the roster. Which was the point of keeping the world small and our own. A number you can re-derive is a number you own.' },
]

function ds2RAddressDrillSvg(): string {
  const ink = '#1e293b', mid = '#334155', sec = '#64748b', light = '#94a3b8',
    panel = '#e2e8f0', blue = '#2563eb', green = '#059669', violet = '#7c3aed',
    warning = '#dc2626'
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const p: string[] = []
  p.push('<text x="16" y="24" ' + F + ' font-size="13" fill="' + ink + '" font-weight="600">The fresh drill — berth (coach 5, berth 40), walked in both dialects</text>')
  p.push('<text x="16" y="43" ' + F + ' font-size="11.5" fill="' + sec + '">the same berth · the same base · w = 4 bytes · two maps, two addresses</text>')
  const lane = (label: string, col: string, y: number, chips: string[][]) => {
    p.push('<text x="16" y="' + (y - 40) + '" ' + F + ' font-size="11.5" fill="' + col + '" font-weight="600">' + label + '</text>')
    for (let i = 0; i < 4; i++) {
      const x = 16 + i * 240, cx = x + 110
      p.push('<circle cx="' + cx + '" cy="' + (y - 16) + '" r="11" fill="' + panel + '" stroke="' + col + '" stroke-width="1.6"/>')
      p.push('<text x="' + cx + '" y="' + (y - 11.5) + '" ' + F + ' font-size="11" fill="' + ink + '" text-anchor="middle" font-weight="600">' + (i + 1) + '</text>')
      p.push('<rect x="' + x + '" y="' + y + '" width="220" height="56" rx="7" fill="' + col + '" opacity="0.07"/>')
      p.push('<rect x="' + x + '" y="' + y + '" width="220" height="56" rx="7" fill="none" stroke="' + col + '" stroke-width="1.3"/>')
      p.push('<text x="' + cx + '" y="' + (y + 20) + '" ' + F + ' font-size="10.5" fill="' + sec + '" text-anchor="middle">' + chips[i][0] + '</text>')
      p.push('<text x="' + cx + '" y="' + (y + 41) + '" ' + F + ' font-size="12.5" fill="' + ink + '" text-anchor="middle" font-weight="600">' + chips[i][1] + '</text>')
      if (i < 3) {
        p.push('<line x1="' + (x + 222) + '" y1="' + (y + 28) + '" x2="' + (x + 231) + '" y2="' + (y + 28) + '" stroke="' + col + '" stroke-width="1.4"/>')
        p.push('<polygon points="' + (x + 240) + ',' + (y + 28) + ' ' + (x + 231) + ',' + (y + 23.5) + ' ' + (x + 231) + ',' + (y + 32.5) + '" fill="' + col + '"/>')
      }
    }
  }
  lane('ROW-MAJOR · coach by coach — the coaches laid end to end', blue, 112, [
    ['the berth', 'coach 5, berth 40'],
    ['0-based (4, 39)', '72·4 + 39'],
    ['element offset', '288 + 39 = 327'],
    ['byte address', '327 × 4 = 1,308'],
  ])
  lane('COLUMN-MAJOR · berth by berth — the berth columns laid end to end', violet, 244, [
    ['the same berth', 'coach 5, berth 40'],
    ['0-based (4, 39)', '8·39 + 4'],
    ['element offset', '312 + 4 = 316'],
    ['byte address', '316 × 4 = 1,264'],
  ])
  p.push('<rect x="16" y="322" width="968" height="52" rx="7" fill="' + warning + '" opacity="0.10"/>')
  p.push('<rect x="16" y="322" width="968" height="52" rx="7" fill="none" stroke="' + warning + '" stroke-width="1.4"/>')
  p.push('<text x="500" y="344" ' + F + ' font-size="12.5" fill="' + ink + '" text-anchor="middle" font-weight="600">the disagreement: 327 − 316 = 11 elements · 11 × 4 = 44 bytes — the same berth, two maps</text>')
  p.push('<text x="500" y="362" ' + F + ' font-size="11" fill="' + mid + '" text-anchor="middle">row-major seats the berth 44 bytes further along the street — the dialect trap drawn in one number</text>')
  p.push('<text x="16" y="388" ' + F + ' font-size="11" fill="' + sec + '">the trace discipline: name the base, the dialect, w and the counting convention — then compute, never guess</text>')
  return '<svg viewBox="0 0 1000 398" role="img" aria-label="The fresh address drill: berth (coach 5, berth 40) walked row-major as 72·4 + 39 = 327 elements and 1,308 bytes, and column-major as 8·39 + 4 = 316 elements and 1,264 bytes — the two dialects 44 bytes apart on the same berth.">' + p.join('') + '</svg>'
}

function ds2RRosterStreetSvg(): string {
  const ink = '#1e293b', mid = '#334155', sec = '#64748b', light = '#94a3b8',
    panel = '#e2e8f0', blue = '#2563eb', green = '#059669'
  const F = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const p: string[] = []
  const names = ['Anaya', 'Bhaskar', 'Chinmay', 'Divya', 'Esha', 'Farid', 'Gauri', 'Harsh', 'Indrayani', 'Jayant', 'Kiran', 'Lalita', 'Mandar', 'Niraja', 'Omkar']
  p.push('<text x="14" y="24" ' + F + ' font-size="13" fill="' + ink + '" font-weight="600">The 15-roster as a byte street — one 4-byte PNR record per cell</text>')
  p.push('<text x="14" y="43" ' + F + ' font-size="11.5" fill="' + sec + '">the 1D law walks it: LOC(PNR[i]) = base + 4·(i−1) — Indrayani, position 9, at base + 32</text>')
  for (let i = 0; i < 15; i++) {
    const x = 14 + i * 68, cx = x + 31, hot = i === 8
    p.push('<rect x="' + x + '" y="64" width="62" height="58" rx="6" fill="' + (hot ? green : panel) + '" opacity="' + (hot ? '0.16' : '1') + '"/>')
    p.push('<rect x="' + x + '" y="64" width="62" height="58" rx="6" fill="none" stroke="' + (hot ? green : light) + '" stroke-width="' + (hot ? '1.8' : '1') + '"/>')
    p.push('<text x="' + cx + '" y="80" ' + F + ' font-size="10.5" fill="' + (hot ? green : sec) + '" text-anchor="middle" font-weight="' + (hot ? '600' : '400') + '">' + (i + 1) + '</text>')
    p.push('<text x="' + cx + '" y="101" ' + F + ' font-size="11" fill="' + ink + '" text-anchor="middle" font-weight="600">' + names[i] + '</text>')
    p.push('<text x="' + cx + '" y="134" ' + F + ' font-size="10" fill="' + mid + '" text-anchor="middle">base + ' + (i * 4) + '</text>')
  }
  p.push('<line x1="589" y1="139" x2="589" y2="149" stroke="' + green + '" stroke-width="1.2"/>')
  p.push('<text x="589" y="162" ' + F + ' font-size="11.5" fill="' + green + '" text-anchor="middle" font-weight="600">Indrayani — the record at base + 4·8 = base + 32</text>')
  p.push('<rect x="14" y="174" width="1014" height="46" rx="7" fill="' + panel + '" stroke="' + blue + '" stroke-width="1.3"/>')
  p.push('<text x="30" y="193" ' + F + ' font-size="11" fill="' + ink + '">the 1D law on the street: LOC(PNR[i]) = base + 4·(i−1) — position 1 at base + 0, position 15 at base + 56</text>')
  p.push('<text x="30" y="210" ' + F + ' font-size="11" fill="' + mid + '">the street reads whole: 15 records × 4 bytes = 60 bytes — one contiguous run, the contract in miniature</text>')
  p.push('<text x="14" y="244" ' + F + ' font-size="11" fill="' + sec + '">the same law prices the coach’s berths — berth 37 at base + 144, berth 72 at base + 284 (4 × 71)</text>')
  return '<svg viewBox="0 0 1060 258" role="img" aria-label="The 15-roster redrawn as a byte street: fifteen cells of one 4-byte PNR record each, positions 1 to 15 with byte offsets base + 0 through base + 56, Indrayani highlighted at position 9 at base + 32.">' + p.join('') + '</svg>'
}

export const blocks2Rc: Block[] = [
  { kind: 'heading', text: 'The Craft Census' },
  { kind: 'para', text: 'The unit’s craft is examinable. The exam has three standing forms, and all of them are drills on witnesses you have already re-run above. The address trace hands you a base, a width $w$, a dialect and a berth. It asks for the offset. The honest answer names the counting convention, skips the slabs, walks within the slab, and multiplies by $w$. That is the GATE Section 4 standing family. The shift count hands you an insertion point in a full house. It asks how many cells move. The honest answer is one subtraction, tailward, with the refusal named. The string census hands you a board. It asks for bytes, probes or verdicts. The honest answer is len + 1 arithmetic, with the sentinel’s behaviour made explicit. All three forms are re-run below. The first runs on a berth no seat of this unit has walked. Do not memorise the forms as lists. Each form is a walk you already own, wearing an exam hat.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE S4 register, recited whole', text: 'Section 4, Programming and Data Structures, names arrays, stacks, queues, linked lists, trees, BSTs and heaps. Unit 2 paid the register’s first line. What did it pay? The array’s contract and complexity. The address-arithmetic trace, in both dialects and both counting conventions. And the string walks — length, comparison, concatenation — as the standing trace families. Chapters 3 through 6 fill the register, structure by structure. One honesty note: the exam-style items in this book’s quizzes and exercises are labelled as such. No real past-paper questions are reproduced.' },
  { kind: 'para', text: 'Here is the address-trace form, demonstrated once, end to end, on a fresh berth: coach 5, berth 40. No content seat of this unit has priced this cell. Watch the discipline, not the answer. The counting convention is named before any arithmetic is done. The slab-skip is shown as its own move. And the width $w$ enters last, once, as a multiplication. That discipline — not cleverness — is what the exam pays for. It is also what a reviewer should be able to perform cold. Watch closely. The moves are few, and they never change.' },
  { kind: 'example',
    title: 'Illustration 2. Walk a fresh address drill: berth (coach 5, berth 40)',
    steps: [
      'Take the fresh berth — coach 5, berth 40 — and name its 0-based coordinates at once: (4, 39). The grid is $R[1..8][1..72]$, base at the first cell, $w = 4$.',
      'So, row-major — coach by coach, the coaches laid end to end. 72·4 + 39 = 288 + 39 = 327 elements from base. Priced in bytes, 327 × 4 = 1,308.',
      'Now, column-major — berth by berth, the very same cell. 8·39 + 4 = 312 + 4 = 316 elements. Priced in bytes, 316 × 4 = 1,264.',
      'Check the disagreement: 327 − 316 = 11 elements, and 11 × 4 = 44 bytes. The two dialects seat this berth 44 bytes apart. That is exactly the (3,25) walk’s 104-byte manner, only smaller.',
      'Hence the trace card, recited. Name the base, the dialect, $w$ and the counting convention BEFORE computing. Then one slab-skip, one walk and one multiply land the address. The exercises re-run this drill with the board drawn.',
    ],
    answer: 'Row-major: 327 elements = 1,308 bytes; column-major: 316 elements = 1,264 bytes — the same berth seated 44 bytes apart in the two maps.' },
  { kind: 'para', text: 'The shift-count form is one subtraction, with its direction named. Insert at berth $i$ of an $n$-berth coach, and the berths $i+1$ through $n$ shift tailward. That is $n - i$ moves. Berth 5 of the 72-berth coach means 72 − 5 = 67. And a full coach means the newcomer’s own arrival is the 73rd against 72 declared. A refusal. Delete at the tail, and the count is zero. Update in place, and the count is zero. The form’s traps are always the same two. Direction: tailward, never headward. Boundary: the 73rd passenger, never a 72nd shift. The string-census form is len + 1, with the policy named. Bytes under the sentinel. Probes to find the NUL. The truncation verdict when a NUL rides inside the payload. The overflow verdict when capacity is asked past its declaration. Every one of them is a witness re-run in the section above. Say the numbers out loud when you practise. Exactness is a habit.' },
  { kind: 'para', text: 'The complexity-identification form closes the census. This unit’s answer sheet is short. Two classes were paid. The $O(1)$ class prices every computed address. Berth 37 at base + 144. Berth 72 at base + 284. The in-place update. The tail delete. The prefix’s length read. The $O(n)$ class prices every walk that must touch data. The 67-shift. strlen’s 9 probes. The concatenation copy. The early-exit comparison at its worst. The unit’s exactness rule is the defence against the form’s traps. 67 is 67, never “about 70”. 9 probes is 9, never “a few”. And 104 bytes of disagreement is a number, not a vibe. When a distractor offers a class mix-up — the sentinel’s $O(n)$ walk sold as the prefix’s $O(1)$ read — the witnesses in your head should reject it before the clock does.' },
  { kind: 'para', text: 'The craft census closes with the study discipline, because a unit review is a plan or it is a decoration. The unit is small enough to re-read honestly inside one week. The plan below is the pacing the seats were built for. The contract and the arithmetic share two days, because they share the coach. The boards get a day of their own. And the exercises get the room their worked chains need:' },
  { kind: 'list', marker: 'decimal', items: [
    'Days 1–2 — re-read seats 2.1 and 2.2 together. The contract first: berth 37 at base + 144, the 23/36 adjacency, the 67-shift with the 73rd refused. Then the arithmetic on the same coach: the 576-cell, 2,304-byte grid; 168 vs 194 on berth (3,25); the 104-byte disagreement; the 0-based/1-based same berth at 672; the w-trap at 4,608; the 1,728-cell bays with the 744 offset.',
    'Day 3 — re-read seat 2.3. The board census: 8/8/7/7/7/6/9/6 characters at 9/9/8/8/8/7/10/7 bytes. Then strlen’s 9 probes, the Amba-NUL truncation to 4 characters, Fagane + Hadshi at 13 bytes, and the 16-slot overflow at 20.',
    'Days 4–5 — work the exercises below end to end, pencil in hand. The fresh drill (5,40) re-walks both dialects on its board. The roster street re-draws the 15-roster as bytes, with Indrayani at base + 32.',
    'The weekend — re-read this review. Recite the concept map’s three stations and their questions. Take the quiz cold. Then stand on the chapter 3 doorstep.',
  ] },
  { kind: 'para', text: 'Why does this pacing work? Not sentiment. The contract and the arithmetic are one lesson told twice. One is the promise. The other is the machine beneath the promise. Read them back to back, and you halve the memorisation and double the sense. The boards stand apart, because their arrays hold characters, not records. And their question — where does it end? — is a genuinely different question. Spaced re-reading plus re-running beats a single long re-read. The unit’s numbers are few enough that every one of them can be re-derived from the world in under a minute. Two subtractions for any berth. Two for any grid cell. One addition for any byte census. By the weekend, the coach, the grid, the board and the roster should all be recall rather than lookup. That is the only state in which the exam forms feel short. Trust the pacing. The plan fits the world.' },
  { kind: 'heading', text: 'The Doorstep: Linked Lists' },
  { kind: 'para', text: 'Chapter 3 is called *Linked Lists*. It is the named doorstep of this unit, because every honesty this unit paid comes due there. First, the fixed-capacity honesty. An array coach cannot grow. The 73rd passenger is refused. But a coupled coach grows by re-coupling, one carriage at a time, because capacity is no longer declared at build time. Second, the insert honesty. One head-seat in a full house costs 67 shifts, because making room in the middle of a line means moving everyone after the gap. But a linked insert re-points two couplings, and no more. Whether the house is full or empty. And the access honesty is the price on the other side of the door. The array computes berth i in one multiply and one add, $O(1)$. The linked list walks — counting couplings from the head, $O(n)$. That is the exact future chapter 1’s two-prices preview promised. The coupling answers the fixed-capacity honesty by trading away the arithmetic. It walks instead of computing. Three honest bills, and three new answers. That is the whole doorstep.' },
  { kind: 'para', text: 'So the unit closes where chapter 1 opened it. One contract, two futures. The List contract — access, insert, delete, search, length — is unchanged by the trade. What changes is the price tag each implementation hangs on it. The array future: access $O(1)$, head insert $O(n)$. The linked future: access $O(n)$, head insert $O(1)$. Unit 2 lived entirely inside the first column. It measured its gifts — berth 37 in one probe — and its bills — the 67-shift, the refusal — with equal honesty. Chapter 3 walks into the second column and pays its bills with the same pencil. The strings ride along. A linked string has no capacity to overflow and no contiguous payload to truncate. The cost of that freedom is the walk. Every question the boards answered in one line of arithmetic becomes a traversal. Keep both columns in view. No structure wins every row.' },
  { kind: 'callout', tone: 'insight', title: 'What survives into chapter 3', text: 'Three disciplines cross the doorstep with you. The cost table: every structure is priced on operations × growth classes. No verdict is issued without both columns. The ADT contract: the client never learns how the coach is coupled — only what the verbs mean. So the swap from contiguity to coupling breaks no client code. It only re-prices it. And the exactness rule: 67 shifts, 104 bytes, 13 bytes — numbers, never vibes. Chapter 3 is the same book, one structure further down the valley line.' },
  { kind: 'para', text: 'The GATE Section 4 lens, recited whole for the unit. Arrays and address arithmetic are the register’s first standing family. They come as the trace MCQ, with both dialects and both counting conventions, and the complexity identification on the four priced rows. The string walks are the register’s second family: the length census, the comparison walk, the concatenation, and the trade-off verdicts. And linked lists are the register’s next line, examined on exactly the two-prices swap this review just recited. So Unit 2 stands complete. Three content seats and this review: four lessons. One world — 72 berths, 8 coaches, 8 station names, a 15-roster — carried whole. One cost table, with its first rows paid. And one doorstep, with the coupling standing on it. The valley line runs on. Linked lists at chapter 3. Stacks and queues at chapter 4. The tree at chapter 5. You walked the whole unit, end to end. Knock.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'A walk-up passenger must be seated at berth 5 of the FULL 72-berth coach. What does the contiguous contract charge? And what happens to the 73rd passenger?', options: ['23 shifts — the adjacency law charges 23 moves, and the 73rd passenger is seated at berth 60', '67 shifts — berths 6..72 each move one cell, 72 − 5 = 67 — and the 73rd passenger is refused: a full coach cannot grow', '72 shifts — the whole coach re-seats itself, and the 73rd passenger is seated at berth 1', '5 shifts — only berths 1..5 move to make room, and the 73rd passenger waits at berth 5', '0 shifts — the record at berth 5 is simply overwritten in place, as with berth 40’s swap'], answer: 1, explain: 'Option (b) is right. Opening berth 5 means every berth from 6 to 72 shifts one cell toward the tail. That is 72 − 5 = 67 moves. And since 72 cells were declared at build time, the 73rd passenger is refused: the fixed-capacity honesty. (a) imports the adjacency witness 23 (berth 37 forward to berth 60). That counts the berths between two passengers, not an insertion’s ripple. (c) overcounts. Berth 5’s own cell is written, not shifted, so only the 67 berths after it move. (d) reverses the direction. The ripple runs tailward from the gap, and the berths before the insertion point never move. (e) confuses insert with update. Berth 40’s swap overwrote one record with zero shifts. But an insert must make room without losing anyone, which is exactly why it pays.' },
    { q: 'The reservation grid $R[1..8][1..72]$ is stored COLUMN-MAJOR, with base at the first cell and 4-byte records. Where does berth (coach 3, berth 25) sit?', options: ['element offset 168 · byte offset 672 — the coach-by-coach map', 'element offset 194 · byte offset 676 — the column count, one typo away', 'element offset 316 · byte offset 1,264 — the fresh drill’s berth', 'element offset 744 · byte offset 2,976 — the bay-level walk', 'element offset 194 · byte offset 776 — the berth-by-berth map'], answer: 4, explain: 'Option (e) is right. Column-major lays berth after berth, so 8·(25−1) + (3−1) = 194 elements, and 194 × 4 = 776 bytes from base. (a) is the row-major answer for the same berth — 72·(3−1) + (25−1) = 168 elements, 672 bytes. That is the other dialect, and the two disagree by 104 bytes on this cell. (b) lands the element offset but botches the byte price: 194 × 4 = 776, not 676. The w-trap’s small cousin — $w$ forgotten at the last multiply. (c) is the fresh drill’s column-major berth (5,40) — 8·39 + 4 = 316 elements, 1,264 bytes. The right dialect, on the wrong berth. (d) is the 3D walk’s offset, 1·576 + 168 = 744, with its byte price 744 × 4 = 2,976. A level number pasted into a 2D question.' },
    { q: 'Ghodegoan — 9 characters — is stored on a null-terminated board. How many bytes does the board hold, and what does strlen pay?', options: ['9 bytes · 1 probe — the sentinel answers length questions in a single read', '16 bytes · 9 probes — the board pads every name out to capacity', '10 bytes · 9 probes — the sentinel byte rides, and the walk reads all 9 characters before it', '9 bytes · 10 probes — the walk starts at the sentinel and reads backward', '10 bytes · 1 probe — the sentinel byte itself carries the length'], answer: 2, explain: 'Option (c) is right. The census is len + 1 = 10 bytes, because the NUL sentinel always rides after the payload. And strlen walks from the first cell through all 9 characters before the NUL answers — 9 probes, the $O(n)$ length census. (a) forgets the sentinel byte. It also invents the constant-time length the sentinel cannot deliver. The walk is the sentinel’s only instrument. (b) imports the 16-slot capacity board from the overflow witness. Capacity is the room declared, not the bytes stored, and nothing pads the name. (d) reverses both halves. The byte count drops the sentinel while the probe count adds it. And the walk starts at cell 1 and moves forward, never from the sentinel back. (e) is the PREFIX’s verdict: a leading byte that reads the 9 in one. That is the other discipline’s answer, not the sentinel’s.' },
    { q: 'The reservation grid keeps its 576 cells, but each PNR record doubles from 4 bytes to 8. What happens to the grid’s full byte census? And why?', options: ['It stays at 2,304 bytes — the cell count alone fixes the price', 'It falls to 1,152 bytes — doubling the record halves the census', 'It rises to 9,216 bytes — a doubled record doubles twice', 'It doubles to 4,608 bytes — 576 cells × 8 bytes, the w-trap named', 'It becomes 576 bytes — one byte per cell, the census re-based'], answer: 3, explain: 'Option (d) is right. The element size $w$ is the formula’s silent partner. The cells are untouched at 576, and the bytes are 576 × 8 = 4,608 — exactly double the 4-byte census. (a) leaves $w$ out of the arithmetic. 2,304 = 576 × 4 is the old record size’s price, and the record size changed. (b) confuses record size with cell count. Nothing halves. The cells never move, and shrinking bytes out of a growing record is backwards twice over (1,152 = 576 × 2 multiplies the cells by 2, not the record). (c) doubles twice — 576 × 16 = 9,216 — one doubling more than the record took. (e) counts cells as bytes and drops the record entirely. No census of a byte street may do that.' },
    { q: 'Chapter 3, Linked Lists, is the unit’s named doorstep. Which sentence states the coupling’s answer to the array’s fixed-capacity honesty?', options: ['A larger fixed coach — 144 berths declared at build time, the same contract at double scale', 'A coach that grows by re-coupling: a head-insert re-points two links instead of shifting a full house, and access walks instead of computing', 'A sentinel byte at the tail of every coach, so the length reads in one probe', 'A second reservation grid, stored column-major beside the first, so the two dialects cancel', 'A hash table keyed on berth numbers, so every berth is computed at a constant price'], answer: 1, explain: 'Option (b) is right. Coupling trades contiguity for links. Growth becomes re-coupling, one carriage at a time: no declared capacity, no refused 73rd. Insertion re-points the head link in $O(1)$, without shifting anyone. And the price is the walk: access(i) counts couplings from the head, $O(n)$. (a) only enlarges the honesty. A bigger full coach still refuses its 73rd and still shifts a full house. Scale is not growth. (c) is the string boards’ answer to a different question — where a string ends. It buys an $O(1)$ length, not a growth policy. (d) misfires twice. The two dialects are two storage orders for one grid, and they never cancel. They disagree by 104 bytes on berth (3,25). (e) imports chapter 7’s hash table, which does buy constant expected access — but by keying. It is not the doorstep, and it does not answer the insert-shift bill.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Re-run the contiguous witness on the 72-berth coach. At what offset does berth 37 sit? And what do berth 1 and berth 72 each cost to read?', solution: [
        'Take the 1D law with $w = 4$ bytes: $\\mathrm{LOC}(\\text{berth } i) = \\mathrm{base} + 4 \\cdot (i-1)$.',
        'So, berth 37: 4·(37−1) = 4 × 36 = 144. Berth 37 sits at base + 144 — thirty-six berths walked, four bytes each.',
        'Now, the position-blind honesty. Berth 1 sits at base + 4·0 = base + 0. Berth 72 sits at base + 4·71 = base + 284.',
        'Check both prices. Neither berth is walked to. Each is one probe, one address computation. That is the $O(1)$ access the contract promises.',
        'Hence berth 37 at base + 144, berth 1 at base + 0, berth 72 at base + 284 — all computed, never searched.',
      ], answer: 'Berth 37 at base + 144; berth 1 at base + 0 and berth 72 at base + 284, each one probe.' },
      { q: 'Walk the 1D law on the 15-roster. Where does the record at position 9 — Indrayani — sit? Where does the last record sit? And how long is the street?', solution: [
        'Take the roster as a 1D array of PNR records, 4 bytes each: $\\mathrm{LOC}(\\text{PNR}[i]) = \\mathrm{base} + 4 \\cdot (i-1)$.',
        'So, position 9: 4·(9−1) = 32. Indrayani sits at base + 32.',
        'Now, the last record, position 15: 4·(15−1) = 56. That is base + 56, the street’s final cell.',
        'Check the census: 15 records × 4 bytes = 60 bytes the whole street. One contiguous run, from base + 0 to base + 56.',
        'Hence Indrayani at base + 32, the last record at base + 56, and 60 bytes whole — chapter 1’s ledger priced as memory.',
      ], answer: 'Indrayani at base + 32; the last record at base + 56; the street is 60 bytes whole.' },
      { q: 'Recite the station-name board whole. Name all eight stations in order, with their character counts and their null-terminated byte counts.', solution: [
        'Take the board in platform order: Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi.',
        'So, the character census: 8, 8, 7, 7, 7, 6, 9, 6. Ghodegoan is the longest name, at 9 characters.',
        'Now, the byte census under the sentinel, len + 1 each: 9, 9, 8, 8, 8, 7, 10, 7 bytes. The NUL always rides.',
        'Check the witnesses the census feeds. strlen on Ghodegoan walks 9 probes. And the roster’s longest name Indrayani — 9 characters — takes 10 bytes the same way.',
        'Hence the board holds 9/9/8/8/8/7/10/7 bytes — the census every string question on this board stands on.',
      ], answer: 'Characters 8/8/7/7/7/6/9/6; bytes null-terminated 9/9/8/8/8/7/10/7 — Ghodegoan longest at 9 characters, 10 bytes.' },
      { q: 'Recite the unit’s cost table. Price all four operations on the 72-berth coach, and name the pinned witness behind each price.', solution: [
        'Take the four operations one at a time, the full 72-berth coach beneath them.',
        'So, access is $O(1)$ — berth 37 computed at base + 144, berth 72 at base + 284, both one probe. Update is $O(1)$ — berth 40’s passenger swaps in place, zero shifts.',
        'Now, insert at the head of a full coach is $O(n)$ — the 67-shift, 72 − 5, with the 73rd passenger refused. Delete at the tail is $O(1)$ — berth 72 empties, zero shifts, the one-cheap-seat case.',
        'Check the pattern. The three cheap rows ride the arithmetic. The one expensive row rides the shift. Contiguity buys, and contiguity charges.',
        'Hence $O(1)$ · $O(1)$ · $O(n)$ · $O(1)$ — chapter 1’s preview honoured on a real structure.',
      ], answer: 'Access $O(1)$, update $O(1)$, head insert $O(n)$ with the 67-shift witness, tail delete $O(1)$ — the cost census recited.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Re-run the adjacency honesty. How many berths lie between berth 37 and berth 60? And between berth 37 and berth 1? Show both as one subtraction each, and price both in bytes.', solution: [
        'Take contiguity’s promise: berth i+1 sits immediately after berth i. So the distance between two berths is one subtraction.',
        'So, berth 37 → berth 60: 60 − 37 = 23 berths walked forward. Priced at 23 × 4 = 92 bytes.',
        'Now, berth 37 → berth 1: 37 − 1 = 36 berths walked back. Priced at 36 × 4 = 144 bytes.',
        'Check the tie-back. Those 144 bytes are exactly the offset that seats berth 37 at base + 144 from berth 1. The adjacency law and the offset law are one law.',
        'Hence 23 forward and 36 back. Contiguity is symmetric arithmetic: both answers one subtraction.',
      ], answer: '23 berths (92 bytes) forward to berth 60; 36 berths (144 bytes) back to berth 1 — symmetric subtraction.' },
      { q: 'Re-run the row-major walk on berth (coach 3, berth 25) and land both offsets. Then bracket the walk with the two corner witnesses.', solution: [
        'Take the row-major law, 1-based, $w = 4$: element offset $= 72 \\cdot (3-1) + (25-1)$.',
        'So, 72 × 2 = 144 cells for the two earlier coaches, plus 24 into coach 3’s run. That gives 144 + 24 = 168 elements from base.',
        'Now, the bytes: 168 × 4 = 672. Byte offset 672 from base.',
        'Check the corners. (1,1) is the base in both dialects — nothing skipped, nothing walked. (8,72) is the last element of the row-major line, at 72·7 + 71 = 575. All 576 cells accounted.',
        'Hence (3,25) sits at element offset 168, byte offset 672, between the corners base + 0 and 575 — the row-major street walked whole.',
      ], answer: 'Element offset 168, byte offset 672; the corners: (1,1) at base in both dialects, (8,72) at element offset 575 row-major.' },
      { q: 'The dialect trap, re-run. Show that 0-based (2,24) and 1-based (3,25) name the SAME berth of $R[1..8][1..72]$, at byte offset 672. Then show what (2,24) would compute if fed to the 1-based formula.', solution: [
        'Take the 1-based formula first: base + 4·(72·(i−1) + (j−1)); with (3,25) it computes 72·2 + 24 = 168 elements, byte offset 672.',
        'So, the 0-based formula: base + 4·(72·i + j); with (2,24) it computes 72·2 + 24 = 168 elements — the identical cell, byte offset 672.',
        'Now, the reason. The 0-based pair counts the same berth the 1-based pair names. Two rows and 24 cells before it — the same skips as “the third coach, the twenty-fifth berth”.',
        'Check the trap. Feeding (2,24) into the 1-based formula computes 72·(2−1) + (24−1) = 95. A different cell entirely — one row and one column early.',
        'Hence both conventions land the berth at byte offset 672 when used honestly. The standing exam trap is never the arithmetic — always the convention.',
      ], answer: 'Both name the same berth at byte offset 672; the mixed feed lands at element offset 95 — a different cell.' },
      { q: 'The concatenation census, re-run twice. (a) Fagane + Hadshi on an open board. (b) A 16-slot board already holding Ghodegoan, asked to hold two such names.', solution: [
        'Take (a): Fagane holds 6 characters, Hadshi holds 6. The pair concatenates to 6 + 6 = 12 characters of payload.',
        'So, null-terminated, the pair needs 12 + 1 = 13 bytes. The sentinel rides once, at the end.',
        'Now, (b): Ghodegoan alone is 9 characters + NUL = 10 of 16 slots. The board holds it with room to spare.',
        'Check the overflow. Two such names concatenated demand 10 + 10 = 20 slots against 16 declared. The concatenation overflows, because capacity was fixed at build time.',
        'Hence 13 bytes on the open board, and a refusal at 20 slots on the 16-slot board — the capacity law the coupling will answer in chapter 3.',
      ], answer: '(a) 12 characters, 13 bytes null-terminated; (b) 10 + 10 = 20 slots demanded against 16 — the overflow.' },
      { q: 'The sentinel trap, re-run. A board is loaded with the nine cells A·m·b·a, NUL, v·a·n·e. What does the board read as? How many characters does the census report? And why?', solution: [
        'Take the payload as stored. Nine cells, with the fifth holding the NUL sentinel byte mid-payload.',
        'So, every string operation on this board stops at the first NUL. The board reads as Amba — 4 characters.',
        'Now, the census consequence. The honest payload is 8 characters, but the census silently reports 4. Nothing on the board can testify to the cells after the NUL.',
        'Check the byte accounting. A terminated read prices the string at 4 + 1 = 5 bytes, though 9 cells are occupied.',
        'Hence the board reads Amba at 4 characters, the census silently wrong — the classic bug witness: the sentinel cannot hold in its payload the very byte it uses as its mark.',
      ], answer: 'The board reads Amba — 4 characters, 5 bytes by the terminated read, though 9 cells are occupied.' },
    ] },
    { level: 'L3', questions: [
      { q: 'The fresh drill, full trace. Berth (coach 5, berth 40) is walked in BOTH dialects. Compute both element offsets and both byte offsets, and name the disagreement.', solution: [
        'Take the fresh berth and name its 0-based coordinates at once: coach 5, berth 40 is (4, 39). Base at the first cell, $w = 4$.',
        'So, row-major — coach by coach: 72·4 + 39 = 288 + 39 = 327 elements from base. Priced at 327 × 4 = 1,308 bytes.',
        'Now, column-major — berth by berth, the same cell: 8·39 + 4 = 312 + 4 = 316 elements. Priced at 316 × 4 = 1,264 bytes.',
        'Check the disagreement: 327 − 316 = 11 elements, and 11 × 4 = 44 bytes. The two dialects seat this one berth 44 bytes apart.',
        'Hence row-major 327 elements = 1,308 bytes, column-major 316 elements = 1,264 bytes — same berth, two maps, 44 bytes apart, in the (3,25) walk’s 104-byte manner.',
      ], answer: 'Row-major 327 elements = 1,308 bytes; column-major 316 elements = 1,264 bytes — 11 elements, 44 bytes apart.', figures: [
        { caption: 'The address-drill board: berth (coach 5, berth 40) traced step by step in both dialects — 72·4 + 39 = 327 elements = 1,308 bytes row-major against 8·39 + 4 = 316 = 1,264 column-major, the 44-byte disagreement drawn between the two lanes.', svg: ds2RAddressDrillSvg() },
      ] },
      { q: 'The census ladder, re-run in 3D and in width. (a) The bay grid, and the level-2 walk for coach 3 berth 25. (b) The w-trap, when the record doubles to 8 bytes.', solution: [
        'Take (a): the rake’s bays stack 8 coaches × 72 berths × 3 levels = 1,728 cells. The grid, one dimension up.',
        'So, level 2 of coach 3, berth 25: skip one full level of 576 cells, then the familiar row-major 168. That gives 1·576 + 168 = 744 elements from base.',
        'Now, (b): doubling the record to $w = 8$ keeps the 2D grid’s 576 cells untouched, while the bytes double: 576 × 8 = 4,608.',
        'Check the pattern both halves share. $w$ never changes a cell count, only every byte count. And a new dimension never changes the law — it only adds one more slab-skip.',
        'Hence 1,728 cells with the 744 offset, and the 4,608-byte double — the census ladder re-run whole.',
      ], answer: '(a) 1,728 cells; level 2 of coach 3 berth 25 at element offset 744; (b) 576 × 8 = 4,608 bytes — the w-trap.' },
      { q: 'The roster street and the coach strip share one law. Walk both: Indrayani’s record on the 15-roster, and berth 37 on the 72-berth coach. Then price both streets whole.', solution: [
        'Take the 1D law once, $\\mathrm{LOC}(x[i]) = \\mathrm{base} + w \\cdot (i-1)$, with $w = 4$ bytes on both structures.',
        'So, the roster: position 9 is Indrayani — base + 4·(9−1) = base + 32.',
        'Now, the coach: berth 37 — base + 4·(37−1) = base + 144. Thirty-six berths walked, four bytes each.',
        'Check the census both ways. The roster street runs 15 × 4 = 60 bytes whole, from base + 0 to base + 56. The coach strip runs 72 × 4 = 288 bytes whole, its last berth at base + 284 with one record beyond it. The same law, two lengths.',
        'Hence base + 32 and base + 144 — one subtraction pricing a fifteen-cell roster and a seventy-two-berth coach alike.',
      ], answer: 'Indrayani at base + 32; berth 37 at base + 144; the streets read 60 and 288 bytes whole — one law.', figures: [
        { caption: 'The roster street: the 15-roster re-drawn as a byte street — one 4-byte PNR record per cell, offsets base + 0 through base + 56, Indrayani highlighted at position 9 at base + 32.', svg: ds2RRosterStreetSvg() },
      ] },
      { q: 'The two verdicts, defended on the board. Price the station board under BOTH disciplines — the length question, the concat question and the payload question — and state the trade honestly.', solution: [
        'Take the length question first. The prefix reads the length in one — $O(1)$. The sentinel walks to the NUL — $O(n)$, strlen’s 9 probes on Ghodegoan.',
        'So, the concat question. The prefix knows its room before it builds — the 16-slot board’s 20-slot demand is refused up front. The sentinel board must walk both strings first, to learn what the prefix already knew.',
        'Now, the payload question. The sentinel cannot hold a NUL in its payload — Amba NUL vane reads as Amba at 4 characters, the census silently wrong. The prefix has no forbidden byte.',
        'Check the space honestly. On this board the byte counts tie — len + 1 either way, 9 bytes for Bhorgiri under both disciplines. The difference is entirely the access, the accounting and the payload restriction.',
        'Hence the two verdicts: the prefix buys the $O(1)$ length and the safe concat accounting, paying a byte per string; the sentinel ties it on space here, pays the $O(n)$ walk, and cannot hold a NUL — priced, not judged.',
      ], answer: 'Prefix: $O(1)$ length, up-front concat accounting, no forbidden byte — pays a byte per string; sentinel: space ties on this board (len + 1 both ways), $O(n)$ length walk, embedded NUL forbidden.' },
    ] },
  ] },
]


export const lesson2R: Lesson = {
  id: 'ds-unit-2-completion-review',
  number: '2.R',
  title: 'Unit 2 Completion Review',
  concepts: [
          'The unit recited: the contract, the arithmetic, the bytes',
          'The concept map: three stations, three named edges',
          'The witnesses re-run: every pinned number walked again',
          'The craft census: the address-arithmetic GATE register',
          'The ch.3 doorstep: the coupling answers the fixed capacity',
  ],
  objectives: [
          'Recite the cost table whole with the witnesses: 144, the 67-shift, 284',
          'Re-walk the grid dialects on (3,25): 168/672 against 194/776',
          'Re-run the string census: the boards, the truncation, the concat, the overflow',
          'Answer the exam-lens plates: offsets, shifts, byte counts',
          'Name the doorstep: linked lists — the coach that grows by re-coupling',
  ],
  prerequisites: ['ds-arrays-contiguous-contract', 'ds-address-arithmetic', 'ds-strings-as-structures'],
  sources: ['cs-ds-skiena3e', 'cs-ds-csapp3e', 'cs-ds-webref', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks2Ra,
    ...blocks2Rb,
    ...blocks2Rc,
  ],
}
