import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 7.5 — part C (sections 5-7 + quiz + exercises): the 3-bit Johnson
// mod-6 flagship (the odd-n stuck pair 010 <-> 101 and the forced-reset
// correction Q2Q1'Q0 -> CLR), the word-time and duty law (the 2-bit counter
// + 2-to-4 decoder, the CP·T0 f/4 train, the frequency-division census
// 16/8/4/2 toggles with periods 2/4/8/16), the close of the timing lesson,
// the V-DLD75 quiz (pinned key [2, 3, 1, 4, 0]) and the exercise sets.
// Builders defined here per the registry: dld75WordtimeSvg, dld75FreqLadderSvg.
// Sibling builders dld75RingSvg / dld75JohnsonSvg (part a) and
// dld75DecodeTableSvg / dld75Johnson3Svg (part b) are NOT redefined here.
// CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The word-time generation chart: CP with eight pulses numbered, the 2-bit
// counter's outputs Q1 and Q0, the state row 00, 01, 10, 11 walking twice,
// the four decoder outputs T0..T3 (labelled with their two-literal products)
// each high exactly one interval in four, and at the bottom the CP·T0 train
// passing one pulse in every four — pulses 0 and 4 of this census. The
// counter listens on the falling edge of CP (the census's dots), so each
// pulse's high part sees a stable decode.
export function dld75WordtimeSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', ac2 = '#7c3aed', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const x0 = 108, iw = 92, x1 = 868 // 8 count columns + the 00 stub; pulses end on the gridlines
  const gx = (j: number) => x0 + iw * j
  const wave = (highs: [number, number][], yH: number, yL: number): string => {
    let p = `M ${x0} ${yL}`
    for (const [a, b] of highs) p += ` H ${a} V ${yH} H ${b} V ${yL}`
    return p + ` H ${x1}`
  }
  let s = ''
  s += `<svg viewBox="0 0 880 508" role="img" aria-label="Word-time generation chart: CP with eight pulses numbered, the 2-bit counter outputs Q1 and Q0, the state walk 00, 01, 10, 11 repeating twice, the four decoder outputs T0 to T3 each high one interval in four, and the CP AND T0 pulse train emitting one pulse in every four — pulses 0 and 4">`
  s += `<text x="488" y="20" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>The word-time generator — a 2-bit counter and a 2-to-4 decoder</text>`
  s += `<text x="488" y="37" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>T0..T3 each high one interval in four (duty 25%); the AND gate CP · T0 passes one pulse in every four — f/4</text>`
  // the count-0 columns, tinted: the intervals the word-time gate lives on
  s += `<rect x="${gx(0)}" y="44" width="${iw}" height="408" fill="${ac2}" fill-opacity="0.05"></rect>`
  s += `<rect x="${gx(4)}" y="44" width="${iw}" height="408" fill="${ac2}" fill-opacity="0.05"></rect>`
  // shared grid: one boundary per falling edge
  for (let k = 0; k <= 8; k++) {
    s += `<line x1="${gx(k)}" y1="44" x2="${gx(k)}" y2="452" stroke="${grid}" stroke-width="0.75" stroke-opacity="0.35"></line>`
  }
  // CP: step squares, each pulse ending on the gridline that follows it
  const cpHighs: [number, number][] = []
  for (let k = 0; k < 8; k++) cpHighs.push([gx(k + 1) - 27, gx(k + 1)])
  s += `<path d="${wave(cpHighs, 48, 84)}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"></path>`
  for (let k = 0; k < 8; k++) {
    s += `<text x="${gx(k + 1) - 13.5}" y="103" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="${ink}" ${halo}>${k}</text>`
    s += `<circle cx="${gx(k + 1)}" cy="66" r="3" fill="${accent}"></circle>`
  }
  // the counter: Q1 and Q0 on the shared grid
  const traces: { label: string; yH: number; yL: number; highs: [number, number][]; color: string; w: number }[] = [
    { label: 'Q1', yH: 112, yL: 148, highs: [[gx(2), gx(4)], [gx(6), gx(8)]], color: ink, w: 1.8 },
    { label: 'Q0', yH: 154, yL: 190, highs: [[gx(1), gx(2)], [gx(3), gx(4)], [gx(5), gx(6)], [gx(7), gx(8)]], color: ink, w: 1.8 },
    { label: 'T0 = Q1′Q0′', yH: 228, yL: 264, highs: [[gx(0), gx(1)], [gx(4), gx(5)]], color: accent, w: 2.2 },
    { label: 'T1 = Q1′Q0', yH: 270, yL: 306, highs: [[gx(1), gx(2)], [gx(5), gx(6)]], color: ink, w: 1.6 },
    { label: 'T2 = Q1Q0′', yH: 312, yL: 348, highs: [[gx(2), gx(3)], [gx(6), gx(7)]], color: ink, w: 1.6 },
    { label: 'T3 = Q1Q0', yH: 354, yL: 390, highs: [[gx(3), gx(4)], [gx(7), gx(8)]], color: ink, w: 1.6 },
  ]
  for (const t of traces) {
    s += `<path d="${wave(t.highs, t.yH, t.yL)}" fill="none" stroke="${t.color}" stroke-width="${t.w}" stroke-linejoin="round"></path>`
    s += `<text x="100" y="${(t.yH + t.yL) / 2 + 4}" text-anchor="end" ${font} font-size="${t.label.startsWith('T') ? 11 : 12.5}" font-weight="600" fill="${t.color === accent ? accent : ink}" ${halo}>${t.label}</text>`
  }
  // T0 rises again on the eighth falling edge — the cycle repeats
  s += `<path d="M ${gx(8)} 264 V 228 H ${x1}" fill="none" stroke="${accent}" stroke-width="2.2" stroke-linejoin="round"></path>`
  s += `<text x="100" y="68" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ink}" ${halo}>CP</text>`
  // the state row: the count during each interval, plus the wrap stub
  s += `<text x="100" y="210" text-anchor="end" ${font} font-size="11.5" font-style="italic" fill="${muted}" ${halo}>state</text>`
  const states = ['00', '01', '10', '11', '00', '01', '10', '11']
  for (let k = 0; k < 8; k++) {
    s += `<text x="${gx(k) + iw / 2}" y="210" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>${states[k]}</text>`
  }
  s += `<text x="${gx(8) + 12}" y="210" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>00</text>`
  // the word-time train: CP·T0 — the pulses the gate passes
  s += `<path d="${wave([[gx(1) - 27, gx(1)], [gx(5) - 27, gx(5)]], 416, 452)}" fill="none" stroke="${ac2}" stroke-width="2.2" stroke-linejoin="round"></path>`
  s += `<circle cx="${gx(1) - 13.5}" cy="434" r="3" fill="${ac2}"></circle>`
  s += `<circle cx="${gx(5) - 13.5}" cy="434" r="3" fill="${ac2}"></circle>`
  s += `<text x="100" y="438" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ac2}" ${halo}>CP · T0</text>`
  // census notes
  s += `<text x="488" y="476" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>each phase is high in exactly 2 of the 8 intervals — duty 25% — and the four phases partition the clock</text>`
  s += `<text x="488" y="494" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>CP · T0 passes one pulse in every four — the word-time train at f/4 (here pulses 0 and 4)</text>`
  s += `</svg>`
  return s
}

// The frequency-division staircase: CP with 16 pulses numbered and the four
// outputs Q0..Q3 stacked, accent dots marking every toggle edge — 16 dots on
// Q0, 8 on Q1, 4 on Q2, 2 on Q3 — with the state row walking 0000..1111 and
// wrapping to 0000. Each stage toggles half as often as the one above it, so
// the outputs sit at f/2, f/4, f/8 and f/16.
export function dld75FreqLadderSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const x0 = 118, iw = 46, x1 = 870 // 16 count columns + the wrap stub
  const gx = (j: number) => x0 + iw * j
  const wave = (highs: [number, number][], yH: number, yL: number): string => {
    let p = `M ${x0} ${yL}`
    for (const [a, b] of highs) p += ` H ${a} V ${yH} H ${b} V ${yL}`
    return p + ` H ${x1}`
  }
  let s = ''
  s += `<svg viewBox="0 0 880 372" role="img" aria-label="Frequency-division staircase: CP with 16 pulses numbered and the four counter outputs Q0, Q1, Q2, Q3 stacked, accent dots marking every toggle edge — 16 dots on Q0, 8 on Q1, 4 on Q2 and 2 on Q3; the square-wave periods run 2, 4, 8 and 16 pulses, so the outputs sit at f/2, f/4, f/8 and f/16">`
  s += `<text x="494" y="20" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>The counter as a frequency divider — the staircase census</text>`
  s += `<text x="494" y="37" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>one clock, four stacked outputs — each stage toggles half as often as the one above it</text>`
  // shared grid, every fourth line stronger (the period guides)
  for (let k = 0; k <= 16; k++) {
    const strong = k % 4 === 0
    s += `<line x1="${gx(k)}" y1="44" x2="${gx(k)}" y2="318" stroke="${grid}" stroke-width="0.75" stroke-opacity="${strong ? 0.55 : 0.3}"></line>`
  }
  // CP: 16 step squares, each pulse ending on the gridline that follows it
  const cpHighs: [number, number][] = []
  for (let k = 0; k < 16; k++) cpHighs.push([gx(k + 1) - 20, gx(k + 1)])
  s += `<path d="${wave(cpHighs, 48, 84)}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"></path>`
  for (let k = 0; k < 16; k++) {
    s += `<text x="${gx(k + 1) - 10}" y="103" text-anchor="middle" ${font} font-size="9.5" font-weight="600" fill="${ink}" ${halo}>${k}</text>`
  }
  s += `<text x="110" y="68" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ink}" ${halo}>CP</text>`
  // the four divided outputs, stacked
  const rows: { label: string; sub: string; yH: number; yL: number; highs: [number, number][]; dots: number[] }[] = [
    { label: 'Q0', sub: '16 toggles · f/2', yH: 112, yL: 148,
      highs: [[gx(1), gx(2)], [gx(3), gx(4)], [gx(5), gx(6)], [gx(7), gx(8)], [gx(9), gx(10)], [gx(11), gx(12)], [gx(13), gx(14)], [gx(15), gx(16)]],
      dots: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16] },
    { label: 'Q1', sub: '8 toggles · f/4', yH: 160, yL: 196,
      highs: [[gx(2), gx(4)], [gx(6), gx(8)], [gx(10), gx(12)], [gx(14), gx(16)]],
      dots: [2, 4, 6, 8, 10, 12, 14, 16] },
    { label: 'Q2', sub: '4 toggles · f/8', yH: 208, yL: 244,
      highs: [[gx(4), gx(8)], [gx(12), gx(16)]],
      dots: [4, 8, 12, 16] },
    { label: 'Q3', sub: '2 toggles · f/16', yH: 256, yL: 292,
      highs: [[gx(8), gx(16)]],
      dots: [8, 16] },
  ]
  for (const r of rows) {
    s += `<path d="${wave(r.highs, r.yH, r.yL)}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"></path>`
    for (const d of r.dots) {
      s += `<circle cx="${gx(d)}" cy="${(r.yH + r.yL) / 2}" r="2.4" fill="${accent}"></circle>`
    }
    s += `<text x="110" y="${(r.yH + r.yL) / 2}" text-anchor="end" ${font} font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${r.label}</text>`
    s += `<text x="110" y="${(r.yH + r.yL) / 2 + 15}" text-anchor="end" ${font} font-size="9" fill="${muted}" ${halo}>${r.sub}</text>`
  }
  // the state row: counts 0..15, wrapping to 0000 after pulse 15
  s += `<text x="110" y="310" text-anchor="end" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>state</text>`
  const words = ['0000', '0001', '0010', '0011', '0100', '0101', '0110', '0111', '1000', '1001', '1010', '1011', '1100', '1101', '1110', '1111']
  for (let k = 0; k < 16; k++) {
    s += `<text x="${gx(k) + iw / 2}" y="310" text-anchor="middle" ${font} font-size="8.5" font-weight="600" fill="#475569" ${halo}>${words[k]}</text>`
  }
  s += `<text x="${gx(16) + 8}" y="310" text-anchor="middle" ${font} font-size="8.5" font-weight="600" fill="#475569" ${halo}>0000</text>`
  // census notes
  s += `<text x="494" y="340" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>the toggle census over these 16 pulses: Q0 16, Q1 8, Q2 4, Q3 2 — each stage halves the one above</text>`
  s += `<text x="494" y="358" text-anchor="middle" ${font} font-size="10.5" font-style="italic" fill="${muted}" ${halo}>square-wave periods 2, 4, 8, 16 pulses — the outputs sit at f/2, f/4, f/8 and f/16 of the clock</text>`
  s += `</svg>`
  return s
}

export const blocks75c: Block[] = [
  // ======================================================================
  // SECTION 5 — the 3-bit Johnson mod-6 flagship
  // ======================================================================
  { kind: 'heading', text: 'The 3-bit Johnson mod-6 flagship: six phases from three flip-flops' },
  { kind: 'para', text: "Now shrink the switch-tail to the chapter's timing flagship. Take three flip-flops — stages $Q_2\\,Q_1\\,Q_0$, shifting right — and close the loop the switch-tail way: the tail's complement feeds the head, $SI = Q_0'$. Master-clear the register, release it, and the walk is pinned: $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001 \\to 000$. Six states from three flip-flops — the $2n$-for-$n$ law of the switch-tail survives the cut — and six states are exactly six phases. Name them in walk order: $T_0$ is the interval the register spends in $000$, $T_1$ the interval in $100$, and so on to $T_5$ in $001$. The economy is the headline: a ring would spend six flip-flops on six phases; the switch-tail spends three. And the boundary law of the previous section still pays the decode bill, because each boundary state carries its two-literal product — $T_1 = Q_2Q_1'$, $T_2 = Q_1Q_0'$, $T_4 = Q_2'Q_1$, $T_5 = Q_1'Q_0$ — while the two uniform states admit no boundary and pay the three-literal price, $T_0 = Q_2'Q_1'Q_0'$ and $T_3 = Q_2Q_1Q_0$: fourteen gate-input literals for all six phases, four of the six at only two literals each." },
  { kind: 'para', text: "But three flip-flops own $2^3 = 8$ states, and the cycle uses six — so the honest audit asks the same question it asked of the ring: where do the other two go? The census is short enough to run by hand, and the engine has run it. Follow the switch-tail map from every one of the eight words: the six cycle states hand one another the walk, and the two leftovers hand each other nothing but themselves — $101 \\to 010 \\to 101$, forever. This is the **odd-$n$ defect**. The even-$n$ switch-tail of the previous section split its sixteen states into exactly two 8-state orbits — that was its lockout census, and the reason its correction owed a guard. Odd $n$ breaks the symmetry: the engine's 3-bit census finds a 6-state main cycle plus a stuck pair, and the pair has no exit — no sequence of clock pulses leads from $101$ or $010$ back into the cycle. The two orbits of the even machine degenerate into a main cycle and a stranded two-cycle." },
  { kind: 'table', caption: 'The 3-bit switch-tail census — all eight states accounted: six walk the main cycle, and the two excluded states form a stuck pair with no exit.', head: ['Power-up word', 'Next state', 'Fate'], rows: [
    ['$000$', '$100$', 'main cycle — the phase $T_0$'],
    ['$100$', '$110$', 'main cycle — the phase $T_1$'],
    ['$110$', '$111$', 'main cycle — the phase $T_2$'],
    ['$111$', '$011$', 'main cycle — the phase $T_3$'],
    ['$011$', '$001$', 'main cycle — the phase $T_4$'],
    ['$001$', '$000$', 'main cycle — the phase $T_5$'],
    ['$101$', '$010$', 'the stuck pair — no exit'],
    ['$010$', '$101$', 'the stuck pair — no exit'],
  ] },
  { kind: 'para', text: "The cure is one gate. Detect the trapped state with a three-input AND: $Q_2Q_1'Q_0$ fires on $101$ and on nothing else among the eight words. Drive the asynchronous clear of all three flip-flops with it — 6.1's direct inputs, the same ritual hardware that preset the ring, now automated into a guard — and the moment the machine lands on $101$ the gate empties the register: $000$, the head of the main cycle, the $T_0$ interval itself. The engine walks the correction and confirms the re-entry. Now count the self-correction honestly, the way 7.2's BCD audit counted its six unused codes. Of the eight power-up words, six are already home; $101$ is caught by the guard the instant it appears; $010$ walks to $101$ on its very next pulse and is caught there. Every power-up state reaches the main cycle — the corrected flagship is self-correcting, as the BCD D-quartet was within two pulses, and as the raw ring never was." },
  { kind: 'para', text: "The guard also closes the decode ledger, and the closing is worth reading twice. The two-literal products are unique only *within* the cycle: $T_1$'s product $Q_2Q_1'$ also fires on the trap word $101$, and so does $T_5$'s $Q_1'Q_0$; $T_2$'s $Q_1Q_0'$ and $T_4$'s $Q_2'Q_1$ both fire on $010$. Worse than silence hides here: trapped in the pair, the machine asserts two phases at once — during $101$ both the $T_1$ and the $T_5$ products are high — so a control unit built on the cheap decodes would fire two micro-operations in one interval, the exact crime the timing-signal requirements of the opening section forbade. The previous section's honesty ledger said the two-literal decode is safe only once the second orbit is covered; here the second orbit has shrunk to a pair, and the guard covers it. With the correction wired, the machine never rests on $101$ or $010$, the illicit double assertion never happens in operation, and the four cheap products keep their within-the-cycle uniqueness as a sufficient honesty." },
  { kind: 'example', title: 'Illustration 3. The 3-bit mod-6 design end to end — the trap found, the correction wired', steps: [
    "Take the switch-tail on three flip-flops — $SI = Q_0'$, shifting right — master-cleared to $000$ and released: six phases are wanted, and the $2n$-for-$n$ law promises $2 \\times 3 = 6$ of them.",
    "So, walk the pulses: $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001 \\to 000$ — the pinned mod-6 trace, one state per pulse, $T_0$ through $T_5$ and home again, three flip-flops doing a ring's six-flip-flop job.",
    "Now, audit the two leftovers: from $101$ the head loads $Q_0' = 0$ while the rest shifts, giving $010$; from $010$ the head loads $Q_0' = 1$, giving $101$ back — a stuck two-cycle, engine-verified, with no clock pulse leading out.",
    "Check the guard before trusting the decodes: the three-literal product $Q_2Q_1'Q_0$ pins $101$ alone among all eight words; wired to the asynchronous clear, it empties the register the moment the machine lands there, and the walk resumes at $000$ — which is $T_0$'s own interval.",
    "Hence the finished machine: three flip-flops, one guard gate, four two-literal decodes and two three-literal ones — and every one of the eight power-up words reaches the main cycle, six by birth, $101$ by the guard, $010$ one pulse later through $101$.",
  ], answer: "The mod-6 flagship walks $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001 \\to 000$; the trap $010 \\leftrightarrow 101$ is found by the census and broken by the guard $Q_2Q_1'Q_0$ driving the clear, which re-enters the main cycle at $000$." },
  { kind: 'callout', tone: 'warn', title: 'The odd-n defect: audit every switch-tail', text: "Even $n$ gave two orbits of $2n$ states each — the lockout census of the previous section. Odd $n$ degenerates the pair: the 3-bit census reads $6 + 2$, a main cycle and the stuck pair $010 \\leftrightarrow 101$, and no clock pulse crosses between them. The trapped machine is not merely silent — during $101$ the two-literal products of $T_1$ and $T_5$ fire together, so a control unit would command two steps at once. The discipline is 6.4's, unchanged: census every state, decode at the boundary, and wire the guard the census demands. Skipping the audit is how a timing machine ships with a hidden two-cycle that one power-up word in four can enter." },
  { kind: 'table', caption: 'Manufacturing six phases — the honest comparison of the three families; the duty is 1 in 6 per phase in every row.', head: ['Design', 'Flip-flops', 'Gates for the six phases', 'Start-up honesty'], rows: [
    ['Ring (six stages)', '6', 'none — each output is a phase', 'the clear-then-preset ritual; a wrong-weight word never reaches the ring'],
    ['Binary mod-6 + decoder', '3', 'six 3-input decode products', "owes 6.4's unused-state audit for the two spare codes $110$ and $111$"],
    ['Johnson mod-6 (this section)', '3', 'one guard gate + four 2-literal and two 3-literal decodes', 'self-correcting: the $101$ guard catches the trap, $010$ follows one pulse later'],
  ] },
  { kind: 'para', text: "Read the comparison as a designer. The ring buys silence — no decode gates at all — but pays double on flip-flops and needs the power-up ritual, because rotation preserves weight and its orbits never mix. The binary route shares the Johnson's flip-flop count and reaches for the decoder family's full 3-input products, plus the unused-state audit for the two codes a mod-6 count skips. The Johnson lands between: half the ring's flip-flops, a decode bill of fourteen literals with four of the six phases at two literals, and — alone of the three — a self-correcting start-up, bought with a single guard gate. Every number in that row was earned by an audit, not assumed: the trap was found by walking all eight states, and the guard is the census's demand made wiring." },

  // ======================================================================
  // SECTION 6 — word-time and duty
  // ======================================================================
  { kind: 'heading', text: 'Word-time and duty: the counter family cashed at its smallest' },
  { kind: 'para', text: "Set the flagship aside and cash the second family at its smallest. A 2-bit counter — two flip-flops, straight from 7.2 — walks its four codes $00 \\to 01 \\to 10 \\to 11 \\to 00$, and the 2-to-4 decoder of 5.3 stands beside it, translating each code into exactly one asserted line: four phases, $T_0$ through $T_3$, priced at the decoder literal law's 8 gate-input literals. Each phase is high during exactly one interval in four — duty 25% — and the engine's census over 8 pulses confirms the ledger: each of $T_0, T_1, T_2, T_3$ is high in exactly 2 of the 8 intervals, and the four phases partition the clock, exactly one high at any moment. One wiring decision deserves its own sentence: the counter listens on the falling edge of CP — the same 1→0 fall that carried 7.2's ripple carries — so that during each pulse's high part the decode is already stable and an AND gate can pass the pulse cleanly." },
  { kind: 'para', text: "Now the gate that names the section. AND $T_0$ with CP: the output is high only when CP is high *and* the state is $00$, which happens during exactly one pulse in every four — a narrow pulse train at frequency $f/4$. This is the **word-time pulse train**, and it exists because serial machines move words one bit per pulse: 7.1's witness word $1011$ crossed from register A to register B over exactly 4 shift pulses, one bit riding each pulse. A transfer wants its register's clock gate opened for precisely those pulses and closed after them — commanded on, commanded off — and a level signal cannot mark a word boundary cleanly, but a one-pulse-in-every-$n$ train can. The marker's period is the **word-time**: an $n$-bit word needs $n$ shift pulses, so the word-time interval spans $n$ pulses. For our 8-bit example the word-time is 8 pulses: a mod-8 counter on three flip-flops decodes its $000$ state for duty $1/8$, and CP·$T_0$ then emits one pulse in every eight — the modulo-$n$ choice literally sets the measure of machine time." },
  { kind: 'para', text: "Look at the same counter through the frequency-domain lens and a second census falls out, pinned by the engine over 16 pulses. $Q_0$ toggles on every pulse — 16 toggles — and 16 toggles are 8 complete square waves, so $Q_0$'s full period is 2 pulses: the output sits at $f/2$. $Q_1$ toggles 8 times, completing 4 periods of 4 pulses each: $f/4$. $Q_2$ toggles 4 times — 2 periods of 8 pulses: $f/8$. $Q_3$ toggles twice — 1 full period of 16 pulses: $f/16$. The halving is no accident; it is 7.2's T law read in reverse. $T_k$ is the product of all lower bits, so bit $k$ waits for every bit below it to be 1 before it moves: $Q_0$ waits for nothing, $Q_1$ waits for $Q_0$, $Q_2$ for $Q_1Q_0$, $Q_3$ for $Q_2Q_1Q_0$ — each stage gates its toggles on the one below and therefore toggles half as often. The counter is a **frequency divider**: a stack of outputs at $f/2$, $f/4$, $f/8$, $f/16$, one octave down per stage." },
  { kind: 'formula', name: 'The frequency-division law', latex: 'f_{Q_k} = \\frac{f_{CP}}{2^{k+1}}', note: 'Bit $k$ of a binary counter toggles every $2^k$ pulses, so its output square wave completes one full period every $2^{k+1}$ pulses — $f/2, f/4, f/8, f/16$ for $k = 0, 1, 2, 3$: the census of 16, 8, 4 and 2 toggles over 16 pulses.' },
  { kind: 'table', caption: 'The frequency-division census over 16 pulses — the toggle count halves at every stage, and each output sits one octave below the last.', head: ['Output', 'Toggles in 16 pulses', 'Square-wave period', 'Output frequency'], rows: [
    ['$Q_0$', '16', '2 pulses', '$f/2$'],
    ['$Q_1$', '8', '4 pulses', '$f/4$'],
    ['$Q_2$', '4', '8 pulses', '$f/8$'],
    ['$Q_3$', '2', '16 pulses', '$f/16$'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'Two kinds of output live in one counter', text: "The phase lines and the bit lines are different instruments, and confusing them is the classic examination error. A phase line $T_i$ is one-hot and duty-poor — high one interval in $n$: 25% for the 2-bit machine, $1/8$ for the word-time's mod-8 — built for sequencing micro-operations. A bit line $Q_k$ is a 50% square wave at $f/2^{k+1}$, built for dividing frequency. Same machine, same pulses, two ledgers: the gate CP·$T_0$ emits narrow marker pulses at $f/4$, while $Q_1$'s output is a full square wave at that same $f/4$ — one marks word boundaries, the other could clock a slower domain. Ask of every output which ledger it belongs to before you quote its duty or its frequency." },
  { kind: 'terms', items: [
    { term: 'Word-time', def: 'the interval one serial word transfer takes — $n$ clock pulses for an $n$-bit word; manufactured as the decoded state 0 of a mod-$n$ counter (duty $1/n$) and marked by the CP·$T_0$ pulse train, one pulse in every $n$.' },
    { term: 'Frequency divider', def: 'a counter read in the frequency domain: bit $k$ toggles every $2^k$ pulses, so its output square wave runs at $f/2^{k+1}$ — the 16-pulse census counts 16, 8, 4 and 2 toggles down the register.' },
    { term: 'Odd-n defect', def: 'the odd-stage Johnson switch-tail cannot split its states into two equal orbits; the 3-bit census leaves a 6-state main cycle plus the stuck pair $010 \\leftrightarrow 101$, with no clock pulse leading out.' },
    { term: 'Forced-reset correction', def: "a guard gate decoding a trapped state — $Q_2Q_1'Q_0$ for the 101 member of the stuck pair — and driving the asynchronous clear, so the machine re-enters its main cycle at 000." },
  ] },

  // ======================================================================
  // SECTION 7 — the close
  // ======================================================================
  { kind: 'heading', text: 'The close: the heartbeat and its measure' },
  { kind: 'para', text: "Timing is the machine's heartbeat, and this lesson's whole argument is that the heartbeat has a *measure* the designer chooses. The ring beats in $n$; the switch-tail beats in $2n$; the counter-plus-decoder beats in $2^k$ codes and decodes whichever of them the workload names. The choice is not aesthetic — a control unit with six steps needs six phases, an 8-bit serial transfer needs an 8-pulse word-time, and the designer meets the number with the family that fits the gate budget and survives the power-up audit. The chapter's arc closes where it opened, on ch.1's storage register: one register, loaded a bit at a time in 7.1, counted through its codes in 7.2, addressed through the memory unit in 7.3, described in register-transfer language in 7.4 — and here, finally, told *when* to act." },
  { kind: 'para', text: "Three doors lead onward. Chapter 8 removes the heartbeat itself — asynchronous circuits — and those machines must live with races: the clock edge is what ordered every walk in this book, and without it transitions contend, so the analyst's discipline becomes managing the contention. Computer Organization and Architecture builds the consumer of this lesson: the control unit whose fetch, decode and execute steps are timing phases $T_0, T_1, T_2$ at full scale, each phase commanding its packet of register transfers — the two-line program of 7.4 grown up. And chapter 9 gives timing its industrial grammar: HDL timing constructs, in which a posedge-triggered always block is the clocked register of 7.1 wearing syntax, and the phase lines of this lesson become simulated, synthesised waveforms." },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens: two repeat marks from this lesson', text: "Frequency division is a repeat mark: given a clock at $f$ and a 4-bit counter, the outputs sit at $f/2$, $f/4$, $f/8$, $f/16$ — expect the census form (16, 8, 4, 2 toggles over 16 pulses) and the period form (2, 4, 8, 16 pulses). Johnson decode is the second: the two-literal boundary products, the uniform states' honest full-width decodes, and the odd-$n$ trap with its forced-reset guard. The method behind both marks never changes — census the states, decode at the boundary, audit the leftovers — and the examiner's favourite trap is the step you skipped: the orbit that never comes home, the decode that fires twice, the trap that doubles a phase." },

  // ======================================================================
  // QUIZ — V-DLD75 pinned key [2, 3, 1, 4, 0]
  // ======================================================================
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'The 3-bit Johnson switch-tail is master-cleared to $000$ and released. How many distinct timing phases does it deliver, and from how many flip-flops?',
      options: [
        'Three phases from three flip-flops — one phase per flip-flop, exactly as the ring counts.',
        'Six phases from six flip-flops — one flip-flop per phase, the ring economy.',
        'Six phases from three flip-flops — the $2n$-for-$n$ law of the switch-tail.',
        'Eight phases from three flip-flops — all eight 3-bit codes join the cycle.',
        'Four phases from three flip-flops — the counter-plus-decoder route with a spare stage.',
      ],
      answer: 2,
      explain: "Correct — the pinned walk is $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001 \\to 000$: six states, so six phases $T_0$..$T_5$, and $2n = 2 \\times 3 = 6$ from $n = 3$ flip-flops — the switch-tail's whole sales pitch. Option 0 is the ring's law, not the Johnson's: a ring gives $n$ phases from $n$ flip-flops, which is why six ring phases would cost six flip-flops. Option 1 gets the phase count right but pays the ring's price, missing the doubling that $SI = Q_0'$ buys. Option 3 forgets the audit: three flip-flops own eight codes, but two of them ($010$ and $101$) form the stuck pair and never enter the cycle. Option 4 names the other family entirely — a 2-bit counter plus a 2-to-4 decoder gives four phases, and it does it from two flip-flops.",
    },
    {
      q: 'The engine audits all eight states of the uncorrected 3-bit switch-tail. What does the census find?',
      options: [
        'One 8-state orbit — every power-up word walks the main cycle eventually.',
        'Two 4-state orbits, exactly as the 4-bit switch-tail splits its sixteen states into two 8-state orbits.',
        'A 6-state main cycle plus two fixed points that sit still forever.',
        'A 6-state main cycle plus a stuck two-cycle $010 \\leftrightarrow 101$ — the odd-$n$ defect.',
        'A 6-state main cycle plus two states that re-enter it within two pulses on their own.',
      ],
      answer: 3,
      explain: "Correct — the engine-verified census is $6 + 2$: the six cycle states walk $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001$, while the two excluded states hand each other the walk forever, $101 \\to 010 \\to 101$, with no clock pulse leading out — the odd-$n$ defect. Option 0 denies the audit's finding: the pair never reaches the cycle, which is precisely why a guard gate is owed. Option 1 misapplies the even-$n$ law: two equal orbits of $2n$ exist only when $n$ is even; here $8 = 6 + 2$, not $4 + 4$. Option 2 is close but wrong on the map: $010$ and $101$ are not fixed points — each moves to the other every pulse, a two-cycle, not a standstill. Option 5 describes the corrected machine: only after the $Q_2Q_1'Q_0$ guard is wired does every state reach the cycle — the raw switch-tail has no drift home.",
    },
    {
      q: 'The forced-reset correction wired into the mod-6 flagship is which of these?',
      options: [
        "Decode $Q_2'Q_1Q_0'$ (the word $010$) and leave the rest to the machine — the pair clears itself on the next pulse.",
        "Decode $Q_2Q_1'Q_0$ (the word $101$) and drive the asynchronous clear — the machine re-enters the main cycle at $000$.",
        "Decode $Q_2Q_1Q_0$ (the word $111$) and clear — trimming the register as soon as it fills with 1s.",
        "Decode both $010$ and $101$ with two gates and freeze the register in place until reset.",
        "No gate at all — the stuck pair self-corrects the way 7.2's BCD unused codes did.",
      ],
      answer: 1,
      explain: "Correct — the three literals pin one word: $Q_2Q_1'Q_0$ is true on $101$ and on nothing else among the eight, so a 3-input AND drives the common asynchronous clear (6.1's direct inputs), emptying the register to $000$ — which is $T_0$'s own state, the head of the main cycle; the engine walks the correction and confirms the re-entry. Option 0 names the pair's other member but then trusts the untrustworthy: nothing about the raw switch-tail carries $010$ anywhere but back to $101$ — that is what stuck means. Option 2 aims at an in-cycle word: $111$ is $T_3$, so clearing there would cut the walk to $000 \\to 100 \\to 110 \\to 111 \\to 000$, a mod-4 machine. Option 3 freezes the lockout instead of fixing it — held in the trap, the machine produces no honest phases. Option 4 confuses the machines: the BCD counter's D-quartet self-corrected within two pulses by design; the raw Johnson switch-tail has no such wiring, which is exactly why the guard must be added.",
    },
    {
      q: 'Over 16 clock pulses, how often do the four outputs of a 4-bit binary counter toggle, and where does each output sit?',
      options: [
        'All four outputs toggle 16 times — every stage toggles on every pulse.',
        'Q0 toggles 8 times, Q1 4, Q2 2 and Q3 1 — halving down to a single toggle.',
        'Q0 toggles 16 times, Q1 16, Q2 8 and Q3 4 — the lower stages work hardest.',
        'Q0 toggles 4 times, Q1 8, Q2 12 and Q3 16 — the toggle count grows up the register.',
        'Q0 toggles 16 times, Q1 8, Q2 4 and Q3 2 — with periods of 2, 4, 8 and 16 pulses, so f/2, f/4, f/8 and f/16.',
      ],
      answer: 4,
      explain: "Correct — the pinned census: $Q_0$ toggles every pulse (16 toggles), and each higher stage toggles half as often — 8, 4, 2 — so the square-wave periods run 2, 4, 8, 16 pulses and the outputs sit at $f/2$, $f/4$, $f/8$, $f/16$. Option 0 ignores the T law: only $Q_0$ toggles every pulse; $Q_1$ moves only when $Q_0$ falls 1→0, and the rest wait for all the bits below them. Option 1 starts the ladder one step too low and ends in a non-signal: $Q_0$ is the every-pulse bit with 16 toggles, and a single toggle is not a full square wave at all. Option 2 gets $Q_0$ right and then pairs the counts wrongly — $Q_1$ cannot match $Q_0$, since it moves on only every second pulse. Option 3 runs the ladder backwards: the least significant bit is the busiest, and no bit toggles 12 or 16 times except $Q_0$.",
    },
    {
      q: 'A 2-bit counter feeds a 2-to-4 decoder, giving four phase lines, and an AND gate forms CP·$T_0$. What does the machine deliver?',
      options: [
        'Phases $T_0$..$T_3$ each high one interval in four (2 of 8 in the census, duty 25%), and CP·$T_0$ a train of one pulse in every four — $f/4$.',
        'Phases each high half the time, and CP·$T_0$ a 50% square wave at $f/2$.',
        'Phases each high one interval in four, but CP·$T_0$ running at $f/2$ — the AND gate doubles the rate.',
        'Phases each firing two pulses in every four, and CP·$T_0$ an $f/8$ train of markers.',
        'The phases straight off the flip-flop outputs — the decoder is redundant in this family.',
      ],
      answer: 0,
      explain: "Correct — the counter walks $00, 01, 10, 11$ and the decoder asserts one line per code, so each phase is high one interval in four: 2 of the 8 intervals in the engine census, duty 25%. The AND gate passes CP only while $T_0$ is high, and $T_0$ spans exactly one pulse in every four, so the output is a narrow pulse train at $f/4$ — the word-time train. Option 1 swaps in the bit lines' ledger: the flip-flop outputs $Q_0, Q_1$ are 50% square waves, but the phases are one-hot and duty-poor. Option 2 asks a gate to create signal — an AND gate can only remove pulses, never raise a frequency. Option 3 doubles the duty and halves the rate: each phase is high in one interval of four, not two, and one pulse in every four is $f/4$, not $f/8$. Option 4 is the ring's economy, not this family's: the counter's outputs are codes, not phases, which is exactly why the decoder is standing there.",
    },
  ] },

  // ======================================================================
  // EXERCISES — L1/L2/L3 with worked chains and solution figures
  // ======================================================================
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: "Walk the word-time generator from a clean start: the 2-bit counter is cleared, the 2-to-4 decoder stands beside it, and the AND gate forms CP·$T_0$. Give the counter state during each of the first eight pulses, say how many intervals each phase is high, and list exactly which pulses the word-time gate passes.",
        figures: [{ caption: "The word-time generation chart: the 2-bit counter's states 00, 01, 10, 11 walking twice under CP, the four decoder outputs $T_0$..$T_3$ each high one interval in four (duty 25%), and the CP·$T_0$ train passing exactly pulses 0 and 4 of this census — one pulse in every four, $f/4$.", svg: dld75WordtimeSvg() }],
        solution: [
          "Take the cleared start: the counter holds $00$, so the decoder asserts $T_0$ and nothing else; the counter listens on the falling edge of CP — the same 1→0 fall that carried 7.2's ripple — so each pulse's high part sees a stable decode.",
          "So, pulse by pulse, the states during the eight pulses read $00, 01, 10, 11, 00, 01, 10, 11$ — two full laps of the mod-4 walk.",
          "Now, census the phases over the eight intervals: $T_0$ is high in the $00$ intervals — 2 of 8; $T_1$ in the $01$ intervals — 2 of 8; $T_2$ and $T_3$ likewise 2 of 8 each: duty $2/8 = 25\\%$ for every phase, and exactly one phase high at any moment.",
          "Check the gate: CP·$T_0$ passes a pulse exactly when CP is high and the state is $00$ — pulses 0 and 4 in this window, then 8, 12 and beyond it: one pulse in every four.",
          "Hence the train runs at $f/4$ — four clock pulses in, one word-time pulse out — and the four phases partition the clock, which is what a control unit's steps require.",
        ],
        answer: "States during pulses 0-7: 00, 01, 10, 11, 00, 01, 10, 11; each phase high in 2 of 8 intervals (duty 25%); CP·$T_0$ passes pulses 0 and 4 — one in every four, the $f/4$ word-time train.",
      },
      {
        q: "Walk the 3-bit Johnson flagship for six pulses from $000$, naming the phase of each interval; then release the machine from $101$ instead and show where it goes with no correction gate fitted. State the odd-$n$ defect in one sentence.",
        solution: [
          "Take the switch-tail with $SI = Q_0'$, master-cleared to $000$ — that interval is $T_0$, the head of the walk.",
          "So, the pulses give $100$ ($T_1$), $110$ ($T_2$), $111$ ($T_3$), $011$ ($T_4$), $001$ ($T_5$), and the sixth pulse returns to $000$ ($T_0$) — the pinned mod-6 walk, six phases from three flip-flops.",
          "Now, release from $101$ instead: the head loads $Q_0' = 0$ while the rest shifts, giving $010$; from $010$ the head loads $Q_0' = 1$, giving $101$ straight back.",
          "Check the pair: $101 \\to 010 \\to 101$ with no exit — a stuck two-cycle, engine-verified, built from exactly the two states the main cycle excludes.",
          "Hence the odd-$n$ defect in one sentence: with an odd number of stages, the switch-tail's two even-$n$ orbits degenerate into a main cycle plus a stuck pair that no clock pulse can leave.",
        ],
        answer: "The walk $000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001 \\to 000$ gives $T_0$..$T_5$; from $101$ the machine walks $101 \\to 010 \\to 101$ forever — the excluded pair is stuck, not adrift.",
      },
    ] },
    { level: 'L2', questions: [
      {
        q: "Wire the forced-reset correction and prove the machine self-corrects: design the guard for the mod-6 flagship, walk a power-up in each of the two trap words, and state the fate of all eight power-up words.",
        solution: [
          "Take the trap census as established: six words walk the main cycle, and $101$, $010$ form the stuck pair with no exit.",
          "So, pick the guard: a 3-input AND on $Q_2Q_1'Q_0$ fires on $101$ and on no other word; drive the asynchronous clear of all three flip-flops with it — 6.1's direct inputs, automated.",
          "Now, walk the two trap power-ups: from $101$ the guard clears the register at once — $000$, $T_0$; from $010$ the very next pulse lands on $101$, where the guard catches it — $000$, $T_0$, one pulse later.",
          "Check the other six power-up words — $000, 100, 110, 111, 011, 001$ — they are the main cycle itself: no correction needed, ever.",
          "Hence every one of the eight power-up words reaches the main cycle: six by birth, $101$ by the guard, $010$ through $101$ — the flagship is self-correcting, as 7.2's BCD quartet was, and as the raw ring never was.",
        ],
        answer: "Guard $= Q_2Q_1'Q_0$ (the word 101) driving the common clear: $101 \\to 000$ immediately, $010 \\to 101 \\to 000$ within one pulse; all eight power-up words reach the 6-state cycle.",
      },
      {
        q: "Run the frequency-division census: over 16 clock pulses, count the toggles of $Q_0$..$Q_3$ in a 4-bit counter, give each output's square-wave period and frequency, and explain why the toggle count halves at every stage.",
        figures: [{ caption: "The frequency-division staircase: CP with 16 pulses and the four outputs stacked, accent dots marking every toggle edge — 16 dots on $Q_0$, 8 on $Q_1$, 4 on $Q_2$, 2 on $Q_3$ — with the state row walking 0000..1111 and wrapping to 0000.", svg: dld75FreqLadderSvg() }],
        solution: [
          "Take 7.2's T law: $T_k$ is the product of all lower bits, so bit $k$ toggles only when every bit below it is 1 — $Q_0$ waits for nothing, $Q_1$ waits for $Q_0$, $Q_2$ for $Q_1Q_0$, $Q_3$ for $Q_2Q_1Q_0$.",
          "So, over 16 pulses $Q_0$ toggles 16 times; $Q_1$ toggles on every second pulse — 8 times; $Q_2$ on every fourth — 4 times; $Q_3$ on every eighth — 2 times.",
          "Now, convert toggles to periods: two toggles make one full square wave, so $Q_0$ completes 8 periods (period 2 pulses), $Q_1$ completes 4 (period 4), $Q_2$ completes 2 (period 8), $Q_3$ completes 1 (period 16).",
          "Check the frequencies against the clock: 8, 4, 2 and 1 cycles per 16 pulses against CP's 16 — $f/2$, $f/4$, $f/8$, $f/16$, the pinned census of 16, 8, 4, 2 toggles.",
          "Hence the halving: each stage gates its toggles on the one below, so each toggles half as often — the counter is a frequency divider with bit $k$ at $f/2^{k+1}$.",
        ],
        answer: "Toggles: $Q_0$ 16, $Q_1$ 8, $Q_2$ 4, $Q_3$ 2; periods 2, 4, 8, 16 pulses; outputs at $f/2$, $f/4$, $f/8$, $f/16$ — each stage halves the frequency of the one below.",
      },
    ] },
    { level: 'L3', questions: [
      {
        q: "Design the word-time generator for an 8-bit word: how many pulses must one serial transfer take, what modulo must the counter run, what duty does the word-time signal carry, and what does the CP·$T_0$ gate emit? Tie the answer to the frequency-division census.",
        figures: [{ caption: "The mod-4 small brother of the 8-bit design: the same counter-plus-decoder-plus-AND structure with $n = 2$ — phases one interval in four, CP·$T_0$ one pulse in every four; the 8-bit word-time needs the same structure on a mod-8 counter, with duty $1/8$.", svg: dld75WordtimeSvg() }],
        solution: [
          "Take the serial law of 7.1: shifting moves one bit per pulse — the witness word 1011 crossed from A to B over exactly 4 pulses — so an 8-bit word needs exactly 8 shift pulses: the word-time interval is 8 clock pulses.",
          "So, the counter must be modulo 8: three flip-flops, walking the eight codes $000$ through $111$ one per pulse.",
          "Now, decode the word-time: the state-0 line is asserted during $000$ — one interval in every eight, duty $1/8$ — and the eight phases $T_0$..$T_7$ partition the clock.",
          "Check against the census: the state-0 line repeats every 8 pulses, exactly $Q_2$'s square-wave period — the $f/8$ line of the 16-pulse census — so the marker rides the third bit's divided frequency.",
          "Hence the gate: CP·$T_0$ emits one narrow pulse in every eight — the word-time train — and the design is 3 flip-flops, a decode of $000$, and one AND gate.",
        ],
        answer: "8 pulses; a mod-8 counter on 3 flip-flops; the state-0 phase carries duty $1/8$ with period 8 pulses (the $f/8$ line of the census); CP·$T_0$ emits one pulse in every eight — the word-time train.",
      },
      {
        q: "A control unit needs six phases, one per interval. Compare the three candidate designs — the ring, the binary counter with decoder, and the Johnson mod-6 with its guard — on flip-flop count, gate cost and start-up honesty, and recommend one with reasons.",
        solution: [
          "Take the requirement: six distinguishable phases, each on exactly one interval in six — duty $1/6$ whichever family builds them.",
          "So, price the ring: six flip-flops and zero decode gates — each output is a phase — but the clear-then-preset ritual is mandatory, because rotation preserves weight and a wrong-weight power-up word never reaches the ring.",
          "Now, price the binary route: a mod-6 counter on 3 flip-flops ($2^3 = 8$ codes, room for six) plus the decoder family's 3-input products for the six phase codes — and it owes 6.4's unused-state audit for the two spare codes $110$ and $111$.",
          "Check the Johnson route: 3 flip-flops and one guard gate; the boundary law decodes four of the six phases with two-literal products — $Q_2Q_1'$, $Q_1Q_0'$, $Q_2'Q_1$, $Q_1'Q_0$ — and the two uniform states pay three literals: fourteen in all; and the guard makes every power-up word self-correcting.",
          "Hence the recommendation: the Johnson mod-6 — half the ring's flip-flops, a cheaper decode bill than the binary route's full products, and the only one of the three that recovers from every power-up word without a ritual; the honest price is one guard gate.",
        ],
        answer: "Ring: 6 flip-flops, no gates, ritual-bound; binary: 3 flip-flops + 3-input decodes + the unused-code audit; Johnson: 3 flip-flops + 1 guard + four 2-literal and two 3-literal decodes, self-correcting — the recommended flagship.",
      },
    ] },
  ] },
]
