import type { Block } from '../../../src/data/library/types'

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
    text: 'Every station on the Amba Valley Railway announces itself in paint. Eight boards stand along the line, one per platform, and each carries exactly one word: the station’s name. The painter’s work order lists them the way the line climbs — Hadshi at the junction where the valley floor begins, then Ghodegoan, Fagane, Ekveera, Dhamane, Cheladi and Bhorgiri on the way up, and Ambavane at the head of the valley where the rails end. To a traveller these boards are signage. To this book they are something better: the smallest data structure you have met so far, standing in the open air. A station name is a **string**, and this lesson takes a string seriously as a structure — an array of character cells with one question to answer.',
  },

  {
    kind: 'para',
    text: 'A **string**, in the structural sense this book uses, is a sequence of characters that a program handles as a single value — one name, one word, one line of a ticket. A **character** is one letter, digit or symbol of that sequence; on the boards of this lesson, an ASCII board, each character occupies exactly one **byte** — one cell of memory. That byte-per-cell fact makes the string the tiniest relative of the arrays you have already priced. The reservation grid of lesson 2.2 laid 576 cells of 4 bytes each into 2,304 bytes; the name board lays its cells one byte wide, so cell $i$ of a name sits at $\\mathrm{base} + (i-1)$ — the same one-step address law, walked at byte scale with the cell width $w$ swapped from 4 to 1. Contiguity, capacity, address arithmetic: everything chapter 2 has built so far rides under every board on the platform.',
  },

  {
    kind: 'para',
    text: 'There is a second way to see the board, and it comes from the elementary-structures frame the classical texts set out: the array as an object with its attributes stored at fixed offsets. A berth record was one object in a contiguous run of cells; a pointer into the run was an index, and an attribute was an offset from that index. A string board is that frame at its smallest. The payload cells are the object, and the length is one attribute stored at an offset — offset 0, the head cell, on a prefix board, or just past the last character on a sentinel board. Nothing new needs inventing here: the array-object frame already contained both string dialects, and this lesson is simply where that frame meets a question the berth records never had to ask, because their count always lived in the reservation system, outside the cells.',
  },

  {
    kind: 'para',
    text: 'That question is the whole lesson. An array of berth records always travelled with two numbers kept outside the cells: the capacity the coach owns and the count the system tracks — the roster’s fifteen, the grid’s berth numbers. A string’s payload is its characters, and every operation that touches a string — print it, copy it, compare it, measure it, join it — must first know where those characters stop. The cells are silent about this. A cell holding G is a cell holding G; nothing inside it announces that it is the last G. The **length question** — where does this string end? — must therefore be answered by the board itself, and the two classic answers to it are the two great dialects of the string world.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The length question',
    text: 'A string is its character cells plus one convention that says where the payload ends — and the convention is not decoration; it is the structure. Answer one, the **sentinel**: a marker cell rides after the last character, and the string ends just before the first such marker — C’s answer, the NUL-terminated string. Answer two, the **prefix**: a count cell rides at the head of the board, and the string ends that many cells later — Pascal’s answer, the length-prefixed string. Either way the board pays one housekeeping cell beyond the payload. Everything this lesson prices follows from where that cell sits and from what it is allowed to hold.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'string', def: 'A sequence of characters handled as a single value; structurally, a contiguous array of character cells plus a convention for where the sequence ends.' },
      { term: 'character', def: 'One letter, digit or symbol of a string; on the ASCII boards of this lesson, one character occupies one byte cell.' },
      { term: 'byte', def: 'One cell of memory; the unit this lesson’s boards are cut from, with one character riding per cell.' },
      { term: 'payload', def: 'The character cells that carry the string’s actual content — the letters of the name — as against the housekeeping cell that marks or counts them.' },
      { term: 'housekeeping cell', def: 'The one cell beyond the payload that every string dialect pays: it holds either the end-marker (sentinel boards) or the count (prefix boards).' },
      { term: 'NUL (the sentinel byte)', def: 'The byte whose value is zero, written as the word NUL in this book’s prose and as ‘\\0’ in C-family code; the sentinel dialect’s end-marker.' },
      { term: 'length prefix', def: 'The counting convention: a cell at the head of the board holds the number of characters that follow, and the string ends that many cells later.' },
    ],
  },

  {
    kind: 'para',
    text: 'Count the cargo before pricing the carriage. The census below walks all eight station names and counts characters — the operation the painter performs with a thumb along the work order. Ghodegoan is the longest at 9 characters; Fagane and Hadshi tie for shortest at 6; the full board census runs 8, 8, 7, 7, 7, 6, 9, 6 characters. Every number this lesson prints is pinned to that census: the engine that checks this chapter verified each count, and the byte bills that follow are always one addition away from it. Count along with the table — the habit of counting cells by hand is the first skill this lesson wants to install, because on a string board, cells are all there are.',
  },

  {
    kind: 'table',
    caption: 'The station-name census — eight valley names, counted character by character (the engine-verified pins of this lesson).',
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
    text: 'The census is not trivia; it is a purchasing decision. The paint shop cuts one plate width for every station on the line, and the plate must hold the longest name plus whatever housekeeping cell the dialect demands — a 9-character name needs a plate at least 10 cells wide under either answer. Cut a plate too narrow and the painter runs out of cells mid-name; cut every plate at 16 cells and the short names ride with room to spare, which is exactly the capacity distinction of seat 2.1 — owned cells versus occupied cells — now standing in a station yard. The roster will ask the same question of the passengers themselves before this lesson ends: the 8:05’s longest passenger name is Indrayani at 9 characters, and the guard’s ledger plate must be cut for her.',
  },

  {
    kind: 'para',
    text: 'The boards are ASCII boards — the American Standard Code for Information Interchange, the old agreement that maps the alphabet onto byte values, and the arrangement behind the one-byte cell this lesson has assumed from the start. One quiet property of that agreement matters more than all its letters: none of the printable characters maps onto the byte zero. On an ASCII board the zero byte is unemployed by the payload — free, in other words, to be hired as a marker. The entire sentinel dialect stands on that freedom: a convention may assign a meaning to the zero byte precisely because no letter ever needed it. Keep that fact close — the moment a payload does need the zero byte, the sentinel’s employment contract becomes the trap of section three.',
  },

  {
    kind: 'para',
    text: 'Now the two answers, named properly. The sentinel dialect stores a marker after the payload: one extra cell holding the **NUL** byte — the byte whose value is zero. This book always writes that byte as the word NUL in prose, never as a raw control character — you are reading a textbook, not a memory dump — and as ‘\\0’ in C-family code, where the backslash-zero names the same zero-valued byte. The string is the run of cells before the first NUL: the end is found, not recorded. The prefix dialect stores a count before the payload: the first cell of the board holds the number of characters that follow — 9 for Ghodegoan, 6 for Fagane — and the end is recorded, not found. One marker byte at the tail; one count byte at the head. The same ten cells either way for Ghodegoan, and two entirely different philosophies of where a string’s truth lives.',
  },

  {
    kind: 'callout',
    tone: 'historical',
    title: 'Two lineages, one byte',
    text: 'The two answers have lineages, and the chapter’s research register cites them: the design argument is carried today by the LangDev StackExchange question on null-terminated versus length-prefixed strings, the Stack Overflow thread on the rationale for null termination, and Wikipedia’s article on the null-terminated string — the register keeps the URLs. The history is honest and small. C inherited the NUL sentinel from the PDP-11 era, when memory was priced by the byte and one saved cell per string was a real argument; Pascal chose the prefix and paid the choice back as a counting cap. This book copies none of their examples — the register is a source to study, never to reproduce — and walks its own Amba Valley census instead, on boards small enough to count by hand.',
  },

  {
    kind: 'para',
    text: 'Paint the longest name under both answers and the difference stops being philosophical. Below, the Ghodegoan board is drawn twice — the same ten byte cells, the same nine characters, the length read in different places. Board A, the sentinel board, ends with the NUL cell at byte 10: the board’s only statement about length is a stop sign. Board B, the prefix board, begins with the count cell at byte 1: the board’s only statement about length is a number. Read both boards slowly — this figure is the lesson in one picture, and the two sections that follow simply price what it shows.',
  },

  {
    kind: 'figure',
    caption: 'The Ghodegoan board drawn twice — null-terminated (top) with the NUL sentinel cell at byte 10, length-prefixed (bottom) with the count cell 9 at byte 1: the same ten byte cells, the length read in different places.',
    svg: ds23TwoBoardsSvg(),
  },

  {
    kind: 'para',
    text: 'Three readings of the figure deserve their own sentences. First, the space bill ties: both boards occupy ten cells, because both dialects pay exactly one housekeeping cell — the sentinel’s marker at the tail, the prefix’s count at the head — and on this board, where the prefix is a single byte, the census is len + 1 either way. Second, the access differs: Board A cannot say how long it is without walking its characters to the NUL, while Board B answers the same question by reading one cell. Third, the payloads differ in what they may hold — and that third difference is subtle enough, and dangerous enough, that it gets a whole section to itself later. The lesson’s route from here: the sentinel board first, then the prefix board and the sentinel’s honesty, then the operation census — joins, comparisons, capacity — and finally the two verdicts.',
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
      'Take Ghodegoan — 9 characters, the longest name on the line — and a ten-cell board for it: the census says 9 characters, and either dialect pays one housekeeping cell, so 9 + 1 = 10 cells.',
      'So, board A, the sentinel board: cells 1 through 9 carry G, h, o, d, e, g, o, a, n in order, and cell 10 carries the NUL marker — the end of this string lives *after* the payload, as a stop sign.',
      'Now, board B, the prefix board: cell 1 carries the count 9, and cells 2 through 10 carry the nine characters — the end of this string lives *before* the payload, as a number.',
      'Check the byte bill on both boards: board A holds 9 + 1 = 10 cells, and board B holds 1 + 9 = 10 cells — the tie, len + 1, pinned on every name in the census.',
      'Hence both dialects answer the length question with one housekeeping cell, but in different places — and where that cell sits decides what the length costs, which is the next section’s whole business.',
    ],
    answer: 'Both boards hold ten cells; the sentinel keeps its answer at byte 10, the prefix at byte 1 — the end found by walking on A, recorded by reading on B.',
  },

  {
    kind: 'para',
    text: 'One vocabulary note before the walking starts, and it is the probe unit of chapter 1 returning. A string walk is priced in probes exactly as the roster walks were: one probe is one cell read plus one test of that cell — is it the NUL? does it match? — and nothing else is charged. When the next section says the length walk costs nine probes on Ghodegoan, that is nine cell reads, each answered *not the end, walk on*. The unit survived the trip from rosters to boards because it is the same discipline: count the reads, name the verdicts, and never print a cost you cannot walk.',
  },

  {
    kind: 'para',
    text: 'A boundary note, stated once and honoured throughout: the language libraries own the craft of their own strings. The C Programming volume on this shelf owns the whole of the standard string interface — the walking functions, the copying discipline, the dangers priced in production code; the Java volume owns its string objects and their counted, immutable design. This book owns what sits under both of them: the structure of the board itself — the census, the walks, and their costs. When this lesson says strlen, it means the walk any sentinel board must make, named for its most famous implementation. The walk itself is the structure, and the walk is ours to price.',
  },

  {
    kind: 'para',
    text: 'C’s answer is on the table first, because it is the dialect the valley’s own booking systems run and the one whose costs can be walked by hand. The next section loads the sentinel board, runs its length walk to the last probe, and meets the hazard that waits just past a board whose writer forgot the marker. Pascal’s answer follows, and with it the tie that is not a tie — same bytes, different truths.',
  },
]
