import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 2 — THE WORLD STRIP: the trek-club numbers that carried */
/* the whole book — the five roster members with their tiers and      */
/* fees, the three trails, the 4,386-metre height census as one        */
/* segmented bar, and the fee census 10,400 / mean 2,080 as another.   */
/* ------------------------------------------------------------------ */

function jav91WorldSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 860 478" role="img" aria-label="The world strip: the Sahyadri Trek Club’s standing numbers. Five roster members — Asha, 34, Pune, tier G, fee 2,400; Bala, 28, Nashik, tier T, 1,800; Chetan, 41, Pune, tier M, 2,000; Divya, 25, Delhi, tier T, 1,800; Esha, 31, Delhi, tier G, 2,400. Three trails — Kalsubai, 1,646 metres, fee 500; Harishchandragad, 1,422, fee 450; Rajgad, 1,318, fee 400. The height census bar: 1,646 + 1,422 + 1,318 = 4,386 metres. The fee census bar: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400, with the honest mean 2,080.">`)
  parts.push(`<text x="430" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the standing world — the Sahyadri Trek Club, club year 2026</text>`)
  parts.push(`<text x="26" y="50" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the roster — five members</text>`)
  parts.push(`<text x="834" y="50" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">G guide · T trekker · M maintenance</text>`)
  const roster = [
    { name: 'Asha', line: '34 · Pune', tier: 'G', fee: '2,400', col: '#059669' },
    { name: 'Bala', line: '28 · Nashik', tier: 'T', fee: '1,800', col: '#2563eb' },
    { name: 'Chetan', line: '41 · Pune', tier: 'M', fee: '2,000', col: '#7c3aed' },
    { name: 'Divya', line: '25 · Delhi', tier: 'T', fee: '1,800', col: '#2563eb' },
    { name: 'Esha', line: '31 · Delhi', tier: 'G', fee: '2,400', col: '#059669' },
  ]
  for (let i = 0; i < 5; i++) {
    const x = 26 + i * 162
    const cx = x + 76
    parts.push(`<rect x="${x}" y="58" width="152" height="92" rx="8" fill="#e2e8f0" stroke="${roster[i].col}" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="80" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${roster[i].name}</text>`)
    parts.push(`<text x="${cx}" y="102" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${roster[i].line}</text>`)
    parts.push(`<text x="${cx}" y="122" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">tier ${roster[i].tier}</text>`)
    parts.push(`<text x="${cx}" y="142" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">fee ${roster[i].fee}</text>`)
  }
  parts.push(`<text x="26" y="178" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the trails — three peaks</text>`)
  const trails = [
    { name: 'Kalsubai', line: '1,646 m · fee 500' },
    { name: 'Harishchandragad', line: '1,422 m · fee 450' },
    { name: 'Rajgad', line: '1,318 m · fee 400' },
  ]
  for (let i = 0; i < 3; i++) {
    const x = 26 + i * 274
    const cx = x + 130
    parts.push(`<rect x="${x}" y="188" width="260" height="72" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx}" y="212" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${trails[i].name}</text>`)
    parts.push(`<text x="${cx}" y="234" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${trails[i].line}</text>`)
    parts.push(`<text x="${cx}" y="252" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one of the 4,386</text>`)
  }
  parts.push(`<text x="26" y="292" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the height census — 1,646 + 1,422 + 1,318 = 4,386 metres of trail</text>`)
  const heights = [
    { w: 304, col: '#2563eb', label: 'Kalsubai 1,646' },
    { w: 262, col: '#059669', label: 'Harishchandragad 1,422' },
    { w: 242, col: '#7c3aed', label: 'Rajgad 1,318' },
  ]
  let hx = 26
  for (const seg of heights) {
    parts.push(`<rect x="${hx}" y="302" width="${seg.w}" height="40" fill="${seg.col}"/>`)
    parts.push(`<text x="${hx + seg.w / 2}" y="327" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${seg.label}</text>`)
    hx += seg.w
  }
  parts.push(`<text x="26" y="378" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the fee census — 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 · the mean 2,080</text>`)
  const fees = [
    { w: 186, col: '#059669', label: 'Asha 2,400' },
    { w: 140, col: '#2563eb', label: 'Bala 1,800' },
    { w: 155, col: '#7c3aed', label: 'Chetan 2,000' },
    { w: 140, col: '#2563eb', label: 'Divya 1,800' },
    { w: 187, col: '#059669', label: 'Esha 2,400' },
  ]
  let fx = 26
  for (const seg of fees) {
    parts.push(`<rect x="${fx}" y="388" width="${seg.w}" height="40" fill="${seg.col}"/>`)
    parts.push(`<text x="${fx + seg.w / 2}" y="413" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${seg.label}</text>`)
    fx += seg.w
  }
  parts.push(`<text x="430" y="456" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">one world, every chapter — the censuses never changed; only the machinery reading them did</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks91b: Block[] = [
  {
    kind: 'figure',
    caption: 'The world strip. The five members with their tiers and fees, and the three trails with their heights and fees; then the height census as one segmented bar — 1,646 + 1,422 + 1,318 = 4,386 metres — and the fee census as another: 2,400 + 1,800 + 2,000 + 1,800 + 2,400 = 10,400 rupees, mean 2,080. The tier colours mark the G guides in green, the T trekkers in blue and the M maintenance lead in violet.',
    svg: jav91WorldSvg(),
  },
  {
    kind: 'para',
    text: 'The strip is the world on one page; the rest of this lesson is the machinery on a few more. The middle third recites the four machinery readings in order — the type engine, the robustness engine, the library spine and the concurrency craft — each with the witnesses it earned. One rule governs the walk: nothing is merely named. Every census is re-derived in a step or two, because the fastest way to prove you still own a number is to rebuild it.',
  },
  {
    kind: 'heading',
    text: 'The type machinery and the robustness machinery, recited',
  },
  {
    kind: 'para',
    text: 'Ch. 4 priced its machinery with the guides. The club discounts a guide’s annual fee to 80 per cent, so each guide pays 2,400 × 0.8 = 1,920 — and the roster has exactly two guides, Asha and Esha, for a guides’ census of 1,920 + 1,920 = 3,840. The number is not decoration; it is dispatch’s own arithmetic. A Member variable holding a Guide object answers the plain 2,400, but the same pricing call through the Guide’s override answers 1,920 — the compiler checks the static type, the JVM follows the object. Inheritance, interfaces and generics were the chapter’s three doors, and the discount walked through all of them: the Guide subtype inherited the fee field, implemented the pricing contract, and answered through the override.',
  },
  {
    kind: 'equation',
    latex: '2400 \\times 0.8 = 1920',
    note: 'The Guide discount — each of the two tier-G guides pays 1,920, and together they pay 1,920 + 1,920 = 3,840. This is the witness the type machinery earned, and the dispatch verdict the whole book drilled.',
  },
  {
    kind: 'para',
    text: 'The same chapter priced the abstract Trip and its two concrete doors. The day trip up Kalsubai: 500 per seat for 12 seats, or 6,000. The expedition: 450 per seat for 10 seats — 4,500 — plus the 2,500 base-camp charge, for 7,000. Together the abstract type’s census is 6,000 + 7,000 = 13,000, and the total is the point: an abstract class promises a shape, and the concrete shapes pay the promise in full, each with its own arithmetic. When a Guide held in a Member variable and a DayTrip held in a Trip variable both answer through their own doors, that is the same lesson twice.',
  },
  {
    kind: 'table',
    caption: 'The abstract Trip census, recited — two concrete doors paying one abstract shape’s promise.',
    head: ['The door', 'Its arithmetic', 'The census'],
    rows: [
      ['DayTrip — the Kalsubai day door', '500 × 12 seats', '6,000'],
      ['Expedition — the base-camp door', '450 × 10 seats + 2,500', '7,000'],
      ['the abstract Trip together', '6,000 + 7,000', '13,000'],
    ],
  },
  {
    kind: 'derivation',
    title: 'The trips’ census, re-derived',
    statement: 'Rebuild the abstract Trip census from its two concrete doors — the arithmetic ch. 4 pinned and this page checks.',
    steps: [
      {
        label: 'The day door',
        formula: '500 \\times 12',
        explanation: 'Kalsubai at 500 per seat with 12 seats booked — the DayTrip, the cheaper door with no overnight charge.',
      },
      {
        label: 'The expedition door',
        formula: '450 \\times 10 + 2500',
        explanation: 'Ten expedition seats at 450 — that is 4,500 — plus the 2,500 base-camp charge, for the dearer door.',
      },
      {
        label: 'Join the doors',
        formula: '6000 + 7000',
        explanation: 'The abstract type’s promise is the sum of what its concrete shapes actually collected.',
      },
    ],
    result: 'The abstract Trip census is 6,000 + 7,000 = 13,000 — the number ch. 4 pinned at the type machinery’s peak, and the same number ch. 7’s Futures later merged from two threads.',
  },
  {
    kind: 'para',
    text: 'Ch. 5 earned its witnesses by refusing money. The refund ladder: cancel with 8 days of notice and the club returns the full 500; cancel with 3 days and it returns 250; cancel on the day of departure and the refund is refused outright — the bottom rung is a door that does not open. The ladder was the exception chapter’s spine, because an honest program must sometimes say no, and the typed way to say no is to throw, to catch, or to declare. The refusal is not an afterthought — it is the rung that makes the ladder a policy instead of a discount schedule.',
  },
  {
    kind: 'table',
    caption: 'The refund ladder of ch. 5, recited — the robustness machinery priced as a policy.',
    head: ['Notice given', 'The verdict'],
    rows: [
      ['8 days or more', '500 returned — the full trail fee'],
      ['3 days', '250 returned — half the fee'],
      ['the day of departure', 'refused — the bottom rung does not open'],
    ],
  },
  {
    kind: 'para',
    text: 'Beside the ladder stood two smaller censuses. The ratings: the five pinned trail ratings {4, 5, 4, 5, 3} sum to 21, for a mean of 4.2 — the numbers ch. 6 would later push through a pipeline. And the roster file: five lines, one member per line, the plain text that the IO door read and wrote. Small numbers, but they carried chapters — the ratings fed the stream lessons, and the five-line file fed every reading and writing lesson that followed. A census does not have to be large to be load-bearing.',
  },
  {
    kind: 'equation',
    latex: '4 + 5 + 4 + 5 + 3 = 21',
    note: 'The ratings census — five pinned trail ratings summing to 21, mean 4.2. Ch. 6 recited the same numbers through its mapToInt and average terminals; the arithmetic never changed hands.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the ladder is the chapter',
    text: 'A refund policy is exception handling with money in it. The day-of-departure refusal is a thrown condition; the 500 and 250 rungs are caught paths; and the policy as a whole is the discipline the chapter pinned — catch or declare, never silence and never swallow. When the recitation says ch. 5 owns 500 / 250 / refused, it means the robustness machinery was priced by a program that had to say no in writing.',
  },
  {
    kind: 'heading',
    text: 'The library spine and the concurrency craft, recited',
  },
  {
    kind: 'para',
    text: 'Ch. 6 read the standing world three ways, and the three reads became its witnesses. The sorted walk: key the three trails by height in the tree map and visit in key order — Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 — with firstKey Rajgad and lastKey Kalsubai. The order is the structure’s whole argument: nobody sorted anything by hand, and yet the walk comes out sorted from the first key to the last. The filter read answered the guides question — keep the tier-G guides and 2 of the 5 survive, Asha and Esha, with fees 2,400 + 2,400 = 4,800. And the grouping read answered the city question — collect by home city and the roster falls into Pune 2, Delhi 2, Nashik 1 — three reads, one roster, no loop written by hand.',
  },
  {
    kind: 'table',
    caption: 'The grouping census of ch. 6 — the same five roster rows, collected by home city.',
    head: ['Home city', 'The members', 'The count'],
    rows: [
      ['Pune', 'Asha, Chetan', '2'],
      ['Delhi', 'Divya, Esha', '2'],
      ['Nashik', 'Bala', '1'],
    ],
  },
  {
    kind: 'algorithm',
    title: 'The whole-roster terminals, recited as ch. 6 ran them',
    lines: [
      { code: 'long count = roster.stream().count();', note: 'the count terminal — five members' },
      { code: 'int total = roster.stream()', note: 'the pipeline opens on the same five rows' },
      { code: '    .mapToInt(Member::getFee)', note: 'each Member maps to its fee — the primitive door' },
      { code: '    .sum();', note: 'the sum terminal — 2,400 + 1,800 + 2,000 + 1,800 + 2,400' },
      { code: 'double mean = total / (double) count;', note: '10,400 divided by 5 — the honest mean' },
    ],
    note: 'The terminals print 5, 10,400 and 2,080 — the whole-roster census ch. 2 priced by hand, recited here through the library spine: no loop, no index, no mutable accumulator.',
  },
  {
    kind: 'para',
    text: 'The terminals print the book’s oldest numbers: count 5, sum 10,400, mean 2,080 — the same census ch. 2 priced by hand, arriving now through the library spine with no loop, no index and no mutable accumulator. Notice what did not change: the world. Five members, five fees, one sum — the machinery changed, the census did not. That is the library’s promise in miniature — it answers old questions more safely, not new questions differently.',
  },
  {
    kind: 'para',
    text: 'Ch. 7 earned its witnesses by breaking things on purpose. The broken counter: two registration desks each credit 1,000 updates to one shared tally; run serially, the program prints the honest 2,000; run as written — two threads, one field, no lock — it prints fewer, and the number varies from run to run. The tiny walk makes the loss visible at the smallest possible scale: the tally starts at 41, two desks each record one ascent, and the honest result is 43. Yet the race can print 42 twice, both desks certain their increment landed — one of the honest 43 is simply gone, lost in the interleaving. A lost update is not a rare cosmic event; it is what always waits beside an unguarded read-modify-write.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The lost update, recited',
    text: 'Two desks, one tally, no lock: the honest 2,000 becomes fewer-and-varies, and the tiny walk’s honest 43 becomes 42. The fix is not luck — it is the memory discipline the chapter pinned: the five happens-before rules, with a synchronized door or an atomic class standing where the shared field lives. A recitation of ch. 7 that omits the lock has recited the bug and not the craft.',
  },
  {
    kind: 'para',
    text: 'The tiny walk deserves its own step, because it is the book’s smallest honest demonstration of a large dishonesty. Start at 41 — one tally board at the trailhead gate. Two desks each record one ascent, so the arithmetic everyone can do says 43. But the race interleaves: both desks read 41, both add one, both write 42, and the board settles at 42 while both desks report success — 42 and 42, one of the honest 43 lost forever. Nothing crashed, nothing threw, nothing logged a warning; the program lied quietly, which is the most dangerous way a program can lie.',
  },
  {
    kind: 'para',
    text: 'The same chapter closed with the safe shape. The executor service holds two tasks: the DayTrip census task returns 6,000, the Expedition task returns 7,000, and the futures merge to 6,000 + 7,000 = 13,000. Note the echo, because the echo is the synthesis working: 13,000 is the type machinery’s number from ch. 4, arriving again through the concurrency machinery of ch. 7, this time from two threads. When one total can be re-derived down two different chapters and both walks agree, the book has kept its books.',
  },
  {
    kind: 'table',
    caption: 'The concurrency census of ch. 7 — each witness with its honest and its raced outcome.',
    head: ['The witness', 'The honest outcome', 'The raced outcome'],
    rows: [
      ['the registration counter', '2,000 — each desk credits 1,000', 'fewer — and it varies run to run'],
      ['the tiny walk', '43 — the tally 41 plus two ascents', '42 — one of the honest 43 lost'],
      ['the Futures merge', '13,000 — 6,000 + 7,000', '13,000 — the future hands over safely'],
    ],
  },
  {
    kind: 'para',
    text: 'Two machinery chapters recited, and the pattern should be visible by now. Each census is small — two or three numbers — but each number was load-bearing: it appeared in the chapter that earned it, and it reappears here unchanged. The library read the same five rows the structures chapter counted; the concurrency craft merged the same 13,000 the type machinery promised. That is what a platform is — machinery that stacks without contradiction — and one floor remains: the craft.',
  },
]
