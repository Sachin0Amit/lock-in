import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE FEE-SUM LOOP TABLE: the accumulator traced    */
/* pass by pass (0 → 2,400 → 4,200 → 6,200 → 8,000 → 10,400).        */
/* ------------------------------------------------------------------ */

function jav22TraceSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 328" role="img" aria-label="The fee-sum loop traced pass by pass. A start plate shows total at 0 before pass 1. Five columns follow, one per pass: pass 1 Asha adds 2,400, total 2,400; pass 2 Bala adds 1,800, total 4,200; pass 3 Chetan adds 2,000, total 6,200; pass 4 Divya adds 1,800, total 8,000; pass 5 Esha adds 2,400, total 10,400 — the last box highlighted in green. The invariant: after pass k, total holds the sum of the first k fees.">`)
  parts.push(`<defs><marker id="jav22feGrey" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker><marker id="jav22feGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="440" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the fee-sum loop — one accumulator, five passes, five additions</text>`)
  parts.push(`<rect x="24" y="56" width="88" height="96" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="68" y="86" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">total</text>`)
  parts.push(`<text x="68" y="112" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e293b">0</text>`)
  parts.push(`<text x="68" y="136" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the start</text>`)
  parts.push(`<line x1="112" y1="104" x2="126" y2="104" stroke="#64748b" stroke-width="2" marker-end="url(#jav22feGrey)"/>`)
  const passes: { x: number; n: string; m: string; fee: string; tot: string }[] = [
    { x: 128, n: 'pass 1', m: 'Asha', fee: '+ 2,400', tot: '2,400' },
    { x: 272, n: 'pass 2', m: 'Bala', fee: '+ 1,800', tot: '4,200' },
    { x: 416, n: 'pass 3', m: 'Chetan', fee: '+ 2,000', tot: '6,200' },
    { x: 560, n: 'pass 4', m: 'Divya', fee: '+ 1,800', tot: '8,000' },
    { x: 704, n: 'pass 5', m: 'Esha', fee: '+ 2,400', tot: '10,400' },
  ]
  for (let i = 0; i < passes.length; i++) {
    const p = passes[i]
    const cx = p.x + 66
    parts.push(`<text x="${cx}" y="62" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${p.n}</text>`)
    parts.push(`<text x="${cx}" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#1e293b">${p.m}</text>`)
    parts.push(`<rect x="${p.x}" y="88" width="132" height="28" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="107" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${p.fee}</text>`)
    parts.push(`<line x1="${cx}" y1="116" x2="${cx}" y2="132" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav22feGrey)"/>`)
    const last = i === passes.length - 1
    parts.push(`<rect x="${p.x}" y="136" width="132" height="44" rx="6" fill="${last ? '#059669' : '#1e293b'}"/>`)
    parts.push(`<text x="${cx}" y="155" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">total after</text>`)
    parts.push(`<text x="${cx}" y="172" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#ffffff">${p.tot}</text>`)
    if (i < passes.length - 1) {
      parts.push(`<line x1="${p.x + 132}" y1="158" x2="${p.x + 143}" y2="158" stroke="#059669" stroke-width="2" marker-end="url(#jav22feGreen)"/>`)
    }
  }
  parts.push(`<text x="440" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">the invariant — after pass k, total holds the sum of the first k fees</text>`)
  parts.push(`<text x="440" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400</text>`)
  parts.push(`<text x="440" y="290" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">five passes, five additions, one variable — the loop leaves when the roster is exhausted</text>`)
  parts.push(`<text x="440" y="312" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the printed line: 10,400 — the fee ledger summed</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE SHORT-CIRCUIT GATE: the && as a gate that   */
/* closes early; the right side runs only when the left is true.      */
/* ------------------------------------------------------------------ */

function jav22GateSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 330" role="img" aria-label="The and-gate on the guides census. Every member enters on a track from the left. Gate 1 asks tier equals G: Bala, Chetan and Divya fall here — their km test never runs. Gate 2 asks km greater than 350: Esha passed gate 1 but falls here, because 301 is not above 350. Only Asha passes both gates — 412 km — so the whole condition is true for exactly one member, and the right-hand test ran exactly twice.">`)
  parts.push(`<defs><marker id="jav22gaAmber" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#d97706"/></marker><marker id="jav22gaGreen" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker></defs>`)
  parts.push(`<text x="430" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the &amp;&amp; gate — the right-hand side runs only when the left is true</text>`)
  parts.push(`<line x1="90" y1="120" x2="688" y2="120" stroke="#94a3b8" stroke-width="2" marker-end="url(#jav22gaGreen)"/>`)
  parts.push(`<text x="90" y="104" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">each member enters</text>`)
  parts.push(`<text x="395" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">true — continue</text>`)
  parts.push(`<text x="648" y="106" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">true</text>`)
  parts.push(`<rect x="250" y="86" width="16" height="68" fill="#2563eb"/>`)
  parts.push(`<text x="258" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#2563eb">gate 1 — tier == 'G' ?</text>`)
  parts.push(`<rect x="520" y="86" width="16" height="68" fill="#2563eb"/>`)
  parts.push(`<text x="528" y="72" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#2563eb">gate 2 — km &gt; 350 ?</text>`)
  parts.push(`<rect x="694" y="94" width="150" height="52" rx="8" fill="#059669"/>`)
  parts.push(`<text x="769" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">the whole &amp;&amp; is true</text>`)
  parts.push(`<text x="769" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="700" fill="#ffffff">Asha · 412 km</text>`)
  parts.push(`<line x1="258" y1="154" x2="258" y2="196" stroke="#d97706" stroke-width="2" marker-end="url(#jav22gaAmber)"/>`)
  parts.push(`<text x="272" y="180" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">false</text>`)
  parts.push(`<line x1="528" y1="154" x2="528" y2="196" stroke="#d97706" stroke-width="2" marker-end="url(#jav22gaAmber)"/>`)
  parts.push(`<text x="542" y="180" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">false</text>`)
  parts.push(`<text x="258" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">fell at gate 1 — the whole is false</text>`)
  parts.push(`<text x="258" y="236" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">Bala (T) · Chetan (M) · Divya (T)</text>`)
  parts.push(`<text x="258" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the km test never runs for these three</text>`)
  parts.push(`<text x="528" y="216" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#d97706">passed gate 1, fell at gate 2</text>`)
  parts.push(`<text x="528" y="236" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">Esha (G) · 301 km</text>`)
  parts.push(`<text x="528" y="256" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the km test did run — 301 is not above 350</text>`)
  parts.push(`<text x="430" y="292" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">the census: the right-hand side runs exactly twice — Asha and Esha; the whole is true exactly once — Asha</text>`)
  parts.push(`<text x="430" y="314" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">short-circuit honesty — &amp;&amp; stops at the first false; || stops at the first true</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE NESTED-LOOP GRID: 5 rows × 3 columns = 15    */
/* cells walked row-major.                                             */
/* ------------------------------------------------------------------ */

function jav22GridSvg(): string {
  const parts: string[] = []
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 424" role="img" aria-label="The nested pair walk as a grid: 5 member rows by 3 trail columns, 15 cells numbered in the order the nested loops print them — row-major. The highlighted cell is Bala times Rajgad, the 6th line: Asha’s 3 lines finish first, then Rajgad is Bala’s third trail, 3 plus 3 equals 6.">`)
  parts.push(`<text x="390" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the nested walk — 5 members × 3 trails = 15 lines, row-major</text>`)
  const members = ['Asha', 'Bala', 'Chetan', 'Divya', 'Esha']
  const trails = ['Kalsubai', 'Harishchandragad', 'Rajgad']
  const colX = [120, 328, 536]
  const rowY = [62, 114, 166, 218, 270]
  for (let c = 0; c < 3; c++) {
    parts.push(`<text x="${colX[c] + 100}" y="48" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">${trails[c]}</text>`)
  }
  for (let r = 0; r < 5; r++) {
    parts.push(`<text x="68" y="${rowY[r] + 27}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">${members[r]}</text>`)
    for (let c = 0; c < 3; c++) {
      const n = 3 * r + c + 1
      const hot = r === 1 && c === 2
      if (hot) {
        parts.push(`<rect x="${colX[c]}" y="${rowY[r]}" width="200" height="44" rx="6" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-width="2"/>`)
      } else {
        parts.push(`<rect x="${colX[c]}" y="${rowY[r]}" width="200" height="44" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`)
      }
      parts.push(`<text x="${colX[c] + 100}" y="${rowY[r] + 19}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="${hot ? '#1e293b' : '#2563eb'}">${n}</text>`)
      parts.push(`<text x="${colX[c] + 100}" y="${rowY[r] + 37}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${members[r]} × ${trails[c]}</text>`)
    }
  }
  parts.push(`<text x="390" y="346" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#334155">the outer loop fixes the member (the row), the inner loop walks its 3 trails</text>`)
  parts.push(`<text x="390" y="368" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b">5 rows × 3 columns = 15 lines — the inner body runs 15 times</text>`)
  parts.push(`<text x="390" y="390" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the highlighted cell is line 6 — Asha’s 3 lines finish first, then Rajgad is Bala’s 3rd: 3 + 3 = 6</text>`)
  parts.push(`<text x="390" y="412" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the 2D census preview — lesson 2.4 walks the trips matrix exactly this way</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks22c: Block[] = [
  {
    kind: 'heading',
    text: 'The worked spine: the census end to end',
  },
  {
    kind: 'para',
    text: 'A census counted in pieces still has to run as one program, and this section runs the club’s whole spine end to end: the fee ledger traced variable by variable, the city census that puts a selection inside a loop, and the pair walk that nests two loops into fifteen printed lines. Each walk is small, but each is the full grammar of the lesson in motion — a loop carrying a condition, a selection inside a repetition, a repetition inside a repetition. The chapter’s standing rule applies with full force here: every number below is pinned, and every count can be checked by adding the arms.',
  },
  {
    kind: 'figure',
    caption: 'The fee-sum loop traced pass by pass. The accumulator total starts at 0 before the first pass; each pass reads one fee — 2,400 · 1,800 · 2,000 · 1,800 · 2,400 — and the running total climbs 2,400 → 4,200 → 6,200 → 8,000 → 10,400, the final box highlighted. The invariant holds at every pass boundary: after pass k, total carries the sum of the first k fees.',
    svg: jav22TraceSvg(),
  },
  {
    kind: 'para',
    text: 'The trace deserves one more reading, because it is the same walk in three costumes. The for-each version of the opening — traced in Illustration 1 — states the pattern once and lets the loop manage the walking. The while version of the loop census manages the index by hand across three separate places. The for version gathers the same three jobs into one header. All three reach the identical 10,400 through the identical five additions, because the accumulator’s invariant belongs to the walk, not to the costume: after pass k, total holds the sum of the first k fees. When an exam hands you a loop in any of the three dresses, the loop table — one row per pass, total before and after — is the trace that answers it.',
  },
  {
    kind: 'para',
    text: 'The city census is the spine’s next vertebra, and it is the shape that runs every honest count in the book: a selection inside an iteration. For each member, ask which city, and add one to that city’s counter. The condition carries the lesson’s bridge law — cities are strings, so the test is equals, never == — and the chain carries the else-if law: exactly one arm per member. Walk it and count: Asha is Pune and Chetan is Pune — two; Divya is Delhi and Esha is Delhi — two; Bala is Nashik — one. The three counters sum to five, the roster’s size, which is the checkable law of any census.',
  },
  {
    kind: 'algorithm',
    title: 'the city census — selection inside iteration',
    lines: [
      { code: 'int pune = 0, delhi = 0, nashik = 0;', note: 'three counting accumulators — the census in three variables' },
      { code: 'for (int i = 0; i < 5; i++) {', note: 'the counted walk over the roster — five passes, one per member' },
      { code: '    if (city[i].equals("Pune")) { pune++; }', note: 'the honest string test — equals, never == (the 2.1 bridge)' },
      { code: '    else if (city[i].equals("Delhi")) { delhi++; }', note: 'the chain — reached only when the first test failed' },
      { code: '    else { nashik++; }', note: 'the honest remainder — Bala alone' },
      { code: '}', note: 'the loop leaves: pune 2 · delhi 2 · nashik 1' },
    ],
    note: 'the census: Pune 2 (Asha, Chetan) · Delhi 2 (Divya, Esha) · Nashik 1 (Bala) — 2 + 2 + 1 = 5',
  },
  {
    kind: 'table',
    caption: 'the city census — the program’s output, filed by the roster keeper',
    head: ['City', 'Members', 'Count'],
    rows: [
      ['Pune', 'Asha, Chetan', '2'],
      ['Delhi', 'Divya, Esha', '2'],
      ['Nashik', 'Bala', '1'],
    ],
  },
  {
    kind: 'para',
    text: 'The pair walk nests one loop inside another, and the census it produces is the chapter’s bridge to two dimensions. The club plans a season survey: every member rates every trail, so the program must print every member–trail pair. The outer loop fixes the member; the inner loop walks all three trails; the body prints one pair. The order is row-major — the inner loop runs to completion for each outer pass — and the count is the multiplication the census loves: 5 members × 3 trails = 15 pairs, 15 lines, the inner body running 15 times while the outer runs 5. Lesson 2.4 walks the trips matrix — three trails by two years, the 23-trip census of chapter 1 — in exactly this shape; here the walk is earned on names first.',
  },
  {
    kind: 'algorithm',
    title: 'the pair walk — two loops nested, fifteen lines',
    lines: [
      { code: 'String[] name = {"Asha", "Bala", "Chetan", "Divya", "Esha"};', note: 'the member column' },
      { code: 'String[] trail = {"Kalsubai", "Harishchandragad", "Rajgad"};', note: 'the trail column — the club’s three, carried from chapter 1' },
      { code: 'for (int m = 0; m < 5; m++) {', note: 'the outer loop picks the member — the row' },
      { code: '    for (int t = 0; t < 3; t++) {', note: 'the inner loop walks the trails — the columns' },
      { code: '        System.out.println(name[m] + " - " + trail[t]);', note: 'one pair per line — 15 lines in all' },
      { code: '    }', note: 'the inner loop closes — the outer advances' },
      { code: '}', note: '5 × 3 = 15 — the 2D census that lesson 2.4 walks on the trips matrix' },
    ],
    note: 'the inner loop runs to completion for EACH outer pass — 3 lines per member, row-major, the order the grid numbers show',
  },
  {
    kind: 'table',
    caption: 'the pair walk’s output — all 15 lines, row-major',
    head: ['Line', 'Pair', 'Line', 'Pair'],
    rows: [
      ['1', 'Asha — Kalsubai', '9', 'Chetan — Rajgad'],
      ['2', 'Asha — Harishchandragad', '10', 'Divya — Kalsubai'],
      ['3', 'Asha — Rajgad', '11', 'Divya — Harishchandragad'],
      ['4', 'Bala — Kalsubai', '12', 'Divya — Rajgad'],
      ['5', 'Bala — Harishchandragad', '13', 'Esha — Kalsubai'],
      ['6', 'Bala — Rajgad', '14', 'Esha — Harishchandragad'],
      ['7', 'Chetan — Kalsubai', '15', 'Esha — Rajgad'],
      ['8', 'Chetan — Harishchandragad', '—', '—'],
    ],
  },
  {
    kind: 'para',
    text: 'Every census must price its traps, and the loop census owns two that the exams never tire of. The first is the off-by-one: a 5-slot ledger offers exactly the indices 0 through 4, and a loop that lets the index reach 5 reads one slot past the end. Java does not guess at the sixth fee — it throws ArrayIndexOutOfBoundsException, the run-time honesty that polices the index law, and lesson 2.1’s two-worlds lecture is worth one more recitation here: the array knows its own length, and the honest loop asks it. The second trap is quieter: a semicolon placed immediately after a for header gives the loop an empty body — the header runs its full count doing nothing, and the intended body executes exactly once, after the loop is over. The compiler accepts both traps; only the reading catches them.',
  },
  {
    kind: 'algorithm',
    title: 'the off-by-one, priced — one character of difference',
    lines: [
      { code: 'int total = 0;', note: 'the accumulator, honest as ever' },
      { code: 'for (int i = 0; i <= 5; i++) {', note: 'THE TRAP: i <= 5 on a 5-slot ledger — the index runs one too far' },
      { code: '    total = total + fees[i];', note: 'passes 0 to 4 are honest — 10,400 is already reached; pass 5 reads fees[5]' },
      { code: '}', note: 'fees[5] throws ArrayIndexOutOfBoundsException — after the sum was already correct' },
    ],
    note: 'the fix is one character: i < 5 — or better, i < fees.length, the form lesson 2.4 owns',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The trap census: how to catch an off-by-one before the machine does',
    text: 'Walk the boundary by hand before you run the loop: what is the first index, what is the last index the test admits, and does the array offer that last one? On five slots, i < 5 admits 0 through 4 — honest; i <= 5 admits 0 through 5 — one too many, and the crash comes after the sum is already correct, which is the trap’s cruelty. The semicolon trap yields to the same discipline: read the for header aloud and ask what its body is — if the answer is "the empty statement", the brace you meant to open is being eaten by a semicolon. Both traps are invisible to the compiler and obvious on paper, which is why the exam boards love them.',
  },
  {
    kind: 'para',
    text: 'The spine closes, and the club’s ledger can now do everything the season asked: it decides who guides (the switch), who trains (the ternary), who leads (the short-circuit), and it sums the fees (the loop, traced), counts the cities (the census), and prints the survey pairs (the nest). Lesson 2.3 takes the machine’s favourite material in hand: strings — the immutability law, equals against ==, the literal pool, substring and indexOf, and the builder that spares the loop its discarded temporaries. The door is already visible from here: every loop this lesson printed used string concatenation inside a println, and lesson 2.3 will show exactly what that line costs and how the builder makes the pair walk honest.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The AP and OCA lens, recited for this seat',
    text: 'AP Computer Science A rides this seat as Unit 3 — Boolean expressions and if statements — and Unit 4 — iteration: the if/else chains, the compound conditions with their short-circuit, the while and for traces, and the 2D array walks that Unit 4 hands to this chapter’s lesson 2.4. The OCA register’s predict-the-output set lives on three constructions from this lesson: the loop with the off-by-one boundary, the switch with a missing break, and the compound condition whose right-hand side never runs. The standing craft for all three: draw the loop table, one row per pass, total before and after; list the case arms in order and mark which breaks exist; evaluate the left side, then ask whether the right side even runs. The census took the trouble to pin every one of those numbers; the exam simply asks you to walk them.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The clerk walks the threshold test if (age >= 30) over the roster ages 34 · 28 · 41 · 25 · 31. Which members does the if arm count, and how many are they?',
        options: [
          'Asha (34), Chetan (41) and Esha (31) — 3 of 5.',
          'Asha (34) and Chetan (41) — 2 of 5, because the test reads age > 30 strictly and Esha’s 31 misses it.',
          'All five — every member is 25 or older, so every test is true.',
          'Chetan alone — 1 of 5, because only he is past 40.',
          'Bala (28) and Divya (25) — 2 of 5, because these are the members the condition claims.',
        ],
        answer: 0,
        explain: 'Option 0 is the pinned census: >= includes the boundary, so 34, 41 and 31 all pass and the if arm counts exactly 3 of 5. Option 1 misreads the operator — the test is >=, not >, so Esha’s 31 is included, not excluded. Option 2 changes the threshold: being 25 or older is not being 30 or older; Bala and Divya fail the actual test. Option 3 swaps in a different census — past 40 is the veteran band of the else-if ladder, not this condition, and Asha and Esha pass the threshold too. Option 4 counts the complement: Bala and Divya are the members the test rejects — the else arm’s population, not the if arm’s.',
      },
      {
        q: 'Bala’s km is 265. What does the line String status = (km >= 300) ? "fit" : "training"; place in status, and why?',
        options: [
          'It places "fit", because the ternary tests km > 0 and every walker is above 0.',
          'It places "training", because 265 >= 300 is false, and a false condition yields the ternary’s second arm.',
          'It places "fit", because the ternary rounds 265 up to 300 before comparing.',
          'It places neither — a ternary is a statement here, not an expression, so it cannot assign a value.',
          'The line does not compile, because a ternary must sit inside an else-if chain.',
        ],
        answer: 1,
        explain: 'Option 1 is the pinned pair: 265 fails the test and the false arm "training" becomes the value — Bala is the pinned training member. Option 0 invents a different condition: the test is km >= 300, and only that test decides. Option 2 invents rounding: comparisons never round, and 265 stays 35 short of the line. Option 3 confuses the forms: the ternary is the fifth selection form precisely because it IS an expression — it yields a value, which is exactly why the assignment works. Option 4 inverts the truth: the ternary stands alone wherever an expression is legal, and needs no else-if chain around it.',
      },
      {
        q: 'The compound condition tier == ’G’ && km > 350 is evaluated for Bala (tier T, km 265). What does Java actually do?',
        options: [
          'Both sides are evaluated, left then right, and the whole is false.',
          'Both sides are evaluated, and the whole is true, because 265 is greater than 0.',
          'The left side is true, so the right side is evaluated, and the whole is false.',
          'The comparison tier == ’G’ throws an error, because a char cannot be compared with ==.',
          'The left side is false, so the right side is never evaluated — the whole is false, and the 265 is never even read.',
        ],
        answer: 4,
        explain: 'Option 4 is the short-circuit guarantee: tier == ’G’ is false for Bala, && stops at the first false, and the km side never runs — the pinned walk of the guides census. Option 0 gets the value but misses the mechanism: both sides do NOT run; evaluation stops at the left, which is the entire point the examiners test. Option 1 doubles the error by inventing a comparison with 0 that appears nowhere in the condition. Option 2 misstates the left side: Bala’s tier is T, not G, so the left is false and the right side has nothing to save. Option 3 invents a rule: char is a primitive that holds its value — code 84 against 71 — and == compares it honestly.',
      },
      {
        q: 'Which loop form guarantees that its body runs at least once, and why?',
        options: [
          'while — the test sits at the top and opens the gate for the body each time.',
          'for — the init slot runs before anything, and the body follows it.',
          'do-while — the test sits at the bottom, so the body has already run before any test is consulted.',
          'for-each — every array has at least one element, so there is always one pass.',
          'All four — every Java loop runs its body at least once by law.',
        ],
        answer: 2,
        explain: 'Option 2 is the body-first honesty: do runs the body, then while asks — one pass is guaranteed before the first question, the trek that starts before the weather check. Option 0 names the form whose honesty is the opposite: while tests first, so a false condition at the outset means zero passes. Option 1 confuses the init with the body: the init slot runs once, but the test still gates the body, which may run zero times. Option 3 invents a guarantee arrays do not make — an array can be empty, and a for-each over it runs zero passes. Option 4 contradicts the census: while, for and for-each can all run zero passes; only do-while cannot.',
      },
      {
        q: 'The clerk traces the fee-sum loop over the ledger 2,400 · 1,800 · 2,000 · 1,800 · 2,400, starting the accumulator at 0. What is printed?',
        options: [
          '8,000 — the total after only four passes, the off-by-one walk that robs the last fee.',
          '10,000 — the rounded total, because the accumulator rounds to the nearest thousand.',
          '12,000 — five fees of 2,400 each.',
          '1,520 — the sum of the km column.',
          '10,400 — 2,400 + 1,800 + 2,000 + 1,800 + 2,400, the five passes of the loop table.',
        ],
        answer: 4,
        explain: 'Option 4 is the pinned sum: the accumulator absorbs all five fees in order — 2,400, then 4,200, then 6,200, then 8,000, then 10,400 — and the loop prints 10,400. Option 0 is the honest price of stopping one pass early: the first four fees sum to 8,000, robbing Esha — but the loop walks all five. Option 1 invents rounding: integer addition is exact, and no accumulator rounds anything. Option 2 assumes an even ledger: only Asha and Esha pay 2,400; the other three pay 1,800, 2,000 and 1,800. Option 3 reads the wrong column: 1,520 is the km column’s famous sum — the fee column is the one being walked here.',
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
            q: 'Write the threshold test that decides the senior cohort (age >= 30), walk it over the roster ages 34 · 28 · 41 · 25 · 31, and give the census: who is counted, who is not, and how many of each.',
            solution: [
              'Take the five pinned ages in roster order — Asha 34, Bala 28, Chetan 41, Divya 25, Esha 31 — with the condition a >= 30 asked once per member.',
              'So, Asha: 34 >= 30 is true — counted. Bala: 28 >= 30 is false — skipped.',
              'Now, Chetan: 41 >= 30 is true — counted. Divya: 25 >= 30 is false — skipped. Esha: 31 >= 30 is true, because >= includes the boundary — counted.',
              'Check the two arms against each other: the if arm holds Asha, Chetan and Esha — 3 of 5; the members the test rejects, Bala and Divya, are the else arm’s population — 2 of 5.',
              'Hence the census: 3 of 5 senior and 2 of 5 under thirty, and 3 + 2 = 5 — every member answers the question exactly once, the checkable law of a branch.',
            ],
            answer: 'The senior cohort: Asha (34), Chetan (41), Esha (31) — 3 of 5; under 30: Bala (28), Divya (25) — 2 of 5.',
          },
          {
            q: 'The clerk labels every member with String status = (km >= 300) ? "fit" : "training";. Walk the km column 412 · 265 · 388 · 154 · 301, give each member’s label, and give the census of the two labels.',
            solution: [
              'Take the condition first: km >= 300 — a boolean expression, so the ternary yields its first arm ("fit") when it is true and its second arm ("training") when it is false.',
              'So, Asha: 412 >= 300 is true — "fit". Bala: 265 >= 300 is false — "training", the pinned pair.',
              'Now, Chetan: 388 >= 300 is true — "fit". Divya: 154 >= 300 is false — "training".',
              'Check Esha, the boundary case: 301 >= 300 is true — "fit", by a single kilometre over the line.',
              'Hence the census: fit — Asha, Chetan, Esha (3 of 5); training — Bala, Divya (2 of 5); and 3 + 2 = 5 — the ternary chose an arm for every member in one expression.',
            ],
            answer: 'Asha fit · Bala training · Chetan fit · Divya training · Esha fit — 3 fit, 2 training.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the compound condition tier == ’G’ && km > 350 over all five members. For each member, say whether the right-hand side is evaluated at all; then give the census — how many members make the whole condition true, and how many times does the right-hand test actually run?',
            solution: [
              'Take the left side first, always: tier == ’G’ — a char comparison, honest for primitives — because && evaluates its left side before anything else can happen.',
              'So, Asha (G): the left side is true, so the right side RUNS — 412 > 350 is true, and the whole && is true.',
              'Now, Bala (T), Chetan (M) and Divya (T): the left side is false for each — the gate closes, the whole is already false, and their kilometres are never read: three members, zero right-hand evaluations.',
              'Check Esha (G): the left side is true, so the right side RUNS — 301 > 350 is false, and the whole is false: she passed the gate and failed the fitness.',
              'Hence the census: the whole is true for exactly one member — Asha — and the right-hand test ran exactly twice, for Asha and Esha, never at all for the other three.',
            ],
            answer: 'True for Asha alone (1 of 5); the right-hand side runs exactly twice — for Asha and Esha.',
            figures: [
              {
                caption: 'The && gate on the guides census: every member enters on the track; Bala, Chetan and Divya fall at gate 1 (tier is not G) and their km test never runs; Esha passes gate 1 but falls at gate 2 (301 is not above 350); only Asha (412) passes both gates.',
                svg: jav22GateSvg(),
              },
            ],
          },
          {
            q: 'The Rajgad walk comes in two dresses: a while version that checks the sky before setting out, and a do-while version that sets out before checking. The dawn sky is already bad — the condition is false at the start. How many trail segments does each version walk, and what does the difference teach about the two forms?',
            solution: [
              'Take the two shapes honestly: the while tests at the top — the gate is checked before every pass including the first; the do-while runs the body first and tests at the bottom.',
              'So, the while version: the condition is false before the first pass, the gate never opens, and the body runs zero times — 0 segments walked.',
              'Now, the do-while version: the body runs BEFORE any test — the club sets out — so one segment is walked; only then does the bottom test see the bad sky and end the loop.',
              'Check the guarantee: the do-while’s minimum is one execution of the body, by construction — the pinned body-first honesty — while the while’s minimum is zero.',
              'Hence: while walks 0 segments, do-while walks exactly 1 — and the lesson is the choice rule: use do-when the body must happen at least once (ask once, then re-ask), and while when zero passes is a legitimate outcome.',
            ],
            answer: 'The while walks 0 segments; the do-while walks exactly 1 — the test’s position decides, and that is each form’s guarantee.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The pair walk nests two classic for loops: the outer runs over the 5 members (Asha, Bala, Chetan, Divya, Esha), the inner over the 3 trails (Kalsubai, Harishchandragad, Rajgad), printing one line per pair. How many lines print, in what order, and which line number is Bala × Rajgad?',
            solution: [
              'Take the shape: for each member the inner loop walks all 3 trails before the outer loop advances — the row-major order, rows by members, columns by trails.',
              'So, the count: 5 members × 3 trails = 15 pairs = 15 lines — the inner body runs 15 times, the outer 5.',
              'Now, the order into Bala’s row: Asha’s three lines print first — Kalsubai (line 1), Harishchandragad (line 2), Rajgad (line 3) — then Bala × Kalsubai prints as line 4 and Bala × Harishchandragad as line 5.',
              'Check Bala × Rajgad: 3 lines complete Asha’s row, and Rajgad is Bala’s third trail — 3 + 3 = 6 — the 6th line printed.',
              'Hence: 15 lines in row-major order, and the highlighted pair sits at line 6 — the same nested shape that will carry lesson 2.4’s trips matrix, 3 trails by 2 years.',
            ],
            answer: '15 lines, row-major; Bala × Rajgad is line 6 — 3 + 3 = 6.',
            figures: [
              {
                caption: 'The nested walk as a grid: 5 member rows × 3 trail columns = 15 cells numbered in print order, row-major; the highlighted cell is Bala × Rajgad — line 6, because Asha’s 3 lines finish first and Rajgad is Bala’s 3rd trail.',
                svg: jav22GridSvg(),
              },
            ],
          },
          {
            q: 'A clerk sums the fee ledger with for (int i = 0; i <= 5; i++) { total = total + fees[i]; } over the 5-slot fee array (2,400 · 1,800 · 2,000 · 1,800 · 2,400), starting total at 0. What happens on the sixth pass, what is the honest fix, and what would the fixed loop print?',
            solution: [
              'Take the loop’s test honestly: i <= 5 lets the index reach 5 — but a 5-slot array offers exactly the indices 0 through 4, and index 5 is one past the end.',
              'So, the five honest passes run first: i = 0 through 4 read 2,400, 1,800, 2,000, 1,800, 2,400 — the total reaches 10,400 with all five fees absorbed.',
              'Now, the sixth pass: i = 5 still satisfies 5 <= 5, so the loop does not leave — it reads fees[5], and the array throws ArrayIndexOutOfBoundsException.',
              'Check the fix: stop at the last honest index — i < 5 — or, better, i < fees.length, the form that asks the array for its own size, which lesson 2.4 owns.',
              'Hence the fixed loop prints 10,400 — the pinned sum — and the trap’s price is now named: an off-by-one is not a wrong total, it is a crash that arrives after the total is already correct.',
            ],
            answer: 'The sixth pass reads fees[5] and throws ArrayIndexOutOfBoundsException; the fix is i < 5 (or i < fees.length); the fixed loop prints 10,400.',
          },
        ],
      },
    ],
  },
]
