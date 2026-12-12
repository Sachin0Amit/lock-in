import type { Block } from '../../../src/data/library/types'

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
    text: 'Boards are stored so that operations can run, and the operation census is where the two dialects finish their pricing. Three operations matter to a railway that keeps its names in cells. **Concatenation** — joining two names end to end, the work order that turns Fagane and Hadshi into one board. **Comparison** — asking whether two boards hold the same string, the ticket-checker’s question. And **capacity** — asking whether a join fits a given plate before a single cell is written, the shop-floor question. Each operation touches the length question within its first breath, which is why the two dialects part ways on all three.',
  },

  {
    kind: 'para',
    text: 'The concatenation witness is pinned on the two shortest names. Fagane, 6 characters, must ride in front of Hadshi, 6 characters, as one joined board. The walk, step by step: the joiner must know both lengths first — 6 and 6; it copies Fagane’s six characters into cells 1 through 6 of the result, skipping Fagane’s own NUL, which must never ride in the middle of a joined string; it copies Hadshi’s six characters into cells 7 through 12, skipping Hadshi’s NUL for the same reason; and it writes one fresh NUL at cell 13 to end the new board. The census: 6 + 6 = 12 characters, and 12 + 1 = 13 cells — the join law $\\mathrm{len}(A) + \\mathrm{len}(B) + 1$, the same len-plus-one arithmetic as a single board, now with two payloads inside it.',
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
    text: 'The hidden line in that census is the first one the joiner executes: the lengths. On sentinel boards the joiner cannot copy six cells and then six cells until it has walked both source boards — six probes on Fagane, six on Hadshi — just to learn where each payload stops. On prefix boards the same knowledge costs two one-cell reads. The copies themselves are honest work under either dialect — 12 character copies plus one NUL write, 13 cell writes on the result board — so the join’s total class is $O(n)$ in the payload either way, because every character must move. The difference is the budget: the prefix joiner knows the whole bill before it writes a single cell, and the next paragraph shows why that knowledge is not a luxury.',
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
    text: 'Here is why the budget matters. The paint shop’s standard plate is cut 16 cells wide, and the board census says a Ghodegoan board occupies 10 of them — 9 characters plus the NUL — leaving 6 spare. The shop’s standing order is to paint every through-board as a join of two stations, and one morning the order reads Ghodegoan + Ghodegoan. The budget check runs first: board A occupies 10 cells, board B occupies 10 cells, and the join needs their sum — 20 slots — on a plate that owns 16. The join is refused before a single cell is written. Even the honest trim does not save it: drop board A’s NUL, which must not ride in the middle, and the join still needs 18 characters plus 1 fresh sentinel — 19 cells — on 16. The refusal is not a failure; it is the fixed-capacity honesty of seat 2.1 riding again, the full coach refusing its 73rd passenger, now priced in characters: a contiguous board owns its cells outright and cannot grow by wishing.',
  },

  {
    kind: 'para',
    text: 'What the refusal buys is the alternative’s fate. A joiner that skips the budget check and writes 19 or 20 cells onto a 16-cell plate does not overflow politely: it writes past the plate’s end into whatever boards sit after it in the store — the over-write, the writing sibling of the section-two over-read, and the reason the unbudgeted join is a classic source of real corruption. The prefix dialect makes the check almost free — one read per source board and the arithmetic is done — which is the safe concat accounting its verdict will claim. The sentinel dialect can make the same check; it simply pays two walks for the knowledge. Either way the discipline is identical, and the algorithm above already has it: budget first, write second, refuse honestly.',
  },

  {
    kind: 'para',
    text: 'The comparison census is next, and it is the most disciplined walk in the lesson. Two boards are equal as strings when their characters agree cell by cell and their lengths agree; the honest equality walk reads both boards together, one pair of cells at a time, and stops at the first disagreement — the **early-exit discipline**: never read what the verdict does not need. The identical-name case is the walk’s worst case: two boards both holding Bhorgiri — 8 characters — agree at every cell, so the walk reads all eight pairs and then both NULs before it may say equal. The typo case exits early: the clerk’s ticket says Bhorgiro — the final i mistyped as an o, an adjacent-key slip — and the walk reads B, h, o, r, g, i, r as seven agreeing pairs, then byte 8, where i meets o: the first difference, and the walk stops at the eighth byte having read nothing further.',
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
    text: 'The prefix board brings one gift to the comparison counter, and it is the same gift as always. Two prefix boards can compare counts before they compare characters: one read each, and if the counts differ the strings differ — no payload walk at all. Two sentinel boards have no such shortcut; the length is the walk’s own discovery, so the comparison must walk until a difference appears or the double-NUL halt reveals that the lengths were equal after all. The discipline generalises beyond strings: early exit is honest laziness, reading exactly what the verdict needs and nothing more — but it only shines when the answer’s evidence is checkable up front, which is the prefix’s whole design stated in one sentence.',
  },

  {
    kind: 'para',
    text: 'The census closes where the chapter began, on the roster. The guard’s ledger prints the 8:05’s fifteen passenger names, and the plate that holds them must be cut for the longest: Indrayani, 9 characters — 10 cells with her sentinel — the roster’s longest name, priced by exactly the law that priced the stations. The runner-up Vaishali rides 9 cells the same way, and every shorter name pays its own len + 1. The platform’s names and the passengers’ names answer to one census: strings as structures means precisely this — the same three questions, where it begins, where it ends, what it may hold, asked and priced on every board the railway owns.',
  },

  {
    kind: 'para',
    text: 'The examination register, finally, has this lesson’s number. String walks are a standing trace family in the GATE CSE Section 4 line: predict what a length walk returns on a given board; compute a byte census (always len + 1); identify the class of a length read — $O(1)$ against $O(n)$, the dialect-identification trap; predict what a sentinel board prints when a payload byte is zero (always the prefix before the first NUL); and price a join against a plate’s capacity (budget, then refuse or write). Every one of those five forms is a pinned witness of this lesson wearing an exam mask — the walk, the census, the class, the trap, the refusal — and the exercises below drill all five.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens — string walks as traces',
    text: 'The trace family in one breath: a length walk returns the characters before the first NUL; a byte census is characters + 1 under either dialect on this board; the length class is $O(n)$ on a sentinel board and $O(1)$ on a prefix board — the single most-tested line in the family; an embedded NUL truncates the print to the prefix before it; and a join must budget $\\mathrm{len}(A) + \\mathrm{len}(B) + 1$ cells before it writes. These are exam-style forms in the register’s standing families, not past-paper questions — this book does not fabricate attributions.',
  },

  { kind: 'heading', text: 'The two verdicts' },

  {
    kind: 'para',
    text: 'The prefix’s verdict first. It wins the length read — one cell, $O(1)$, whatever the name — and it wins the accounting: any joiner can budget its writes from two one-cell reads, which is the safe concat pricing the capacity law demanded. Its price is the byte it pays per string: on this board exactly one, the same single cell the sentinel pays, so the census tied; but the tie is this board’s courtesy. A count byte that must count past a byte’s ceiling — a freight manifest, a route log, any real system’s strings — forces the prefix to widen its count cell and pay more housekeeping bytes, while the sentinel’s marker stays one cell whatever the name. The prefix’s honesty is a subscription: instant answers, paid for in housekeeping cells for as long as the strings live.',
  },

  {
    kind: 'para',
    text: 'The sentinel’s verdict is the mirror. On an ASCII board — where the payload is letters and never a zero byte — its entire overhead is the one marker cell, whatever the length: that is the byte it saves against a widened prefix, and the simplicity is real, the walk-test-stop machinery being the simplest in this book. Its costs are the three this lesson has walked in full: every length question is an $O(n)$ walk across the very characters being counted; a board whose writer forgot the marker is an over-read waiting for a reader; and the payload may never hold the NUL the dialect uses to end — the Amba NUL vane witness, the silent truncation, the restriction that pushes binary data into counted arrangements. One byte, three prices. The trade-off table says the rest.',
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
    text: 'A boundary the book keeps honestly: the language libraries own their own strings, and this lesson has priced the structures beneath them. The C Programming volume on this shelf owns the standard string interface in full — the walking functions, the copying discipline, the production dangers; when that book teaches strlen it teaches the call and its craft, and this book has already taught the walk beneath it. The Java volume owns its string objects — a counted, immutable design that descends plainly from the prefix side of this lesson, its length carried rather than walked. Both lineages run the modern world: C’s sentinel still carries the systems software underneath nearly everything, and the counted dialects carry most of the runtimes built on top. This book’s claim is narrower and earlier: whoever writes those libraries writes them on a board, and the board must answer the length question one way or the other.',
  },

  {
    kind: 'para',
    text: 'So the lesson closes its census. Chapter 2 opened with the contiguous contract — cells owned outright, the berth arithmetic, the 67-shift insert trap — and walked through the grid’s address arithmetic to arrive here: boards of one-byte cells that must decide, as their one structural act, where their payload ends. The two answers were priced on real pins: the name census 8, 8, 7, 7, 7, 6, 9, 6 characters; the byte census 9, 9, 8, 8, 8, 7, 10, 7 cells; the nine-probe length walk against the one-cell read; the Amba NUL vane truncation; the 12-character, 13-cell join; the 16-slot plate refusing its 20-slot morning order. The next stop is the unit review, which recites all three seats on one map — and beyond it, chapter 3’s linked lists, where the fixed-capacity honesty this lesson kept meeting is finally answered.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The doorstep: coupling',
    text: 'Every refusal this lesson priced — the 20-slot join turned away from a 16-slot plate, the name that cannot ride without its marker — is the fixed-capacity honesty of the array contract, kept honestly. Chapter 3’s linked lists are the named answer: cells coupled by pointers, growing one coupling at a time, never shifting a full house and never refusing a join for lack of a cell. The price there is the opposite one — the walk returns, because coupled cells cannot be addressed by arithmetic. The valley line runs on.',
  },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'The name board is loaded for Ekveera — 7 characters — under the sentinel convention. How many byte cells does the board occupy, and why?',
      options: [
        '7 cells — the characters only; the end needs no cell of its own',
        '9 cells — the seven characters plus a prefix cell and a sentinel cell, belt and braces',
        '16 cells — every name board rides the standard plate width whatever the name',
        '6 cells — the sentinel replaces the final character, so one character is lost to the marker',
        '8 cells — the seven characters plus the one NUL marker cell: the census law, len + 1',
      ],
      answer: 4,
      explain: 'The sentinel convention always rides one housekeeping cell after the payload — 7 + 1 = 8 — so option (e) is right, and it is the pinned census itself: Ekveera occupies 8 cells. (a) forgets the marker: the NUL is a real byte cell, not a concept, and without it no reader could find the end. (b) double-pays: a board chooses ONE dialect — one marker or one count cell, never both — and the census law is len + 1 either way, here 8. (c) confuses the board with the plate: 16 is a capacity, a plate width, while the census counts what rides, and a 7-character name rides 8 cells on any plate. (d) inverts the arithmetic: the marker rides AFTER the last character, so nothing is replaced — the name keeps all seven letters and pays the eighth cell besides.',
    },
    {
      q: 'Two boards both hold Ghodegoan — 9 characters — one null-terminated, one length-prefixed with a 1-byte count. What does each board charge for the question "how long?"',
      options: [
        'Both answer in one read — every board stores its length somewhere',
        'The sentinel board answers in one read of its last cell; the prefix board walks its nine characters',
        'The sentinel board walks its nine character cells to the NUL — $O(n)$; the prefix board reads its count cell once — $O(1)$',
        'Both must walk all nine cells: a length can never be known without reading every character',
        'The sentinel board computes the length by address arithmetic from the base; the prefix board walks to the NUL',
      ],
      answer: 2,
      explain: 'Option (c) is the pinned length census: the sentinel board stores no number, so its length is found by walking — nine probes, one per character, the class $O(n)$ — while the prefix board’s count cell is read once, $O(1)$. (a) is the dialect-blind trap: the sentinel board stores no length anywhere; its only end-evidence is the marker cell, which must be reached. (b) swaps the dialects — the classic exam inversion, and reading the last cell would not help anyway, since a sentinel board’s last cell is by definition the NUL, not a count. (d) overclaims for walking: the prefix board proves a length CAN be known from one cell. (e) misuses the arithmetic — address arithmetic computes the address of cell $i$, but nothing on a sentinel board says which cell is the last, so no arithmetic can compute a length; and the second half swaps the dialects again.',
    },
    {
      q: 'A board is loaded with the cells A, m, b, a, NUL, v, a, n, e — the terminus name Ambavane with its fifth byte corrupted to zero. What does a sentinel length walk report?',
      options: [
        '4 — the walk halts at the NUL in cell 5, so the string reads Amba while the board holds 9 cells: the census is silently wrong',
        '9 — the walk reads every cell on the board, so an embedded NUL cannot hide anything',
        '8 — the walk knows the true name is Ambavane and repairs the count',
        '5 — the NUL’s own cell is counted as a character',
        '4 — but only because the board was painted short; a full-size board would report 9',
      ],
      answer: 0,
      explain: 'Option (a) is the pinned truncation witness: the walk reads A, m, b, a — four probes — then cell 5 tests as NUL and the walk halts, reporting Amba at 4 characters while 9 cells ride and the true name is 8. (b) is the overclaim: a sentinel walk stops at the FIRST NUL by definition — the cells after the marker are unreachable through the convention. (c) invents a repair no walk performs; the structure has no oracle of intent, and the true name Ambavane is precisely what the board fails to say. (d) double-counts: the NUL ends the string and is never counted as a character — the return is the cells before the marker. (e) has the right number with the wrong reason, the exam’s favourite distractor: the board is not short — it holds all 9 cells — and the truncation is the embedded NUL’s doing; a longer plate would change nothing.',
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
      explain: 'Option (b) is the pinned concatenation census: 6 + 6 = 12 characters, and the join needs one fresh NUL at cell 13 — 13 cells, the law $\\mathrm{len}(A) + \\mathrm{len}(B) + 1$. (a) forgets the housekeeping cell: a join with no end-marker is the non-terminated board of section two, an over-read waiting for a reader. (c) copies the source sentinels — but a NUL in the middle would truncate the join to Fagane, so both source markers are skipped and exactly one fresh one rides. (d) invents a separator: concatenation joins end to end, and no dialect inserts anything between the payloads. (e) gets the numbers right and the condition wrong — a sentinel board joins perfectly well; the cost is two length walks first, not an impossibility, and the 13-cell census holds under either dialect.',
    },
    {
      q: 'A paint-shop plate owns 16 cells and holds one Ghodegoan board — 9 characters plus its NUL, 10 cells occupied. The morning order is Ghodegoan + Ghodegoan. What does the join need, and what does the plate say?',
      options: [
        'The join needs 18 cells — 9 characters plus 9 — and 18 overflows the plate',
        'The join needs 20 cells — two boards at 10 each — and the plate absorbs it, because its 6 spare cells are enough',
        'The join needs 20 cells — two boards at 10 each — and 16 cannot hold 20: the join is refused before a single cell is written',
        'The join needs 10 cells — the second board overwrites the first, because the plate is already full at 10',
        'The join needs 13 cells, exactly like Fagane + Hadshi — every two-board join costs the same',
      ],
      answer: 2,
      explain: 'Option (c) is the pinned capacity law: each Ghodegoan board occupies 10 cells — 9 characters plus the NUL — so the join’s demand is 10 + 10 = 20 on a plate that owns 16, and the honest joiner refuses before writing. (a) forgets the sentinels: the demand counts the boards’ own cells, and even the trimmed result — 18 characters plus 1 fresh NUL = 19 cells — overflows. (b) has the demand right and the verdict upside down: 20 does not fit in 16, and 6 spare cells are not a doubling of anything. (d) describes corruption, not concatenation: overwriting is the over-write hazard, and the plate is not full — 10 of 16 cells are occupied. (e) imports the wrong census: Fagane + Hadshi needed 13 because those names are 6 characters each; a join’s bill is always $\\mathrm{len}(A) + \\mathrm{len}(B) + 1$, and Ghodegoan + Ghodegoan bills 20.',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'Run the name census on three stations: Ambavane, Ekveera and Hadshi. Give each name’s character count and its cell count under the sentinel convention, and state the law that connects them.',
        solution: [
          'Take the three names and count characters by hand, the painter’s thumb along the work order: Ambavane has 8, Ekveera has 7, Hadshi has 6 — three pinned rows of the station census.',
          'So, the sentinel convention rides one NUL marker cell after each payload: each board occupies its payload plus one housekeeping cell.',
          'Now, add the marker: Ambavane 8 + 1 = 9 cells, Ekveera 7 + 1 = 8 cells, Hadshi 6 + 1 = 7 cells — the census’s own figures.',
          'Check the law on all three rows: cells = len + 1 everywhere, whatever the length — the engine-verified byte census reads 9, 8 and 7 on these names.',
          'Hence the census law $\\mathrm{cells} = \\mathrm{len} + 1$: one housekeeping cell per string, always — the sentinel always rides.',
        ],
        answer: 'Ambavane 8 characters → 9 cells; Ekveera 7 → 8; Hadshi 6 → 7 — the law: cells = len + 1.',
      },
      {
        q: 'Paint the length-prefixed Hadshi board cell by cell: which cell holds the count, how many cells does the board occupy, and what does the question "how long?" cost on this board against its sentinel twin?',
        solution: [
          'Take Hadshi — 6 characters — and the prefix convention: cell 1 holds the count, and the payload follows in the cells after it.',
          'So, the board reads: cell 1 the count 6, then cells 2 through 7 carrying H, a, d, s, h, i — seven cells in all.',
          'Now, check the census: 1 count cell + 6 characters = 7 cells — the same len + 1 the sentinel board pays, so the space bill ties on this name.',
          'Check the length read: the prefix answers how-long with one read of cell 1 — $O(1)$ — while the sentinel twin must walk all six characters to its NUL — $O(n)$, six probes.',
          'Hence the prefixed Hadshi board occupies 7 cells and answers the length question in one read; its sentinel twin occupies the same 7 cells and pays a six-probe walk for the same answer.',
        ],
        answer: 'Cell 1 holds the count 6; the board occupies 7 cells; the length read costs one cell — $O(1)$ — against the sentinel twin’s six-probe walk.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Walk the length census on Ghodegoan in full: name every probe the sentinel walk pays, the halting read, and the class of the walk; then state what the same question costs on a prefix board.',
        solution: [
          'Take the Ghodegoan board as loaded: cells 1 through 9 carry G, h, o, d, e, g, o, a, n, and cell 10 carries the NUL — ten cells for a 9-character name.',
          'So, the walk opens at cell 1 and reads probe by probe: G, h, o, d, e, g, o, a, n — nine probes, one per character, every verdict the same: not the end, walk on.',
          'Now, the halting read: the walk’s next cell, cell 10, tests as NUL — the walk stops, and the return is the characters counted: 9.',
          'Check the class: the walk paid one probe per character — nine on a nine-character name — so the cost grows with the answer itself: $O(n)$.',
          'Hence the prefix board answers the identical question with one read of its count cell — $O(1)$ — the pinned contrast of the length census.',
        ],
        answer: 'Nine probes — cells 1 through 9 — then the NUL at cell 10 halts the walk: return 9, class $O(n)$; the prefix board pays one read, $O(1)$.',
      },
      {
        q: 'Walk the concatenation witness in full: the guard joins Fagane and Hadshi onto one sentinel board. Give the lengths the joiner must learn first, every cell written, both cells skipped, and the join’s census.',
        solution: [
          'Take the two source boards: Fagane occupies 7 cells — 6 characters plus its NUL — and Hadshi occupies 7 cells the same way.',
          'So, the joiner learns both lengths first: on sentinel boards that is two walks, six probes each — the length walk of section two, run twice.',
          'Now, the copies: Fagane’s six characters ride into cells 1 through 6 of the result, and Fagane’s own NUL is skipped, because a marker in the middle would truncate the join at 6; Hadshi’s six characters ride into cells 7 through 12, its NUL skipped for the same reason.',
          'Check the close: one fresh NUL is written at cell 13 to end the new board — the join’s own marker, the only housekeeping cell that rides.',
          'Hence the census: 6 + 6 = 12 characters, and 12 + 1 = 13 cells — the pinned join law $\\mathrm{len}(A) + \\mathrm{len}(B) + 1$, drawn cell by cell in the figure.',
        ],
        answer: '12 characters, 13 cells: both payloads in order, both source NULs skipped, one fresh NUL at cell 13.',
        figures: [
          { caption: 'The concatenation walk: Fagane and Hadshi copied cell by cell onto one board — 12 characters plus the fresh NUL at cell 13, both source sentinels skipped.', svg: ds23ConcatWalkSvg() },
        ],
      },
      {
        q: 'Walk the comparison census: the ticket says Bhorgiro where the board says Bhorgiri. Walk both boards together to the verdict, then state what the identical-name case costs and what a prefix pair could have checked first.',
        solution: [
          'Take both boards: Bhorgiri — 8 characters, 9 cells with its NUL — against the clerk’s typo Bhorgiro, the final i mistyped as an o.',
          'So, the equality walk reads both boards together: bytes 1 through 7 agree — B, h, o, r, g, i, r — seven agreeing pairs, seven verdicts of walk on.',
          'Now, byte 8: board 1 reads i, board 2 reads o — the first difference, and the walk stops at the eighth byte, having read nothing further: the early-exit discipline.',
          'Check the identical-name case: two boards both holding Bhorgiri agree at every cell, so the walk reads all 8 character pairs and both NULs before it may say equal — the comparison’s worst case, $O(n)$.',
          'Hence a prefix pair could have compared counts first — one read each — and any count mismatch would end the comparison without a payload walk; the sentinel pair has no such shortcut.',
        ],
        answer: 'The walk stops at the eighth byte — i against o — after seven agreeing pairs; the identical-name case reads all 8 characters plus both NULs; a prefix pair checks counts first.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Run the capacity law end to end: a 16-cell plate holds one Ghodegoan board, and the morning order is Ghodegoan + Ghodegoan. Price the demand two ways — the board census and the honest trim — and state the plate’s verdict and the discipline it demands.',
        solution: [
          'Take the plate: 16 cells owned, 10 occupied — Ghodegoan’s 9 characters plus its NUL — leaving 6 spare.',
          'So, the demand by the board census: each Ghodegoan board occupies 10 cells, so the join of two such boards needs 10 + 10 = 20 slots — and 20 overflows the plate’s 16.',
          'Now, the honest trim: the joiner drops board A’s NUL, which must not ride mid-string, so the trimmed result is 18 characters plus one fresh NUL — 19 cells — and 19 still overflows 16.',
          'Check the verdict: the plate refuses the join before a single cell is written — the fixed-capacity honesty of seat 2.1, the 73rd-passenger refusal priced in characters, drawn on the plate below.',
          'Hence the discipline: budget before writing — $\\mathrm{len}(A) + \\mathrm{len}(B) + 1$ cells must fit before the first copy — and a joiner that skips the check writes past the plate’s end: the over-write, the over-read’s sibling.',
        ],
        answer: 'The demand is 20 slots by the board census, 19 cells after the honest trim; the 16-cell plate refuses both — budget before writing.',
        figures: [
          { caption: 'The capacity plate: Ghodegoan aboard at 10 of 16 cells, and the 20-slot join demand — 10 + 10 — that the plate must refuse before a single cell is written.', svg: ds23CapacityPlateSvg() },
        ],
      },
      {
        q: 'The railway decides to store paint-mixing records on the same boards — machine data whose bytes include zeros by design. Which dialect must it abandon, and why? Price the choice on the lesson’s witnesses.',
        solution: [
          'Take the payload honestly: paint-mix records are binary — zero bytes appear as data, not as end-markers, and no convention can forbid a record its own zeros.',
          'So, the sentinel dialect is ruled out by its own law: the first NUL in the payload ends the string — the Amba NUL vane witness at scale, every record silently truncated at its first zero byte.',
          'Now, the counted dialect holds: a prefix board’s count says where the payload ends, so a zero byte inside it is just a byte — the length report stays honest and the record rides whole.',
          'Check the price: the prefix pays its byte per string and widens when records outgrow a single count byte — the subscription the verdict named — and it buys the $O(1)$ length read besides.',
          'Hence the railway abandons the sentinel for binary cargo and pays the prefix’s byte: the embedded-NUL restriction is the deciding pin, and the trade-off table’s third row is the whole argument.',
        ],
        answer: 'Abandon the sentinel: it cannot hold a NUL in the payload; the counted boards carry the zeros and keep the length honest, at their byte-per-string price.',
      },
    ] },
  ] },
]
