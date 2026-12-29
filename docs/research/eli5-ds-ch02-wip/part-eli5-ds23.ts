import type { Lesson } from '../../src/data/library/types'
/* ------------------------------------------------------------------ */
/* Seat 2.3 — Strings as Structures. Part A: the opening and the      */
/* length question. Body figure THE TWO BOARDS: the Ghodegoan board   */
/* drawn twice — null-terminated with the NUL sentinel cell at byte    */
/* 10, length-prefixed with the 9-count cell at byte 1 — the same     */
/* ten bytes, the length read in different places (PIN C01–C04).      */
/* ------------------------------------------------------------------ */

function ds23TwoBoardsSvg(): string {
  const W = 760
  const H = 440
  const cw = 56
  const chh = 34
  const x0 = 30
  const payload = ['G', 'h', 'o', 'd', 'e', 'g', 'o', 'a', 'n']

  // Board A — null-terminated: cells 1..9 payload, cell 10 the NUL sentinel.
  let cellsA = ''
  for (let i = 1; i <= 10; i++) {
    const x = x0 + (i - 1) * cw
    const cx = x + cw / 2
    if (i <= 9) {
      cellsA +=
        '<rect x="' + x + '" y="86" width="' + cw + '" height="' + chh + '" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
        '<text x="' + cx + '" y="108" text-anchor="middle" font-size="13" fill="#1e293b">' + payload[i - 1] + '</text>'
    } else {
      cellsA +=
        '<rect x="' + x + '" y="86" width="' + cw + '" height="' + chh + '" fill="#2563eb" stroke="#2563eb" stroke-width="1"/>' +
        '<text x="' + cx + '" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">NUL</text>'
    }
    cellsA += '<text x="' + cx + '" y="136" text-anchor="middle" font-size="12" fill="#64748b">' + i + '</text>'
  }

  // Board B — length-prefixed: cell 1 the count 9, cells 2..10 the payload.
  let cellsB = ''
  for (let i = 1; i <= 10; i++) {
    const x = x0 + (i - 1) * cw
    const cx = x + cw / 2
    if (i === 1) {
      cellsB +=
        '<rect x="' + x + '" y="214" width="' + cw + '" height="' + chh + '" fill="#7c3aed" stroke="#7c3aed" stroke-width="1"/>' +
        '<text x="' + cx + '" y="236" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">9</text>'
    } else {
      cellsB +=
        '<rect x="' + x + '" y="214" width="' + cw + '" height="' + chh + '" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
        '<text x="' + cx + '" y="236" text-anchor="middle" font-size="13" fill="#1e293b">' + payload[i - 2] + '</text>'
    }
    cellsB += '<text x="' + cx + '" y="264" text-anchor="middle" font-size="12" fill="#64748b">' + i + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The Ghodegoan board drawn twice: the null-terminated board with its nine characters and the NUL sentinel cell at byte ten, and the length-prefixed board with the count cell nine at byte one and its payload in cells two through ten — the same ten bytes, the length read in different places." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="30" y="26" font-size="14" font-weight="700" fill="#1e293b">The two boards — Ghodegoan stored twice, the same ten bytes</text>' +
    '<text x="30" y="45" font-size="12" fill="#64748b">Where does the string end? Two classic answers, drawn on one name.</text>' +
    '<text x="30" y="77" font-size="12" font-weight="700" fill="#334155">Board A — the NUL sentinel rides at cell 10 (C’s answer)</text>' +
    cellsA +
    '<line x1="58" y1="152" x2="506" y2="152" stroke="#059669" stroke-width="1.5"/>' +
    '<line x1="58" y1="146" x2="58" y2="158" stroke="#059669" stroke-width="1.5"/>' +
    '<line x1="506" y1="146" x2="506" y2="158" stroke="#059669" stroke-width="1.5"/>' +
    '<line x1="512" y1="152" x2="530" y2="152" stroke="#2563eb" stroke-width="1" stroke-dasharray="3 2"/>' +
    '<text x="30" y="172" font-size="12" fill="#059669">the length walk — nine probes, one per character — cost O(n)</text>' +
    '<text x="562" y="172" text-anchor="middle" font-size="12" fill="#2563eb">the halting read — NUL at cell 10</text>' +
    '<text x="30" y="204" font-size="12" font-weight="700" fill="#334155">Board B — the length prefix rides at cell 1 (Pascal’s answer)</text>' +
    cellsB +
    '<line x1="30" y1="280" x2="86" y2="280" stroke="#7c3aed" stroke-width="1.5"/>' +
    '<line x1="30" y1="274" x2="30" y2="286" stroke="#7c3aed" stroke-width="1.5"/>' +
    '<line x1="86" y1="274" x2="86" y2="286" stroke="#7c3aed" stroke-width="1.5"/>' +
    '<text x="100" y="300" font-size="12" fill="#7c3aed">one read — cell 1 holds the count 9: cost O(1)</text>' +
    '<text x="30" y="318" font-size="12" fill="#64748b">cells 2 through 10 carry the payload — the count already said where it ends</text>' +
    '<rect x="30" y="344" width="700" height="78" rx="8" fill="#e2e8f0"/>' +
    '<text x="42" y="366" font-size="12" font-weight="700" fill="#1e293b">The space bill ties: ten byte cells on both boards — 9 characters + 1 housekeeping cell either way.</text>' +
    '<text x="42" y="386" font-size="12" fill="#334155">The access does not tie: Board A answers how-long by walking all nine characters — O(n).</text>' +
    '<text x="42" y="406" font-size="12" fill="#334155">Board B answers with one read of cell 1 — O(1). The next two sections price that difference.</text>' +
    '</svg>'
  )
}

export const blocks23a: Block[] = [
  { kind: 'heading', text: 'A painted board and one unanswered question' },

  {
    kind: 'para',
    text: 'Every station on the Amba Valley Railway says its name in paint. Eight boards stand along the line. Each platform gets one board. Each board carries exactly one word: the station’s name. The painter’s work order lists them the way the line climbs. Hadshi sits at the junction, where the valley floor begins. Then come Ghodegoan, Fagane, Ekveera, Dhamane, Cheladi and Bhorgiri on the way up. Ambavane sits at the head of the valley, where the rails end. To a traveller, these boards are just signs. To this book they are something better. Each one is the smallest data structure you have met so far, standing in the open air. A station name is a **string** — a little line of letters kept in cells. This lesson takes a string seriously as a structure. It is an array of character cells with one question to answer.',
  },

  {
    kind: 'para',
    text: 'Now the grown-up name for the thing you just met. A **string**, in the structural sense this book uses, is a run of characters that a program handles as a single value — one name, one word, one line of a ticket. A **character** is one letter, digit or symbol of that run. On the boards of this lesson — ASCII boards — each character occupies exactly one **byte**. A byte is one cell of memory. Can you feel how small that is? One letter, one cell. That byte-per-cell fact makes the string the tiniest relative of the arrays you have already priced. The reservation grid of lesson 2.2 laid 576 cells of 4 bytes each into 2,304 bytes. The name board lays its cells just one byte wide. So cell $i$ of a name sits at $\\mathrm{base} + (i-1)$. It is the same one-step address law, walked at byte scale, with the cell width $w$ swapped from 4 to 1. Contiguity, capacity, address arithmetic: everything chapter 2 has built so far rides under every board on the platform.',
  },

  {
    kind: 'para',
    text: 'There is a second way to see the board, and it comes from the elementary-structures frame the classical texts set out. In that frame, an array is an object, and its attributes sit at fixed offsets. Do you remember the berth records? A berth record was one object in a contiguous run of cells. A pointer into the run was an index. An attribute was an offset from that index. A string board is that same frame at its smallest. The payload cells are the object. The length is one attribute stored at an offset. On a prefix board, that offset is 0 — the head cell. On a sentinel board, it sits just past the last character. Nothing new needs inventing here. The array-object frame already contained both string dialects. This lesson is simply where that frame meets a question the berth records never had to ask. Their count always lived in the reservation system, outside the cells.',
  },

  {
    kind: 'para',
    text: 'That question is the whole lesson. An array of berth records always travelled with two numbers kept outside the cells. One was the capacity the coach owns. The other was the count the system tracks — the roster’s fifteen, the grid’s berth numbers. A string’s payload is its characters. Now think about what a program does with a string. Print it. Copy it. Compare it. Measure it. Join it. Every one of those jobs must first know where the characters stop. The cells are silent about this. A cell holding G is just a cell holding G. Nothing inside it announces that it is the last G. The **length question** — where does this string end? — must therefore be answered by the board itself. The two classic answers are the two great dialects of the string world.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The length question',
    text: 'A string is its character cells plus one convention that says where the payload ends. The convention is not decoration. It is the structure itself. Answer one, the **sentinel** — a sentinel is a guard posted at the end, saying stop. A marker cell rides after the last character, and the string ends just before the first such marker. That is C’s answer: the NUL-terminated string. Answer two, the **prefix** — a prefix is a number riding in front, at the head. A count cell rides at the head of the board, and the string ends that many cells later. That is Pascal’s answer: the length-prefixed string. Either way the board pays one housekeeping cell beyond the payload. Everything this lesson prices follows from two small facts: where that cell sits, and what it is allowed to hold.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'string', def: 'A run of characters that a program handles as a single value. Under the hood it is a contiguous array of character cells, plus one convention for where the run ends.' },
      { term: 'character', def: 'One letter, digit or symbol of a string. On this lesson’s ASCII boards, one character occupies exactly one byte cell.' },
      { term: 'byte', def: 'One cell of memory. The boards of this lesson are cut from bytes, and one character rides in each cell.' },
      { term: 'payload', def: 'The cells that carry the string’s real cargo — the letters of the name. They stand apart from the housekeeping cell, which only marks or counts.' },
      { term: 'housekeeping cell', def: 'The one extra cell beyond the payload that every string dialect pays for. It holds either the end-marker, on sentinel boards, or the count, on prefix boards.' },
      { term: 'NUL (the sentinel byte)', def: 'The byte whose value is zero. This book writes it as the word NUL in prose, and C-family code writes it as ‘\\0’. It is the sentinel dialect’s end-marker.' },
      { term: 'length prefix', def: 'The counting convention. A cell at the head of the board holds the number of characters that follow, and the string ends that many cells later.' },
    ],
  },

  {
    kind: 'para',
    text: 'Count the cargo before you price the carriage. That is an old shop rule, and it works here too. The table below walks all eight station names and counts characters. It is the same job the painter does with a thumb along the work order. Ghodegoan is the longest, at 9 characters. Fagane and Hadshi tie for shortest, at 6. The full board census runs 8, 8, 7, 7, 7, 6, 9, 6 characters. Every number this lesson prints is pinned to that census. The engine that checks this chapter verified each count. Every byte bill that follows is always one addition away from the census. Count along with the table. Counting cells by hand is the first skill this lesson wants to give you — because on a string board, cells are all there are.',
  },

  {
    kind: 'table',
    caption: 'The station-name census — eight valley names, counted one character at a time (the engine-verified pins of this lesson).',
    head: ['Station', 'Characters', 'Where it stands on the line'],
    rows: [
      ['Ambavane', '8', 'the terminus, head of the valley'],
      ['Bhorgiri', '8', 'seventh station up from the junction'],
      ['Cheladi', '7', 'sixth station up from the junction'],
      ['Dhamane', '7', 'fifth station up from the junction'],
      ['Ekveera', '7', 'fourth station up from the junction'],
      ['Fagane', '6', 'third station up from the junction'],
      ['Ghodegoan', '9', 'second station up from the junction'],
      ['Hadshi', '6', 'the junction, foot of the valley'],
    ],
  },

  {
    kind: 'para',
    text: 'The census is not party trivia. It is a purchasing decision. The paint shop cuts one plate width for every station on the line. The plate must hold the longest name, plus whatever housekeeping cell the dialect demands. So a 9-character name needs a plate at least 10 cells wide, under either answer. Cut a plate too narrow, and the painter runs out of cells in the middle of a name. Cut every plate at 16 cells, and the short names ride with room to spare. That is exactly the capacity distinction of seat 2.1 — owned cells against occupied cells — now standing in a station yard. The roster will ask the same question of the passengers themselves before this lesson ends. The 8:05’s longest passenger name is Indrayani, at 9 characters. The guard’s ledger plate must be cut for her.',
  },

  {
    kind: 'para',
    text: 'The boards are ASCII boards. ASCII is the American Standard Code for Information Interchange — the old agreement that maps the alphabet onto byte values. It is the arrangement behind the one-byte cell this lesson has assumed from the start. One quiet property of that agreement matters more than all its letters. None of the printable characters maps onto the byte zero. Not one. So on an ASCII board, the zero byte is unemployed by the payload. It is free — free to be hired as a marker. The entire sentinel dialect stands on that freedom. A convention may give the zero byte a meaning, precisely because no letter ever needed it. Keep that fact close. The moment a payload does need the zero byte, the sentinel’s employment contract becomes the trap of section three.',
  },

  {
    kind: 'para',
    text: 'Now the two answers, named properly. The sentinel dialect stores a marker after the payload. That marker is one extra cell holding the **NUL** byte — the byte whose value is zero. This book always writes that byte as the word NUL in prose. Never as a raw control character — you are reading a textbook, not a memory dump. C-family code writes it as ‘\\0’. The backslash-zero names the same zero-valued byte. The string is the run of cells before the first NUL. The end is found, not recorded. The prefix dialect stores a count before the payload. The first cell of the board holds the number of characters that follow — 9 for Ghodegoan, 6 for Fagane. The end is recorded, not found. One marker byte at the tail. One count byte at the head. The same ten cells either way for Ghodegoan. Yet the two dialects carry two entirely different ideas of where a string’s truth lives.',
  },

  {
    kind: 'callout',
    tone: 'historical',
    title: 'Two family stories, one byte',
    text: 'The two answers have family stories, and the chapter’s research register cites them. The design argument is carried today by the LangDev StackExchange question on null-terminated versus length-prefixed strings. The Stack Overflow thread on the rationale for null termination carries more. So does Wikipedia’s article on the null-terminated string. The register keeps the URLs. The history is honest and small. C inherited the NUL sentinel from the PDP-11 era. In those days memory was priced by the byte, and one saved cell per string was a real argument. Pascal chose the prefix, and paid the choice back as a counting cap. This book copies none of their examples. The register is a source to study, never to reproduce. Instead, this book walks its own Amba Valley census, on boards small enough to count by hand.',
  },

  {
    kind: 'para',
    text: 'Paint the longest name under both answers, and the difference stops being a matter of taste. Below, the Ghodegoan board is drawn twice. The same ten byte cells. The same nine characters. Only the length read sits in a different place. Board A is the sentinel board. It ends with the NUL cell at byte 10. Its only statement about length is a stop sign. Board B is the prefix board. It begins with the count cell at byte 1. Its only statement about length is a number. Read both boards slowly. This figure is the whole lesson in one picture. The two sections that follow simply price what it shows.',
  },

  {
    kind: 'figure',
    caption: 'The Ghodegoan board drawn twice. Null-terminated (top): the NUL sentinel cell at byte 10. Length-prefixed (bottom): the count cell 9 at byte 1. The same ten byte cells, with the length read in different places.',
    svg: ds23TwoBoardsSvg(),
  },

  {
    kind: 'para',
    text: 'Three readings of the figure deserve a sentence each. First, the space bill ties. Both boards occupy ten cells. Both dialects pay exactly one housekeeping cell — the sentinel’s marker at the tail, the prefix’s count at the head. And on this board, where the prefix is a single byte, the census is len + 1 either way. Second, the access differs. Board A cannot say how long it is without walking its characters to the NUL. Board B answers the same question by reading one cell. Third, the payloads differ in what they may hold. That third difference is subtle enough, and dangerous enough, to get a whole section to itself later. Here is the lesson’s route from here. The sentinel board comes first. Then the prefix board, and the sentinel’s honesty. Then the operation census — joins, comparisons, capacity. And finally the two verdicts.',
  },

  {
    kind: 'list',
    items: [
      'where the payload begins — the first cell, the one the address arithmetic computes;',
      'where the payload ends — the convention’s answer, the whole subject of this lesson;',
      'how long the payload is — the count, read from a cell or walked from the front;',
      'what the payload may hold — the restriction each convention quietly imposes on the bytes it carries.',
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the two boards — where each dialect keeps its end',
    steps: [
      'Take Ghodegoan — 9 characters, the longest name on the line — and a ten-cell board for it. The census says 9 characters. Either dialect pays one housekeeping cell. So 9 + 1 = 10 cells.',
      'So, board A, the sentinel board: cells 1 through 9 carry G, h, o, d, e, g, o, a, n in order. Cell 10 carries the NUL marker. The end of this string lives *after* the payload — a stop sign.',
      'Now, board B, the prefix board: cell 1 carries the count 9. Cells 2 through 10 carry the nine characters. The end of this string lives *before* the payload — a number.',
      'Check the byte bill on both boards. Board A holds 9 + 1 = 10 cells. Board B holds 1 + 9 = 10 cells. The tie is len + 1, pinned on every name in the census.',
      'Hence both dialects answer the length question with one housekeeping cell, just in different places. Where that cell sits decides what the length costs. That is the next section’s whole business.',
    ],
    answer: 'Both boards hold ten cells; the sentinel keeps its answer at byte 10, the prefix at byte 1 — the end found by walking on A, recorded by reading on B.',
  },

  {
    kind: 'para',
    text: 'One small vocabulary note before the walking starts. The probe unit of chapter 1 is coming back. A string walk is priced in probes, exactly as the roster walks were. One probe is one cell read plus one test of that cell. Is it the NUL? Does it match? Nothing else is charged. So when the next section says the length walk costs nine probes on Ghodegoan, that means nine cell reads. Each read is answered *not the end, walk on*. The unit survived the trip from rosters to boards because it is the same discipline. Count the reads. Name the verdicts. And never print a cost you cannot walk.',
  },

  {
    kind: 'para',
    text: 'A boundary note, stated once and honoured all through the lesson. The language libraries own the craft of their own strings. The C Programming volume on this shelf owns the whole of the standard string interface. It owns the walking functions, the copying discipline, and the dangers priced in production code. The Java volume owns its string objects, with their counted, immutable design. This book owns what sits under both of them: the structure of the board itself. The census. The walks. Their costs. When this lesson says strlen, it means the walk any sentinel board must make, named for its most famous implementation. The walk itself is the structure. And the walk is ours to price.',
  },

  {
    kind: 'para',
    text: 'C’s answer comes first. Why? It is the dialect the valley’s own booking systems run. It is also the one whose costs you can walk by hand. The next section loads the sentinel board. It runs the length walk to the last probe. And it meets the hazard waiting just past a board whose writer forgot the marker. Pascal’s answer follows. With it comes the tie that is not a tie — same bytes, different truths.',
  },
]

/* ------------------------------------------------------------------ */
/* Seat 2.3 — Strings as Structures. Part B: the NUL-sentinel board,  */
/* the length-prefixed board, and the sentinel honesty. Body figure   */
/* THE SENTINEL TRAP: the board loaded Amba NUL vane — nine cells —    */
/* reads as Amba at 4 characters: the classic silent-truncation       */
/* witness (PIN C02–C05).                                             */
/* ------------------------------------------------------------------ */

function ds23SentinelTrapSvg(): string {
  const W = 760
  const H = 330
  const cw = 56
  const chh = 34
  const x0 = 30
  const cells = ['A', 'm', 'b', 'a', 'NUL', 'v', 'a', 'n', 'e']

  let board = ''
  for (let i = 1; i <= 9; i++) {
    const x = x0 + (i - 1) * cw
    const cx = x + cw / 2
    if (i <= 4) {
      board +=
        '<rect x="' + x + '" y="88" width="' + cw + '" height="' + chh + '" fill="#e2e8f0" stroke="#2563eb" stroke-width="1"/>' +
        '<text x="' + cx + '" y="110" text-anchor="middle" font-size="13" fill="#1e293b">' + cells[i - 1] + '</text>'
    } else if (i === 5) {
      board +=
        '<rect x="' + x + '" y="88" width="' + cw + '" height="' + chh + '" fill="#dc2626" stroke="#dc2626" stroke-width="1"/>' +
        '<text x="' + cx + '" y="110" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">NUL</text>'
    } else {
      board +=
        '<rect x="' + x + '" y="88" width="' + cw + '" height="' + chh + '" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>' +
        '<text x="' + cx + '" y="110" text-anchor="middle" font-size="13" fill="#94a3b8">' + cells[i - 1] + '</text>'
    }
    board += '<text x="' + cx + '" y="138" text-anchor="middle" font-size="12" fill="#64748b">' + i + '</text>'
  }

  let badges = ''
  for (let i = 1; i <= 4; i++) {
    const cx = x0 + (i - 1) * cw + cw / 2
    badges +=
      '<circle cx="' + cx + '" cy="70" r="11" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>' +
      '<text x="' + cx + '" y="74" text-anchor="middle" font-size="12" fill="#1e293b">' + i + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The sentinel trap: a nine-cell board holding A, m, b, a, NUL, v, a, n, e — four probes walk the first four cells, the NUL at cell five halts the walk, and the string reads Amba at four characters while the tail vane rides unread." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="30" y="26" font-size="14" font-weight="700" fill="#1e293b">The sentinel trap — a NUL inside the payload</text>' +
    '<text x="30" y="45" font-size="12" fill="#64748b">The board was loaded Amba NUL vane — nine cells — but every sentinel reader sees Amba.</text>' +
    badges +
    '<text x="250" y="74" font-size="12" fill="#2563eb">four probes — then cell 5 reads NUL and the walk halts</text>' +
    board +
    '<line x1="58" y1="156" x2="226" y2="156" stroke="#059669" stroke-width="1.5"/>' +
    '<line x1="58" y1="150" x2="58" y2="162" stroke="#059669" stroke-width="1.5"/>' +
    '<line x1="226" y1="150" x2="226" y2="162" stroke="#059669" stroke-width="1.5"/>' +
    '<text x="30" y="176" font-size="12" font-weight="700" fill="#059669">what the reader reports: the string Amba — length 4</text>' +
    '<line x1="338" y1="196" x2="506" y2="196" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>' +
    '<line x1="338" y1="190" x2="338" y2="202" stroke="#94a3b8" stroke-width="1"/>' +
    '<line x1="506" y1="190" x2="506" y2="202" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="30" y="216" font-size="12" fill="#64748b">what the report never sees: vane — 4 more characters beyond the reported end</text>' +
    '<rect x="30" y="232" width="700" height="76" rx="8" fill="#e2e8f0"/>' +
    '<text x="42" y="254" font-size="12" font-weight="700" fill="#dc2626">The census is silently wrong: the board holds 9 cells; the report says 4.</text>' +
    '<text x="42" y="274" font-size="12" fill="#334155">The true name is Ambavane — 8 characters — and a sentinel board cannot hold a NUL inside it.</text>' +
    '<text x="42" y="294" font-size="12" fill="#64748b">Any zero byte in the payload does this: the first NUL always wins, and the tail rides on unread.</text>' +
    '</svg>'
  )
}

export const blocks23b: Block[] = [
  { kind: 'heading', text: 'The NUL sentinel board — C’s answer' },

  {
    kind: 'para',
    text: 'First, a tiny scene. Picture Ghodegoan’s nine letters in a row, and one extra cell glued at the end holding a zero. That is the whole convention. Now the sentinel convention, stated precisely: a board holding a string of $n$ characters occupies $n + 1$ cells — the $n$ payload cells followed by one cell holding the NUL byte, the byte whose value is zero. The string is the run of cells from the start up to, but not including, the first NUL. Prose in this book writes the marker as the word NUL. C-family code writes it ‘\\0’. Either way, it is one byte holding the value 0. So the end of a sentinel string is a found thing, not a recorded thing. Nothing on the board says *nine*. The reader discovers nine by walking. That single fact will price everything this section measures.',
  },

  {
    kind: 'formula',
    name: 'The sentinel board’s byte census',
    latex: '\\text{cells}(s) = \\mathrm{len}(s) + 1',
    note: 'The NUL always rides. Every string, whatever its length, pays exactly one housekeeping cell at its end. On the eight-name board the census runs 9, 9, 8, 8, 8, 7, 10 and 7 cells. Each figure is the name census’s own character count, plus one.',
  },

  {
    kind: 'para',
    text: 'Walk the census on the whole name board. Ambavane’s 8 characters ride as 9 cells. Bhorgiri’s 8 ride as 9. Cheladi, Dhamane and Ekveera’s 7 ride as 8 apiece. Fagane and Hadshi’s 6 ride as 7. And Ghodegoan’s 9 ride as 10. The +1 is invisible on the painted sign. A traveller reads BHORGIRI, not BHORGIRI-plus-a-zero. But the store pays it on every string in the system, millions of times over. This is the arithmetic of the census table below. And the prefix column beside it is not a misprint. On this board, where the prefix is a single count cell, the two dialects occupy exactly the same cell counts. The space story ties here. Nothing else does.',
  },

  {
    kind: 'table',
    caption: 'The byte census — every name pays one housekeeping cell under either dialect (the engine-verified pins).',
    head: ['Station', 'Characters', 'Cells, NUL sentinel', 'Cells, 1-byte prefix'],
    rows: [
      ['Ambavane', '8', '9', '9'],
      ['Bhorgiri', '8', '9', '9'],
      ['Cheladi', '7', '8', '8'],
      ['Dhamane', '7', '8', '8'],
      ['Ekveera', '7', '8', '8'],
      ['Fagane', '6', '7', '7'],
      ['Ghodegoan', '9', '10', '10'],
      ['Hadshi', '6', '7', '7'],
    ],
  },

  {
    kind: 'para',
    text: 'The length census is the section’s main event. How does a sentinel board answer *how long?* The board stores no number. So the answer must be produced by walking. Open at cell 1. Read a cell. Test it against NUL. Keep going until the test succeeds. The classic name for the walk is strlen, the C standard library’s length function. This lesson uses the name the way it uses PNR — as a label for a structure, not as an endorsement of any library. The walk is the structure. The function is only its most famous caller. Here is the walk in full, priced in the probe unit of chapter 1: one probe, one cell read plus one test.',
  },

  {
    kind: 'algorithm',
    title: 'STRLEN — the sentinel length walk',
    lines: [
      { code: 'strlen(board):', note: 'the only way a sentinel board answers how long it is' },
      { code: '  p = 1', note: 'the pointer opens at the first payload cell' },
      { code: '  while board[p] != \'\\0\':', note: 'one probe per iteration: one cell read, one NUL test' },
      { code: '    p = p + 1', note: 'the verdict not-the-end: walk on' },
      { code: '  return p - 1', note: 'the halting cell’s index minus one: the characters walked' },
    ],
    note: 'The walk cannot skip and cannot jump. The address arithmetic of lesson 2.2 finds any cell it is asked for, but nothing on the board says which cell is the last, so no arithmetic can be aimed at the end. The cost is one probe per character — $O(n)$ on a board of $n$ characters.',
  },

  {
    kind: 'derivation',
    title: 'The length census on Ghodegoan — nine probes, then the halt',
    statement: 'Ghodegoan rides a ten-cell sentinel board: nine character cells, then the NUL at cell 10. What does the length walk pay, and what does it return?',
    steps: [
      { label: 'Open the walk', formula: 'p = 1', explanation: 'The pointer starts at the first payload cell. The walk has read nothing yet. It knows nothing yet.' },
      { label: 'Walk the payload', formula: 'p = 1, 2, \\ldots, 9', explanation: 'Nine probes read the nine character cells — G, h, o, d, e, g, o, a, n. Each test comes back not-the-end: walk on. One probe per character. The walk cannot do better, because no cell it passes carries the answer.' },
      { label: 'The halting read', formula: '\\text{board}[10] = \\text{NUL}', explanation: 'The next read is the board’s tenth and last cell. It tests true. The NUL is found. The walk stops. The cells beyond Ghodegoan’s board are never touched.' },
      { label: 'Return the count', formula: '\\mathrm{len} = 10 - 1 = 9', explanation: 'The halting cell’s index minus one is the number of characters walked: nine, the census’s own figure.' },
    ],
    result: 'The length census costs nine probes — one per character — and returns 9: the walk is $O(n)$, linear in the very number it is trying to discover. The prefix board answers the identical question with one read of its count cell, $O(1)$ — the price this section keeps promising and the next one pays out.',
  },

  {
    kind: 'para',
    text: 'Make the census general and the law appears. A name of $n$ characters costs $n$ probes to measure on a sentinel board. The walk reads every character it counts. Then the halting read ends it. The whole board — $n + 1$ cells — is touched one cell at a time. The class is $O(n)$, and the honest notation matters. The cost is not "a few reads". It is a count that grows exactly as the answer grows. On Hadshi the walk pays 6 probes. On Ambavane, 8. On a freight manifest of a thousand characters, a thousand. The prefix board, meanwhile, reads one cell whatever the name — Hadshi or a freight manifest. That cost is $O(1)$, and it does not grow at all. Walk against read: that contrast is the first row of the verdict table this lesson is building toward.',
  },

  {
    kind: 'para',
    text: 'Now for the hazard the convention quietly carries. Suppose the painter loads a board and forgets the NUL. That is a **non-terminated board** — a board malformed at its end. Watch what happens next. The length walk opens at cell 1 and reads. Every cell it passes is a character. None is the marker. So the walk runs off the board’s last cell and keeps going. It walks into whatever bytes happen to sit after it in the store. Nothing in the payload can stop it. The walk ends only when it happens upon a zero byte somewhere beyond. Perhaps the next board’s NUL. Perhaps a stray zero in someone else’s data. Perhaps not soon at all. The "length" it returns is garbage stitched from two boards. The program has read memory it does not own. That is the **over-read** — the hazard the chapter’s register names as the sentinel’s standing tax. And here is the sad part. The sentinel’s absence is the only evidence the board was malformed. The reader had no way to check.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The over-read hazard',
    text: 'A non-terminated board is not an empty string. It is a question with no end to it. The walk cannot know the board is malformed. Why not? The convention is a contract. The writer must place the NUL. The reader must trust it blindly. The contract’s broken promise is discovered only by reading past the end. So here is the discipline. Every writer writes the housekeeping cell, every time. The census law of this section, len + 1, is the check the writer runs before the board leaves the shop.',
  },

  {
    kind: 'para',
    text: 'Price C’s answer honestly before moving on. The sentinel board pays one byte of overhead per string. It hides no numbers in its cells. It can be walked, cut and compared with the simplest machinery in the book. But every question about length becomes a walk. And a malformed board becomes an over-read. Pascal’s answer buys the opposite trade, at the same byte price. It is time to paint it.',
  },

  { kind: 'heading', text: 'The length-prefixed board — and the sentinel’s honesty' },

  {
    kind: 'para',
    text: 'First a tiny scene. Imagine the count sitting in a little window at the front of the board, like the number on a race ticket. Now the prefix convention, stated precisely: cell 1 of the board — offset 0, the attribute slot in the array-object frame — holds the count. On this lesson’s boards the count is a single byte. The payload follows in cells 2 through $n + 1$. The string is the count cell plus its payload. A 6-character name rides as 1 + 6 = 7 cells. Ghodegoan rides as 1 + 9 = 10. The census table’s fourth column is born. The end of a prefix string is a recorded thing, not a found thing. The board says *nine* in its first cell. Every operation that needs the length reads that cell and stops. The array-object frame makes the point cleanly. The length is an attribute at a fixed offset, exactly like a record’s field. And reading it costs what any one-cell read costs.',
  },

  {
    kind: 'para',
    text: 'The cost of that one-cell read is the section’s headline. On a prefix board, the length question is one probe. Read cell 1. Done. That is the $O(1)$ the sentinel board cannot buy at any price. Walk the contrast on the census. Ghodegoan’s length costs 9 probes on a sentinel board and 1 on a prefix board. Hadshi’s costs 6 against 1. And the gap widens without limit. Why? The sentinel walk grows with the name. The prefix read does not grow at all. But there is a ceiling, and honesty requires naming it. A single count byte can count no higher than 255 characters. That is the byte’s own counting range. So a one-byte prefix caps a board there. Wider prefixes must pay more housekeeping cells to count higher. Our station names, none longer than 9 characters, will never notice the ceiling. A real system’s strings bump their heads on it the first week.',
  },

  {
    kind: 'para',
    text: 'But the tie in space hid the deepest difference. It is not about price at all. It is about what a byte may *mean*. The sentinel dialect uses a byte value as a marker. NUL means "the string ends here". The prefix dialect uses a byte value as a count. 9 means "nine characters follow". Now watch the moment a payload byte holds the value zero. Not the letter O — the byte 0. At that moment the two dialects part ways completely. On a prefix board, a zero byte in the payload is data. The count already said where the end is. So the zero just rides along, unremarkable. On a sentinel board, a zero byte in the payload is a lie. The reader believes it. It stops dead. And it reports a string that was never loaded.',
  },

  {
    kind: 'para',
    text: 'The witness is pinned on the Ambavane board itself. Suppose the paint shop’s transfer loads the terminus name with one byte gone wrong. The board holds Amba, then NUL, then vane. This book writes that as the words "Amba NUL vane" — nine cells, in the order A, m, b, a, NUL, v, a, n, e. The fifth cell was meant to carry the v of Ambavane. Instead it carries a zero. Now walk with me. The length walk opens at cell 1. A — not the end. m — not the end. b, a — four probes, four characters. Then cell 5 reads NUL. The walk halts. The string, every sentinel reader in the yard agrees, is Amba, length 4. And the report is silently wrong. The true name is Ambavane, at 8 characters. The board actually holds 9 cells. The four cells of vane ride beyond the reported end, unreachable by any operation that trusts the convention. No error is raised. No flag is set. The string simply became shorter, and nobody was told.',
  },

  {
    kind: 'figure',
    caption: 'The sentinel trap: the board holds A m b a NUL v a n e — nine cells. But the walk halts at cell 5. So the string reads Amba at 4 characters, while the tail vane rides beyond the reported end, forever unread: the classic silent-truncation witness.',
    svg: ds23SentinelTrapSvg(),
  },

  {
    kind: 'example',
    title: 'Illustration 2. Walk the sentinel trap — the silent truncation',
    steps: [
      'Take the board exactly as loaded: nine cells in the order A, m, b, a, NUL, v, a, n, e. This is the terminus name Ambavane, 8 characters, with its fifth byte carrying a zero instead of the v.',
      'So, the length walk opens at cell 1 and reads. A — not NUL, walk on. m — walk on. b — walk on. a — walk on. Four probes, four characters, four verdicts of not-the-end.',
      'Now, cell 5 reads NUL. The test succeeds and the walk halts. The string is the four cells before the marker, Amba, and the reported length is 4.',
      'Check the residue against the census. The board holds 9 cells. The true name is 8 characters. The report says 4. The census is silently wrong. And the four cells of vane sit beyond the reported end, unread by any sentinel operation.',
      'Hence the embedded-NUL restriction, stated as a law. The sentinel dialect cannot hold a NUL inside its payload. The byte it uses to end strings cannot appear inside them. So any data that may contain zero bytes — images, audio, machine records — cannot ride a sentinel board honestly.',
    ],
    answer: 'The walk halts at cell 5 and reports Amba — 4 characters — while 9 cells ride: the silent-truncation witness, pinned on the census’s own name.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The embedded-NUL restriction',
    text: 'This restriction is not a rare edge case. It is a boundary. A sentinel board can hold exactly the strings whose characters are never the zero byte. The ASCII letters of a station name qualify. The bytes of a photograph do not. C-family systems that must carry binary data keep a byte count alongside the buffer. Why? Because the NUL convention would truncate at the first zero. It is the counted dialect, smuggled back in through a side door. And when an exam asks what a sentinel board prints for a payload with an embedded zero, the answer is always the same. It is the payload’s prefix before the first zero. That is this section’s trap, word for word.',
  },

  {
    kind: 'para',
    text: 'Now run the same corruption on the prefix board. Watch the failure change its character. Load the same nine cells: A, m, b, a, then the zero byte, then v, a, n, e. Cell 1 holds the count 9. The length question still reads one cell and answers 9. And the answer is true: nine cells, nine characters, nothing hidden. The payload still contains a byte it should not contain. The paint error is still there. The name still prints wrong. But the structure reports its length honestly, and no operation truncates silently. On the sentinel board, the same load shortened the string without telling anyone. On the prefix board, it stays exactly the length the count recorded. A visible defect instead of an invisible one. That is the deepest form of the sentinel’s honesty problem. A convention that gives a meaning to a payload byte must then forbid that byte from the payload. And the forbidding is enforced by silence.',
  },

  {
    kind: 'para',
    text: 'Here is the section’s ledger. The space bill tied at len + 1 on this board. The length read split one cell against a walk — $O(1)$ against $O(n)$. And the payload restriction: the sentinel cannot hold the byte it uses to mark. Two boards, ten cells each, and three honest differences. What remains is to price the operations that use the boards. The joins. The comparisons. The plate’s capacity. Why? Because the verdicts at the lesson’s end are written in operation costs, not in cell counts.',
  },
]

/* ------------------------------------------------------------------ */
/* Seat 2.3 — Strings as Structures. Part C: the operation census     */
/* and the two verdicts, closing with the quiz and the exercises.     */
/* The two SOLUTION builders: the concat walk (Fagane + Hadshi =       */
/* 12 characters + 1 fresh sentinel = 13 cells) and the capacity       */
/* plate (the 16-slot board at 10 of 16 refusing the 20-slot join)      */
/* (PIN C06–C10).                                                     */
/* ------------------------------------------------------------------ */

function ds23ConcatWalkSvg(): string {
  const W = 760
  const H = 372
  const cw = 48
  const chh = 32
  const x0 = 30
  const fagane = ['F', 'a', 'g', 'a', 'n', 'e']
  const hadshi = ['H', 'a', 'd', 's', 'h', 'i']

  // Source boards — payload plus the NUL that will be skipped.
  let srcA = ''
  for (let i = 0; i < 7; i++) {
    const x = x0 + i * cw
    const cx = x + cw / 2
    if (i < 6) {
      srcA +=
        '<rect x="' + x + '" y="76" width="' + cw + '" height="' + chh + '" fill="#e2e8f0" stroke="#2563eb" stroke-width="1"/>' +
        '<text x="' + cx + '" y="97" text-anchor="middle" font-size="13" fill="#1e293b">' + fagane[i] + '</text>'
    } else {
      srcA +=
        '<rect x="' + x + '" y="76" width="' + cw + '" height="' + chh + '" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>' +
        '<text x="' + cx + '" y="97" text-anchor="middle" font-size="12" fill="#94a3b8">NUL</text>'
    }
  }
  let srcB = ''
  for (let i = 0; i < 7; i++) {
    const x = x0 + i * cw
    const cx = x + cw / 2
    if (i < 6) {
      srcB +=
        '<rect x="' + x + '" y="124" width="' + cw + '" height="' + chh + '" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1"/>' +
        '<text x="' + cx + '" y="145" text-anchor="middle" font-size="13" fill="#1e293b">' + hadshi[i] + '</text>'
    } else {
      srcB +=
        '<rect x="' + x + '" y="124" width="' + cw + '" height="' + chh + '" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>' +
        '<text x="' + cx + '" y="145" text-anchor="middle" font-size="12" fill="#94a3b8">NUL</text>'
    }
  }

  // The join — 13 cells: Fagane (1..6), Hadshi (7..12), fresh NUL (13).
  let join = ''
  for (let i = 1; i <= 13; i++) {
    const x = x0 + (i - 1) * cw
    const cx = x + cw / 2
    let glyph = ''
    let rect = ''
    if (i <= 6) {
      rect = '<rect x="' + x + '" y="172" width="' + cw + '" height="' + chh + '" fill="#e2e8f0" stroke="#2563eb" stroke-width="1"/>'
      glyph = '<text x="' + cx + '" y="193" text-anchor="middle" font-size="13" fill="#1e293b">' + fagane[i - 1] + '</text>'
    } else if (i <= 12) {
      rect = '<rect x="' + x + '" y="172" width="' + cw + '" height="' + chh + '" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1"/>'
      glyph = '<text x="' + cx + '" y="193" text-anchor="middle" font-size="13" fill="#1e293b">' + hadshi[i - 7] + '</text>'
    } else {
      rect = '<rect x="' + x + '" y="172" width="' + cw + '" height="' + chh + '" fill="#059669" stroke="#059669" stroke-width="1"/>'
      glyph = '<text x="' + cx + '" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">NUL</text>'
    }
    join += rect + glyph + '<text x="' + cx + '" y="220" text-anchor="middle" font-size="12" fill="#64748b">' + i + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The concatenation walk: Fagane and Hadshi, two six-character source boards with their NULs skipped, copied onto one thirteen-cell result board — twelve characters plus a fresh NUL at cell thirteen." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="30" y="26" font-size="14" font-weight="700" fill="#1e293b">The concatenation walk — Fagane + Hadshi onto one board</text>' +
    '<text x="30" y="45" font-size="12" fill="#64748b">Twelve characters ride in order; each source sentinel is skipped; one fresh NUL closes the join.</text>' +
    srcA +
    '<text x="382" y="96" font-size="12" font-weight="700" fill="#334155">board A — Fagane: 6 characters, 7 cells with its NUL</text>' +
    srcB +
    '<text x="382" y="144" font-size="12" font-weight="700" fill="#334155">board B — Hadshi: 6 characters, 7 cells with its NUL</text>' +
    join +
    '<text x="30" y="246" font-size="12" fill="#2563eb">cells 1..6 — Fagane’s payload copied, its NUL skipped (the dashed cell above)</text>' +
    '<text x="30" y="266" font-size="12" fill="#7c3aed">cells 7..12 — Hadshi’s payload copied, its NUL skipped</text>' +
    '<text x="30" y="286" font-size="12" fill="#059669">cell 13 — one fresh NUL: the join’s own terminator</text>' +
    '<rect x="30" y="304" width="700" height="52" rx="8" fill="#e2e8f0"/>' +
    '<text x="42" y="326" font-size="12" font-weight="700" fill="#1e293b">The census: 6 + 6 = 12 characters, and 12 + 1 fresh sentinel = 13 cells — len(A) + len(B) + 1.</text>' +
    '<text x="42" y="346" font-size="12" fill="#334155">The lengths had to be known before the first copy — two walks on a sentinel join.</text>' +
    '</svg>'
  )
}

function ds23CapacityPlateSvg(): string {
  const W = 800
  const H = 390
  const pw = 44
  const ph = 34
  const px0 = 32
  const dw = 60
  const dh = 34
  const dx0 = 32
  const payload = ['G', 'h', 'o', 'd', 'e', 'g', 'o', 'a', 'n']

  // The plate — 16 slots, cells 1..10 occupied, 11..16 empty.
  let plate = ''
  for (let i = 1; i <= 16; i++) {
    const x = px0 + (i - 1) * pw
    const cx = x + pw / 2
    if (i <= 9) {
      plate +=
        '<rect x="' + x + '" y="76" width="' + pw + '" height="' + ph + '" fill="#e2e8f0" stroke="#2563eb" stroke-width="1"/>' +
        '<text x="' + cx + '" y="98" text-anchor="middle" font-size="13" fill="#1e293b">' + payload[i - 1] + '</text>'
    } else if (i === 10) {
      plate +=
        '<rect x="' + x + '" y="76" width="' + pw + '" height="' + ph + '" fill="#2563eb" stroke="#2563eb" stroke-width="1"/>' +
        '<text x="' + cx + '" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">NUL</text>'
    } else {
      plate += '<rect x="' + x + '" y="76" width="' + pw + '" height="' + ph + '" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>'
    }
    plate += '<text x="' + cx + '" y="126" text-anchor="middle" font-size="12" fill="#64748b">' + i + '</text>'
  }

  // The demand — two Ghodegoan boards of 10 cells each.
  const demandRow = (y: number): string => {
    let row = ''
    for (let i = 1; i <= 10; i++) {
      const x = dx0 + (i - 1) * dw
      const cx = x + dw / 2
      if (i <= 9) {
        row +=
          '<rect x="' + x + '" y="' + y + '" width="' + dw + '" height="' + dh + '" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
          '<text x="' + cx + '" y="' + (y + 22) + '" text-anchor="middle" font-size="13" fill="#1e293b">' + payload[i - 1] + '</text>'
      } else {
        row +=
          '<rect x="' + x + '" y="' + y + '" width="' + dw + '" height="' + dh + '" fill="#2563eb" stroke="#2563eb" stroke-width="1"/>' +
          '<text x="' + cx + '" y="' + (y + 22) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">NUL</text>'
      }
    }
    return row
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The capacity plate: a sixteen-slot board holding Ghodegoan at ten of sixteen cells, and the twenty-slot join demand of two such boards, ten plus ten, which the plate must refuse." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="32" y="26" font-size="14" font-weight="700" fill="#1e293b">The capacity plate — a 16-slot board asked to hold a 20-slot join</text>' +
    '<text x="32" y="45" font-size="12" fill="#64748b">Ghodegoan rides at 10 of 16 slots; two such boards demand 20.</text>' +
    plate +
    '<line x1="54" y1="142" x2="450" y2="142" stroke="#059669" stroke-width="1.5"/>' +
    '<line x1="54" y1="136" x2="54" y2="148" stroke="#059669" stroke-width="1.5"/>' +
    '<line x1="450" y1="136" x2="450" y2="148" stroke="#059669" stroke-width="1.5"/>' +
    '<text x="32" y="162" font-size="12" fill="#059669">occupied: 10 of 16 — 9 characters + the NUL; 6 slots spare</text>' +
    '<text x="32" y="192" font-size="12" font-weight="700" fill="#334155">The join’s demand, board by board:</text>' +
    demandRow(202) +
    '<text x="648" y="224" font-size="12" fill="#334155">10 slots</text>' +
    demandRow(252) +
    '<text x="648" y="274" font-size="12" fill="#334155">10 slots</text>' +
    '<text x="32" y="306" font-size="12" font-weight="700" fill="#1e293b">10 + 10 = 20 slots needed; the plate holds 16.</text>' +
    '<text x="32" y="326" font-size="12" fill="#dc2626">20 overflows 16 — the join is refused: the fixed-capacity honesty of seat 2.1, string edition.</text>' +
    '<text x="32" y="346" font-size="12" fill="#64748b">Even the honest trim — drop board A’s NUL: 18 characters + 1 fresh sentinel = 19 cells — still overflows.</text>' +
    '<text x="32" y="366" font-size="12" fill="#64748b">The cure is a budget check before any write — the algorithm of this section does exactly that.</text>' +
    '</svg>'
  )
}

export const blocks23c: Block[] = [
  { kind: 'heading', text: 'The operation census — joins, comparisons and the plate’s limits' },

  {
    kind: 'para',
    text: 'Boards are stored so that operations can run. The operation census is where the two dialects finish their pricing. Three operations matter to a railway that keeps its names in cells. The first is **Concatenation** — joining two names end to end. It is the work order that turns Fagane and Hadshi into one board. The second is **Comparison** — asking whether two boards hold the same string. It is the ticket-checker’s question. The third is **capacity** — asking whether a join fits a given plate before a single cell is written. It is the shop-floor question. Now notice something about all three. Each one touches the length question within its first breath. That is why the two dialects part ways on all three.',
  },

  {
    kind: 'para',
    text: 'The concatenation witness is pinned on the two shortest names. Fagane, 6 characters, must ride in front of Hadshi, 6 characters, as one joined board. Here is the walk, step by step. The joiner must know both lengths first — 6 and 6. It copies Fagane’s six characters into cells 1 through 6 of the result. It skips Fagane’s own NUL, which must never ride in the middle of a joined string. It copies Hadshi’s six characters into cells 7 through 12. It skips Hadshi’s NUL for the same reason. And it writes one fresh NUL at cell 13 to end the new board. The census: 6 + 6 = 12 characters, and 12 + 1 = 13 cells. That is the join law $\\mathrm{len}(A) + \\mathrm{len}(B) + 1$ — the same len-plus-one arithmetic as a single board, now with two payloads inside it.',
  },

  {
    kind: 'table',
    caption: 'The concatenation census — two source boards and their join, every cell count pinned.',
    head: ['Board', 'Characters', 'Cells with the sentinel', 'What rides'],
    rows: [
      ['Fagane (source A)', '6', '7', 'the payload plus its own NUL — this NUL will be skipped'],
      ['Hadshi (source B)', '6', '7', 'the payload plus its own NUL — skipped too'],
      ['FaganeHadshi (the join)', '12', '13', 'both payloads in order, plus one fresh NUL at cell 13'],
    ],
  },

  {
    kind: 'para',
    text: 'The hidden line in that census is the first one the joiner executes: the lengths. On sentinel boards, the joiner cannot copy six cells and then six cells until it has walked both source boards. That is six probes on Fagane and six on Hadshi, just to learn where each payload stops. On prefix boards, the same knowledge costs two one-cell reads. The copies themselves are honest work under either dialect. Twelve character copies plus one NUL write — 13 cell writes on the result board. So the join’s total class is $O(n)$ in the payload either way, because every character must move. The difference is the budget. The prefix joiner knows the whole bill before it writes a single cell. The next paragraph shows why that knowledge is not a luxury.',
  },

  {
    kind: 'algorithm',
    title: 'JOIN-BOARDS — the sentinel concatenation, budgeted honestly',
    lines: [
      { code: 'concatSentinel(boardA, boardB, plate):' },
      { code: '  lenA = strlen(boardA)', note: 'walk one — six probes on Fagane' },
      { code: '  lenB = strlen(boardB)', note: 'walk two — six probes on Hadshi' },
      { code: '  if lenA + lenB + 1 > capacity(plate):', note: 'the budget check, BEFORE any write' },
      { code: '    return REFUSED', note: 'the fixed-capacity honesty, string edition' },
      { code: '  copy plate[1..lenA] = boardA[1..lenA]', note: 'board A’s NUL never rides mid-string' },
      { code: '  copy plate[lenA+1..lenA+lenB] = boardB[1..lenB]', note: 'board B’s NUL skipped too' },
      { code: '  plate[lenA + lenB + 1] = \'\\0\'', note: 'one fresh sentinel closes the join' },
    ],
    note: 'On Fagane + Hadshi: two six-probe walks to learn the lengths, then 6 + 6 = 12 character copies, then one fresh NUL at cell 13 — thirteen cells, and the two source sentinels never ride.',
  },

  {
    kind: 'para',
    text: 'Here is why the budget matters. The paint shop’s standard plate is cut 16 cells wide. The board census says a Ghodegoan board occupies 10 of them — 9 characters plus the NUL — leaving 6 spare. The shop’s standing order is to paint every through-board as a join of two stations. One morning the order reads Ghodegoan + Ghodegoan. The budget check runs first. Board A occupies 10 cells. Board B occupies 10 cells. The join needs their sum — 20 slots — on a plate that owns 16. So the join is refused before a single cell is written. Even the honest trim does not save it. Drop board A’s NUL, which must not ride in the middle. The join still needs 18 characters plus 1 fresh sentinel — 19 cells — on 16. The refusal is not a failure. It is the fixed-capacity honesty of seat 2.1 riding again. It is the full coach refusing its 73rd passenger, now priced in characters. A contiguous board owns its cells outright. It cannot grow by wishing.',
  },

  {
    kind: 'para',
    text: 'What does the refusal buy? It buys escape from the alternative’s fate. A joiner that skips the budget check and writes 19 or 20 cells onto a 16-cell plate does not overflow politely. It writes past the plate’s end, into whatever boards sit after it in the store. That is the over-write — the writing sibling of the section-two over-read. It is the reason the unbudgeted join is a classic source of real corruption. The prefix dialect makes the check almost free. One read per source board, and the arithmetic is done. That is the safe concat accounting its verdict will claim. The sentinel dialect can make the same check. It simply pays two walks for the knowledge. Either way the discipline is identical, and the algorithm above already has it. Budget first. Write second. Refuse honestly.',
  },

  {
    kind: 'para',
    text: 'The comparison census is next. It is the most disciplined walk in the lesson. Two boards are equal as strings when their characters agree cell by cell and their lengths agree. The honest equality walk reads both boards together, one pair of cells at a time. It stops at the first disagreement. That is the **early-exit discipline** — never read what the verdict does not need. The identical-name case is the walk’s worst case. Take two boards both holding Bhorgiri — 8 characters. They agree at every cell. So the walk reads all eight pairs, and then both NULs, before it may say equal. The typo case exits early. The clerk’s ticket says Bhorgiro — the final i mistyped as an o, an adjacent-key slip. The walk reads B, h, o, r, g, i, r as seven agreeing pairs. Then comes byte 8, where i meets o. That is the first difference. The walk stops at the eighth byte, having read nothing further.',
  },

  {
    kind: 'table',
    caption: 'The comparison ledger — Bhorgiri against the clerk’s typo Bhorgiro, walked pair by pair to the first difference (the identical-name case reads all 8 pairs and both NULs).',
    head: ['Byte', 'Board 1 (Bhorgiri)', 'Board 2 (Bhorgiro)', 'Verdict'],
    rows: [
      ['1', 'B', 'B', 'agree — walk on'],
      ['2', 'h', 'h', 'agree — walk on'],
      ['3', 'o', 'o', 'agree — walk on'],
      ['4', 'r', 'r', 'agree — walk on'],
      ['5', 'g', 'g', 'agree — walk on'],
      ['6', 'i', 'i', 'agree — walk on'],
      ['7', 'r', 'r', 'agree — walk on'],
      ['8', 'i', 'o', 'first difference — the walk stops'],
    ],
  },

  {
    kind: 'para',
    text: 'The prefix board brings one gift to the comparison counter. It is the same gift as always. Two prefix boards can compare counts before they compare characters. One read each. If the counts differ, the strings differ — no payload walk at all. Two sentinel boards have no such shortcut. The length is the walk’s own discovery. So the comparison must walk until a difference appears, or until the double-NUL halt reveals that the lengths were equal after all. The discipline reaches beyond strings. Early exit is honest laziness: read exactly what the verdict needs, and nothing more. But it only shines when the answer’s evidence can be checked up front. That is the prefix’s whole design, stated in one sentence.',
  },

  {
    kind: 'para',
    text: 'The census closes where the chapter began: on the roster. The guard’s ledger prints the 8:05’s fifteen passenger names. The plate that holds them must be cut for the longest. That is Indrayani, 9 characters — 10 cells with her sentinel. She is the roster’s longest name, priced by exactly the law that priced the stations. The runner-up Vaishali rides 9 cells the same way. Every shorter name pays its own len + 1. The platform’s names and the passengers’ names answer to one census. Strings as structures means precisely this. The same three questions are asked and priced on every board the railway owns. Where does it begin? Where does it end? What may it hold?',
  },

  {
    kind: 'para',
    text: 'The examination register, finally, has this lesson’s number. String walks are a standing trace family in the GATE CSE Section 4 line. You may be asked to predict what a length walk returns on a given board. To compute a byte census — always len + 1. To identify the class of a length read — $O(1)$ against $O(n)$, the dialect-identification trap. To predict what a sentinel board prints when a payload byte is zero — always the prefix before the first NUL. And to price a join against a plate’s capacity — budget, then refuse or write. Every one of those five forms is a pinned witness of this lesson wearing an exam mask. The walk. The census. The class. The trap. The refusal. The exercises below drill all five.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens — string walks as traces',
    text: 'Here is the trace family in one breath. A length walk returns the characters before the first NUL. A byte census is characters + 1 under either dialect on this board. The length class is $O(n)$ on a sentinel board and $O(1)$ on a prefix board — the single most-tested line in the family. An embedded NUL truncates the print to the prefix before it. And a join must budget $\\mathrm{len}(A) + \\mathrm{len}(B) + 1$ cells before it writes. These are exam-style forms in the register’s standing families, not past-paper questions. This book does not fabricate attributions.',
  },

  { kind: 'heading', text: 'The two verdicts' },

  {
    kind: 'para',
    text: 'The prefix’s verdict comes first. It wins the length read: one cell, $O(1)$, whatever the name. It wins the accounting too. Any joiner can budget its writes from two one-cell reads. That is the safe concat pricing the capacity law demanded. Now the price. The prefix pays a byte per string: on this board, exactly one — the same single cell the sentinel pays, so the census tied. But the tie is this board’s courtesy. Some strings must count past a byte’s ceiling — a freight manifest, a route log, any real system’s strings. Those force the prefix to widen its count cell and pay more housekeeping bytes. The sentinel’s marker, meanwhile, stays one cell whatever the name. So the prefix’s honesty is a subscription: instant answers, paid for in housekeeping cells for as long as the strings live.',
  },

  {
    kind: 'para',
    text: 'The sentinel’s verdict is the mirror. On an ASCII board, the payload is letters and never a zero byte. So its entire overhead is the one marker cell, whatever the length. That is the byte it saves against a widened prefix. And the simplicity is real — the walk-test-stop machinery is the simplest in this book. Now its costs — the three this lesson has walked in full. Every length question is an $O(n)$ walk across the very characters being counted. A board whose writer forgot the marker is an over-read waiting for a reader. And the payload may never hold the NUL the dialect uses to end. That is the Amba NUL vane witness — the silent truncation, the restriction that pushes binary data into counted arrangements. One byte, three prices. The trade-off table says the rest.',
  },

  {
    kind: 'table',
    caption: 'The two verdicts — the honest trade-off table, priced on the Amba Valley census.',
    head: ['Question at the counter', 'The prefix board', 'The sentinel board'],
    rows: [
      ['How long is the string?', 'one read of the count cell — $O(1)$', 'the walk to the NUL — $O(n)$, one probe per character'],
      ['What does the end cost?', 'a byte per string, widening when counts outgrow a byte', 'one marker cell on ASCII boards, whatever the length'],
      ['May a payload byte be NUL?', 'yes — the count says where it ends', 'no — the first NUL ends the string: the silent truncation'],
      ['Can a join budget before writing?', 'yes — two one-cell reads price the join', 'only after two walks — or it risks the over-write'],
      ['What does a forgotten end cost?', 'a wrong count — a visible defect', 'the over-read — memory the board does not own'],
    ],
  },

  {
    kind: 'para',
    text: 'Here is a boundary the book keeps honestly. The language libraries own their own strings. This lesson has priced the structures beneath them. The C Programming volume on this shelf owns the standard string interface in full — the walking functions, the copying discipline, the production dangers. When that book teaches strlen, it teaches the call and its craft. This book has already taught the walk beneath it. The Java volume owns its string objects — a counted, immutable design that descends plainly from the prefix side of this lesson. Its length is carried, not walked. Both lineages run the modern world. C’s sentinel still carries the systems software underneath nearly everything. The counted dialects carry most of the runtimes built on top. This book’s claim is narrower, and earlier: whoever writes those libraries writes them on a board. And the board must answer the length question one way or the other.',
  },

  {
    kind: 'para',
    text: 'So the lesson closes its census. Chapter 2 opened with the contiguous contract — cells owned outright, the berth arithmetic, the 67-shift insert trap. It walked through the grid’s address arithmetic to arrive here: boards of one-byte cells. And those boards must decide, as their one structural act, where their payload ends. The two answers were priced on real pins. The name census: 8, 8, 7, 7, 7, 6, 9, 6 characters. The byte census: 9, 9, 8, 8, 8, 7, 10, 7 cells. The nine-probe length walk against the one-cell read. The Amba NUL vane truncation. The 12-character, 13-cell join. The 16-slot plate refusing its 20-slot morning order. The next stop is the unit review, which recites all three seats on one map. Beyond it wait chapter 3’s linked lists, where the fixed-capacity honesty this lesson kept meeting is finally answered.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The doorstep: coupling',
    text: 'Every refusal this lesson priced is the same old honesty. The 20-slot join turned away from a 16-slot plate. The name that cannot ride without its marker. Both are the fixed-capacity honesty of the array contract, kept honestly. Chapter 3’s linked lists are the named answer. Cells coupled by pointers, growing one coupling at a time. Never shifting a full house. Never refusing a join for lack of a cell. The price there is the opposite one. The walk returns, because coupled cells cannot be addressed by arithmetic. The valley line runs on.',
  },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'The name board is loaded for Ekveera — 7 characters — under the sentinel convention. How many byte cells does the board occupy? And why that many?',
      options: [
        '7 cells — the characters only; the end needs no cell of its own',
        '9 cells — the seven characters plus a prefix cell and a sentinel cell, belt and braces',
        '16 cells — every name board rides the standard plate width whatever the name',
        '6 cells — the sentinel replaces the final character, so one character is lost to the marker',
        '8 cells — the seven characters plus the one NUL marker cell: the census law, len + 1',
      ],
      answer: 4,
      explain: 'The sentinel convention always rides one housekeeping cell after the payload — 7 + 1 = 8 — so option (e) is right. It is the pinned census itself: Ekveera occupies 8 cells. (a) forgets the marker. The NUL is a real byte cell, not a concept, and without it no reader could find the end. (b) double-pays. A board chooses ONE dialect — one marker or one count cell, never both. The census law is len + 1 either way, here 8. (c) mixes up the board with the plate. 16 is a capacity, a plate width, while the census counts what rides, and a 7-character name rides 8 cells on any plate. (d) flips the arithmetic. The marker rides AFTER the last character, so nothing is replaced — the name keeps all seven letters and pays the eighth cell besides.',
    },
    {
      q: 'Two boards both hold Ghodegoan — 9 characters. One is null-terminated. One is length-prefixed with a 1-byte count. What does each board charge for the question "how long?"',
      options: [
        'Both answer in one read — every board stores its length somewhere',
        'The sentinel board answers in one read of its last cell; the prefix board walks its nine characters',
        'The sentinel board walks its nine character cells to the NUL — $O(n)$; the prefix board reads its count cell once — $O(1)$',
        'Both must walk all nine cells: a length can never be known without reading every character',
        'The sentinel board computes the length by address arithmetic from the base; the prefix board walks to the NUL',
      ],
      answer: 2,
      explain: 'Option (c) is the pinned length census. The sentinel board stores no number, so its length is found by walking — nine probes, one per character, the class $O(n)$. The prefix board’s count cell is read once, $O(1)$. (a) is the dialect-blind trap. The sentinel board stores no length anywhere; its only end-evidence is the marker cell, which must be reached. (b) swaps the dialects — the classic exam inversion. Reading the last cell would not help anyway, since a sentinel board’s last cell is by definition the NUL, not a count. (d) overclaims for walking. The prefix board proves a length CAN be known from one cell. (e) misuses the arithmetic. Address arithmetic computes the address of cell $i$. But nothing on a sentinel board says which cell is the last, so no arithmetic can compute a length. And the second half swaps the dialects again.',
    },
    {
      q: 'A board is loaded with the cells A, m, b, a, NUL, v, a, n, e. That is the terminus name Ambavane, with its fifth byte corrupted to zero. What does a sentinel length walk report?',
      options: [
        '4 — the walk halts at the NUL in cell 5, so the string reads Amba while the board holds 9 cells: the census is silently wrong',
        '9 — the walk reads every cell on the board, so an embedded NUL cannot hide anything',
        '8 — the walk knows the true name is Ambavane and repairs the count',
        '5 — the NUL’s own cell is counted as a character',
        '4 — but only because the board was painted short; a full-size board would report 9',
      ],
      answer: 0,
      explain: 'Option (a) is the pinned truncation witness. The walk reads A, m, b, a — four probes. Then cell 5 tests as NUL and the walk halts. It reports Amba at 4 characters, while 9 cells ride and the true name is 8. (b) is the overclaim. A sentinel walk stops at the FIRST NUL by definition — the cells after the marker are unreachable through the convention. (c) invents a repair no walk performs. The structure has no oracle of intent, and the true name Ambavane is precisely what the board fails to say. (d) double-counts. The NUL ends the string and is never counted as a character — the return is the cells before the marker. (e) has the right number with the wrong reason, the exam’s favourite distractor. The board is not short — it holds all 9 cells — and the truncation is the embedded NUL’s doing. A longer plate would change nothing.',
    },
    {
      q: 'The guard joins Fagane — 6 characters — and Hadshi — 6 characters — onto one sentinel board. What is the join’s census?',
      options: [
        '12 characters, 12 cells — the sentinels cancel out and no housekeeping cell is needed',
        '12 characters, 13 cells — both payloads ride in order plus one fresh NUL: len(A) + len(B) + 1',
        '12 characters, 14 cells — both source NULs are copied along with the payloads',
        '13 characters, 14 cells — the joiner writes a separator cell between the names',
        '12 characters, 13 cells, but only on a prefix board — a sentinel board cannot be joined at all',
      ],
      answer: 1,
      explain: 'Option (b) is the pinned concatenation census. 6 + 6 = 12 characters, and the join needs one fresh NUL at cell 13 — 13 cells, the law $\\mathrm{len}(A) + \\mathrm{len}(B) + 1$. (a) forgets the housekeeping cell. A join with no end-marker is the non-terminated board of section two — an over-read waiting for a reader. (c) copies the source sentinels. But a NUL in the middle would truncate the join to Fagane, so both source markers are skipped and exactly one fresh one rides. (d) invents a separator. Concatenation joins end to end, and no dialect inserts anything between the payloads. (e) gets the numbers right and the condition wrong. A sentinel board joins perfectly well; the cost is two length walks first, not an impossibility, and the 13-cell census holds under either dialect.',
    },
    {
      q: 'A paint-shop plate owns 16 cells. It holds one Ghodegoan board — 9 characters plus its NUL, 10 cells occupied. The morning order is Ghodegoan + Ghodegoan. What does the join need, and what does the plate say?',
      options: [
        'The join needs 18 cells — 9 characters plus 9 — and 18 overflows the plate',
        'The join needs 20 cells — two boards at 10 each — and the plate absorbs it, because its 6 spare cells are enough',
        'The join needs 20 cells — two boards at 10 each — and 16 cannot hold 20: the join is refused before a single cell is written',
        'The join needs 10 cells — the second board overwrites the first, because the plate is already full at 10',
        'The join needs 13 cells, exactly like Fagane + Hadshi — every two-board join costs the same',
      ],
      answer: 2,
      explain: 'Option (c) is the pinned capacity law. Each Ghodegoan board occupies 10 cells — 9 characters plus the NUL. So the join’s demand is 10 + 10 = 20, on a plate that owns 16. The honest joiner refuses before writing. (a) forgets the sentinels. The demand counts the boards’ own cells, and even the trimmed result — 18 characters plus 1 fresh NUL = 19 cells — overflows. (b) has the demand right and the verdict upside down. 20 does not fit in 16, and 6 spare cells are not a doubling of anything. (d) describes corruption, not concatenation. Overwriting is the over-write hazard, and the plate is not full — 10 of 16 cells are occupied. (e) imports the wrong census. Fagane + Hadshi needed 13 because those names are 6 characters each. A join’s bill is always $\\mathrm{len}(A) + \\mathrm{len}(B) + 1$, and Ghodegoan + Ghodegoan bills 20.',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'Run the name census on three stations: Ambavane, Ekveera and Hadshi. Give each name’s character count. Give its cell count under the sentinel convention. Then state the law that connects them.',
        solution: [
          'Take the three names and count characters by hand — the painter’s thumb along the work order. Ambavane has 8. Ekveera has 7. Hadshi has 6. These are three pinned rows of the station census.',
          'So, the sentinel convention rides one NUL marker cell after each payload. Each board occupies its payload plus one housekeeping cell.',
          'Now, add the marker. Ambavane: 8 + 1 = 9 cells. Ekveera: 7 + 1 = 8 cells. Hadshi: 6 + 1 = 7 cells. These are the census’s own figures.',
          'Check the law on all three rows. Cells = len + 1 everywhere, whatever the length. The engine-verified byte census reads 9, 8 and 7 on these names.',
          'Hence the census law $\\mathrm{cells} = \\mathrm{len} + 1$. One housekeeping cell per string, always — the sentinel always rides.',
        ],
        answer: 'Ambavane 8 characters → 9 cells; Ekveera 7 → 8; Hadshi 6 → 7 — the law: cells = len + 1.',
      },
      {
        q: 'Paint the length-prefixed Hadshi board cell by cell. Which cell holds the count? How many cells does the board occupy? And what does the question "how long?" cost on this board, against its sentinel twin?',
        solution: [
          'Take Hadshi — 6 characters — and the prefix convention. Cell 1 holds the count. The payload follows in the cells after it.',
          'So, the board reads: cell 1 the count 6, then cells 2 through 7 carrying H, a, d, s, h, i. Seven cells in all.',
          'Now, check the census. 1 count cell + 6 characters = 7 cells — the same len + 1 the sentinel board pays. So the space bill ties on this name.',
          'Check the length read. The prefix answers how-long with one read of cell 1 — $O(1)$. The sentinel twin must walk all six characters to its NUL — $O(n)$, six probes.',
          'Hence the prefixed Hadshi board occupies 7 cells and answers the length question in one read. Its sentinel twin occupies the same 7 cells — and pays a six-probe walk for the same answer.',
        ],
        answer: 'Cell 1 holds the count 6; the board occupies 7 cells; the length read costs one cell — $O(1)$ — against the sentinel twin’s six-probe walk.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Walk the length census on Ghodegoan in full. Name every probe the sentinel walk pays. Name the halting read. Name the class of the walk. Then state what the same question costs on a prefix board.',
        solution: [
          'Take the Ghodegoan board as loaded. Cells 1 through 9 carry G, h, o, d, e, g, o, a, n. Cell 10 carries the NUL. Ten cells for a 9-character name.',
          'So, the walk opens at cell 1 and reads probe by probe: G, h, o, d, e, g, o, a, n. Nine probes, one per character. Every verdict is the same: not the end, walk on.',
          'Now, the halting read. The walk’s next cell, cell 10, tests as NUL. The walk stops. The return is the characters counted: 9.',
          'Check the class. The walk paid one probe per character — nine on a nine-character name. So the cost grows with the answer itself: $O(n)$.',
          'Hence the prefix board answers the identical question with one read of its count cell — $O(1)$. That is the pinned contrast of the length census.',
        ],
        answer: 'Nine probes — cells 1 through 9 — then the NUL at cell 10 halts the walk: return 9, class $O(n)$; the prefix board pays one read, $O(1)$.',
      },
      {
        q: 'Walk the concatenation witness in full. The guard joins Fagane and Hadshi onto one sentinel board. Give the lengths the joiner must learn first. Give every cell written, and both cells skipped. Then give the join’s census.',
        solution: [
          'Take the two source boards. Fagane occupies 7 cells — 6 characters plus its NUL. Hadshi occupies 7 cells the same way.',
          'So, the joiner learns both lengths first. On sentinel boards that is two walks, six probes each — the length walk of section two, run twice.',
          'Now, the copies. Fagane’s six characters ride into cells 1 through 6 of the result. Fagane’s own NUL is skipped, because a marker in the middle would truncate the join at 6. Hadshi’s six characters ride into cells 7 through 12, its NUL skipped for the same reason.',
          'Check the close. One fresh NUL is written at cell 13 to end the new board. It is the join’s own marker, the only housekeeping cell that rides.',
          'Hence the census: 6 + 6 = 12 characters, and 12 + 1 = 13 cells. That is the pinned join law $\\mathrm{len}(A) + \\mathrm{len}(B) + 1$, drawn cell by cell in the figure.',
        ],
        answer: '12 characters, 13 cells: both payloads in order, both source NULs skipped, one fresh NUL at cell 13.',
        figures: [
          { caption: 'The concatenation walk: Fagane and Hadshi copied cell by cell onto one board. The join rides 12 characters plus the fresh NUL at cell 13, with both source sentinels skipped.', svg: ds23ConcatWalkSvg() },
        ],
      },
      {
        q: 'Walk the comparison census. The ticket says Bhorgiro where the board says Bhorgiri. Walk both boards together to the verdict. Then state what the identical-name case costs, and what a prefix pair could have checked first.',
        solution: [
          'Take both boards. Bhorgiri — 8 characters, 9 cells with its NUL — stands against the clerk’s typo Bhorgiro, the final i mistyped as an o.',
          'So, the equality walk reads both boards together. Bytes 1 through 7 agree — B, h, o, r, g, i, r. Seven agreeing pairs, seven verdicts of walk on.',
          'Now, byte 8. Board 1 reads i, board 2 reads o. That is the first difference. The walk stops at the eighth byte, having read nothing further: the early-exit discipline.',
          'Check the identical-name case. Two boards both holding Bhorgiri agree at every cell. So the walk reads all 8 character pairs and both NULs before it may say equal — the comparison’s worst case, $O(n)$.',
          'Hence a prefix pair could have compared counts first — one read each. Any count mismatch would end the comparison without a payload walk. The sentinel pair has no such shortcut.',
        ],
        answer: 'The walk stops at the eighth byte — i against o — after seven agreeing pairs; the identical-name case reads all 8 characters plus both NULs; a prefix pair checks counts first.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Run the capacity law end to end. A 16-cell plate holds one Ghodegoan board, and the morning order is Ghodegoan + Ghodegoan. Price the demand two ways — the board census and the honest trim. Then state the plate’s verdict, and the discipline it demands.',
        solution: [
          'Take the plate. It owns 16 cells. Ten are occupied — Ghodegoan’s 9 characters plus its NUL — leaving 6 spare.',
          'So, the demand by the board census. Each Ghodegoan board occupies 10 cells. The join of two such boards needs 10 + 10 = 20 slots. And 20 overflows the plate’s 16.',
          'Now, the honest trim. The joiner drops board A’s NUL, which must not ride mid-string. So the trimmed result is 18 characters plus one fresh NUL — 19 cells. And 19 still overflows 16.',
          'Check the verdict. The plate refuses the join before a single cell is written. That is the fixed-capacity honesty of seat 2.1 — the 73rd-passenger refusal priced in characters — drawn on the plate below.',
          'Hence the discipline: budget before writing. $\\mathrm{len}(A) + \\mathrm{len}(B) + 1$ cells must fit before the first copy. A joiner that skips the check writes past the plate’s end: the over-write, the over-read’s sibling.',
        ],
        answer: 'The demand is 20 slots by the board census, 19 cells after the honest trim; the 16-cell plate refuses both — budget before writing.',
        figures: [
          { caption: 'The capacity plate: Ghodegoan aboard at 10 of 16 cells, and the 20-slot join demand — 10 + 10 — that the plate must refuse before a single cell is written.', svg: ds23CapacityPlateSvg() },
        ],
      },
      {
        q: 'The railway decides to store paint-mixing records on the same boards — machine data whose bytes include zeros by design. Which dialect must it abandon? Why? Price the choice on the lesson’s witnesses.',
        solution: [
          'Take the payload honestly. Paint-mix records are binary. Zero bytes appear as data, not as end-markers. And no convention can forbid a record its own zeros.',
          'So, the sentinel dialect is ruled out by its own law. The first NUL in the payload ends the string — the Amba NUL vane witness at scale. Every record would be silently truncated at its first zero byte.',
          'Now, the counted dialect holds. A prefix board’s count says where the payload ends. So a zero byte inside it is just a byte. The length report stays honest, and the record rides whole.',
          'Check the price. The prefix pays its byte per string, and widens when records outgrow a single count byte — the subscription the verdict named. And it buys the $O(1)$ length read besides.',
          'Hence the railway abandons the sentinel for binary cargo and pays the prefix’s byte. The embedded-NUL restriction is the deciding pin, and the trade-off table’s third row is the whole argument.',
        ],
        answer: 'Abandon the sentinel: it cannot hold a NUL in the payload; the counted boards carry the zeros and keep the length honest, at their byte-per-string price.',
      },
    ] },
  ] },
]


export const lesson23: Lesson = {
  id: 'ds-strings-as-structures',
  number: '2.3',
  title: 'Strings as Structures',
  concepts: [
          'The length question: where does a string end?',
          'The NUL sentinel: len + 1 bytes, the O(n) walk',
          'The length prefix: the O(1) read at the same byte price',
          'The sentinel trap: an embedded NUL truncates silently',
          'The two verdicts: O(1) length against a byte per string',
  ],
  objectives: [
          'Census the station-name board: eight names, 9/9/8/8/8/7/10/7 bytes',
          'Price the length: strlen walks 9 probes on Ghodegoan; the prefix reads one',
          'Show the sentinel trap: a board holding NUL reads as 4 characters',
          'Walk the concat census: Fagane + Hadshi = 12 characters, 13 bytes',
          'State the two verdicts honestly with the capacity overflow at 20 slots',
  ],
  prerequisites: ['ds-address-arithmetic'],
  sources: ['cs-ds-webref', 'cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks23a,
    ...blocks23b,
    ...blocks23c,
  ],
}
