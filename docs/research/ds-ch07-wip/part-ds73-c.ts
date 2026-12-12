import type { Block } from '../../../src/data/library/types'

/* Seat 7.3 — “The Load-Factor Arithmetic and Rehashing”. Part C: the
   builders ds73RehashSvg() (the 7 → 31 growth: the seven-slot
   register with its chains, the rehash arrow naming fifteen re-seats
   once, and the grown register with the census badges — ten used, six
   lone, four colliding, the chain of three intact at slot 25),
   ds73CostFormulaSvg() (solution — the 1/(1 − α) curve with the four
   bills marked at α = 0.48 and the wall at 0.9) and
   ds73DoublingLadderSvg() (solution — the rungs 1 + 2 + 4 + 8 + 16 =
   31 against the 32 inserts, the per-insert spikes and the amortized
   line) + the LAST third: the rehash walked key by key, the fated
   families arithmetic, the growth law and the amortized ledger, the
   GATE lens, the quiz (pinned key [2, 0, 3, 0, 4]) and the exercises
   (6 questions across L1/L2/L3). */

/* ------------------------------------------------------------------ */
/* THE REHASH PLATE — the growth 7 → 31. Above: the seven-slot        */
/* register with every chain drawn (the three chains of three, the    */
/* two pairs, the two lone keys) at α = 15/7 ≈ 2.14. Middle: the      */
/* growth arrow — the same division hash under the bigger modulus,    */
/* fifteen re-seats, once, O(n). Below: the thirty-one-slot register  */
/* with the used seats colour-coded — emerald lone keys, amber        */
/* colliding pairs, the warning-red chain of three at slot 25 — the   */
/* census pills, the colliding families and the birthday honesty.     */
/* ------------------------------------------------------------------ */
function ds73RehashSvg(): string {
  const W = 980
  const H = 560

  /* the seven-slot register, chains in roster order */
  const before: string[][] = [
    ['Bhaskar', 'Chinmay', 'Kiran'],
    ['Mandar'],
    ['Esha', 'Harsh', 'Omkar'],
    ['Divya', 'Jayant'],
    ['Lalita'],
    ['Anaya', 'Niraja'],
    ['Farid', 'Gauri', 'Indrayani'],
  ]

  let beforeSvg = ''
  for (let j = 0; j < 7; j++) {
    const x = 88 + j * 114
    beforeSvg +=
      '<rect x="' + x + '" y="92" width="104" height="30" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/>' +
      '<text x="' + (x + 52) + '" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">slot ' + j + '</text>'
    for (let c = 0; c < before[j].length; c++) {
      const cy = 132 + c * 24
      beforeSvg +=
        '<rect x="' + x + '" y="' + cy + '" width="104" height="22" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>' +
        '<text x="' + (x + 52) + '" y="' + (cy + 15.5) + '" text-anchor="middle" font-size="12" fill="#334155">' + before[j][c] + '</text>'
    }
  }

  /* the grown register: seat kind by census — lone, pair, the chain of three */
  const lone = [5, 6, 8, 16, 26, 27]
  const pair = [4, 15, 29]
  const chainLen: { [slot: number]: number } = {
    4: 2, 5: 1, 6: 1, 8: 1, 15: 2, 16: 1, 25: 3, 26: 1, 27: 1, 29: 2,
  }

  let afterSvg = ''
  for (let sl = 0; sl < 31; sl++) {
    const x = 88 + sl * 27
    const used = chainLen[sl] !== undefined
    const stroke = !used ? '#94a3b8' : sl === 25 ? '#dc2626' : pair.includes(sl) ? '#d97706' : '#059669'
    afterSvg +=
      '<rect x="' + x + '" y="316" width="26" height="34" rx="3" fill="' + (used ? '#e2e8f0' : '#ffffff') +
      '" stroke="' + stroke + '" stroke-width="' + (used ? '1.6' : '1') + '"/>' +
      '<text x="' + (x + 13) + '" y="337" text-anchor="middle" font-size="12" fill="#64748b">' + sl + '</text>'
    if (used) {
      afterSvg +=
        '<text x="' + (x + 13) + '" y="364" text-anchor="middle" font-size="12" font-weight="700" fill="' + stroke + '">' +
        chainLen[sl] + '</text>'
    }
  }

  const censusPill = (x: number, label: string): string => {
    const w = label.length * 6.8 + 22
    return (
      '<rect x="' + x + '" y="384" width="' + w + '" height="26" rx="13" fill="#7c3aed"/>' +
      '<text x="' + (x + w / 2) + '" y="401.5" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  const pills =
    censusPill(88, '10 of 31 slots used') +
    censusPill(253, '6 lone keys') +
    censusPill(364, '4 colliding slots') +
    censusPill(515, 'longest chain still 3 — slot 25')

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The rehash plate: above, the seven-slot register at alpha 2.14 with slot 0 holding Bhaskar, Chinmay and Kiran, slot 1 holding Mandar, slot 2 holding Esha, Harsh and Omkar, slot 3 holding Divya and Jayant, slot 4 holding Lalita, slot 5 holding Anaya and Niraja, and slot 6 holding Farid, Gauri and Indrayani; a growth arrow names the move — allocate thirty-one slots, re-seat every key by the same division hash under the new modulus, fifteen re-seats once, order n; below, the thirty-one-slot register at alpha 0.48 with ten used seats colour-coded — emerald lone keys at 5, 6, 8, 16, 26 and 27, amber colliding pairs at 4, 15 and 29, and the warning-red chain of three at slot 25 — with census pills naming ten of thirty-one slots used, six lone keys, four colliding slots, and the longest chain still three, and the birthday honesty named: the average falls, the longest chain need not." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The rehash — the table grown 7 → 31, every key re-seated by the same division hash</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">h(k) = k mod 7 becomes h(k) = k mod 31 · fifteen re-seats, once — O(n) · the load factor falls 2.14 → 0.48</text>' +
    '<text x="20" y="78" font-size="13" font-weight="700" fill="#334155">BEFORE — the seven-slot register · α = 15/7 ≈ 2.14 · five of seven slots collide</text>' +
    beforeSvg +
    '<text x="490" y="244" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">REHASH — allocate 31 slots · re-seat every key by h(k) = k mod 31</text>' +
    '<line x1="300" y1="256" x2="676" y2="256" stroke="#2563eb" stroke-width="2"/>' +
    '<polygon points="676,250 690,256 676,262" fill="#2563eb"/>' +
    '<text x="490" y="276" text-anchor="middle" font-size="12" fill="#64748b">the same division hash, a bigger modulus · fifteen re-seats, once — O(n) · no key changes, only its seat</text>' +
    '<text x="20" y="300" font-size="13" font-weight="700" fill="#334155">AFTER — the grown register · α = 15/31 ≈ 0.48 · the average falls, the longest chain need not</text>' +
    afterSvg +
    '<text x="650" y="364" text-anchor="middle" font-size="12" fill="#64748b">chain length at the seat</text>' +
    pills +
    '<text x="88" y="436" font-size="12" fill="#334155">the colliding families: slot 4 — Esha · Harsh · slot 15 — Divya · Jayant · slot 29 — Bhaskar · Chinmay</text>' +
    '<text x="88" y="456" font-size="12" fill="#334155">slot 25 — Farid · Gauri · Indrayani: the old slot-6 chain, intact through the growth</text>' +
    '<text x="88" y="476" font-size="12" fill="#334155">the six lone keys: Kiran at 5 · Niraja at 6 · Anaya at 8 · Mandar at 16 · Lalita at 26 · Omkar at 27</text>' +
    '<text x="88" y="502" font-size="12" font-weight="700" fill="#dc2626">the birthday honesty: the guarantees are on average, not per slot</text>' +
    '<text x="88" y="520" font-size="12" font-weight="700" fill="#dc2626">the average fell 2.14 → 0.48, and the longest chain kept its length</text>' +
    '<text x="20" y="540" font-size="12" fill="#334155">the bills after: chaining 1 + 0.48 ≈ 1.48 · open addressing, unsuccessful — at most 1/(1 − 0.48) ≈ 1.94, the refusal lifted</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE COST CURVE (solution figure) — the bound 1/(1 − α) from empty  */
/* to 90% full, the dashed chaining line 1 + α on the gentle slope,  */
/* the working register’s vertical line at α = 15/31 carrying the     */
/* four bills (the bound 1.94 and double hashing’s 1.53 on the left, */
/* linear probing’s 2.0 just over and chaining’s 1.48 on the right), */
/* the half-full and 90% reference points, and the wall panel.        */
/* ------------------------------------------------------------------ */
function ds73CostFormulaSvg(): string {
  const W = 960
  const H = 500
  const x = (a: number): number => 84 + (a / 0.92) * 552
  const y = (c: number): number => 408 - c * 30

  let grid = ''
  for (let c = 1; c <= 10; c++) {
    grid +=
      '<line x1="84" y1="' + y(c) + '" x2="636" y2="' + y(c) + '" stroke="#e2e8f0" stroke-width="1"/>' +
      '<text x="76" y="' + (y(c) + 4) + '" text-anchor="end" font-size="12" fill="#64748b">' + c + '</text>'
  }
  let ticks = ''
  for (let i = 0; i <= 9; i++) {
    const a = i / 10
    ticks +=
      '<line x1="' + x(a) + '" y1="408" x2="' + x(a) + '" y2="413" stroke="#64748b" stroke-width="1.2"/>' +
      '<text x="' + x(a) + '" y="428" text-anchor="middle" font-size="12" fill="#64748b">' + a.toFixed(1) + '</text>'
  }

  const curvePts: string[] = []
  for (let i = 0; i <= 18; i++) {
    const a = i * 0.05
    curvePts.push(x(a).toFixed(1) + ',' + y(1 / (1 - a)).toFixed(1))
  }
  const chainPts = x(0).toFixed(1) + ',' + y(1).toFixed(1) + ' ' + x(0.9).toFixed(1) + ',' + y(1.9).toFixed(1)

  /* the register line at α = 15/31, with the four bills as side ticks */
  const xr = x(15 / 31)
  const register =
    '<line x1="' + xr + '" y1="90" x2="' + xr + '" y2="408" stroke="#64748b" stroke-width="1.2" stroke-dasharray="5 4"/>' +
    '<line x1="' + (xr - 30) + '" y1="' + y(1.9375) + '" x2="' + (xr - 4) + '" y2="' + y(1.9375) + '" stroke="#2563eb" stroke-width="2.5"/>' +
    '<line x1="' + (xr - 30) + '" y1="' + y(1.5333) + '" x2="' + (xr - 4) + '" y2="' + y(1.5333) + '" stroke="#059669" stroke-width="2.5"/>' +
    '<line x1="' + (xr + 4) + '" y1="' + y(2.0) + '" x2="' + (xr + 30) + '" y2="' + y(2.0) + '" stroke="#d97706" stroke-width="2.5"/>' +
    '<line x1="' + (xr + 4) + '" y1="' + y(1.4839) + '" x2="' + (xr + 30) + '" y2="' + y(1.4839) + '" stroke="#059669" stroke-width="2.5"/>' +
    '<text x="' + (xr - 36) + '" y="' + (y(1.9375) + 4) + '" text-anchor="end" font-size="12" font-weight="700" fill="#2563eb">the bound — 1.94</text>' +
    '<text x="' + (xr - 36) + '" y="' + (y(1.5333) + 4) + '" text-anchor="end" font-size="12" font-weight="700" fill="#059669">double hashing — 1.53</text>' +
    '<text x="' + (xr + 36) + '" y="' + (y(2.0) + 10) + '" font-size="12" font-weight="700" fill="#d97706">linear probing — 2.0, just over</text>' +
    '<text x="' + (xr + 36) + '" y="' + (y(1.4839) + 16) + '" font-size="12" font-weight="700" fill="#059669">chaining — 1.48</text>' +
    '<text x="' + xr + '" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">the register — α = 0.48</text>'

  /* reference points on the curve: half full and 90% full */
  const refs =
    '<circle cx="' + x(0.5) + '" cy="' + y(2) + '" r="4" fill="none" stroke="#dc2626" stroke-width="1.8"/>' +
    '<text x="' + (x(0.5) + 8) + '" y="' + (y(2) - 8) + '" font-size="12" fill="#dc2626">half full — 2</text>' +
    '<circle cx="' + x(0.9) + '" cy="' + y(10) + '" r="4" fill="none" stroke="#dc2626" stroke-width="1.8"/>' +
    '<text x="' + (x(0.9) - 10) + '" y="' + (y(10) + 4) + '" text-anchor="end" font-size="12" fill="#dc2626">90% full — 10</text>'

  const panel =
    '<rect x="660" y="76" width="280" height="332" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="676" y="102" font-size="13" font-weight="700" fill="#dc2626">THE WALL</text>' +
    '<text x="676" y="126" font-size="12" fill="#334155">the bill is priced by the squeeze on</text>' +
    '<text x="676" y="144" font-size="12" fill="#334155">the empty cells, not by the crowd:</text>' +
    '<text x="676" y="172" font-size="12" font-weight="700" fill="#1e293b">α = 0.48 → 1.94 probes</text>' +
    '<text x="676" y="196" font-size="12" font-weight="700" fill="#1e293b">α = 0.50 → 2</text>' +
    '<text x="676" y="220" font-size="12" font-weight="700" fill="#1e293b">α = 0.80 → 5</text>' +
    '<text x="676" y="244" font-size="12" font-weight="700" fill="#1e293b">α = 0.90 → 10</text>' +
    '<text x="676" y="272" font-size="12" fill="#334155">at α = 1 the bound divides by zero:</text>' +
    '<text x="676" y="290" font-size="12" fill="#334155">no empty cell to stop a failing walk.</text>' +
    '<text x="676" y="318" font-size="12" fill="#334155">the register’s four bills — 1.48, 1.53,</text>' +
    '<text x="676" y="336" font-size="12" fill="#334155">1.94 and 2.0 — bunch under two probes:</text>' +
    '<text x="676" y="354" font-size="12" fill="#334155">the O(1) promise, read in numbers.</text>' +
    '<text x="676" y="382" font-size="12" fill="#334155">α above 1 is chaining’s country alone —</text>' +
    '<text x="676" y="400" font-size="12" fill="#334155">the 3.14 bill sits off this scale.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The probe-cost curve: the open-addressing unsuccessful bound 1 over 1 minus alpha, drawn in blue, climbing from one probe at empty to two at half full, five at 80% full and ten at 90% full, with the dashed green chaining line 1 plus alpha riding the gentle slope below it; a vertical dashed line at the working register alpha 0.48 carries four marked bills — the bound 1.94 and double hashing’s census 1.53 on the left, linear probing’s census 2.0 just over the bound and chaining’s 1.48 on the right; a wall panel lists the fill-point bills and names the division by zero at alpha 1." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The probe-cost curve — 1/(1 − α), the witnesses marked at the register</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">both laws of the lesson on one plate: the probe walk’s bound in blue, the chain walk’s bill dashed in green</text>' +
    grid +
    '<line x1="84" y1="408" x2="636" y2="408" stroke="#64748b" stroke-width="1.4"/>' +
    '<line x1="84" y1="76" x2="84" y2="408" stroke="#64748b" stroke-width="1.4"/>' +
    ticks +
    '<text x="360" y="452" text-anchor="middle" font-size="12" fill="#64748b">the load factor α — keys per slot</text>' +
    '<text x="40" y="242" transform="rotate(-90 40 242)" text-anchor="middle" font-size="12" fill="#64748b">expected probes</text>' +
    '<line x1="' + x(0.9) + '" y1="' + y(1.9) + '" x2="648" y2="' + y(1.9) + '" stroke="#e2e8f0" stroke-width="1"/>' +
    '<polyline points="' + chainPts + '" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="7 5"/>' +
    '<polyline points="' + curvePts.join(' ') + '" fill="none" stroke="#2563eb" stroke-width="2.2"/>' +
    register +
    refs +
    '<text x="636" y="70" text-anchor="end" font-size="12" fill="#2563eb">open addressing, unsuccessful — at most 1/(1 − α)</text>' +
    '<text x="96" y="396" font-size="12" fill="#059669">chaining — 1 + α</text>' +
    panel +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE DOUBLING LADDER (solution figure) — left: the rungs, the       */
/* re-seating work at each growth of a table that doubles (grow to 2  */
/* re-seats 1, grow to 4 re-seats 2, … grow to 32 re-seats 16),       */
/* summing to 1 + 2 + 4 + 8 + 16 = 31, less than the 32 inserts they  */
/* serve; right: the per-insert bill across census 1 to 32 — plain    */
/* inserts at one write, the growth inserts spiking at 2, 3, 5, 9     */
/* and 17 — with the amortized line under two writes an insert.       */
/* ------------------------------------------------------------------ */
function ds73DoublingLadderSvg(): string {
  const W = 960
  const H = 500
  const unit = 13
  const base = 396

  /* left panel: the rungs */
  let rungs = ''
  const growTo = [2, 4, 8, 16, 32]
  const reseat = [1, 2, 4, 8, 16]
  for (let i = 0; i < 5; i++) {
    const bx = 82 + i * 74
    const h = reseat[i] * unit
    rungs +=
      '<rect x="' + bx + '" y="' + (base - h) + '" width="48" height="' + h + '" fill="#2563eb" rx="3"/>' +
      '<text x="' + (bx + 24) + '" y="' + (base - h - 7) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + reseat[i] + '</text>' +
      '<text x="' + (bx + 24) + '" y="' + (base + 17) + '" text-anchor="middle" font-size="12" fill="#64748b">to ' + growTo[i] + '</text>'
  }

  /* right panel: the per-insert bill, census 1 to 32 */
  const spike: { [i: number]: number } = { 2: 2, 3: 3, 5: 5, 9: 9, 17: 17 }
  let bars = ''
  let barLabels = ''
  for (let i = 1; i <= 32; i++) {
    const bx = 500 + (i - 1) * 12.5
    const c = spike[i] !== undefined ? spike[i] : 1
    const h = c * unit
    const grow = spike[i] !== undefined
    bars +=
      '<rect x="' + bx + '" y="' + (base - h) + '" width="10" height="' + h + '" rx="2" fill="' + (grow ? '#d97706' : '#2563eb') + '"/>'
    if (grow || i === 1 || i === 32) {
      barLabels +=
        '<text x="' + (bx + 5) + '" y="' + (base + 17) + '" text-anchor="middle" font-size="12" fill="#64748b">' + i + '</text>'
    }
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The doubling ladder: on the left, the rungs of a table that doubles whenever an insert finds it full — growing to 2 seats re-seats 1 key, to 4 re-seats 2, to 8 re-seats 4, to 16 re-seats 8 and to 32 re-seats 16, a geometric ladder summing to 31 re-seats, less than the 32 inserts they serve; on the right, the per-insert bill across the census from 1 to 32 — plain inserts at one write each in blue, and the growth inserts spiking in amber at 2, 3, 5, 9 and 17 — under a dashed amortized line at two writes an insert; the footer sums the ledger: 32 inserts plus 31 re-seats is 63 writes, every insert order 1 on average." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The doubling ladder — the rehash bill charged across the inserts that caused it</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">grow by a constant factor and the census must roughly double before the next rehash is owed — the ladder stays under the inserts</text>' +
    '<rect x="56" y="88" width="392" height="358" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="72" y="112" font-size="13" font-weight="700" fill="#334155">THE RUNGS — every growth’s re-seats</text>' +
    '<line x1="72" y1="' + base + '" x2="432" y2="' + base + '" stroke="#64748b" stroke-width="1.4"/>' +
    rungs +
    '<text x="72" y="426" font-size="12" font-weight="700" fill="#1e293b">1 + 2 + 4 + 8 + 16 = 31 re-seats</text>' +
    '<text x="72" y="440" font-size="12" fill="#334155">— less than the 32 inserts they serve</text>' +
    '<rect x="484" y="88" width="456" height="358" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="500" y="112" font-size="13" font-weight="700" fill="#334155">THE PER-INSERT BILL — census 1 to 32</text>' +
    '<line x1="500" y1="' + base + '" x2="920" y2="' + base + '" stroke="#64748b" stroke-width="1.4"/>' +
    bars +
    barLabels +
    '<line x1="500" y1="' + (base - 2 * unit) + '" x2="920" y2="' + (base - 2 * unit) + '" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="6 4"/>' +
    '<text x="726" y="364" font-size="12" font-weight="700" fill="#dc2626">amortized — under 2 a booking</text>' +
    '<rect x="620" y="120" width="12" height="12" rx="3" fill="#2563eb"/>' +
    '<text x="638" y="130" font-size="12" fill="#334155">a plain insert — one write</text>' +
    '<rect x="620" y="140" width="12" height="12" rx="3" fill="#d97706"/>' +
    '<text x="638" y="150" font-size="12" fill="#334155">a growth insert — re-seats the census</text>' +
    '<text x="20" y="472" font-size="12" fill="#334155">the ledger: 32 inserts + 31 re-seats = 63 writes — every insert O(1) on average · the witnessed rung: 7 → 31, fifteen re-seats, once</text>' +
    '</svg>'
  )
}

export const blocks73c: Block[] = [
  { kind: 'heading', text: 'Rehashing — the grown table, every key re-seated' },

  {
    kind: 'para',
    text: 'The move is almost embarrassingly plain to state. Allocate a new table of thirty-one slots; keep the division method; change the modulus from 7 to 31; walk the old table’s chains in order and re-seat every key into the new table by h(k) = k mod 31; retire the old seven-slot array. No key changes, no hash family changes — only the modulus, and therefore only the seats. The cost is honest and linear: one re-seat per key, fifteen re-seats, once — O(n) in the census, with n = 15. The payoff is the whole point: the load factor falls from α = 15/7 ≈ 2.14 to α = 15/31 ≈ 0.48, the chaining bill falls from 3.14 to 1.48, and the open-addressing refusal is lifted — at α under 1, the probing disciplines of lesson 7.2 become legal on this roster, which is exactly why that lesson grew the table before it probed. This section walks the re-seating key by key — the walk law holds for growth as it held for probes — and then reads the after-census with the birthday honesty it demands.',
  },
  {
    kind: 'algorithm',
    title: 'REHASH — the table grown, every key re-seated once',
    lines: [
      { code: 'REHASH(T_old, m_old, m_new): T_new ← array of m_new empty slots', note: 'the fresh table — thirty-one slots, prime, honest under division' },
      { code: 'for each slot j of T_old, in order:', note: 'the census walks the old register slot by slot' },
      { code: '  for each key k in T_old[j].chain, in order:', note: 'and each chain key by key — fifteen keys in all' },
      { code: '    T_new[k mod m_new].append(k)', note: 'the same division hash, the new modulus — one re-seat' },
      { code: 'return T_new', note: 'fifteen re-seats, once — O(n), linear in the census and nothing more' },
    ],
    note: 'The move is deliberately unoriginal: the hash does not change, the discipline does not change, only m does. Every key is touched exactly once — the O(n) census is not a sort and not a rebuild, it is a re-seating.',
  },
  {
    kind: 'para',
    text: 'Walk one re-seat slowly, because the walk is the whole move. Take Farid, PNR 43952. The old register hashed him to 43952 mod 7 = 6 — the head of slot 6’s chain of three, with Gauri and Indrayani behind him. The new register hashes the same key to 43952 mod 31 = 25: thirty-one goes 1417 times into 43952 with 25 over, since 31 × 1417 = 43927 and 43952 − 43927 = 25. One division, one append: Farid re-seats at slot 25, first of the new chain there. Gauri follows — 44603 mod 31 = 25 again, because 31 × 1438 = 44578 and the remainder is 25 — and then Indrayani — 45905 mod 31 = 25 a third time, since 31 × 1480 = 45880 with 25 over. The entire chain that shared slot 6 under modulus 7 shares slot 25 under modulus 31, and that is not luck, as the arithmetic below will show: their PNRs differ by multiples of a number that both moduli divide. Every one of the fifteen re-seats is exactly this walk — one division, one append — and the ledger below prints all of them.',
  },
  {
    kind: 'table',
    caption: 'The re-seating ledger — every key walked from its mod-7 seat to its mod-31 seat',
    head: ['Passenger', 'PNR', 'k mod 7 — old seat', 'k mod 31 — new seat', 'The new chain at the seat'],
    rows: [
      ['Anaya', '41207', '5', '8', 'rides alone at 8'],
      ['Bhaskar', '41538', '0', '29', 'first of slot 29’s pair'],
      ['Chinmay', '42189', '0', '29', 'second of slot 29’s pair'],
      ['Divya', '42640', '3', '15', 'first of slot 15’s pair'],
      ['Esha', '43311', '2', '4', 'first of slot 4’s pair'],
      ['Farid', '43952', '6', '25', 'first of slot 25’s chain of three'],
      ['Gauri', '44603', '6', '25', 'second of slot 25’s chain of three'],
      ['Harsh', '45264', '2', '4', 'second of slot 4’s pair'],
      ['Indrayani', '45905', '6', '25', 'third of slot 25’s chain of three'],
      ['Jayant', '46546', '3', '15', 'second of slot 15’s pair'],
      ['Kiran', '47187', '0', '5', 'rides alone at 5'],
      ['Lalita', '47828', '4', '26', 'rides alone at 26'],
      ['Mandar', '48469', '1', '16', 'rides alone at 16'],
      ['Niraja', '49110', '5', '6', 'rides alone at 6'],
      ['Omkar', '49751', '2', '27', 'rides alone at 27'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The rehash: the seven-slot register with its three chains of three, two pairs and two lone keys (α = 15/7 ≈ 2.14) grown into the thirty-one-slot register (α = 15/31 ≈ 0.48) by re-seating every key under k mod 31 — ten slots used, six lone keys, four colliding, and slot 25’s chain of three riding intact — the growth arrow naming the move: fifteen re-seats, once, O(n).',
    svg: ds73RehashSvg(),
  },
  {
    kind: 'para',
    text: 'Count the grown table once the dust settles — the engine’s honest census, and the lesson’s most counter-intuitive number. Ten of the thirty-one slots are used: 4, 5, 6, 8, 15, 16, 25, 26, 27 and 29. Six keys ride alone — Kiran at 5, Niraja at 6, Anaya at 8, Mandar at 16, Lalita at 26 and Omkar at 27. Four slots collide — Esha with Harsh at 4, Divya with Jayant at 15, Farid, Gauri and Indrayani at 25, Bhaskar with Chinmay at 29. And the longest chain is still 3: slot 25’s chain of three rode the growth intact. The average fell from 2.14 keys a slot to 0.48; the longest chain did not fall at all. Both facts are honest, and together they are the birthday honesty of lesson 7.1 spoken in censuses — the load factor’s promise is an expectation, each slot answers for 0.48 keys on average, and no individual slot ever signed the contract. The partnerships moved without asking permission, too: Anaya and Niraja shared slot 5 for the whole seven-slot era and now sit apart at 8 and 6; Bhaskar and Chinmay shared slot 0 and still share 29; Kiran left them and rides alone at 5; Omkar left Esha and Harsh and rides alone at 27.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE FATED PAIRS — why some collisions ride the growth intact',
    text: 'The survivors are not luck; they are divisibility. Two keys collide under a modulus m exactly when m divides their difference. Bhaskar and Chinmay differ by 42189 − 41538 = 651 — and 651 = 93 × 7 = 21 × 31, a multiple of both the old modulus and the new: the pair that shared slot 0 was fated to share slot 29. Divya and Jayant differ by 3906 = 6 × 651, Esha and Harsh by 1953 = 3 × 651 — also multiples of both moduli, also fated. And the slot-6 chain — Farid, Gauri and Indrayani — differs pairwise by 651 and 1302 = 2 × 651: the whole chain of three was destined to ride together into slot 25. What split, split for the same reason: Kiran differs from Bhaskar by 5649, which is 807 × 7 but not a multiple of 31 — thirty-one goes in 182 times with 7 over — so the partnership the modulus 7 forced, the modulus 31 dissolves. The rehash is not a reshuffle; it is the same arithmetic under a stricter modulus, and the census it prints was decided the day the PNRs were issued.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The after-census, verified like an examiner',
    steps: [
      'Take the ledger row by row and count the used seats: the distinct new seats are 4, 5, 6, 8, 15, 16, 25, 26, 27 and 29 — ten of thirty-one slots used, twenty-one empty.',
      'So, count the lone keys: Kiran at 5, Niraja at 6, Anaya at 8, Mandar at 16, Lalita at 26 and Omkar at 27 — six slots hold exactly one key each.',
      'Now, count the collisions: slot 4 holds Esha and Harsh, slot 15 holds Divya and Jayant, slot 29 holds Bhaskar and Chinmay, and slot 25 holds Farid, Gauri and Indrayani — four colliding slots.',
      'Check the extreme: the longest chain is slot 25’s three — the same length as the old register’s longest, though the average fell from 2.14 to 0.48; the birthday honesty stands, because the guarantee was always about the average and never about a named slot.',
      'Hence the census the engine prints: 10 of 31 used, 6 lone, 4 colliding, longest chain 3 — at α = 15/31 ≈ 0.48 the bills read 1 + 0.48 ≈ 1.48 on the chains and at most 1/(1 − 0.48) ≈ 1.94 on the probes.',
    ],
    answer: '10 of 31 slots used · 6 lone keys · 4 colliding slots · the longest chain still 3, at slot 25 — the average fell 2.14 → 0.48, and the longest chain kept its length.',
  },
  {
    kind: 'para',
    text: 'The desk’s ledger after the move reads like a promotion notice. The chaining bill fell from 1 + 2.14 ≈ 3.14 to 1 + 0.48 ≈ 1.48 — the average find now costs one hash step and under half a comparison past it. The open-addressing disciplines, refused on the seven-slot register at α = 2.14, are now legal and priced: an unsuccessful search or an insert costs at most 1/(1 − 0.48) ≈ 1.94 probes under uniform hashing, and lesson 7.2’s measured censuses on this very table — linear probing’s 2.0, double hashing’s 1.53 — are the witnesses riding that bound. One O(n) move bought every future search a cheaper register, and the only question left is whether the move itself breaks the one-probe promise — whether a table that must occasionally spend a whole census on growing can still honestly be called O(1). That question is the growth law, and it closes the lesson.',
  },

  { kind: 'heading', text: 'The growth law — the amortized honesty' },

  {
    kind: 'para',
    text: 'Here is the fear, stated plainly so it can be answered plainly. A rehash is O(n): fifteen re-seats on this roster, and at railway scale a re-seating is not fifteen divisions but a whole night’s census. If the desk rehashed on every insert, the structure would be O(n) per insert and the one-probe promise a fraud. The salvation is that a sane growth policy makes the rehash rare, and the arithmetic of its rarity is the last law of the chapter. Grow the table by a constant factor — doubling is the classic rule — and after a rehash at census n the table must fill to roughly twice that census before the next rehash is owed: about n more inserts must arrive, each paying its own constant seat, before the O(n) bill comes due again. Charge the rehash’s n re-seats across the n inserts that accumulated since the last growth, and the bill is n/n = O(1) an insert. The average cost of an insert stays constant even though the occasional insert carries a census-sized spike — the same honesty the heap’s bottom-up build wore in chapter 6, where the whole list was repaired once in a linear pass rather than per arrival.',
  },
  {
    kind: 'para',
    text: 'The complexity contract of chapter 1 has a name for this reading, and the name deserves its sentence. An amortized bound prices a sequence, not an operation: instead of asking what one insert costs, it asks what n inserts cost together, and divides. The worst single insert on a doubling table costs O(n) — the one that triggers the rehash — but the amortized cost, the total divided by the count, is O(1). Both statements are true at once, and neither rescues the other: the honest answer to how much an insert costs is O(n) worst case, O(1) amortized, and the sentence that holds both is the honesty this chapter trades in. The examination register cares about the phrasing, because the multiple-choice family loves to set the worst case and the amortized bound against each other as if one of them must be false — they are both true, they answer different questions, and the question being asked is the first thing to read.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE GROWTH LAW — O(1) amortized, the doubling ladder underneath',
    text: 'If the table grows by a constant factor — doubling, classically — then the total re-seating work across a whole ladder of growths is a geometric sum, and a geometric sum stays smaller than the census it serves: growing from one seat to thirty-two costs 1 + 2 + 4 + 8 + 16 = 31 re-seats in all, less than the 32 inserts they accompanied. Charge the ladder to the inserts and the amortized bill is under two writes an insert — O(1) — though the single growth-triggering insert pays the spike. The chapter’s witnessed rung is bigger than a doubling and honest about it: 7 → 31, fifteen re-seats, once — more than double the seating, since 31 beats 2 × 7 = 14, and prime besides, per the modulus law. Any constant factor at or above two keeps the ladder geometric and the amortized bill constant; the exact factor is policy, the arithmetic is the law.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. The amortized ladder, walked on a small table',
    steps: [
      'Take a table that starts at one seat and doubles whenever an insert finds it full, with each growth’s re-seating charged to the insert that triggered it.',
      'So, the spike census: the first insert seats at cost 1; the second pays 2 — re-seat the one key into the two-seat table, then write; the third pays 3 — re-seat two into four seats, then write; the fifth pays 5 — re-seat four into eight; the ninth pays 9 — re-seat eight into sixteen; the seventeenth pays 17 — re-seat sixteen into thirty-two.',
      'Now, sum the re-seating work alone: 1 + 2 + 4 + 8 + 16 = 31 re-seats across the whole climb from one seat to thirty-two — the geometric ladder, one less than the census it serves, since 32 − 1 = 31.',
      'Check the total: thirty-two inserts, each with its own write, plus 31 re-seats = 63 slot-writes for the first thirty-two bookings — and 63 is under 2 × 32, so the average sits under two writes an insert.',
      'Hence the law read honestly: most inserts cost one write, the rare growth insert costs a spike, and the average across the ladder is constant — O(1) amortized, the promise kept by charging the bill where it was caused.',
    ],
    answer: 'The ladder: spikes of 2, 3, 5, 9 and 17 at the growth inserts; re-seating work 1 + 2 + 4 + 8 + 16 = 31; total 32 + 31 = 63 writes for 32 inserts — under two a booking, O(1) on average.',
  },
  {
    kind: 'para',
    text: 'The chapter’s promise can now be read in full, and it is more honest than the slogan. A hash table finds a stored key in O(1) expected probes — not by magic, but because the search bills are functions of α alone, because the growth policy holds α in a comfortable band, and because the rehash that does the holding is amortized away. The costs, named: the unsuccessful probe walk at most 1/(1 − α) ≈ 1.94 at the working register; the chain walk 1 + α, 3.14 over-full and 1.48 grown; the rehash O(n), fifteen re-seats, once; the insert O(1) amortized under the doubling ladder. The worst cases stand unhushed beside them: the longest chain is still 3 on the grown register, a cluster still formed under linear probing, and a table run to α = 0.9 would bill ten probes a failing search. This is the O(1)-honest chapter’s ledger — every average named with its assumption, every spike named with its cause. The shelf keeps its division of labour to the end: the Database Management Systems book carries the disk-scale indexes this register hands off to, the Algorithms book owns the hash families’ deeper analysis, and the review lesson that closes the unit re-runs every witness on one plate.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the α arithmetic, drilled cold',
    text: 'The standing family is one line: given n and m, compute the expected probes. Its three formulas and their traps. α = n/m — never m/n, the inverted reading is the favourite distractor. The open-addressing unsuccessful bound 1/(1 − α) — at 15/31, work it as a fraction, 31/16 = 1.9375 ≈ 1.94, because the decimal 0.48 alone invites slips. The chaining bill 1 + α — 3.14 on the over-full register, 1.48 on the grown one. The second-order traps: read the discipline before the formula, since chaining tolerates α above 1 and open addressing refuses it; read the assumption before the bound, since 1/(1 − α) is a uniform-hashing promise and a census just over it — linear probing’s 2.0 — is a broken assumption, not a broken theorem; and read the search type, since failing walks and finding walks are priced differently. The register also loves the census question: after a rehash, count the used slots, the lone keys and the colliding slots straight from the keys’ moduli — one-step arithmetic, and this lesson’s own ledger is the template.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The desk’s grown table seats the fifteen-PNR roster into thirty-one slots. What is the load factor α, and what does it count?',
        options: [
          'α = 31/15 ≈ 2.07 — the slots each key may claim, the table’s spare-capacity gauge',
          'α = 15/31 ≈ 0.48 — the fraction of slots that collide, since ten of the thirty-one slots are used and four of them hold more than one key',
          'α = 15/31 ≈ 0.48 — the average number of keys per slot: under uniform hashing the expected chain length, and the one number every search bill in the chapter is written in terms of',
          'α = 15 × 31 = 465 — the total pairwise comparisons the birthday arithmetic promises among the roster',
          'α = 31 − 15 = 16 — the empty slots, the room the table has left before the refusal',
        ],
        answer: 2,
        explain:
          'The load factor is n/m — keys per slot: 15 keys over 31 slots is 15/31 ≈ 0.48, the average number of keys a slot answers for, and under uniform hashing the expected chain length at any slot — the variable every cost law of this chapter is written in. Option 2. Option 0 inverts the division: 31/15 would be slots per key, and the chapter never prices anything in that coin. Option 1 has the right number and the wrong definition — the fraction of slots that collide is not α; ten slots are used and only four collide, and neither 10/31 nor 4/31 is 0.48; α counts keys per slot, not colliding slots. Option 3 multiplies where the law divides: a pair count is not a density, and no bill in the chapter is a product of the roster and the modulus. Option 4 counts the empty seats — a capacity fact, not a density, and it moves the wrong way when keys arrive.',
      },
      {
        q: 'Open addressing, uniform hashing assumed, the grown register at α = 15/31 ≈ 0.48. What is the expected number of probes in an unsuccessful search?',
        options: [
          'at most 1/(1 − α) = 31/16 = 1.9375 ≈ 1.94 — the first probe always, then a geometric tail of retries at roughly α each',
          'exactly 1 — the hash computes the slot in one arithmetic step, so every search is one probe',
          'at most 1 + α ≈ 1.48 — the chaining bill, which caps every discipline’s walk',
          'at most α ≈ 0.48 — the search costs the load factor itself, a fraction of a probe on average',
          'at most m − n = 16 — the worst case, the number of empty slots the search might have to visit',
        ],
        answer: 0,
        explain:
          'Under uniform hashing the failing search pays 1 for the first probe, then a retry with probability about α, then about α² for the third, and the geometric sum is 1/(1 − α): at α = 15/31 that is 31/16 = 1.9375 ≈ 1.94 — option 0. Option 1 forgets the collision: the hash computes a home, not a seat, and an occupied home forces the walk onward. Option 2 quotes the chaining law at the probe discipline — 1 + α is the chain walk’s bill, and it never capped a probe walk in this chapter. Option 4 caps the walk at the empty-cell count — that is a worst-case visit bound, not the expectation the theorem prices, and the bound speaks in averages under its assumption. Option 3 is not even a legal bill — a search cannot cost a fraction of a probe, since the first probe is always paid in full.',
      },
      {
        q: 'The engine’s censuses on the grown table: linear probing averages 2.0 probes, double hashing 1.53, and the bound reads 1/(1 − α) ≈ 1.94 at α = 0.48. Which reading is honest?',
        options: [
          'linear’s 2.0 proves the bound false — a census above the theorem means the mathematics failed',
          'the bound is a hard per-search cap: no search on this table may ever exceed 1.94 probes',
          'double hashing’s 1.53 shows the bound is loose for every discipline — all censuses ride well under it',
          'the bound holds under the uniform-hashing assumption; linear probing’s clustering breaks the assumption and its 2.0 rides just over 1.94, while double hashing approximates the assumption and rides under at 1.53 — the guarantees are averages, not per-key promises',
          'the averages 2.0 and 1.53 are worst cases — every linear search walks 2 probes and every double search 1.53',
        ],
        answer: 3,
        explain:
          'The bound is a theorem about an idealized table — probe sequences like random orderings — and it prices the expectation, not each walk: 1.94 at this register. Linear probing is not uniform: its one-step walk builds the primary cluster, the 6-run of lesson 7.2, and clustering biases the walk toward occupied cells, so the measured 2.0 rides just over the bound — the assumption is broken, not the mathematics. Double hashing’s second hash spreads the walk, approximates uniformity, and its 1.53 rides comfortably under — option 3. Option 0 has it exactly backwards: a violated assumption prices a premium, and 2.0 against 1.94 is the premium measured, not a refutation. Option 1 turns an average into a cap — the theorem never promised any single search its bound, and the census Omkar walked at 5 probes in lesson 7.2 already sat far above 1.94. Option 2 overclaims the looseness: linear’s 2.0 is over, not under, which is the whole point of the comparison. Option 4 turns averages into worst cases — a census of 2.0 means the fifteen inserts averaged 2.0, and Omkar’s 5-probe walk was real.',
      },
      {
        q: 'The table is rehashed 7 → 31: every key re-seated by the same division hash, h(k) = k mod 31. Which census does the engine print for the grown table?',
        options: [
          '10 of 31 slots used, 6 lone keys, 4 colliding slots, and the longest chain still 3 — slot 25 holds Farid, Gauri and Indrayani, the old slot-6 chain intact: the average falls to 0.48, the longest chain need not fall',
          'all 15 slots hold exactly one key each — the growth evens the hash out, and collisions vanish at α = 0.48',
          '15 of 31 slots used and no two keys share a seat — uniform spreading is what a bigger modulus buys',
          'the longest chain falls from 3 to 1 — a bigger table shortens every chain, the average and the extreme together',
          '7 of 31 slots used — the same seven slots as before, merely re-indexed, the census unchanged by the modulus',
        ],
        answer: 0,
        explain:
          'The re-seating ledger sums exactly as option 0 says: ten seats used (4, 5, 6, 8, 15, 16, 25, 26, 27, 29), six lone keys, four colliding slots, and slot 25 still holding a chain of three — Farid, Gauri and Indrayani differ pairwise by multiples of 651, which both 7 and 31 divide, so the old slot-6 chain was fated to ride intact. The average fell 2.14 → 0.48; the longest chain kept its length — the birthday honesty in one census. Option 1 dreams of a perfect spread: fifteen keys into thirty-one slots still promise collisions by the birthday arithmetic, and four slots collide here. Option 2 counts the open-addressed table — a probing discipline seats each key in its own cell — but this rehash re-seats by the direct division hash, and chains form; 10, not 15, slots are used. Option 3 claims the extreme follows the average — the census’s whole point is that it does not: slot 25 kept all three keys. Option 4 imagines the modulus re-indexes the same seats — no key keeps its seat when the modulus changes, and ten seats are used, not seven.',
      },
      {
        q: 'The rehash is an O(n) move — fifteen re-seats, once. Why does the desk not fear the bill when it books passengers all day?',
        options: [
          'the rehash is free — the same division hash is reused, and reuse costs nothing',
          'the rehash is O(1) — only the table’s size register changes; the keys never move',
          'the next search pays the bill — the faster searches that follow reimburse the rehash, and the desk evens out over reads',
          'the desk rehashes on every insert — a small rehash each time keeps every individual bill tiny',
          'the rehash is charged across the inserts that caused it — grow by a constant factor and the census must roughly double before the next rehash is owed, so the geometric ladder 1 + 2 + 4 + ⋯ stays under the inserts themselves and every insert remains O(1) on average',
        ],
        answer: 4,
        explain:
          'The amortized reading is the answer. Under constant-factor growth — doubling, classically — a rehash at census n is followed by about n more inserts before the next rehash is owed, so charging the n re-seats across those inserts prices each at O(1): the ladder 1 + 2 + 4 + 8 + 16 = 31 re-seats serves 32 inserts, and the total 63 writes stays under two an insert — option 4. Option 0 confuses hash reuse with free movement — the divisions are cheap, but fifteen keys are still re-seated, and the census is the bill. Option 1 denies the movement outright — every key moves to a new seat; the size register is the cheapest line of the whole move. Option 2 charges the wrong customer — searches reimburse nothing in the accounting; the inserts that caused the growth pay, and only they. Option 3 inverts the policy — rehashing on every insert is precisely the O(n)-per-insert fraud the growth law exists to avoid; the rarity of the rehash is what saves it.',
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
            q: 'The α arithmetic, cold. (a) Compute the load factor of the seven-slot register (n = 15, m = 7) and of the grown register (n = 15, m = 31). (b) Which disciplines tolerate each register, and why? (c) A thirty-slot table would seat the same roster at exactly half full — why does the desk still pick 31?',
            solution: [
              'Take the definition first: α = n/m, keys per slot — the average number of keys a slot answers for, and nothing else.',
              'So, the seven-slot register: α = 15/7 = 2.1428… ≈ 2.14 — over-full, more keys than slots.',
              'Now, the grown register: α = 15/31 = 0.4838… ≈ 0.48 — the honest half-full register, just under one key per two slots.',
              'Check the tolerances: chaining rides both — its chains may be as long as they please, and the 2.14 register’s chains of three are the standing proof; open addressing rides only the second, since its cells hold one key each, so α under 1 is a survival demand — the refusal of lesson 7.2, the table full at the seventh insert and the eighth probing forever.',
              'Hence the prime honesty of (c): a thirty-slot table would read α = 15/30 = 0.5 exactly, but 30 is composite and sits right beside 32, a power of two, and the good-modulus law of lesson 7.1 sends the division method to primes instead — 31 seats the roster at 0.48 and keeps the division honest.',
            ],
            answer: 'α = 15/7 ≈ 2.14 (chaining only — over-full) and α = 15/31 ≈ 0.48 (both disciplines); the desk skips the exact half of 15/30 = 0.5 because 30 is a power-of-two neighbour, and 31 is the honest prime.',
          },
          {
            q: 'The bound at three fill points. (a) At the working register α = 15/31, compute 1/(1 − α) exactly and approximately. (b) At half full. (c) At ninety percent full — and state the one-line lesson the three numbers teach the desk.',
            solution: [
              'Take the working register as a fraction, not a decimal: α = 15/31, so 1 − α = 16/31, and the bound is 1/(16/31) = 31/16 = 1.9375 ≈ 1.94 probes for a failing search.',
              'So, at half full, α = 0.5: the complement is 0.5, and the bound is 1/0.5 = 2 probes — the classic half-full bill.',
              'Now, at ninety percent, α = 0.9: the complement is 0.1, and the bound is 1/0.1 = 10 probes — five times the half-full bill on a table not even twice as full.',
              'Check the shape across the three readings: 1.94, 2 and 10 sit on a curve that walls upward as α climbs to 1 — the bill is priced by the squeeze on the empty cells, not by the size of the crowd.',
              'Hence the lesson: rehash while the register is comfortable — the chapter’s rung lands at 0.48, where the bound is under two probes, and no honest desk lets a table near 0.9, where the bill is ten.',
            ],
            answer: '31/16 = 1.9375 ≈ 1.94 at α = 0.48; 2 at α = 0.5; 10 at α = 0.9 — the geometric wall, and the reason the desk rehashes early.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The chaining bill on both registers. (a) State the law and price the search on the seven-slot register. (b) Price it on the grown register. (c) Name the worst-case walk on the seven-slot table — the passenger and the chain. (d) Why is the worst case not the average?',
            solution: [
              'Take the law: the chaining search costs 1 + α — one step for the hash plus a walk of expected depth α, the classical average-case bill the register pins for the chain discipline, successful and unsuccessful alike.',
              'So, the seven-slot register: 1 + 15/7 = 1 + 2.14 ≈ 3.14 — the honest over-full bill, three-plus steps for an average find on a table holding more than twice as many keys as slots.',
              'Now, the grown register: 1 + 15/31 = 1 + 0.48 ≈ 1.48 — one hash step and, on average, under half a comparison past it.',
              'Check the worst case: the longest chain on the seven-slot table holds three — Kiran 47187 rides slot 0, third in the chain behind Bhaskar and Chinmay — so the search for Kiran walks three comparisons, and no law of this chapter forbids it.',
              'Hence the honesty of (d): the 3.14 average is an expectation under the uniform-hashing ideal, and the worst walk is a fact of the census — the birthday honesty again, guarantees on the average, never on the named slot.',
            ],
            answer: '1 + 2.14 ≈ 3.14 on the seven-slot register; 1 + 0.48 ≈ 1.48 on the grown one; the worst case walks the chain of 3 — Kiran, third at slot 0 — and the average never promised otherwise.',
          },
          {
            q: 'The rehash, walked and counted. The table grows 7 → 31 and every key re-seats by h(k) = k mod 31. (a) Re-seat Anaya 41207, Farid 43952 and Omkar 49751 — show the arithmetic. (b) Give the engine’s after-census. (c) Which collision families survive the growth, and which split? (d) What happens to α?',
            solution: [
              'Take Anaya: 41207 mod 31 — thirty-one goes 1329 times into 41207 (31 × 1329 = 41199), and the remainder is 8 — she re-seats at slot 8, riding alone.',
              'So, Farid: 31 × 1417 = 43927, and 43952 − 43927 = 25 — slot 25, first of a chain; and Omkar: 31 × 1604 = 49724, and 49751 − 49724 = 27 — slot 27, riding alone.',
              'Now, the census: 10 of 31 slots used (4, 5, 6, 8, 15, 16, 25, 26, 27 and 29), 6 lone keys (Kiran at 5, Niraja at 6, Anaya at 8, Mandar at 16, Lalita at 26, Omkar at 27), 4 colliding slots (4, 15, 29 and 25), and the longest chain still 3 — slot 25’s Farid, Gauri and Indrayani.',
              'Check the families: the slot-6 chain rode intact into 25, because their PNRs differ by multiples of 651, which both 7 and 31 divide; Divya and Jayant stayed together at 15, Esha and Harsh at 4, Bhaskar and Chinmay at 29; Anaya and Niraja split — 8 and 6; Kiran left Bhaskar and Chinmay — alone at 5; Omkar left Esha and Harsh — alone at 27.',
              'Hence the register: α fell from 15/7 ≈ 2.14 to 15/31 ≈ 0.48 — the average more than halved, while the longest chain kept its length: the birthday honesty in one census.',
            ],
            answer: 'Anaya → 8, Farid → 25 (first of three), Omkar → 27; the census: 10 used, 6 lone, 4 colliding, longest chain still 3 at slot 25; α falls 2.14 → 0.48.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The examination register — all four walks priced. The grown table holds the roster at α = 15/31 ≈ 0.48. (a) Bound an unsuccessful open-addressing search. (b) Read the two engine censuses — linear 2.0, double 1.53 — against that bound. (c) Price a chaining search on the grown register. (d) State the assumption honestly, in one sentence.',
            solution: [
              'Take the bound first: 1/(1 − α) with α = 15/31 — so 1 − α = 16/31, and the bound is 31/16 = 1.9375 ≈ 1.94 probes at most.',
              'So, the censuses against it: linear probing averaged 2.0, a touch over the bound, because its one-step walk builds the primary cluster — the 6-run of lesson 7.2 — and clustering is exactly what the uniform-hashing assumption forbids; double hashing averaged 1.53, comfortably under, because the second hash’s step is the closest practical approximation to a uniform walk.',
              'Now, the chain walk on the same register: 1 + α = 1 + 0.48 ≈ 1.48 — one hash step plus a walk of expected depth under half a key.',
              'Check the four bills on one line: 1.94 the bound, 2.0 linear just over — assumption broken; 1.53 double under — assumption approximated; 1.48 chaining by its own law — all four under two probes and a half at the half-full register, which is the O(1) promise in numbers.',
              'Hence the honest sentence: the bound is a promise made to tables whose probe sequences behave like random orderings — uniform hashing is an assumption, no implementable discipline fully keeps it, and the censuses are the chapter’s measured display of what breaking or approximating it costs.',
            ],
            answer: 'At most 31/16 = 1.9375 ≈ 1.94 (unsuccessful, uniform hashing); linear 2.0 rides just over — clustering breaks the assumption; double 1.53 rides under; chaining 1.48 by its own 1 + α; and the assumption is uniform hashing, named as one.',
            figures: [
              {
                caption:
                  'The cost curve for this solution: the open-addressing unsuccessful bound 1/(1 − α) climbing from one probe at empty to 2 at half full, 5 at 80% and 10 at 90%, with the working register’s vertical line at α = 0.48 carrying the four bills — the bound 1.94 and double hashing’s 1.53 on the left, linear probing’s 2.0 just over and chaining’s 1.48 on the right — and the dashed chaining line 1 + α riding the gentle slope.',
                svg: ds73CostFormulaSvg(),
              },
            ],
          },
          {
            q: 'The amortized ledger, built and summed. A table starts at one seat and doubles whenever an insert finds it full; each growth’s re-seating is charged to the insert that triggered it. (a) List the growth inserts and their bills. (b) Sum the re-seating work alone. (c) Sum everything. (d) State the growth law, and price the chapter’s witnessed rung on it.',
            solution: [
              'Take the ladder: the one-seat table seats the first insert at cost 1; insert 2 grows the table to 2 seats — re-seat 1 key, then write, bill 2; insert 3 grows to 4 — re-seat 2, write, bill 3; insert 5 grows to 8 — re-seat 4, write, bill 5; insert 9 grows to 16 — bill 9; insert 17 grows to 32 — re-seat 16, write, bill 17.',
              'So, the re-seating work alone is the geometric sum 1 + 2 + 4 + 8 + 16 = 31 — one less than the census of 32 the ladder serves.',
              'Now, the total: thirty-two inserts’ own writes plus 31 re-seats = 63 slot-writes for the first thirty-two bookings — under 2 × 32, so under two writes an insert on average.',
              'Check the law: charge each spike to the inserts that caused it and the average is constant — most inserts pay 1, the growth inserts pay a census, and the geometric ladder keeps the total linear: O(1) amortized, O(n) worst case on the single growth insert, both true at once because they answer different questions.',
              'Hence the chapter’s rung priced: 7 → 31, fifteen re-seats, once — more than a doubling, since 31 beats 2 × 7 = 14, and prime by the modulus law — and the fifteen bookings that filled the seven-slot register are exactly the inserts the bill is charged across; every insert stays O(1) on average.',
            ],
            answer: 'Growth inserts 2, 3, 5, 9 and 17 with bills 2, 3, 5, 9 and 17; re-seating work 1 + 2 + 4 + 8 + 16 = 31; total 32 + 31 = 63 writes — under two an insert; the law: O(1) amortized under any constant-factor growth, and the witnessed rung 7 → 31 costs fifteen re-seats, once.',
            figures: [
              {
                caption:
                  'The doubling ladder for this solution: on the left, the rungs — the re-seating at each growth of a doubling table, 1 + 2 + 4 + 8 + 16 = 31 re-seats in all, less than the 32 inserts they serve; on the right, the per-insert bill across the census 1 to 32 — plain inserts at one write, the growth inserts spiking at 2, 3, 5, 9 and 17, and the amortized line under two writes an insert — with the chapter’s witnessed rung, 7 → 31 at fifteen re-seats, named in the footer.',
                svg: ds73DoublingLadderSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
