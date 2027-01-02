}

let blocks13a: Block[]
{ // seat 13 part a (CS RUN 80 swarm)

/* ================================================================== */
/* 10.3 THE DOORSTEPS: LIMITS AND LEARNING — CS RUN 80, seat alg13,     */
/* part A. Born-ELI5 per protocol amendment 17 (COMMON_SPEC.md).        */
/* Every number below was computed by pin_check_alg10.py (section 10.3) */
/* BEFORE any prose was written. The pinned registers, asserted exactly */
/* in prose/tables/figures: 2^10 = 1024; 2^20 = 1,048,576;              */
/* 2^64 ~ 584.5 years (at one op/ns); 30 checks (10 x 3), that is       */
/* 10 clauses x 3 literals = 30 checks to verify one handed assignment; */
/* Cook-Levin 1971; Karp 1972 with 21 problems; the hand-off map reads  */
/* ToC the limits, ML the data-bearing cousins; the book closes at      */
/* 44 lessons over 10 chapters (34 + 7 + 3); the four poles are         */
/* CLRS theory, Skiena catalog craft, Sedgewick implementations and     */
/* the Grokking on-ramp. SVG law: sanctioned palette only, every svg    */
/* carries aria-label, Unicode superscripts only inside SVG text (no    */
/* caret anywhere in plain text), pill width computed from the label,   */
/* white text only on dark shapes.                                       */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill13a(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Body figure 1 — the two-door library. Shelves behind, a reader mid-   */
/* aisle, and two doors at the far wall: LIMITS (red) and LEARNING       */
/* (violet). The closing picture the whole lesson walks toward.          */
function twoDoorsSvg(): string {
  const W = 640
  const H = 360
  const bookFills = ['#dbeafe', '#dcfce7', '#fef9c3', '#e2e8f0']
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a13a-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#dc2626"/></marker><marker id="a13a-vio" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#7c3aed"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The last stop: a library with two doors at the far end</text>`
  /* the shelves behind you */
  out += `<text x="175" y="70" font-size="10.5" font-weight="700" text-anchor="middle" fill="#64748b">nine chapters behind you</text>`
  for (const ux of [40, 185]) {
    out += `<rect x="${ux}" y="80" width="130" height="210" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>`
    let k = 0
    for (const ry of [92, 156, 220]) {
      for (let c = 0; c < 8; c++) {
        out += `<rect x="${ux + 10 + c * 14}" y="${ry}" width="11" height="40" rx="1.5" fill="${bookFills[(k + c) % 4]}" stroke="#94a3b8" stroke-width="0.8"/>`
      }
      out += `<rect x="${ux + 6}" y="${ry + 44}" width="118" height="4" fill="#cbd5e1"/>`
      k++
    }
  }
  /* the reader mid-aisle */
  out += `<circle cx="335" cy="248" r="9" fill="#334155"/>`
  out += `<line x1="335" y1="257" x2="335" y2="284" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>`
  out += `<line x1="335" y1="284" x2="326" y2="306" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>`
  out += `<line x1="335" y1="284" x2="344" y2="306" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>`
  out += `<rect x="342" y="262" width="14" height="10" rx="2" fill="#dcfce7" stroke="#047857" stroke-width="1.2"/>`
  out += `<text x="335" y="296" font-size="10" text-anchor="middle" fill="#64748b">you, carrying the map</text>`
  /* the floor */
  out += `<rect x="16" y="312" width="608" height="5" rx="2.5" fill="#cbd5e1"/>`
  /* route arrows to the two doors */
  out += `<line x1="356" y1="252" x2="420" y2="212" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#a13a-red)"/>`
  out += `<line x1="356" y1="256" x2="532" y2="212" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#a13a-vio)"/>`
  /* door one: LIMITS */
  out += `<rect x="425" y="100" width="86" height="212" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>`
  out += `<rect x="427" y="74" width="82" height="24" rx="5" fill="#dc2626"/>`
  out += `<text x="468" y="91" font-size="12" font-weight="700" text-anchor="middle" fill="#ffffff">LIMITS</text>`
  out += `<text x="468" y="146" font-size="10" text-anchor="middle" fill="#dc2626">2¹⁰ = 1024</text>`
  out += `<text x="468" y="162" font-size="10" text-anchor="middle" fill="#dc2626">2²⁰ = 1,048,576</text>`
  out += `<text x="468" y="178" font-size="10" text-anchor="middle" fill="#dc2626">2⁶⁴ ~ 584.5</text>`
  out += `<text x="468" y="193" font-size="9.5" text-anchor="middle" fill="#dc2626">years at 1 op/ns</text>`
  out += `<text x="468" y="216" font-size="10" font-weight="700" text-anchor="middle" fill="#334155">30 checks</text>`
  out += `<text x="468" y="231" font-size="10" font-weight="700" text-anchor="middle" fill="#334155">(10 x 3)</text>`
  out += `<text x="468" y="252" font-size="9.5" font-weight="700" text-anchor="middle" fill="#dc2626">Cook-Levin 1971</text>`
  out += `<circle cx="437" cy="270" r="4" fill="#dc2626"/>`
  out += `<text x="468" y="336" font-size="10.5" font-weight="700" text-anchor="middle" fill="#dc2626">the limits door</text>`
  out += `<text x="468" y="350" font-size="10" text-anchor="middle" fill="#64748b">prices the doubling</text>`
  /* door two: LEARNING */
  out += `<rect x="540" y="100" width="86" height="212" rx="6" fill="#dbeafe" stroke="#7c3aed" stroke-width="2.5"/>`
  out += `<rect x="542" y="74" width="82" height="24" rx="5" fill="#7c3aed"/>`
  out += `<text x="583" y="91" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">LEARNING</text>`
  out += `<text x="583" y="140" font-size="10" text-anchor="middle" fill="#7c3aed">fingerprints</text>`
  out += `<text x="583" y="156" font-size="10" text-anchor="middle" fill="#7c3aed">samplers</text>`
  out += `<text x="583" y="172" font-size="10" text-anchor="middle" fill="#7c3aed">nearness</text>`
  out += `<text x="583" y="196" font-size="9.5" text-anchor="middle" fill="#334155">named, not taught</text>`
  out += `<circle cx="552" cy="270" r="4" fill="#7c3aed"/>`
  out += `<text x="583" y="336" font-size="10.5" font-weight="700" text-anchor="middle" fill="#7c3aed">the learning door</text>`
  out += `<text x="583" y="350" font-size="10" text-anchor="middle" fill="#64748b">hands the cousins on</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A library scene. Two bookshelves labelled nine chapters behind you stand on the left, their spines in soft colours. A small reader walks down the aisle carrying a book. Two dashed arrows lead to two doors at the far wall. The left door, red-framed under a red sign reading LIMITS, lists the census 1024, 1,048,576 and 584.5 years, the thirty-check witness, and Cook-Levin 1971; the right door, violet-framed under a violet sign reading LEARNING, lists fingerprints, samplers and nearness. The red door prices the doubling; the violet door hands the cousins on.">${out}</svg>`
}

/* Body figure 2 — the exponential census on a digit ladder. Bar length  */
/* follows the number of digits, the only honest scale on which 1024 and */
/* a twenty-digit count share one picture. Clock notes ride each bar.    */
function censusLadder13(): string {
  const W = 640
  const H = 330
  const x0 = 150
  const unit = 450 / 20.5
  const rows = [
    { label: '2¹⁰ = 1024', lg: Math.log10(1024), fill: '#2563eb', note: 'a blink at 1 op/ns' },
    { label: '2²⁰ = 1,048,576', lg: Math.log10(1048576), fill: '#2563eb', note: 'about 1.05 ms at 1 op/ns' },
    { label: '2⁶⁴ (the full count)', lg: Math.log10(1.8446744e19), fill: '#dc2626', note: '584.5 years at 1 op/ns' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The exponential census on a digit ladder</text>`
  const grid = [
    { lg: 4, t: '10⁴' },
    { lg: 8, t: '10⁸' },
    { lg: 12, t: '10¹²' },
    { lg: 16, t: '10¹⁶' },
    { lg: 20, t: '10²⁰' },
  ]
  grid.forEach((g) => {
    const x = (x0 + g.lg * unit).toFixed(1)
    out += `<line x1="${x}" y1="56" x2="${x}" y2="238" stroke="#e2e8f0" stroke-width="1"/>`
    out += `<text x="${x}" y="48" font-size="10" text-anchor="middle" fill="#94a3b8">${g.t}</text>`
  })
  rows.forEach((r, i) => {
    const y = 64 + i * 56
    const w = r.lg * unit
    out += `<text x="${x0 - 10}" y="${y + 15}" font-size="11" font-weight="700" text-anchor="end" fill="#334155">${r.label}</text>`
    out += `<rect x="${x0}" y="${y}" width="${w.toFixed(1)}" height="22" rx="5" fill="${r.fill}"/>`
    const digits = i === 0 ? '4 digits' : i === 1 ? '7 digits' : '20 digits'
    out += `<text x="${(x0 + w - 7).toFixed(1)}" y="${y + 15}" font-size="10.5" font-weight="700" text-anchor="end" fill="#ffffff">${digits}</text>`
    const ink = i === 2 ? '#dc2626' : '#64748b'
    const weight = i === 2 ? '700' : '400'
    out += `<text x="${x0}" y="${y + 38}" font-size="10.5" font-weight="${weight}" fill="${ink}">${r.note}</text>`
  })
  out += `<text x="${W / 2}" y="306" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">bar length is digit count — the only honest way to share one picture</text>`
  out += `<text x="${W / 2}" y="322" font-size="10.5" text-anchor="middle" fill="#64748b">ten more switches multiply any count by 1024, and the last bar buys five centuries of waiting</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three horizontal bars on a digit ladder. Two to the tenth equals 1024, a bar of four digits, a blink at one operation per nanosecond. Two to the twentieth equals 1,048,576, seven digits, about 1.05 milliseconds on the same clock. Two to the sixty-fourth is the full twenty-digit count, drawn as the longest bar, with the pinned reading about 584.5 years at one operation per nanosecond. Bar length follows the number of digits, and ten more switches multiply any count by 1024.">${out}</svg>`
}

/* Body figure 3 — the 30-check verification flow. A handed setting of   */
/* ten switches walks ten clause rows of three ticks; the ledger closes  */
/* at 30 checks (10 x 3); the stamp lands. Finding never enters.         */
function verifyFlow13(): string {
  const W = 640
  const H = 340
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a13a-grey" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#334155"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The 30-check verification flow</text>`
  /* stage 1 — the handed attempt */
  out += `<rect x="24" y="70" width="170" height="190" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`
  out += `<text x="109" y="92" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">the handed attempt</text>`
  const settings = ['up', 'down', 'up', 'up', 'down', 'down', 'up', 'down', 'up', 'down']
  settings.forEach((s, i) => {
    const col = i % 2
    const row = Math.floor(i / 2)
    const x = 36 + col * 72
    const y = 102 + row * 24
    const up = s === 'up'
    out += `<rect x="${x}" y="${y}" width="62" height="18" rx="9" fill="${up ? '#dcfce7' : '#fee2e2'}"/>`
    out += `<text x="${x + 31}" y="${y + 13}" font-size="10" font-weight="700" text-anchor="middle" fill="${up ? '#047857' : '#dc2626'}">${s}</text>`
  })
  out += `<text x="109" y="248" font-size="10" text-anchor="middle" fill="#64748b">10 switches, set by hand</text>`
  out += `<line x1="198" y1="165" x2="232" y2="165" stroke="#334155" stroke-width="2" marker-end="url(#a13a-grey)"/>`
  /* stage 2 — the clause rows */
  out += `<rect x="236" y="70" width="200" height="190" rx="10" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>`
  out += `<text x="336" y="92" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">10 clauses, read in order</text>`
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 3; c++) {
      const cx = 274 + c * 34
      const cy = 110 + r * 14.5
      out += `<circle cx="${cx}" cy="${cy.toFixed(1)}" r="6" fill="#dcfce7" stroke="#059669" stroke-width="1.4"/>`
      out += `<path d="M${cx - 3} ${cy.toFixed(1)} L${cx - 0.5} ${(cy + 2.8).toFixed(1)} L${cx + 4} ${(cy - 3).toFixed(1)}" stroke="#059669" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    }
  }
  out += `<text x="336" y="250" font-size="10.5" text-anchor="middle" fill="#64748b">3 single-literal checks per clause</text>`
  out += `<line x1="440" y1="165" x2="474" y2="165" stroke="#334155" stroke-width="2" marker-end="url(#a13a-grey)"/>`
  /* stage 3 — the ledger */
  out += `<rect x="478" y="70" width="138" height="190" rx="10" fill="#fef9c3" stroke="#dc2626" stroke-width="2"/>`
  out += `<text x="547" y="92" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">the ledger</text>`
  out += `<text x="547" y="118" font-size="10.5" text-anchor="middle" fill="#334155">3 checks per clause</text>`
  out += `<text x="547" y="138" font-size="10.5" text-anchor="middle" fill="#334155">x 10 clauses</text>`
  out += `<line x1="492" y1="150" x2="602" y2="150" stroke="#94a3b8" stroke-width="1"/>`
  out += `<text x="547" y="176" font-size="17" font-weight="700" text-anchor="middle" fill="#dc2626">30 checks</text>`
  out += `<text x="547" y="196" font-size="11" text-anchor="middle" fill="#334155">(10 x 3)</text>`
  out += `<rect x="496" y="206" width="102" height="34" rx="8" fill="#dcfce7" stroke="#047857" stroke-width="2"/>`
  out += `<text x="547" y="228" font-size="12" font-weight="700" text-anchor="middle" fill="#047857">verified</text>`
  /* footer */
  out += `<text x="${W / 2}" y="300" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">finding would try 2¹⁰ = 1024 settings; checking spends 30 checks (10 x 3)</text>`
  out += `<text x="${W / 2}" y="320" font-size="10.5" text-anchor="middle" fill="#64748b">the checker never searches — it only ticks what it was handed</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A three-stage flow. First, a card holding ten handed switches, some set up and some set down. Second, ten clause rows of the formula, each carrying three ticked literal checks. Third, a ledger totalling three checks per clause across ten clauses: thirty checks, written ten times three, under a green verified stamp. The footer compares finding, which would try 1024 settings, with checking, which spends only thirty checks, and notes that the checker never searches.">${out}</svg>`
}

blocks13a = [
  { kind: 'para', text: 'Picture the biggest library you have ever seen. Walk past every shelf you have ever read. The lamps get quieter. The carpet gets older. And at the very back wall stand two doors, side by side. The left door is painted red and says LIMITS. The right door is painted violet and says LEARNING. This lesson is the last walk of the whole book, and the walk ends exactly here.' },
  { kind: 'para', text: 'Before the doors, sit with me on the steps. You already own two small keys. One key is a habit: count the cost before you trust the speed. The other key is a promise: every number you met in this book was computed before it was written. Today we turn both keys one last time. Then we hand them forward, knock on both doors, and read the map together.' },
  { kind: 'para', text: 'Here is the whole plan in five small sentences. The LIMITS door shows the exponential census one final time. It shows the checker spending its 30 checks (10 x 3). It names the two friends who proved the first hard doors in 1971 and 1972. The LEARNING door names the data-bearing cousins honestly and does not teach them. Then the book counts its own shelves — 44 lessons over 10 chapters (34 + 7 + 3) — folds up its map, and puts the map in your hands.' },
  { kind: 'heading', text: 'Two Doors at the Far End' },
  { kind: 'figure', caption: 'The two-door picture. The shelves behind you hold the nine chapters you already walked; the reader carries the map forward. The LIMITS door shows the census $2^{10}$ = 1024, $2^{20}$ = 1,048,576 and $2^{64}$ ~ 584.5 years beside the 30-check witness and the Cook-Levin 1971 plaque. The LEARNING door lists the data-bearing cousins: fingerprints, samplers, nearness.', svg: twoDoorsSvg() },
  { kind: 'para', text: 'The LIMITS door is a door with a price tag nailed to it. The tag reads: some puzzles double with every extra switch. Add a switch, and the work doubles. Add ten, and it multiplies by 1024. No clever shopper bargains that down by much. The door exists so you recognize the tag before you pay it.' },
  { kind: 'para', text: 'The LEARNING door is different. Nothing behind it is a trap. It is simply not this book. Some cousins of ours eat data instead of proofs. We will name them at the threshold, wave goodbye, and stay honest about who teaches them next. Naming is our job. Teaching is another shelf.' },
  { kind: 'terms', items: [
    { term: 'the exponential census', def: 'The counted family of doubling numbers: 2¹⁰ = 1024 settings at ten switches, 2²⁰ = 1,048,576 at twenty, and 2⁶⁴ ~ 584.5 years at one operation per nanosecond for the sixty-four-switch brute force.' },
    { term: 'the handed attempt', def: 'The claimed answer a checker receives — for a true-false puzzle, one setting for every switch. It promises nothing until it is checked.' },
    { term: 'verification', def: 'The cheap re-check of a handed attempt. Our witness prices it at 10 clauses x 3 literals = 30 checks — the gentle side of the LIMITS door.' },
    { term: 'the data-bearing cousins', def: 'Techniques whose power comes from the data they carry — fingerprints, random samples, nearness promises — the raw material Machine Learning eats for breakfast.' },
    { term: 'the hand-off map', def: 'The closing agreement of this book: ToC the limits, ML the data-bearing cousins. One sentence, two shelves.' },
    { term: 'a register', def: 'A number the prose may assert because the pin engine computed it first. An invented number is not a register; it is a guess in a costume.' },
  ] },
  { kind: 'heading', text: 'The Exponential Census, One Last Time' },
  { kind: 'para', text: 'Pick up the census where we first set it down. One true-false switch offers 2 settings. Two switches offer 4. Ten switches offer $2^{10}$. The engine writes it plainly: **2¹⁰ = 1024**. That is the whole engine of the limit — one doubling per switch, patiently compounded.' },
  { kind: 'para', text: 'Twenty switches: **2²⁰ = 1,048,576**. Thirty: 1,073,741,824. The digits pile up like unwashed dishes. By sixty-four switches the count is 18,446,744,073,709,551,616 — twenty digits long, more than the seconds that have ticked since the universe began. The ladder never rests, and it never apologizes.' },
  { kind: 'equation', latex: '2^{10} = 1024, \\qquad 2^{20} = 1{,}048{,}576, \\qquad 2^{64} = 18{,}446{,}744{,}073{,}709{,}551{,}616', note: 'The exponential census at three stops on the ladder — ten switches, twenty switches, sixty-four switches. Every digit of the last count is exact.' },
  { kind: 'figure', caption: 'The census drawn on a digit ladder. Each bar grows by the number of digits the count carries, which is the only honest way to let 1024 and a twenty-digit number share one picture. The last bar carries its clock reading: $2^{64}$ ~ 584.5 years at 1 op/ns.', svg: censusLadder13() },
  { kind: 'para', text: 'Now hang a clock under the census. Our friendly machine performs one operation per nanosecond — one billion tiny steps every second. A brute-force run of $2^{64}$ operations then waits **2⁶⁴ ~ 584.5 years at 1 op/ns**. Not days. Not months. More than five centuries, for a puzzle small enough to write on a card.' },
  { kind: 'derivation', title: 'From $2^{64}$ operations to 584.5 years', statement: 'Our machine performs one operation per nanosecond. How long does a brute-force run of $2^{64}$ operations wait? Walk the units down, one ladder at a time.', steps: [
    { label: 'Count the operations', formula: '2^{64} = 18{,}446{,}744{,}073{,}709{,}551{,}616', explanation: 'The engine writes the full count first, all twenty digits, with no rounding anywhere.' },
    { label: 'Nanoseconds into seconds', formula: '\\frac{2^{64}}{10^{9}} \\approx 1.8447 \\times 10^{10}\\ \\text{seconds}', explanation: 'Now, one second holds one billion nanoseconds, so one billion operations fill one second, and about 18.4 billion seconds remain.' },
    { label: 'Seconds into days', formula: '\\frac{1.8447 \\times 10^{10}}{86{,}400} \\approx 213{,}504\\ \\text{days}', explanation: 'So, one day holds 86,400 seconds, and the pile becomes about 213,504 days.' },
    { label: 'Days into years', formula: '\\frac{213{,}504}{365.25} \\approx 584.5\\ \\text{years}', explanation: 'Hence a year carries 365.25 days on average, and one more division lands the reading.' },
  ], result: 'A brute-force run of 2⁶⁴ operations waits 2⁶⁴ ~ 584.5 years at 1 op/ns — the pinned reading of the LIMITS door.' },
  { kind: 'para', text: 'Feel what the reading means. Sixty-four switches is a tiny puzzle. You could draw all sixty-four switches on one playing card. The doubling turned a card-sized puzzle into a five-century wait. That is why the door exists: so the price is read before the climb begins.' },
  { kind: 'callout', tone: 'insight', title: 'Why repeat the census on the last day', text: 'Because every trick you learned in chapters two to nine was quietly fighting this census. Recurrences tamed the doubling. Hashing spread the crowd out. Dynamic programming paid storage to buy time. Greedy bought speed with a proof. The census is the opponent the whole book trained against, and today you meet it once more — not as a scare, as a settled score. In five-year-old words: you have already learned every polite way to say no to a very big number.' },
  { kind: 'heading', text: 'The Checker and Its Thirty Ticks' },
  { kind: 'para', text: 'The gentle half of the LIMITS door is a checker. Hand the checker a finished attempt — one setting for every switch. The checker does not hunt for an answer. It only inspects the one it was handed. This inspecting job is called verification, and it is the friendliest job in the whole theory.' },
  { kind: 'para', text: 'Our witness puzzle is a formula with 10 clauses, and each clause is a little or-group of 3 literals. A literal is a switch or its negation — this switch is up, or this switch is down. To verify a handed setting, the checker reads each literal and asks one tiny question: does this literal come out true under the handed setting?' },
  { kind: 'para', text: 'Now count the tiny questions. Each clause holds 3 literals, so one clause costs 3 checks. Ten clauses wait in line. The bill reads **10 clauses x 3 literals = 30 checks**. That is the pinned witness of this door: verification is a two-digit job even when finding is a four-digit one.' },
  { kind: 'equation', latex: 'T_{\\text{verify}} = (\\text{clauses}) \\times (\\text{literals per clause}) = 10 \\times 3 = 30', note: 'The verification ledger — 10 clauses x 3 literals = 30 checks, one look-up per literal, and not one search anywhere.' },
  { kind: 'figure', caption: 'The 30-check verification flow. A handed setting of ten switches walks ten clause rows; each row spends three single-literal checks; the ledger closes at 30 checks (10 x 3) and the stamp lands. The footer keeps the two jobs apart: finding would face $2^{10}$ = 1024 settings, checking spends only thirty ticks.', svg: verifyFlow13() },
  { kind: 'callout', tone: 'definition', title: 'Verifying a 3-CNF assignment', text: 'An assignment of the switches is said to verify against a 3-CNF formula if every clause contains at least one literal that is true under the assignment, confirmed by checking each literal exactly once. In five-year-old words: every little or-group must hold at least one happy member. Tick the three members of each group; if any tick lights up, the group passes. Ten groups, three ticks each, thirty ticks in all.' },
  { kind: 'example', title: 'One full pass over the witness formula', steps: [
    'Sol. Take the witness formula with 10 clauses of 3 literals each, and a handed setting for its 10 switches.',
    'Now, verify clause by clause: each clause costs one look-up per literal, so each row costs 3 checks.',
    'So, the running tally climbs in threes: 3, 6, 9, and up the ten rows it goes.',
    'Now, the last row closes the ledger at $10 \\times 3 = 30$ checks, and every clause has found its happy member.',
    'Hence one verification pass costs 30 checks (10 x 3) — the pinned gentle side of the LIMITS door.',
  ], answer: '30 checks (10 x 3) to verify one handed assignment' },
  { kind: 'callout', tone: 'theorem', title: 'The gentle-side theorem', text: 'Every answer that can be checked quickly can also be found slowly: walk all $2^{10} = 1024$ settings and verify each one at 10 clauses x 3 literals = 30 checks. The finder\'s bill is the search space times the checking bill — slow, correct, and always available. In five-year-old words: there is always a sure way that just tries everything and ticks it. Whether some dramatically faster sure way exists for every such puzzle is the open question the Theory of Computation now owns.' },
  { kind: 'callout', tone: 'warn', title: 'Checking is not finding', text: 'Two numbers share this doorstep and they must never swap seats. Finding from scratch would try all 2¹⁰ = 1024 settings. Checking a handed setting costs 30 checks (10 x 3). If a question asks what verification costs, the answer is 30. If it asks what brute force faces, the answer is 1024. Mixing the two is the classic slip this door was built to catch.' },
  { kind: 'para', text: 'Who first proved that such doors must exist — that some puzzles are hard to find yet easy to check? Two names sit on a small bronze plaque beside the LIMITS door. Read it slowly, because the dates are pinned and the pins hold up the whole frontier.' },
  { kind: 'callout', tone: 'historical', title: 'The bronze plaque: Cook, Levin, Karp', text: 'In 1971, Stephen Cook proved that satisfiability is NP-complete — the first problem shown to be as hard as every checkable problem at once. Leonid Levin, working independently that same year, reached the same doorstep from the other side of the world; together the result is remembered as Cook-Levin 1971. In 1972, Richard Karp published his famous list: 21 everyday-looking problems — clique, knapsack and set cover among them — all carried to the same doorstep by the same proof trick, walked from problem to problem. The plaque reads Cook-Levin 1971; Karp 1972 with 21 problems. Two pins, one doorway.' },
  { kind: 'para', text: 'Notice what the plaque does not say. It does not say fast finding is impossible. Nobody has ever proved that. It says something stranger and stronger: if you promise a fast finder for any one of these problems, you have promised it for all of them. That promise is the biggest open question in computer science. From here it belongs to the Theory of Computation — the next course on your shelf — and this book hands it over with a bow.' },
]
}

let blocks13b: Block[]
{ // seat 13 part b (CS RUN 80 swarm)

/* ================================================================== */
/* 10.3 THE DOORSTEPS: LIMITS AND LEARNING — CS RUN 80, seat alg13,     */
/* part B. The hand-off map (ToC the limits, ML the data-bearing        */
/* cousins), the learning door with its data-bearing cousins named not  */
/* taught, the book's closing arithmetic 44 lessons over 10 chapters    */
/* (34 + 7 + 3), the four poles (CLRS theory, Skiena catalog craft,     */
/* Sedgewick implementations, the Grokking on-ramp), the promise kept   */
/* (every register engine-pinned before its prose, per pin_check_alg10  */
/* .py: 2^10 = 1024; 2^20 = 1,048,576; 2^64 ~ 584.5 years; 30 checks    */
/* (10 x 3); Cook-Levin 1971; Karp 1972 with 21 problems), the 5x5 quiz */
/* pinned to the key [0,3,0,1,4], and the formula cards. SVG law as in  */
/* part A: sanctioned palette, aria-label on every svg, Unicode         */
/* superscripts only inside SVG text, no caret in plain text.           */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill13b(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Body figure 4 — the hand-off map. One parcel station in the middle,   */
/* two shelves at the sides: the limits go to ToC, the data-bearing      */
/* cousins go to ML. Both short pills carry the pinned map tokens.       */
function handOffMapSvg(): string {
  const W = 640
  const H = 360
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a13b-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#dc2626"/></marker><marker id="a13b-vio" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#7c3aed"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The hand-off map: which shelf takes which parcel</text>`
  /* left shelf — ToC */
  out += `<rect x="24" y="64" width="190" height="120" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>`
  out += `<rect x="32" y="72" width="174" height="22" rx="5" fill="#dc2626"/>`
  out += `<text x="119" y="87" font-size="9.5" font-weight="700" text-anchor="middle" fill="#ffffff">ToC — Theory of Computation</text>`
  out += `<text x="34" y="112" font-size="10" fill="#334155">the proof theory from here</text>`
  out += `<text x="34" y="129" font-size="10" fill="#334155">hardness proofs and reductions</text>`
  out += `<text x="34" y="146" font-size="10" fill="#334155">complexity classes</text>`
  out += `<text x="34" y="163" font-size="10" fill="#334155">the P versus NP question</text>`
  out += pill13b(30, 194, 'ToC the limits', '#fee2e2', '#dc2626')
  /* right shelf — ML */
  out += `<rect x="426" y="64" width="190" height="120" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>`
  out += `<rect x="434" y="72" width="174" height="22" rx="5" fill="#7c3aed"/>`
  out += `<text x="521" y="87" font-size="9.5" font-weight="700" text-anchor="middle" fill="#ffffff">ML — Machine Learning</text>`
  out += `<text x="436" y="112" font-size="10" fill="#334155">hashing's fingerprinting</text>`
  out += `<text x="436" y="129" font-size="10" fill="#334155">the randomized samplers</text>`
  out += `<text x="436" y="146" font-size="10" fill="#334155">the approximation's</text>`
  out += `<text x="436" y="163" font-size="10" fill="#334155">nearness promises</text>`
  out += pill13b(430, 194, 'ML the data-bearing cousins', '#dbeafe', '#7c3aed')
  /* the parcel station in the middle */
  out += `<rect x="245" y="150" width="150" height="64" rx="10" fill="#1e293b"/>`
  out += `<text x="320" y="178" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">the algorithm map</text>`
  out += `<text x="320" y="196" font-size="10" text-anchor="middle" fill="#94a3b8">this book, chapters 1-10</text>`
  out += `<line x1="245" y1="182" x2="218" y2="150" stroke="#dc2626" stroke-width="2.2" marker-end="url(#a13b-red)"/>`
  out += `<line x1="395" y1="182" x2="422" y2="150" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#a13b-vio)"/>`
  /* footer */
  out += `<text x="${W / 2}" y="252" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">named here, taught there — no parcel is taught twice</text>`
  out += `<text x="${W / 2}" y="272" font-size="10.5" text-anchor="middle" fill="#64748b">ToC owns the proof theory from here; ML takes the data-bearing cousins</text>`
  out += pill13b(261, 290, 'the hand-off map', '#dcfce7', '#047857')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A map with one parcel station and two shelves. The centre box is the algorithm map, this book, chapters one to ten. An arrow runs left to a shelf headed ToC, Theory of Computation, which takes the proof theory from here, hardness proofs and reductions, complexity classes, and the P versus NP question; its pill reads ToC the limits. An arrow runs right to a shelf headed ML, Machine Learning, which takes hashing fingerprints, the randomized samplers, and the approximation nearness promises; its pill reads ML the data-bearing cousins. The footer reads: named here, taught there, no parcel is taught twice.">${out}</svg>`
}

/* Body figure 5 — the book's own census. Ten chapter spines with their  */
/* true lesson counts (6, then 4 x 7, then 7 and 3), brackets summing    */
/* 34 + 7 + 3, the 44-lesson card, and the four poles under the beam.    */
function bookCensusSvg(): string {
  const W = 640
  const H = 380
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The book's own census: 44 lessons over 10 chapters (34 + 7 + 3)</text>`
  /* the shelf board */
  out += `<rect x="20" y="200" width="600" height="8" rx="3" fill="#cbd5e1"/>`
  /* chapter 1 */
  out += `<rect x="40" y="56" width="34" height="144" rx="3" fill="#dbeafe" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="57" y="48" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">6</text>`
  out += `<text x="57" y="192" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">1</text>`
  /* chapters 2-8 */
  for (let i = 0; i < 7; i++) {
    const x = 84 + i * 34
    out += `<rect x="${x}" y="92" width="30" height="108" rx="3" fill="${i % 2 === 0 ? '#e2e8f0' : '#dbeafe'}" stroke="#94a3b8" stroke-width="1.5"/>`
    out += `<text x="${x + 15}" y="84" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">4</text>`
    out += `<text x="${x + 15}" y="192" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">${i + 2}</text>`
  }
  /* chapter 9 */
  out += `<rect x="326" y="44" width="40" height="156" rx="3" fill="#2563eb" stroke="#1e293b" stroke-width="1.5"/>`
  out += `<text x="346" y="36" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">7</text>`
  out += `<text x="346" y="192" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">9</text>`
  /* chapter 10 */
  out += `<rect x="372" y="104" width="40" height="96" rx="3" fill="#7c3aed" stroke="#1e293b" stroke-width="1.5"/>`
  out += `<text x="392" y="96" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">3</text>`
  out += `<text x="392" y="192" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">10</text>`
  /* brackets under the shelf */
  out += `<path d="M40,214 L40,224 L318,224 L318,214" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="179" y="242" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">chapters 1-8: 34 lessons together</text>`
  out += `<path d="M326,214 L326,224 L366,224 L366,214" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="343" y="242" font-size="10.5" text-anchor="middle" fill="#334155">ch 9: 7</text>`
  out += `<path d="M372,214 L372,224 L412,224 L412,214" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`
  out += `<text x="397" y="242" font-size="10.5" text-anchor="middle" fill="#334155">ch 10: 3</text>`
  /* the total card */
  out += `<rect x="440" y="70" width="180" height="100" rx="10" fill="#dcfce7" stroke="#047857" stroke-width="2"/>`
  out += `<text x="530" y="104" font-size="24" font-weight="700" text-anchor="middle" fill="#047857">44</text>`
  out += `<text x="530" y="124" font-size="11" text-anchor="middle" fill="#1e293b">lessons over</text>`
  out += `<text x="530" y="140" font-size="11" text-anchor="middle" fill="#1e293b">10 chapters</text>`
  out += `<text x="530" y="158" font-size="11.5" font-weight="700" text-anchor="middle" fill="#047857">34 + 7 + 3</text>`
  /* the four poles under the beam */
  out += `<text x="320" y="266" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">the four poles, kept whole</text>`
  out += `<rect x="20" y="272" width="600" height="8" rx="3" fill="#334155"/>`
  const poles = [
    { x: 30, name: 'CLRS theory', sub: 'definitions + proofs', fill: '#dbeafe', stroke: '#2563eb', ink: '#1e293b' },
    { x: 182, name: 'Skiena catalog craft', sub: 'recognize the family', fill: '#dcfce7', stroke: '#047857', ink: '#047857' },
    { x: 334, name: 'Sedgewick implementations', sub: 'running code, honest', fill: '#fef9c3', stroke: '#94a3b8', ink: '#334155' },
    { x: 486, name: 'Grokking on-ramp', sub: 'pictures before symbols', fill: '#fee2e2', stroke: '#dc2626', ink: '#dc2626' },
  ]
  poles.forEach((p) => {
    out += `<rect x="${p.x}" y="280" width="142" height="72" rx="6" fill="${p.fill}" stroke="${p.stroke}" stroke-width="1.5"/>`
    out += `<text x="${p.x + 71}" y="312" font-size="10" font-weight="700" text-anchor="middle" fill="${p.ink}">${p.name}</text>`
    out += `<text x="${p.x + 71}" y="330" font-size="9.5" text-anchor="middle" fill="#64748b">${p.sub}</text>`
  })
  out += `<rect x="20" y="352" width="600" height="6" rx="3" fill="#cbd5e1"/>`
  out += `<text x="320" y="374" font-size="10.5" text-anchor="middle" fill="#64748b">four poles hold one shelf — drop one and the census sags</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A shelf of ten chapter spines. Chapter one carries six lessons, chapters two to eight carry four each, thirty-four in all; chapter nine carries seven; chapter ten carries three. A green card totals it: 44 lessons over 10 chapters, written 34 + 7 + 3. Below the shelf, a beam rests on four pillars labelled CLRS theory, Skiena catalog craft, Sedgewick implementations, and Grokking on-ramp.">${out}</svg>`
}

/* Body figure 6 — the promise kept: the pin-before-prose loop. Engine    */
/* counts, register pinned, prose asserts, verifier greps, round again.   */
function pinPromiseSvg(): string {
  const W = 640
  const H = 320
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a13b-grey" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#64748b"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The promise kept: every register engine-pinned before its prose</text>`
  /* clockwise loop arrows first, then nodes on top */
  out += `<line x1="392" y1="62" x2="516" y2="144" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#a13b-grey)"/>`
  out += `<line x1="516" y1="196" x2="392" y2="250" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#a13b-grey)"/>`
  out += `<line x1="248" y1="275" x2="124" y2="196" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#a13b-grey)"/>`
  out += `<line x1="124" y1="144" x2="248" y2="66" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#a13b-grey)"/>`
  out += `<rect x="250" y="42" width="140" height="46" rx="10" fill="#2563eb"/>`
  out += `<text x="320" y="70" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">the engine counts</text>`
  out += `<rect x="470" y="147" width="150" height="46" rx="10" fill="#047857"/>`
  out += `<text x="545" y="175" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">the register is pinned</text>`
  out += `<rect x="250" y="252" width="140" height="46" rx="10" fill="#7c3aed"/>`
  out += `<text x="320" y="273" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">the prose asserts</text>`
  out += `<text x="320" y="289" font-size="9.5" text-anchor="middle" fill="#ffffff">only pinned numbers</text>`
  out += `<rect x="20" y="147" width="150" height="46" rx="10" fill="#dc2626"/>`
  out += `<text x="95" y="175" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">the verifier greps</text>`
  out += `<text x="95" y="191" font-size="9.5" text-anchor="middle" fill="#ffffff">the pinned token</text>`
  out += `<text x="320" y="162" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">the promise kept</text>`
  out += `<text x="320" y="182" font-size="10.5" text-anchor="middle" fill="#64748b">count first, write second</text>`
  /* pinned token examples floating at the corners */
  out += `<text x="95" y="40" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">30 checks (10 x 3)</text>`
  out += `<text x="545" y="40" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">2¹⁰ = 1024</text>`
  out += `<text x="95" y="310" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">Cook-Levin 1971</text>`
  out += `<text x="545" y="310" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">44 lessons</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A four-node loop drawn clockwise with dashed arrows. The engine counts, the register is pinned, the prose asserts only pinned numbers, the verifier greps the pinned token, and the loop returns to the engine. In the centre: the promise kept, count first, write second. Four example tokens float at the corners: thirty checks, 1024, Cook-Levin 1971, and 44 lessons.">${out}</svg>`
}

blocks13b = [
  { kind: 'heading', text: 'The Hand-Off Map' },
  { kind: 'para', text: 'Every library keeps a forwarding ledger: which shelf takes which topic when one book ends. Ours fits in one sentence. **Theory of Computation owns the proof theory from here. Machine Learning takes the data-bearing cousins.** We even drew it as a map, because maps outlive goodbyes.' },
  { kind: 'para', text: 'The short form of the map reads **ToC the limits, ML the data-bearing cousins**. ToC is the nickname for the Theory of Computation — the subject that owns automata, computability, complexity classes and reductions. ML is the nickname for Machine Learning — the subject that owns programs which improve from data. Both shelves hold real books for another day. Today we only label the parcels.' },
  { kind: 'figure', caption: "The hand-off map. The left shelf receives the limits: the proof theory from here, hardness proofs and reductions, complexity classes, and the P versus NP question — its pill reads ToC the limits. The right shelf receives the data-bearing cousins: hashing's fingerprinting, the randomized samplers, the approximation's nearness promises — its pill reads ML the data-bearing cousins. Named here; taught there.", svg: handOffMapSvg() },
  { kind: 'table', caption: 'The forwarding ledger, parcel by parcel. The first three parcels are limits-side; the last three carry their power in data.', head: ['the parcel', 'the shelf that takes it', 'why it lands there'], rows: [
    ['the proof theory (hardness, reductions, classes)', 'Theory of Computation', 'the limits need proofs, not just prices'],
    ['the exponential census', 'Theory of Computation', 'doubling is the floor the proofs stand on'],
    ['the P versus NP question', 'Theory of Computation', 'the open question belongs with the proof keepers'],
    ["hashing's fingerprinting", 'Machine Learning', 'a fingerprint of a long input is a feature in training clothes'],
    ['the randomized samplers', 'Machine Learning', 'drawing fair samples is how learning meets a wide world'],
    ["the approximation's nearness promises", 'Machine Learning', 'a proved nearness is the guarantee a learned model aspires to'],
  ] },
  { kind: 'para', text: 'Three parcels cross the left threshold, and honesty asks us to name them without teaching them. *Diagonalization* builds an object that differs from every object on a listed page. *Complexity classes* sort problems into clubs beyond P and NP — clubs for little memory, for random bits, for counting. *Reductions* carry hardness from one problem to the next, exactly the walk Karp made in 1972 across his 21 problems. We name them; we do not open them. They are the next course, not this one.' },
  { kind: 'heading', text: 'The Learning Door and Its Cousins' },
  { kind: 'para', text: 'Now the violet door. Machine Learning is the craft of programs that get better as they see more data. This book does not teach that craft — whole shelves elsewhere in the library own it. But three of our cousins carry data the way bees carry pollen, and it would be dishonest to walk past without naming them.' },
  { kind: 'para', text: "The first cousin is **hashing's fingerprinting**. A rolling fingerprint boils a long string into a short stamp that almost never lies, the way our string-matching lesson slid a hash window across a text. A Bloom filter boils a whole set into a row of bits, as the randomized chapter built it. Learning systems eat exactly this: short, faithful stamps of long, messy inputs." },
  { kind: 'para', text: 'The second cousin is **the randomized sampler**. When counting exactly is hopeless, draw fair random items and measure the draw — the birthday surprise, the quicksort pivot, the expected-time sketches. Learning does the same dance: sample the world, train on the sample, trust the estimate. Our birthday arithmetic was the first rung of that ladder.' },
  { kind: 'para', text: "The third cousin is **the approximation's nearness promise**. When the best answer cannot be found in this lifetime, ship a good answer with a proved distance from best — the double-tree tour within 1.5 of optimal, the vertex cover at most twice too big. Learning pipelines keep the same habit: report the answer with a promise beside it." },
  { kind: 'callout', tone: 'definition', title: 'Data-bearing cousin', text: 'A technique is said to be a data-bearing cousin if its power on new problems comes chiefly from the data it carries — a fingerprint of the input, a drawn sample, a measured nearness — rather than from a closed-form recipe. In five-year-old words: some helpers do not finish the puzzle for you. They hand you a tidy snack made from the puzzle, and somebody else learns from the snack.' },
  { kind: 'callout', tone: 'warn', title: 'Named is not taught', text: 'One honest line before the violet door closes. Naming a cousin is not teaching it. No training loops, no loss functions, no models live in this book. If you leave claiming you learned Machine Learning here, the door has been misread. You learned where Machine Learning grabs its groceries — which is a true, small, useful thing to know, and it is all this book promises.' },
  { kind: 'terms', items: [
    { term: 'fingerprint', def: 'A short stamp computed from a long input, built to differ whenever the inputs differ — the rolling hash of the string-matching lesson and the Bloom filter of the randomized lesson are this book\'s exhibits.' },
    { term: 'sampler', def: 'A procedure that draws fair random items and estimates the whole from the drawing — the engine behind expected-time pivots and the birthday surprise.' },
    { term: 'nearness promise', def: 'A proved distance from the best answer, shipped beside a good answer — the approximation family\'s signature move, as in the double-tree tour within 1.5 of optimal.' },
    { term: 'feature', def: 'Machine Learning\'s name for a fingerprint it plans to eat: one measured property of one example, small enough to store and useful enough to learn from.' },
    { term: 'generalization', def: 'Machine Learning\'s goal — doing well on data never seen. The question begins the moment our map ends.' },
    { term: 'diagonalization', def: 'The ToC-side trick of building an object that differs from every object on a listed page — named at the door, taught in the next course.' },
  ] },
  { kind: 'heading', text: 'The Book Closes: 44 Lessons over 10 Chapters' },
  { kind: 'para', text: 'Turn the census inward, one last time, onto the book itself. The book closes at **44 lessons over 10 chapters (34 + 7 + 3)**. Thirty-four lessons built the engines: the idea, the analysis, the divide-and-conquer, the sorting, the searching, the graphs, the dynamic programming, the greedy proof duty. Seven lessons walked the frontier of chapter nine. Three lessons — this one the last — close chapter ten and the whole story.' },
  { kind: 'para', text: 'The sum is small enough to check by hand. $34 + 7 = 41$, and $41 + 3 = 44$. Before chapter ten landed, the registry read 41 lessons over 9 chapters. The final chapter adds exactly 3 — the map with costs, the catalog craft, and these doorsteps. Nothing else moved.' },
  { kind: 'figure', caption: "The book's own census on one shelf. Chapter one stacks 6 lessons, chapters two to eight stack 4 each — 34 together; chapter nine adds 7 frontier lessons; chapter ten closes the cover with 3. The card reads 44 lessons over 10 chapters (34 + 7 + 3), and the whole shelf rests on the four poles.", svg: bookCensusSvg() },
  { kind: 'para', text: 'Under the shelf stand **the four poles** — and they never wobbled once in ten chapters. CLRS theory gave the definitions, the theorems and the proof discipline. Skiena catalog craft gave the war stories and the reading discipline: recognize the family before you reach for a tool. Sedgewick implementations gave running code and engineering honesty. The Grokking on-ramp gave pictures before symbols, so a five-year-old could walk in the front door. Keep all four poles whole and the map stays a map.' },
  { kind: 'table', caption: 'The four-pole arc, pole by pole. Each pole lent the book a different strength, and each appears in every lesson, not just its favourite chapters.', head: ['the pole', 'what it lent this book', 'where you met it'], rows: [
    ['CLRS theory', 'definitions, theorems, proof discipline', 'every definition and theorem box'],
    ['Skiena catalog craft', 'recognize the family first, then reach', 'the catalog craft of chapter ten'],
    ['Sedgewick implementations', 'running code and engineering honesty', 'the algorithm blocks of every lesson'],
    ['the Grokking on-ramp', 'pictures before symbols, always', 'the home-first opening of every lesson'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'A map, not a maze', text: 'Ask what kind of thing this field is, and the four poles answer together: a theory, a catalog, a workshop, and a doorway. Drop any one pole and the shelf sags. Theory without a catalog cannot recognize. A catalog without code cannot run. Code without pictures cannot welcome. This book kept all four standing from the first page to the last — and so should you, in every course you take next.' },
  { kind: 'heading', text: 'The Promise This Book Kept' },
  { kind: 'para', text: 'One promise ran under every chapter, quiet as a floorboard: **every register engine-pinned before its prose**. The pin engine computed each number first — the 1024, the 1,048,576, the 584.5 years, the 30 checks (10 x 3), the 44. Only then did the prose assert them. You never met an invented number in this book. That is rare, and it was on purpose.' },
  { kind: 'figure', caption: 'The promise, drawn as a loop. The engine counts first; the register is pinned as a token; the prose asserts only what was pinned; the verifier greps the token and complains at any drift. Round the loop goes — ten chapters wide, from $2^{10}$ = 1024 all the way to 44 lessons.', svg: pinPromiseSvg() },
  { kind: 'para', text: 'Why should you care about a publishing habit? Because a textbook that invents numbers is a treasure map with fake rivers. Because you will write reports, and the same law will serve you: count first, then claim. The loop in the figure is small enough to carry in your head — the engine counts, the register is pinned, the prose asserts, the verifier greps.' },
  { kind: 'list', items: [
    'Price every new problem you meet: count its switches, its census, its checking bill.',
    'Recite the hand-off when a topic leaves you: ToC the limits, ML the data-bearing cousins.',
    'Recompute before you repeat: $2^{10}$ = 1024, $2^{20}$ = 1,048,576, and 584.5 years are three taps away.',
    'Keep the four poles on your shelf: a theory, a catalog, a workshop, and a doorway.',
    'Write pin-before-prose into your own notes: count first, pin it, claim it, check it.',
  ] },
  { kind: 'callout', tone: 'exam', title: 'Exam map (honest)', text: 'In GATE-style computer-science papers this doorstep appears as numericals and MCQs: compute $2^{10}$ = 1024 and $2^{20}$ = 1,048,576 settings; convert a $2^{64}$-operation brute force at one operation per nanosecond into about 584.5 years; total a verification bill of 10 clauses x 3 literals = 30 checks; recall Cook-Levin 1971 and Karp 1972 with 21 problems; state P versus NP as the open question; and read a hand-off question as a sorting exercise between proof-side and data-side topics. This is an exam-style map written for practice — not a claim about any real past paper.' },
  { kind: 'quiz', title: 'Doorsteps quiz', items: [
    { q: 'Ten true-false switches carve how many settings?', options: [
      '2¹⁰ = 1024',
      '2²⁰ = 1,048,576',
      '30 checks (10 x 3)',
      '584.5 years',
      '44 lessons',
    ], answer: 0, explain: 'Every switch doubles the count, so ten switches give $2^{10}$ = 1024 — the pinned head of the census. Option two is the twenty-switch register 1,048,576, one full ladder rung higher. Option three is the verification bill, a cost rather than a count of settings. Option four is the clock reading for the sixty-four-switch brute force, and option five is the book\'s own closing count — all true registers, all answering different questions.' },
    { q: 'One verification pass over a 10-clause formula with 3 literals per clause spends how many single-literal checks?', options: [
      '10 checks',
      '1024 checks',
      '3 checks',
      '30 checks',
      '1,048,576 checks',
    ], answer: 3, explain: 'The ledger is clauses times literals per clause: 10 clauses x 3 literals = 30 checks, the pinned 30 checks (10 x 3). Option one counts only the clauses, option three prices a single clause, option two is the ten-switch search space that finding would face, and option five is the twenty-switch census — a real number, but from a different ladder.' },
    { q: 'Which pair of history pins is exactly right?', options: [
      'Cook and Levin in 1971; Karp in 1972 with 21 problems',
      'Cook and Levin in 1972; Karp in 1971 with 21 problems',
      'Cook and Levin in 1971; Karp in 1972 with 30 problems',
      'Cook and Levin in 1970; Karp in 1973 with 21 problems',
      'Cook alone in 1972; Levin and Karp together in 1971 with 30 problems',
    ], answer: 0, explain: 'The pinned plaque reads Cook-Levin 1971 for the first NP-completeness proof and Karp 1972 with 21 problems for the walk that spread it. Option two swaps the two years, option three inflates the list with the 30-check register, option four shifts both dates, and option five reshuffles the names while borrowing the wrong count. The honest dates are 1971 and 1972, and the honest list is 21.' },
    { q: 'In the hand-off map, which parcel goes to which new owner?', options: [
      'The proof theory goes to Machine Learning',
      'The data-bearing cousins go to Machine Learning',
      'The exponential census goes to Machine Learning',
      'The P versus NP question goes to Machine Learning',
      'Nothing leaves this book; the map keeps every topic forever',
    ], answer: 1, explain: 'The map reads ToC the limits, ML the data-bearing cousins: fingerprints, samplers and nearness promises cross to Machine Learning, while the census, the proof theory and the open question stay with the Theory of Computation. Options one, three and four ship limits-side parcels to the violet shelf, and option five denies the hand-off that gives this lesson its name.' },
    { q: 'The book closes with how many lessons across how many chapters?', options: [
      '34 lessons over 3 chapters',
      '7 lessons over 10 chapters',
      '44 chapters over 10 lessons',
      '41 lessons over 10 chapters',
      '44 lessons over 10 chapters (34 + 7 + 3)',
    ], answer: 4, explain: 'The engine pins the closing arithmetic: the book closes at 44 lessons over 10 chapters (34 + 7 + 3) — chapters one to eight carry 34 together, chapter nine adds 7, chapter ten closes with 3. Option one keeps only the first summand, option two keeps only the second, option three swaps chapters with lessons, and option four is the honest pre-chapter-ten census of 41 — one final chapter short of the closing number.' },
  ] },
  { kind: 'formula', name: 'The doubling census', latex: '2^{10} = 1024, \\qquad 2^{20} = 1{,}048{,}576', note: 'every new switch doubles the settings: ten switches make 1024, twenty make 1,048,576 — the pinned head and second rung of the exponential census' },
  { kind: 'formula', name: 'The exponential clock', latex: '2^{64} \\approx 1.845 \\times 10^{19} \\text{ ops} \\approx 584.5 \\text{ years at } 10^{9} \\text{ ops/s}', note: 'at one operation per nanosecond the sixty-four-switch brute force waits $2^{64}$ ~ 584.5 years at 1 op/ns — more than five centuries for a card-sized puzzle' },
  { kind: 'formula', name: 'The verification ledger', latex: 'T_{\\text{verify}} = (\\text{clauses}) \\times (\\text{literals per clause}) = 10 \\times 3 = 30', note: 'one look-up per literal: 10 clauses x 3 literals = 30 checks — the gentle side of the doorstep, priced at thirty ticks' },
  { kind: 'formula', name: 'The ladder rhythm', latex: 'n \\rightarrow n + 10 \\implies \\text{settings} \\times 2^{10} = \\text{settings} \\times 1024', note: 'ten more switches multiply the brute-force count by 1024 — the rhythm the census repeats, and the exact size of the gift a 1024-fold faster machine buys' },
  { kind: 'formula', name: 'The closing arithmetic', latex: '34 + 7 + 3 = 44 \\text{ lessons over } 10 \\text{ chapters}', note: 'the book closes at 44 lessons over 10 chapters (34 + 7 + 3): thirty-four engine lessons, seven frontier lessons, three synthesis lessons' },
  { kind: 'formula', name: 'The hand-off map', latex: '\\text{ToC} \\leftarrow \\text{the limits}, \\qquad \\text{ML} \\leftarrow \\text{the data-bearing cousins}', note: 'Theory of Computation owns the proof theory from here; Machine Learning takes the data-bearing cousins — named, not taught, honestly' },
]
}

let blocks13c: Block[]
{ // seat 13 part c (CS RUN 80 swarm)

/* ================================================================== */
/* 10.3 THE DOORSTEPS: LIMITS AND LEARNING — CS RUN 80, seat alg13,     */
/* part C. The exercises block: L1 / L2 / L3 with 4 + 4 + 4 questions,  */
/* every solution a Sol. / Now, / So, / Hence staircase of full         */
/* sentences with a terminal Hence line and no step numbers. Every      */
/* number re-derives from the pinned registers (2^10 = 1024;            */
/* 2^20 = 1,048,576; 2^64 ~ 584.5 years at 1 op/ns; 10 clauses x 3      */
/* literals = 30 checks, the pinned 30 checks (10 x 3); Cook-Levin      */
/* 1971; Karp 1972 with 21 problems; the hand-off map ToC the limits,   */
/* ML the data-bearing cousins; 44 lessons over 10 chapters (34+7+3))   */
/* or from exercise-only witnesses checked by hand: 1024 / 30 ~ 34.1;   */
/* 1,048,576 x 1024 = 1,073,741,824 = 2^30 at about 1.074 s per         */
/* pin_check_alg10.py; 2^8 = 256; 8 x 2 = 16; 256 / 16 = 16.            */
/* Two solution figures: the census walk and the hand-off trace. SVG    */
/* law as in parts A and B: sanctioned palette, aria-label on every     */
/* svg, Unicode superscripts only inside SVG text, no caret there.      */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill13c(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Solution figure 1 — the census walk. Three stairs of the doubling     */
/* ladder at n = 10, 20, 64, heights by digit count, with the x 1024     */
/* rhythm arrow, the x 2^44 jump, and the 584.5-year clock reading.      */
function censusWalkSvg13(): string {
  const W = 640
  const H = 340
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a13c-grey" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#64748b"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The census walk: three stairs of the doubling ladder</text>`
  /* stair 1 */
  out += `<rect x="70" y="236" width="140" height="44" rx="4" fill="#2563eb"/>`
  out += `<text x="140" y="228" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">2¹⁰ = 1024</text>`
  /* stair 2 */
  out += `<rect x="270" y="203" width="140" height="77" rx="4" fill="#2563eb"/>`
  out += `<text x="340" y="195" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">2²⁰ = 1,048,576</text>`
  /* stair 3 */
  out += `<rect x="470" y="60" width="140" height="220" rx="4" fill="#dc2626"/>`
  out += `<text x="540" y="52" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">2⁶⁴ (the full count)</text>`
  out += `<text x="540" y="80" font-size="10.5" font-weight="700" text-anchor="middle" fill="#ffffff">20 digits</text>`
  /* rhythm arrows and multiplier pills */
  out += `<line x1="214" y1="226" x2="264" y2="206" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#a13c-grey)"/>`
  out += pill13c(206, 178, 'x 1024', '#dbeafe', '#1e293b')
  out += `<line x1="414" y1="196" x2="464" y2="130" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#a13c-grey)"/>`
  out += pill13c(400, 170, 'x 2⁴⁴', '#dbeafe', '#1e293b')
  /* under-base labels */
  out += `<text x="140" y="296" font-size="10.5" text-anchor="middle" fill="#64748b">n = 10</text>`
  out += `<text x="140" y="312" font-size="10" text-anchor="middle" fill="#64748b">1024 ns — a blink</text>`
  out += `<text x="340" y="296" font-size="10.5" text-anchor="middle" fill="#64748b">n = 20</text>`
  out += `<text x="340" y="312" font-size="10" text-anchor="middle" fill="#64748b">about 1.05 ms</text>`
  out += `<text x="540" y="296" font-size="10.5" text-anchor="middle" fill="#64748b">n = 64</text>`
  out += `<text x="540" y="312" font-size="10.5" font-weight="700" text-anchor="middle" fill="#dc2626">584.5 years at 1 op/ns</text>`
  out += `<text x="${W / 2}" y="332" font-size="10.5" text-anchor="middle" fill="#64748b">the same census read at three sizes — the walk the exercises retrace</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three stairs of a census walk. The first stair, 2 to the tenth, holds 1024 settings and passes in 1024 nanoseconds. One arrow labelled x 1024 climbs to the second stair, 2 to the twentieth, holding 1,048,576 settings, about 1.05 milliseconds. A second arrow labelled x 2 to the forty-fourth climbs to the third stair, the full twenty-digit count of 2 to the sixty-fourth, whose clock reading at one operation per nanosecond is about 584.5 years.">${out}</svg>`
}

/* Solution figure 2 — the hand-off trace. Three parcels route to two    */
/* shelves: a hardness proof goes to ToC, a fingerprint plan and a       */
/* nearness promise go to ML. The pinned pills ride under each shelf.    */
function handOffTraceSvg13(): string {
  const W = 640
  const H = 340
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a13c-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#dc2626"/></marker><marker id="a13c-vio" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#7c3aed"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The hand-off trace: three parcels, two shelves</text>`
  out += `<text x="${W / 2}" y="40" font-size="10.5" text-anchor="middle" fill="#64748b">named here, taught there — the trace the exercises re-run</text>`
  /* parcel A */
  out += `<rect x="24" y="56" width="170" height="64" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>`
  out += `<text x="109" y="76" font-size="11" font-weight="700" text-anchor="middle" fill="#dc2626">parcel A</text>`
  out += `<text x="109" y="94" font-size="10" text-anchor="middle" fill="#334155">prove that no fast key</text>`
  out += `<text x="109" y="108" font-size="10" text-anchor="middle" fill="#334155">exists</text>`
  /* parcel B */
  out += `<rect x="24" y="150" width="170" height="64" rx="10" fill="#dbeafe" stroke="#7c3aed" stroke-width="2"/>`
  out += `<text x="109" y="170" font-size="11" font-weight="700" text-anchor="middle" fill="#7c3aed">parcel B</text>`
  out += `<text x="109" y="188" font-size="10" text-anchor="middle" fill="#334155">fingerprint a million</text>`
  out += `<text x="109" y="202" font-size="10" text-anchor="middle" fill="#334155">documents, then learn</text>`
  /* parcel C */
  out += `<rect x="24" y="244" width="170" height="64" rx="10" fill="#dbeafe" stroke="#7c3aed" stroke-width="2"/>`
  out += `<text x="109" y="264" font-size="11" font-weight="700" text-anchor="middle" fill="#7c3aed">parcel C</text>`
  out += `<text x="109" y="282" font-size="10" text-anchor="middle" fill="#334155">ship a tour with a</text>`
  out += `<text x="109" y="296" font-size="10" text-anchor="middle" fill="#334155">proved nearness promise</text>`
  /* routes */
  out += `<line x1="194" y1="88" x2="436" y2="96" stroke="#dc2626" stroke-width="2.2" marker-end="url(#a13c-red)"/>`
  out += `<line x1="194" y1="182" x2="436" y2="244" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#a13c-vio)"/>`
  out += `<line x1="194" y1="276" x2="436" y2="280" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#a13c-vio)"/>`
  /* the ToC shelf */
  out += `<rect x="440" y="56" width="160" height="84" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>`
  out += `<rect x="448" y="64" width="144" height="22" rx="5" fill="#dc2626"/>`
  out += `<text x="520" y="79" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">ToC shelf</text>`
  out += `<text x="520" y="108" font-size="10.5" text-anchor="middle" fill="#334155">the proof theory</text>`
  out += `<text x="520" y="124" font-size="10.5" text-anchor="middle" fill="#334155">from here</text>`
  out += pill13c(460, 146, 'ToC the limits', '#fee2e2', '#dc2626')
  /* the ML shelf */
  out += `<rect x="440" y="196" width="160" height="110" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>`
  out += `<rect x="448" y="204" width="144" height="22" rx="5" fill="#7c3aed"/>`
  out += `<text x="520" y="219" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">ML shelf</text>`
  out += `<text x="520" y="248" font-size="10.5" text-anchor="middle" fill="#334155">the data-bearing</text>`
  out += `<text x="520" y="264" font-size="10.5" text-anchor="middle" fill="#334155">cousins gather here</text>`
  out += pill13c(440, 312, 'ML the data-bearing cousins', '#dbeafe', '#7c3aed')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A routing trace. Parcel A, prove that no fast key exists, routes by a red arrow to the ToC shelf, labelled ToC the limits, where the proof theory lives from here. Parcel B, fingerprint a million documents then learn, and parcel C, ship a tour with a proved nearness promise, both route by violet arrows to the ML shelf, labelled ML the data-bearing cousins. The header reads: named here, taught there.">${out}</svg>`
}

blocks13c = [
  { kind: 'exercises', title: 'Doorsteps exercises', sets: [
    { level: 'L1', questions: [
      { q: 'A true-false puzzle card carries ten switches. How many settings does the whole card offer? Give the count as a power and as a plain number.', solution: [
        'Sol. Every new switch doubles the number of settings, so the total is the product of ten twos.',
        'Now, the product of ten twos is the power $2^{10}$.',
        'So, multiply it out once, carefully: $2^{10} = 1024$.',
        'Hence the card offers $2^{10}$ = 1024 settings — the pinned head of the exponential census.',
      ], answer: '$2^{10}$ = 1024 settings' },
      { q: 'The card grows to twenty switches. Starting from the ten-switch census, how many settings does it offer now, and what multiplier carries you from one census to the other?', solution: [
        'Sol. Ten switches give $2^{10} = 1024$ settings, the pinned first rung.',
        'Now, ten more switches multiply the count by one more factor of $2^{10} = 1024$.',
        'So, the twenty-switch census reads $1024 \\times 1024 = 1{,}048{,}576$, written $2^{20} = 1{,}048{,}576$.',
        'Hence twenty switches offer 2²⁰ = 1,048,576 settings, reached from 1024 by a single x 1024 step — the ladder rhythm itself, shown as the climb in the figure.',
      ], answer: '2²⁰ = 1,048,576 settings; one x 1024 multiplier per ten switches', figures: [
        { caption: 'The census walk for this solution: the 1024 stair climbs by one x 1024 multiplier to the 1,048,576 stair, and the wide 2⁶⁴ stair waits beyond with its 584.5-year clock band.', svg: censusWalkSvg13() },
      ] },
      { q: 'The witness formula has 10 clauses, each an or-group of 3 literals. A checker receives one handed setting for all the switches. How many single-literal checks does one full verification pass cost?', solution: [
        'Sol. The checker verifies by reading literals, one look-up per literal, clause by clause.',
        'Now, one clause holds 3 literals, so one row of the ledger costs $3$ checks.',
        'So, ten clause rows cost $10 \\times 3 = 30$ checks in total.',
        'Hence one full verification pass costs 10 clauses x 3 literals = 30 checks — the pinned 30 checks (10 x 3).',
      ], answer: '30 checks (10 x 3): 10 clauses x 3 literals = 30 checks' },
      { q: 'The patient machine performs one operation per nanosecond. A brute-force run must perform 2⁶⁴ operations. How long does the run wait? Carry the units down step by step.', solution: [
        'Sol. One operation per nanosecond means one billion operations fill one second, since one second holds $10^{9}$ nanoseconds.',
        'Now, $2^{64} = 18{,}446{,}744{,}073{,}709{,}551{,}616$ operations, so divide by one billion: about $1.8447 \\times 10^{10}$ seconds remain.',
        'So, one day holds $86{,}400$ seconds, and the wait becomes about $213{,}504$ days.',
        'Now, one year carries $365.25$ days on average, and one more division lands the reading: about $584.5$ years.',
        'Hence the run waits 2⁶⁴ ~ 584.5 years at 1 op/ns — the pinned clock reading of the LIMITS door.',
      ], answer: '2⁶⁴ ~ 584.5 years at 1 op/ns' },
    ] },
    { level: 'L2', questions: [
      { q: 'The book closes at 44 lessons over 10 chapters. Express the closing arithmetic as a three-part sum, and say what each summand counts.', solution: [
        'Sol. The engine pins the closing arithmetic as three summands: the engine chapters, the frontier chapter, and the synthesis chapter.',
        'Now, read the summands: chapters one to eight carry 34 lessons together, chapter nine adds 7, and chapter ten closes with 3.',
        'So, add once by hand: $34 + 7 = 41$, then $41 + 3 = 44$.',
        'Hence the book closes at 44 lessons over 10 chapters (34 + 7 + 3) — thirty-four engine lessons, seven frontier lessons, three synthesis lessons.',
      ], answer: '44 lessons over 10 chapters (34 + 7 + 3)' },
      { q: 'Sort three parcels through the hand-off map: (a) prove that no fast key exists for a puzzle; (b) fingerprint a million documents before learning from them; (c) ship a tour with a proved nearness promise. Name the shelf that takes each parcel, and why.', solution: [
        'Sol. The map reads ToC the limits, ML the data-bearing cousins, so each parcel is tested for the kind of power it carries.',
        'Now, parcel (a) asks for a proof about all fast algorithms — a limits parcel — so it lands on the Theory of Computation shelf.',
        'So, parcel (b) rides on a fingerprint, which is data a learner will eat, so it crosses the LEARNING door to Machine Learning.',
        'Now, parcel (c) ships a nearness promise, the approximation family\'s data-bearing signature, so it also lands on the Machine Learning shelf.',
        'Hence the trace reads: (a) ToC the limits; (b) ML the data-bearing cousins; (c) ML the data-bearing cousins, exactly as the figure routes them.',
      ], answer: '(a) Theory of Computation; (b) Machine Learning; (c) Machine Learning', figures: [
        { caption: 'The hand-off trace for this solution: parcel A, the hardness proof, ends at the ToC shelf; parcels B and C, the fingerprint plan and the nearness promise, both end at the ML shelf.', svg: handOffTraceSvg13() },
      ] },
      { q: 'On the ten-switch witness, compare the finder with the checker: how many settings does brute force face, how many checks settle one handed setting, and about how many full verifications would the whole brute-force walk be worth?', solution: [
        'Sol. The finder with no hint faces the whole search space, and the census prices it: $2^{10} = 1024$ settings.',
        'Now, the checker prices one handed setting at 10 clauses x 3 literals = 30 checks.',
        'So, compare the two bills honestly: $1024 \\div 30 \\approx 34.1$, so the brute-force walk is worth about thirty-four full verifications.',
        'Hence brute force faces 2¹⁰ = 1024 settings while one verification costs 30 checks (10 x 3) — a finding-to-checking gap of about thirty-four.',
      ], answer: '1024 settings vs 30 checks (10 x 3); the walk is worth about 34 verifications' },
      { q: 'Start at the twenty-switch census 2²⁰ = 1,048,576. Apply the ladder rhythm once. What count results, and how long would that many operations take at one operation per nanosecond?', solution: [
        'Sol. The ladder rhythm says ten more switches multiply the count by $2^{10} = 1024$.',
        'Now, multiply once: $1{,}048{,}576 \\times 1024 = 1{,}073{,}741{,}824$, which is the thirty-switch census $2^{30}$.',
        'So, hang the clock on it: one billion operations fill one second, so $2^{30}$ operations take about $1.074$ seconds.',
        'Hence the rhythm lands at 2³⁰ = 1,073,741,824 settings, about 1.074 seconds at 1 op/ns — one noisy second, thirty switches wide.',
      ], answer: '2³⁰ = 1,073,741,824 settings; about 1.074 seconds at 1 op/ns' },
    ] },
    { level: 'L3', questions: [
      { q: 'A planner card carries 8 on-off switches, and any handed plan is checked in 2 ticks per switch. Price the card both ways: how many settings does brute force face, how many checks settle one handed plan, and is brute force affordable here?', solution: [
        'Sol. Price the search space first: each of the 8 switches doubles the count, so the census reads $2^8 = 256$ settings.',
        'Now, price the gentle side: one handed plan is checked in $8 \\times 2 = 16$ ticks.',
        'So, compare the bills: $256$ settings against $16$ checks, a finding-to-checking gap of $256 \\div 16 = 16$.',
        'Now, both bills are small — a patient child could walk all 256 settings before dinner.',
        'Hence the card prices at 2⁸ = 256 settings against 16 checks, and brute force is affordable here; the same ladder reaches 2⁶⁴ ~ 584.5 years at 1 op/ns soon after, so always price before you climb.',
      ], answer: '2⁸ = 256 settings; 16 checks per verification; affordable here — price before you climb' },
      { q: 'A catalogue card claims: "adding ten switches multiplies the brute-force count by 1024, so a machine 1024 times faster buys exactly ten more switches." Verify the claim, and state what it does not promise.', solution: [
        'Sol. Take the claim piece by piece, starting with the multiplier: ten added switches give one extra factor of $2^{10} = 1024$.',
        'Now, the speed side: a machine 1024 times faster performs 1024 times as many operations in the same wait, and $1024 = 2^{10}$, which is exactly ten doublings.',
        'So, both halves agree: ten switches or a 1024-fold faster machine, either one lifts the affordable brute force by exactly ten switches.',
        'Now, what the claim does not promise: any escape from the ladder. The count still doubles per switch, and ten more switches wait past every gift.',
        'Hence the claim verifies — a 1024-fold faster machine buys exactly ten switches, and it promises nothing beyond that.',
      ], answer: 'the claim verifies: 1024 = 2¹⁰, so the gift is exactly ten switches, with no escape from the ladder' },
      { q: 'A learning card says: "fingerprint the documents first, then learn from the fingerprints." In the honest voice of this book, name the shelf the card belongs to and why; then give one example of a fingerprint and one of a nearness promise from your own walk through these ten chapters.', solution: [
        'Sol. The card rides on data: a fingerprint is a short stamp of a long input, and the learning happens on the stamps.',
        'Now, the hand-off map sends every data-bearing cousin to Machine Learning, so the card crosses the LEARNING door.',
        'So, one honest example of a fingerprint from this book: the rolling hash of the string-matching lesson, which stamped windows of text cheaply enough to search at speed.',
        'Now, one honest example of a nearness promise: the double-tree tour of the approximation lesson, shipped within 1.5 of the optimal circuit.',
        'Hence the card belongs to ML the data-bearing cousins — named here, taught there — with the rolling hash as its fingerprint and the 1.5-near tour as its promise.',
      ], answer: 'the card goes to Machine Learning: rolling-hash fingerprints and the 1.5-near tour are its named cousins' },
      { q: 'The promise audit. This book asserted 2¹⁰ = 1024, 2²⁰ = 1,048,576, 2⁶⁴ ~ 584.5 years at 1 op/ns, 30 checks (10 x 3), Cook-Levin 1971, Karp 1972 with 21 problems, and 44 lessons over 10 chapters (34 + 7 + 3). Recompute the four numeric registers by hand, then say what the promise "every register engine-pinned before its prose" protects you from.', solution: [
        'Sol. Recompute the first register: ten twos multiplied give $2^{10} = 1024$.',
        'Now, recompute the second: $1024 \\times 1024 = 1{,}048{,}576$, which is $2^{20}$.',
        'So, recompute the clock: $2^{64}$ operations at one operation per nanosecond come to about $1.8447 \\times 10^{10}$ seconds, or $213{,}504$ days, or about $584.5$ years.',
        'Now, recompute the ledger: 10 clauses x 3 literals = 30 checks (10 x 3), and the closing sum $34 + 7 + 3 = 44$ lessons.',
        'Hence every numeric register recomputes cleanly — 1024, 1,048,576, about 584.5 years, and 30 checks — and the pin-before-prose promise turns authorship errors into arithmetic errors, which you can always catch.',
      ], answer: '1024; 1,048,576; about 584.5 years; 30 checks (10 x 3) — the promise turns trust into recomputation' },
    ] },
  ] },
]
}

