import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'The unit’s craft is examinable, and the exam has three standing forms — all of them drills on witnesses you have already re-run above. The address trace hands you a base, a width $w$, a dialect and a berth, and asks for the offset: the honest answer names the counting convention, skips the slabs, walks within the slab and multiplies by $w$ — the GATE Section 4 standing family. The shift count hands you an insertion point in a full house and asks how many cells move: the honest answer is one subtraction, tailward, with the refusal named. The string census hands you a board and asks for bytes, probes or verdicts: the honest answer is len + 1 arithmetic with the sentinel’s behaviour made explicit. All three forms are re-run below, the first on a berth no seat of this unit has walked.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE S4 register, recited whole', text: 'Section 4, Programming and Data Structures, names arrays, stacks, queues, linked lists, trees, BSTs and heaps. Unit 2 paid the register’s first line: the array’s contract and complexity, the address-arithmetic trace in both dialects and both counting conventions, and the string walks — length, comparison, concatenation — as the standing trace families. Chapters 3 through 6 fill the register structure by structure. The exam-style items in this book’s quizzes and exercises are labelled as such — no real past-paper questions are reproduced.' },
  { kind: 'para', text: 'Here is the address-trace form demonstrated once, end to end, on a fresh berth — coach 5, berth 40 — a cell no content seat of this unit has priced. Watch the discipline rather than the answer: the counting convention is named before any arithmetic is done, the slab-skip is shown as its own move, and the width $w$ enters last, once, as a multiplication. That discipline, not cleverness, is what the exam pays for — and what a reviewer should be able to perform cold.' },
  { kind: 'example',
    title: 'Illustration 2. Walk a fresh address drill: berth (coach 5, berth 40)',
    steps: [
      'Take the fresh berth — coach 5, berth 40 — and name its 0-based coordinates at once: (4, 39); the grid is $R[1..8][1..72]$, base at the first cell, $w = 4$.',
      'So, row-major — coach by coach, the coaches laid end to end: 72·4 + 39 = 288 + 39 = 327 elements from base; priced in bytes, 327 × 4 = 1,308.',
      'Now, column-major — berth by berth, the very same cell: 8·39 + 4 = 312 + 4 = 316 elements; priced in bytes, 316 × 4 = 1,264.',
      'Check the disagreement: 327 − 316 = 11 elements, and 11 × 4 = 44 bytes — the two dialects seat this berth 44 bytes apart, in exactly the (3,25) walk’s 104-byte manner, only smaller.',
      'Hence the trace card, recited: name the base, the dialect, $w$ and the counting convention BEFORE computing — then one slab-skip, one walk and one multiply land the address; the exercises re-run this drill with the board drawn.',
    ],
    answer: 'Row-major: 327 elements = 1,308 bytes; column-major: 316 elements = 1,264 bytes — the same berth seated 44 bytes apart in the two maps.' },
  { kind: 'para', text: 'The shift-count form is one subtraction with its direction named. Insert at berth $i$ of an $n$-berth coach and the berths $i+1$ through $n$ shift tailward: $n - i$ moves — berth 5 of the 72-berth coach means 72 − 5 = 67, and a full coach means the newcomer’s own arrival is the 73rd against 72 declared, a refusal. Delete at the tail and the count is zero; update in place and the count is zero; the form’s traps are always direction (tailward, never headward) and boundary (the 73rd passenger, never a 72nd shift). The string-census form is len + 1 with the policy named: bytes under the sentinel, probes to find the NUL, the truncation verdict when a NUL rides inside the payload, the overflow verdict when capacity is asked past its declaration — every one of them a witness re-run in the section above.' },
  { kind: 'para', text: 'The complexity-identification form closes the census, and this unit’s answer sheet is short: two classes were paid. The $O(1)$ class prices every computed address — berth 37 at base + 144, berth 72 at base + 284, the in-place update, the tail delete, the prefix’s length read. The $O(n)$ class prices every walk that must touch data — the 67-shift, strlen’s 9 probes, the concatenation copy, the early-exit comparison at its worst. The unit’s exactness rule is the defence against the form’s traps: 67 is 67, never “about 70”; 9 probes is 9, never “a few”; and 104 bytes of disagreement is a number, not a vibe. When a distractor offers a class mix-up — the sentinel’s $O(n)$ walk sold as the prefix’s $O(1)$ read — the witnesses in your head should reject it before the clock does.' },
  { kind: 'para', text: 'The craft census closes with the study discipline, because a unit review is a plan or it is a decoration. The unit is small enough to re-read honestly inside one week, and the plan below is the pacing the seats were built for — the contract and the arithmetic share two days because they share the coach, the boards get a day of their own, and the exercises get the room their worked chains need:' },
  { kind: 'list', marker: 'decimal', items: [
    'Days 1–2 — re-read seats 2.1 and 2.2 together: the contract first (berth 37 at base + 144, the 23/36 adjacency, the 67-shift with the 73rd refused), then the arithmetic on the same coach (the 576-cell, 2,304-byte grid; 168 vs 194 on berth (3,25); the 104-byte disagreement; the 0-based/1-based same berth at 672; the w-trap at 4,608; the 1,728-cell bays with the 744 offset).',
    'Day 3 — re-read seat 2.3: the board census 8/8/7/7/7/6/9/6 characters at 9/9/8/8/8/7/10/7 bytes, strlen’s 9 probes, the Amba-NUL truncation to 4 characters, Fagane + Hadshi at 13 bytes, and the 16-slot overflow at 20.',
    'Days 4–5 — work the exercises below end to end, pencil in hand: the fresh drill (5,40) re-walks both dialects on its board, and the roster street re-draws the 15-roster as bytes with Indrayani at base + 32.',
    'The weekend — re-read this review: recite the concept map’s three stations and their questions, take the quiz cold, and stand on the chapter 3 doorstep.',
  ] },
  { kind: 'para', text: 'Why this pacing works is not sentiment. The contract and the arithmetic are one lesson told twice — the promise and the machine beneath the promise — so reading them back to back halves the memorisation and doubles the sense. The boards stand apart because their arrays hold characters, not records, and their questions (where does it end?) are genuinely different questions. Spaced re-reading plus re-running beats a single long re-read, and the unit’s numbers are few enough that every one of them can be re-derived from the world in under a minute: two subtractions for any berth, two for any grid cell, one addition for any byte census. By the weekend the coach, the grid, the board and the roster should all be recall rather than lookup — which is the only state in which the exam forms feel short.' },
  { kind: 'heading', text: 'The Doorstep: Linked Lists' },
  { kind: 'para', text: 'Chapter 3 is called *Linked Lists*, and it is the named doorstep of this unit because every honesty this unit paid comes due there. The fixed-capacity honesty: an array coach cannot grow, and the 73rd passenger is refused — but a coupled coach grows by re-coupling, one carriage at a time, because capacity is no longer declared at build time. The insert honesty: one head-seat in a full house costs 67 shifts, because making room in the middle of a line means moving everyone after the gap — but a linked insert re-points two couplings and no more, whether the house is full or empty. And the access honesty is the price on the other side of the door: the array computes berth i in one multiply and one add, $O(1)$, while the linked list walks — counting couplings from the head, $O(n)$, the exact future chapter 1’s two-prices preview promised. The coupling answers the fixed-capacity honesty by trading away the arithmetic: it walks instead of computing.' },
  { kind: 'para', text: 'So the unit closes where chapter 1 opened it, with one contract and two futures. The List contract — access, insert, delete, search, length — is unchanged by the trade; what changes is the price tag each implementation hangs on it. The array future: access $O(1)$, head insert $O(n)$. The linked future: access $O(n)$, head insert $O(1)$. Unit 2 lived entirely inside the first column and measured its gifts (berth 37 in one probe) and its bills (the 67-shift, the refusal) with equal honesty; chapter 3 walks into the second column and pays its bills with the same pencil. The strings ride along: a linked string has no capacity to overflow and no contiguous payload to truncate, and the cost of that freedom is the walk — every question the boards answered in one line of arithmetic becomes a traversal.' },
  { kind: 'callout', tone: 'insight', title: 'What survives into chapter 3', text: 'Three disciplines cross the doorstep with you. The cost table: every structure is priced on operations × growth classes, and no verdict is issued without both columns. The ADT contract: the client never learns how the coach is coupled — only what the verbs mean — so the swap from contiguity to coupling breaks no client code, only re-prices it. And the exactness rule: 67 shifts, 104 bytes, 13 bytes — numbers, never vibes. Chapter 3 is the same book one structure further down the valley line.' },
  { kind: 'para', text: 'The GATE Section 4 lens, recited whole for the unit: arrays and address arithmetic are the register’s first standing family — the trace MCQ with both dialects and both counting conventions, and the complexity identification on the four priced rows; the string walks are the register’s second — the length census, the comparison walk, the concatenation and the trade-off verdicts; and linked lists are the register’s next line, examined on exactly the two-prices swap this review just recited. Unit 2 stands complete: three content seats and this review, four lessons; one world — 72 berths, 8 coaches, 8 station names, a 15-roster — carried whole; one cost table with its first rows paid; and one doorstep, with the coupling standing on it. The valley line runs on: linked lists at chapter 3, stacks and queues at chapter 4, the tree at chapter 5. Knock.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'A walk-up passenger must be seated at berth 5 of the FULL 72-berth coach. What does the contiguous contract charge, and what happens to the 73rd passenger?', options: ['23 shifts — the adjacency law charges 23 moves, and the 73rd passenger is seated at berth 60', '67 shifts — berths 6..72 each move one cell, 72 − 5 = 67 — and the 73rd passenger is refused: a full coach cannot grow', '72 shifts — the whole coach re-seats itself, and the 73rd passenger is seated at berth 1', '5 shifts — only berths 1..5 move to make room, and the 73rd passenger waits at berth 5', '0 shifts — the record at berth 5 is simply overwritten in place, as with berth 40’s swap'], answer: 1, explain: 'Option (b) is right: opening berth 5 means every berth from 6 to 72 shifts one cell toward the tail — 72 − 5 = 67 moves — and since 72 cells were declared at build time, the 73rd passenger is refused: the fixed-capacity honesty. (a) imports the adjacency witness 23 (berth 37 forward to berth 60), which counts the berths between two passengers, not an insertion’s ripple. (c) overcounts — berth 5’s own cell is written, not shifted, so only the 67 berths after it move. (d) reverses the direction: the ripple runs tailward from the gap, and the berths before the insertion point never move. (e) confuses insert with update — berth 40’s swap overwrote one record with zero shifts, but an insert must make room without losing anyone, which is exactly why it pays.' },
    { q: 'The reservation grid $R[1..8][1..72]$ is stored COLUMN-MAJOR with base at the first cell and 4-byte records. Where does berth (coach 3, berth 25) sit?', options: ['element offset 168 · byte offset 672 — the coach-by-coach map', 'element offset 194 · byte offset 676 — the column count, one typo away', 'element offset 316 · byte offset 1,264 — the fresh drill’s berth', 'element offset 744 · byte offset 2,976 — the bay-level walk', 'element offset 194 · byte offset 776 — the berth-by-berth map'], answer: 4, explain: 'Option (e) is right: column-major lays berth after berth, so 8·(25−1) + (3−1) = 194 elements, and 194 × 4 = 776 bytes from base. (a) is the row-major answer for the same berth — 72·(3−1) + (25−1) = 168 elements, 672 bytes — the other dialect, and the two disagree by 104 bytes on this cell. (b) lands the element offset but botches the byte price: 194 × 4 = 776, not 676 — the w-trap’s small cousin, $w$ forgotten at the last multiply. (c) is the fresh drill’s column-major berth (5,40) — 8·39 + 4 = 316 elements, 1,264 bytes — the right dialect on the wrong berth. (d) is the 3D walk’s offset, 1·576 + 168 = 744, with its byte price 744 × 4 = 2,976 — a level number pasted into a 2D question.' },
    { q: 'Ghodegoan — 9 characters — is stored on a null-terminated board. How many bytes does the board hold, and what does strlen pay?', options: ['9 bytes · 1 probe — the sentinel answers length questions in a single read', '16 bytes · 9 probes — the board pads every name out to capacity', '10 bytes · 9 probes — the sentinel byte rides, and the walk reads all 9 characters before it', '9 bytes · 10 probes — the walk starts at the sentinel and reads backward', '10 bytes · 1 probe — the sentinel byte itself carries the length'], answer: 2, explain: 'Option (c) is right: the census is len + 1 = 10 bytes, because the NUL sentinel always rides after the payload, and strlen walks from the first cell through all 9 characters before the NUL answers — 9 probes, the $O(n)$ length census. (a) forgets the sentinel byte and invents the constant-time length the sentinel cannot deliver — the walk is the sentinel’s only instrument. (b) imports the 16-slot capacity board from the overflow witness: capacity is the room declared, not the bytes stored, and nothing pads the name. (d) reverses both halves — the byte count drops the sentinel while the probe count adds it, and the walk starts at cell 1 and moves forward, never from the sentinel back. (e) is the PREFIX’s verdict — a leading byte that reads the 9 in one — which is the other discipline’s answer, not the sentinel’s.' },
    { q: 'The reservation grid keeps its 576 cells, but each PNR record doubles from 4 bytes to 8. What happens to the grid’s full byte census — and why?', options: ['It stays at 2,304 bytes — the cell count alone fixes the price', 'It falls to 1,152 bytes — doubling the record halves the census', 'It rises to 9,216 bytes — a doubled record doubles twice', 'It doubles to 4,608 bytes — 576 cells × 8 bytes, the w-trap named', 'It becomes 576 bytes — one byte per cell, the census re-based'], answer: 3, explain: 'Option (d) is right: the element size $w$ is the formula’s silent partner — the cells are untouched at 576, and the bytes are 576 × 8 = 4,608, exactly double the 4-byte census. (a) leaves $w$ out of the arithmetic: 2,304 = 576 × 4 is the old record size’s price, and the record size changed. (b) confuses record size with cell count — nothing halves; the cells never move, and shrinking bytes out of a growing record is backwards twice over (1,152 = 576 × 2 multiplies the cells by 2, not the record). (c) doubles twice — 576 × 16 = 9,216 — one doubling more than the record took. (e) counts cells as bytes and drops the record entirely, which no census of a byte street may do.' },
    { q: 'Chapter 3, Linked Lists, is the unit’s named doorstep. Which sentence states the coupling’s answer to the array’s fixed-capacity honesty?', options: ['A larger fixed coach — 144 berths declared at build time, the same contract at double scale', 'A coach that grows by re-coupling: a head-insert re-points two links instead of shifting a full house, and access walks instead of computing', 'A sentinel byte at the tail of every coach, so the length reads in one probe', 'A second reservation grid, stored column-major beside the first, so the two dialects cancel', 'A hash table keyed on berth numbers, so every berth is computed at a constant price'], answer: 1, explain: 'Option (b) is right: coupling trades contiguity for links — growth is re-coupling one carriage at a time (no declared capacity, no refused 73rd), insertion re-points the head link in $O(1)$ without shifting anyone, and the price is the walk — access(i) counts couplings from the head, $O(n)$. (a) only enlarges the honesty: a bigger full coach still refuses its 73rd and still shifts a full house — scale is not growth. (c) is the string boards’ answer to a different question — where a string ends — and it buys an $O(1)$ length, not a growth policy. (d) misfires twice: the two dialects are two storage orders for one grid, and they never cancel — they disagree by 104 bytes on berth (3,25). (e) imports chapter 7’s hash table, which does buy constant expected access, but by keying — it is not the doorstep, and it does not answer the insert-shift bill.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Re-run the contiguous witness on the 72-berth coach: at what offset does berth 37 sit, and what do berth 1 and berth 72 each cost to read?', solution: [
        'Take the 1D law with $w = 4$ bytes: $\\mathrm{LOC}(\\text{berth } i) = \\mathrm{base} + 4 \\cdot (i-1)$.',
        'So, berth 37: 4·(37−1) = 4 × 36 = 144 — berth 37 sits at base + 144, thirty-six berths walked, four bytes each.',
        'Now, the position-blind honesty: berth 1 sits at base + 4·0 = base + 0, and berth 72 at base + 4·71 = base + 284.',
        'Check both prices: neither berth is walked to — each is one probe, one address computation — which is the $O(1)$ access the contract promises.',
        'Hence berth 37 at base + 144, berth 1 at base + 0, berth 72 at base + 284 — all computed, never searched.',
      ], answer: 'Berth 37 at base + 144; berth 1 at base + 0 and berth 72 at base + 284, each one probe.' },
      { q: 'Walk the 1D law on the 15-roster: where does the record at position 9 — Indrayani — sit, where does the last record sit, and how long is the street?', solution: [
        'Take the roster as a 1D array of PNR records, 4 bytes each: $\\mathrm{LOC}(\\text{PNR}[i]) = \\mathrm{base} + 4 \\cdot (i-1)$.',
        'So, position 9: 4·(9−1) = 32 — Indrayani sits at base + 32.',
        'Now, the last record, position 15: 4·(15−1) = 56 — base + 56, the street’s final cell.',
        'Check the census: 15 records × 4 bytes = 60 bytes the whole street, one contiguous run from base + 0 to base + 56.',
        'Hence Indrayani at base + 32, the last record at base + 56, and 60 bytes whole — chapter 1’s ledger priced as memory.',
      ], answer: 'Indrayani at base + 32; the last record at base + 56; the street is 60 bytes whole.' },
      { q: 'Recite the station-name board whole: name all eight stations in order with their character counts and their null-terminated byte counts.', solution: [
        'Take the board in platform order: Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi.',
        'So, the character census: 8, 8, 7, 7, 7, 6, 9, 6 — Ghodegoan is the longest name at 9 characters.',
        'Now, the byte census under the sentinel, len + 1 each: 9, 9, 8, 8, 8, 7, 10, 7 bytes — the NUL always rides.',
        'Check the witnesses the census feeds: strlen on Ghodegoan walks 9 probes, and the roster’s longest name Indrayani — 9 characters — takes 10 bytes the same way.',
        'Hence the board holds 9/9/8/8/8/7/10/7 bytes — the census every string question on this board stands on.',
      ], answer: 'Characters 8/8/7/7/7/6/9/6; bytes null-terminated 9/9/8/8/8/7/10/7 — Ghodegoan longest at 9 characters, 10 bytes.' },
      { q: 'Recite the unit’s cost table: price all four operations on the 72-berth coach and name the pinned witness behind each price.', solution: [
        'Take the four operations one at a time, the full 72-berth coach beneath them.',
        'So, access is $O(1)$ — berth 37 computed at base + 144, berth 72 at base + 284, both one probe; update is $O(1)$ — berth 40’s passenger swaps in place, zero shifts.',
        'Now, insert at the head of a full coach is $O(n)$ — the 67-shift, 72 − 5, with the 73rd passenger refused; delete at the tail is $O(1)$ — berth 72 empties, zero shifts, the one-cheap-seat case.',
        'Check the pattern: the three cheap rows ride the arithmetic, the one expensive row rides the shift — contiguity buys and charges.',
        'Hence $O(1)$ · $O(1)$ · $O(n)$ · $O(1)$ — chapter 1’s preview honoured on a real structure.',
      ], answer: 'Access $O(1)$, update $O(1)$, head insert $O(n)$ with the 67-shift witness, tail delete $O(1)$ — the cost census recited.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Re-run the adjacency honesty: how many berths lie between berth 37 and berth 60, and between berth 37 and berth 1? Show both as one subtraction each, and price both in bytes.', solution: [
        'Take contiguity’s promise: berth i+1 sits immediately after berth i, so the distance between two berths is one subtraction.',
        'So, berth 37 → berth 60: 60 − 37 = 23 berths walked forward, priced at 23 × 4 = 92 bytes.',
        'Now, berth 37 → berth 1: 37 − 1 = 36 berths walked back, priced at 36 × 4 = 144 bytes.',
        'Check the tie-back: those 144 bytes are exactly the offset that seats berth 37 at base + 144 from berth 1 — the adjacency law and the offset law are one law.',
        'Hence 23 forward and 36 back — contiguity is symmetric arithmetic, both answers one subtraction.',
      ], answer: '23 berths (92 bytes) forward to berth 60; 36 berths (144 bytes) back to berth 1 — symmetric subtraction.' },
      { q: 'Re-run the row-major walk on berth (coach 3, berth 25) and land both offsets; then bracket the walk with the two corner witnesses.', solution: [
        'Take the row-major law, 1-based, $w = 4$: element offset $= 72 \\cdot (3-1) + (25-1)$.',
        'So, 72 × 2 = 144 cells for the two earlier coaches, plus 24 into coach 3’s run: 144 + 24 = 168 elements from base.',
        'Now, the bytes: 168 × 4 = 672 — byte offset 672 from base.',
        'Check the corners: (1,1) is the base in both dialects — nothing skipped, nothing walked; (8,72) is the last element of the row-major line at 72·7 + 71 = 575, all 576 cells accounted.',
        'Hence (3,25) sits at element offset 168, byte offset 672, between the corners base + 0 and 575 — the row-major street walked whole.',
      ], answer: 'Element offset 168, byte offset 672; the corners: (1,1) at base in both dialects, (8,72) at element offset 575 row-major.' },
      { q: 'The dialect trap, re-run: show that 0-based (2,24) and 1-based (3,25) name the SAME berth of $R[1..8][1..72]$ at byte offset 672 — and what (2,24) would compute if fed to the 1-based formula.', solution: [
        'Take the 1-based formula first: base + 4·(72·(i−1) + (j−1)); with (3,25) it computes 72·2 + 24 = 168 elements, byte offset 672.',
        'So, the 0-based formula: base + 4·(72·i + j); with (2,24) it computes 72·2 + 24 = 168 elements — the identical cell, byte offset 672.',
        'Now, the reason: the 0-based pair counts the same berth the 1-based pair names — 2 rows and 24 cells before it are the same skips as “the third coach, the twenty-fifth berth”.',
        'Check the trap: feeding (2,24) into the 1-based formula computes 72·(2−1) + (24−1) = 95 — a different cell entirely, one row and one column early.',
        'Hence both conventions land the berth at byte offset 672 when used honestly — the standing exam trap is never the arithmetic, always the convention.',
      ], answer: 'Both name the same berth at byte offset 672; the mixed feed lands at element offset 95 — a different cell.' },
      { q: 'The concatenation census, re-run twice: (a) Fagane + Hadshi on an open board; (b) a 16-slot board already holding Ghodegoan, asked to hold two such names.', solution: [
        'Take (a): Fagane holds 6 characters, Hadshi holds 6 — the pair concatenates to 6 + 6 = 12 characters of payload.',
        'So, null-terminated the pair needs 12 + 1 = 13 bytes — the sentinel rides once, at the end.',
        'Now, (b): Ghodegoan alone is 9 characters + NUL = 10 of 16 slots — the board holds it with room to spare.',
        'Check the overflow: two such names concatenated demand 10 + 10 = 20 slots against 16 declared — the concatenation overflows, because capacity was fixed at build time.',
        'Hence 13 bytes on the open board, and a refusal at 20 slots on the 16-slot board — the capacity law the coupling will answer in chapter 3.',
      ], answer: '(a) 12 characters, 13 bytes null-terminated; (b) 10 + 10 = 20 slots demanded against 16 — the overflow.' },
      { q: 'The sentinel trap, re-run: a board is loaded with the nine cells A·m·b·a, NUL, v·a·n·e. What does the board read as, how many characters does the census report, and why?', solution: [
        'Take the payload as stored: nine cells, the fifth holding the NUL sentinel byte mid-payload.',
        'So, every string operation on this board stops at the first NUL: the board reads as Amba — 4 characters.',
        'Now, the census consequence: the honest payload is 8 characters, but the census silently reports 4 — nothing on the board can testify to the cells after the NUL.',
        'Check the byte accounting: a terminated read prices the string at 4 + 1 = 5 bytes, though 9 cells are occupied.',
        'Hence the board reads Amba at 4 characters, the census silently wrong — the classic bug witness: the sentinel cannot hold in its payload the very byte it uses as its mark.',
      ], answer: 'The board reads Amba — 4 characters, 5 bytes by the terminated read, though 9 cells are occupied.' },
    ] },
    { level: 'L3', questions: [
      { q: 'The fresh drill, full trace: berth (coach 5, berth 40) is walked in BOTH dialects. Compute both element offsets and both byte offsets, and name the disagreement.', solution: [
        'Take the fresh berth and name its 0-based coordinates at once: coach 5, berth 40 is (4, 39); base at the first cell, $w = 4$.',
        'So, row-major — coach by coach: 72·4 + 39 = 288 + 39 = 327 elements from base, priced at 327 × 4 = 1,308 bytes.',
        'Now, column-major — berth by berth, the same cell: 8·39 + 4 = 312 + 4 = 316 elements, priced at 316 × 4 = 1,264 bytes.',
        'Check the disagreement: 327 − 316 = 11 elements, and 11 × 4 = 44 bytes — the two dialects seat this one berth 44 bytes apart.',
        'Hence row-major 327 elements = 1,308 bytes, column-major 316 elements = 1,264 bytes — same berth, two maps, 44 bytes apart, in the (3,25) walk’s 104-byte manner.',
      ], answer: 'Row-major 327 elements = 1,308 bytes; column-major 316 elements = 1,264 bytes — 11 elements, 44 bytes apart.', figures: [
        { caption: 'The address-drill board: berth (coach 5, berth 40) traced step by step in both dialects — 72·4 + 39 = 327 elements = 1,308 bytes row-major against 8·39 + 4 = 316 = 1,264 column-major, the 44-byte disagreement drawn between the two lanes.', svg: ds2RAddressDrillSvg() },
      ] },
      { q: 'The census ladder, re-run in 3D and in width: (a) the bay grid and the level-2 walk for coach 3 berth 25; (b) the w-trap when the record doubles to 8 bytes.', solution: [
        'Take (a): the rake’s bays stack 8 coaches × 72 berths × 3 levels = 1,728 cells — the grid one dimension up.',
        'So, level 2 of coach 3, berth 25: skip one full level of 576 cells, then the familiar row-major 168: 1·576 + 168 = 744 elements from base.',
        'Now, (b): doubling the record to $w = 8$ keeps the 2D grid’s 576 cells untouched while the bytes double: 576 × 8 = 4,608.',
        'Check the pattern both halves share: $w$ never changes a cell count, only every byte count — and a new dimension never changes the law, only adds one more slab-skip.',
        'Hence 1,728 cells with the 744 offset, and the 4,608-byte double — the census ladder re-run whole.',
      ], answer: '(a) 1,728 cells; level 2 of coach 3 berth 25 at element offset 744; (b) 576 × 8 = 4,608 bytes — the w-trap.' },
      { q: 'The roster street and the coach strip share one law. Walk both: Indrayani’s record on the 15-roster and berth 37 on the 72-berth coach — then price both streets whole.', solution: [
        'Take the 1D law once, $\\mathrm{LOC}(x[i]) = \\mathrm{base} + w \\cdot (i-1)$, with $w = 4$ bytes on both structures.',
        'So, the roster: position 9 is Indrayani — base + 4·(9−1) = base + 32.',
        'Now, the coach: berth 37 — base + 4·(37−1) = base + 144, thirty-six berths walked, four bytes each.',
        'Check the census both ways: the roster street runs 15 × 4 = 60 bytes whole from base + 0 to base + 56; the coach strip runs 72 × 4 = 288 bytes whole, its last berth at base + 284 with one record beyond it — the same law, two lengths.',
        'Hence base + 32 and base + 144 — one subtraction pricing a fifteen-cell roster and a seventy-two-berth coach alike.',
      ], answer: 'Indrayani at base + 32; berth 37 at base + 144; the streets read 60 and 288 bytes whole — one law.', figures: [
        { caption: 'The roster street: the 15-roster re-drawn as a byte street — one 4-byte PNR record per cell, offsets base + 0 through base + 56, Indrayani highlighted at position 9 at base + 32.', svg: ds2RRosterStreetSvg() },
      ] },
      { q: 'The two verdicts, defended on the board: price the station board under BOTH disciplines — the length question, the concat question and the payload question — and state the trade honestly.', solution: [
        'Take the length question first: the prefix reads the length in one — $O(1)$; the sentinel walks to the NUL — $O(n)$, strlen’s 9 probes on Ghodegoan.',
        'So, the concat question: the prefix knows its room before it builds — the 16-slot board’s 20-slot demand is refused up front; the sentinel board must walk both strings first to learn what the prefix already knew.',
        'Now, the payload question: the sentinel cannot hold a NUL in its payload — Amba NUL vane reads as Amba at 4 characters, the census silently wrong; the prefix has no forbidden byte.',
        'Check the space honestly: on this board the byte counts tie — len + 1 either way, 9 bytes for Bhorgiri under both disciplines — the difference is entirely the access, the accounting and the payload restriction.',
        'Hence the two verdicts: the prefix buys the $O(1)$ length and the safe concat accounting, paying a byte per string; the sentinel ties it on space here, pays the $O(n)$ walk, and cannot hold a NUL — priced, not judged.',
      ], answer: 'Prefix: $O(1)$ length, up-front concat accounting, no forbidden byte — pays a byte per string; sentinel: space ties on this board (len + 1 both ways), $O(n)$ length walk, embedded NUL forbidden.' },
    ] },
  ] },
]
