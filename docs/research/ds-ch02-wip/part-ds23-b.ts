import type { Block } from '../../../src/data/library/types'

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
    text: 'The sentinel convention, stated precisely: a board holding a string of $n$ characters occupies $n + 1$ cells — the $n$ payload cells followed by one cell holding the NUL byte, the byte whose value is zero — and the string is the run of cells from the start up to, but not including, the first NUL. Prose in this book writes the marker as the word NUL; C-family code writes it ‘\\0’; either way it is one byte holding the value 0. The end of a sentinel string is therefore a found thing, not a recorded thing: nothing on the board says *nine* — the reader discovers nine by walking. That single fact will price everything this section measures.',
  },

  {
    kind: 'formula',
    name: 'The sentinel board’s byte census',
    latex: '\\text{cells}(s) = \\mathrm{len}(s) + 1',
    note: 'The NUL always rides: every string, whatever its length, pays exactly one housekeeping cell at its end. On the eight-name board the census runs 9, 9, 8, 8, 8, 7, 10 and 7 cells — the character counts of the name census, plus one each.',
  },

  {
    kind: 'para',
    text: 'Walk the census on the whole name board. Ambavane’s 8 characters ride as 9 cells; Bhorgiri’s 8 as 9; Cheladi, Dhamane and Ekveera’s 7 as 8 apiece; Fagane and Hadshi’s 6 as 7; and Ghodegoan’s 9 as 10. The +1 is invisible on the painted sign — a traveller reads BHORGIRI, not BHORGIRI-plus-a-zero — but the store pays it on every string in the system, millions of times over. This is the arithmetic of the census table below, and the prefix column beside it is not a misprint: on this board, where the prefix is a single count cell, the two dialects occupy exactly the same cell counts. The space story ties here. Nothing else does.',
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
    text: 'The length census — how a sentinel board answers *how long?* — is the section’s main event. The board stores no number, so the answer must be produced by walking: open at cell 1, read a cell, test it against NUL, and keep going until the test succeeds. The classic name for the walk is strlen, the C standard library’s length function, and this lesson uses the name the way it uses PNR — as a label for a structure, not as an endorsement of any library. The walk is the structure; the function is only its most famous caller. Here is the walk in full, priced in the probe unit of chapter 1: one probe, one cell read plus one test.',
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
      { label: 'Open the walk', formula: 'p = 1', explanation: 'The pointer starts at the first payload cell — the walk has read nothing and knows nothing.' },
      { label: 'Walk the payload', formula: 'p = 1, 2, \\ldots, 9', explanation: 'Nine probes read the nine character cells — G, h, o, d, e, g, o, a, n — and each test comes back not-the-end: walk on. One probe per character, and the walk cannot do better, because no cell it passes carries the answer.' },
      { label: 'The halting read', formula: '\\text{board}[10] = \\text{NUL}', explanation: 'The next read — the board’s tenth and last cell — tests true: the NUL is found, the walk stops, and the cells beyond Ghodegoan’s board are never touched.' },
      { label: 'Return the count', formula: '\\mathrm{len} = 10 - 1 = 9', explanation: 'The halting cell’s index minus one is the number of characters walked: nine, the census’s own figure.' },
    ],
    result: 'The length census costs nine probes — one per character — and returns 9: the walk is $O(n)$, linear in the very number it is trying to discover. The prefix board answers the identical question with one read of its count cell, $O(1)$ — the price this section keeps promising and the next one pays out.',
  },

  {
    kind: 'para',
    text: 'Generalise the census and the law appears. A name of $n$ characters costs $n$ probes to measure on a sentinel board: the walk reads every character it counts, and then the halting read ends it — the whole board, $n + 1$ cells, touched one cell at a time. The class is $O(n)$, and the honest notation matters: the cost is not "a few reads" but a count that grows exactly as the answer grows. On Hadshi the walk pays 6 probes; on Ambavane, 8; on a freight manifest of a thousand characters, a thousand. The prefix board, meanwhile, reads one cell whatever the name — Hadshi or a freight manifest — the cost $O(1)$ that does not grow at all. That contrast, walk against read, is the first row of the verdict table this lesson is building toward.',
  },

  {
    kind: 'para',
    text: 'Now the hazard the convention quietly carries. Suppose the painter loads a board and forgets the NUL — a **non-terminated board**, malformed at its end. The length walk opens at cell 1 and reads; every cell it passes is a character, none is the marker; the walk runs off the board’s last cell and keeps going, into whatever bytes happen to sit after it in the store. Nothing in the payload can stop it — the walk ends only when it happens upon a zero byte somewhere beyond, perhaps the next board’s NUL, perhaps a stray zero in someone else’s data, perhaps not soon at all. The "length" it returns is garbage stitched from two boards, and the program has read memory it does not own — the **over-read**, the hazard the chapter’s register names as the sentinel’s standing tax. The sentinel’s absence is the only evidence the board was malformed; the reader had no way to check.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The over-read hazard',
    text: 'A non-terminated board is not an empty string; it is an unbounded question. The walk cannot know the board is malformed — the convention is a contract between the writer, who must place the NUL, and the reader, who must trust it blindly, and the contract’s breach is discovered only by reading past the end. The discipline: every writer writes the housekeeping cell, every time — and the census law of this section, len + 1, is the check the writer runs before the board leaves the shop.',
  },

  {
    kind: 'para',
    text: 'Price C’s answer honestly before moving on. The sentinel board pays one byte of overhead per string, hides no numbers in its cells, and can be walked, cut and compared with the simplest machinery in the book — but every question about length becomes a walk, and a malformed board becomes an over-read. Pascal’s answer buys the opposite trade at the same byte price, and it is time to paint it.',
  },

  { kind: 'heading', text: 'The length-prefixed board — and the sentinel’s honesty' },

  {
    kind: 'para',
    text: 'The prefix convention, stated precisely: cell 1 of the board — offset 0, the attribute slot in the array-object frame — holds the count, a single byte on this lesson’s boards; the payload follows in cells 2 through $n + 1$; and the string is the count cell plus its payload. A 6-character name rides as 1 + 6 = 7 cells; Ghodegoan as 1 + 9 = 10; the census table’s fourth column is born. The end of a prefix string is a recorded thing, not a found thing: the board says *nine* in its first cell, and every operation that needs the length reads that cell and stops. The array-object frame makes the point cleanly — the length is an attribute at a fixed offset, exactly like a record’s field, and reading it costs what any one-cell read costs.',
  },

  {
    kind: 'para',
    text: 'What the one-cell read costs is the section’s headline. The length question on a prefix board is one probe — read cell 1, done — the $O(1)$ the sentinel board cannot buy at any price. Walk the contrast on the census: Ghodegoan’s length costs 9 probes on a sentinel board and 1 on a prefix board; Hadshi’s costs 6 against 1; and the gap widens without limit, because the sentinel walk grows with the name while the prefix read does not grow at all. There is a ceiling, and honesty requires naming it: a single count byte can count no higher than 255 characters — the byte’s own counting range — so a one-byte prefix caps a board there, and wider prefixes must pay more housekeeping cells to count higher. Our station names, none longer than 9 characters, will never notice the ceiling; a real system’s strings bump their heads on it the first week.',
  },

  {
    kind: 'para',
    text: 'But the tie in space hid the deepest difference, and it is not about price at all — it is about what a byte may *mean*. The sentinel dialect uses a byte value as a marker: NUL means "the string ends here". The prefix dialect uses a byte value as a count: 9 means "nine characters follow". The moment a payload byte holds the value zero — not the letter O, the byte 0 — the two dialects part ways completely. On a prefix board, a zero byte in the payload is data: the count already said where the end is, so the zero just rides, unremarkable. On a sentinel board, a zero byte in the payload is a lie: the reader believes it, stops dead, and reports a string that was never loaded.',
  },

  {
    kind: 'para',
    text: 'The witness is pinned on the Ambavane board itself. Suppose the paint shop’s transfer loads the terminus name with one byte gone wrong: the board holds Amba, then NUL, then vane — written in this book as the words "Amba NUL vane", nine cells in the order A, m, b, a, NUL, v, a, n, e, where the fifth cell was meant to carry the v of Ambavane and instead carries a zero. The length walk opens at cell 1: A, not the end; m, not the end; b, a — four probes, four characters — and then cell 5 reads NUL. The walk halts. The string, every sentinel reader in the yard agrees, is Amba, length 4. The report is silently wrong: the true name is Ambavane at 8 characters, the board actually holds 9 cells, and the four cells of vane ride beyond the reported end, unreachable by any operation that trusts the convention. No error is raised, no flag is set — the string simply became shorter, and nobody was told.',
  },

  {
    kind: 'figure',
    caption: 'The sentinel trap: the board holds A m b a NUL v a n e — nine cells — but the walk halts at cell 5, so the string reads Amba at 4 characters while the tail vane rides beyond the reported end, forever unread: the classic silent-truncation witness.',
    svg: ds23SentinelTrapSvg(),
  },

  {
    kind: 'example',
    title: 'Illustration 2. Walk the sentinel trap — the silent truncation',
    steps: [
      'Take the board exactly as loaded: nine cells in the order A, m, b, a, NUL, v, a, n, e — the terminus name Ambavane, 8 characters, with its fifth byte carrying a zero instead of the v.',
      'So, the length walk opens at cell 1 and reads: A — not NUL, walk on; m — walk on; b — walk on; a — walk on. Four probes, four characters, four verdicts of not-the-end.',
      'Now, cell 5 reads NUL — the test succeeds and the walk halts: the string is the four cells before the marker, Amba, and the reported length is 4.',
      'Check the residue against the census: the board holds 9 cells, the true name is 8 characters, the report says 4 — the census is silently wrong, and the four cells of vane sit beyond the reported end, unread by any sentinel operation.',
      'Hence the embedded-NUL restriction, stated as a law: the sentinel dialect cannot hold a NUL inside its payload — the byte it uses to end strings cannot appear inside them — so any data that may contain zero bytes (images, audio, machine records) cannot ride a sentinel board honestly.',
    ],
    answer: 'The walk halts at cell 5 and reports Amba — 4 characters — while 9 cells ride: the silent-truncation witness, pinned on the census’s own name.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The embedded-NUL restriction',
    text: 'The restriction is not an edge case; it is a boundary. A sentinel board can hold exactly the strings whose characters are never the zero byte — the ASCII letters of a station name qualify; the bytes of a photograph do not. C-family systems that must carry binary data keep a byte count alongside the buffer precisely because the NUL convention would truncate at the first zero — the counted dialect smuggled back in through a side door. When an exam asks what a sentinel board prints for a payload with an embedded zero, the answer is always the payload’s prefix before the first zero — this section’s trap, verbatim.',
  },

  {
    kind: 'para',
    text: 'Run the same corruption on the prefix board and watch the failure change character. Load the same nine cells — A, m, b, a, then the zero byte, then v, a, n, e — with cell 1 holding the count 9. The length question still reads one cell and answers 9, truthfully: nine cells, nine characters, nothing hidden. The payload still contains a byte it should not contain — the paint error is still there, and the name still prints wrong — but the structure reports its length honestly and no operation truncates silently. On the sentinel board the same load shortened the string without telling anyone; on the prefix board it stays exactly the length the count recorded, a visible defect instead of an invisible one. That is the deepest statement of the sentinel’s honesty problem: a convention that assigns a meaning to a payload byte must then forbid that byte from the payload — and the forbid is enforced by silence.',
  },

  {
    kind: 'para',
    text: 'The section’s ledger, then: the space bill tied at len + 1 on this board; the length read split one cell against a walk, $O(1)$ against $O(n)$; and the payload restriction — the sentinel cannot hold the byte it uses to mark. Two boards, ten cells each, and three honest differences. What remains is to price the operations that use the boards — the joins, the comparisons, and the plate’s capacity — because the verdicts at the lesson’s end are written in operation costs, not in cell counts.',
  },
]
