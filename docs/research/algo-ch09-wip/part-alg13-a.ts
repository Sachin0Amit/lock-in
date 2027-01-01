import type { Block } from '../../../src/data/library/types'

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

export const blocks13a: Block[] = [
  { kind: 'para', text: 'Picture the biggest library you have ever seen. Walk past every shelf you have ever read. The lamps get quieter. The carpet gets older. And at the very back wall stand two doors, side by side. The left door is painted red and says LIMITS. The right door is painted violet and says LEARNING. This lesson is the last walk of the whole book, and the walk ends exactly here.' },
  { kind: 'para', text: 'Before the doors, sit with me on the steps. You already own two small keys. One key is a habit: count the cost before you trust the speed. The other key is a promise: every number you met in this book was computed before it was written. Today we turn both keys one last time. Then we hand them forward, knock on both doors, and read the map together.' },
  { kind: 'para', text: 'Here is the whole plan in five small sentences. The LIMITS door shows the exponential census one final time. It shows the checker spending its 30 checks (10 x 3). It names the two friends who proved the first hard doors in 1971 and 1972. The LEARNING door names the data-bearing cousins honestly and does not teach them. Then the book counts its own shelves — 44 lessons over 10 chapters (34 + 7 + 3) — folds up its map, and puts the map in your hands.' },
  { kind: 'heading', text: 'Two Doors at the Far End' },
  { kind: 'figure', caption: 'The two-door picture. The shelves behind you hold the nine chapters you already walked; the reader carries the map forward. The LIMITS door shows the census 2^10 = 1024, 2^20 = 1,048,576 and 2^64 ~ 584.5 years beside the 30-check witness and the Cook-Levin 1971 plaque. The LEARNING door lists the data-bearing cousins: fingerprints, samplers, nearness.', svg: twoDoorsSvg() },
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
  { kind: 'figure', caption: 'The census drawn on a digit ladder. Each bar grows by the number of digits the count carries, which is the only honest way to let 1024 and a twenty-digit number share one picture. The last bar carries its clock reading: 2^64 ~ 584.5 years at 1 op/ns.', svg: censusLadder13() },
  { kind: 'para', text: 'Now hang a clock under the census. Our friendly machine performs one operation per nanosecond — one billion tiny steps every second. A brute-force run of $2^{64}$ operations then waits **2⁶⁴ ~ 584.5 years at 1 op/ns**. Not days. Not months. More than five centuries, for a puzzle small enough to write on a card.' },
  { kind: 'derivation', title: 'From 2^64 operations to 584.5 years', statement: 'Our machine performs one operation per nanosecond. How long does a brute-force run of $2^{64}$ operations wait? Walk the units down, one ladder at a time.', steps: [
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
  { kind: 'figure', caption: 'The 30-check verification flow. A handed setting of ten switches walks ten clause rows; each row spends three single-literal checks; the ledger closes at 30 checks (10 x 3) and the stamp lands. The footer keeps the two jobs apart: finding would face 2^10 = 1024 settings, checking spends only thirty ticks.', svg: verifyFlow13() },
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
