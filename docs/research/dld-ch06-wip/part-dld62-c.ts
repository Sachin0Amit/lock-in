// ---------------------------------------------------------------------------
// Seat 6.2 — part C (sections 7-9): Mealy vs Moore; the trace craft; the
// close. CS RUN 29 swarm. Carries Illustration 3, the three part-C figures,
// quiz V-DLD62 and the lesson exercises.
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'

export function dld62MealyMooreSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  // column boundaries b0..b7: seven witness pulses, edges at b1..b7
  const b = [112, 166, 220, 274, 328, 382, 436, 490]
  let s = ''
  s += `<svg viewBox="0 0 548 240" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="Two aligned timing timelines on the witness input 0,1,1,0,1,1,1: the Mealy output y equals x times B fires during each qualifying pulse, and the Moore output y equals A times B fires the same pattern one clock later">`
  // column guides
  for (let i = 0; i <= 7; i++) {
    s += `<line x1="${b[i]}" y1="32" x2="${b[i]}" y2="196" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"></line>`
  }
  s += `<text x="90" y="26" text-anchor="end" font-size="10.5" fill="${muted}" ${halo}>reset</text>`
  // CP wave: low lead-in, seven rising edges at b1..b7
  let cp = `M 64 56 H ${b[1]}`
  for (let k = 1; k <= 7; k++) {
    cp += ` V 40 H ${Math.min(b[k] + 27, 512)}`
    if (k < 7) cp += ` V 56 H ${b[k + 1]}`
  }
  s += `<path d="${cp}" fill="none" stroke="${muted}" stroke-width="1.4"></path>`
  for (let k = 1; k <= 7; k++) {
    s += `<path d="M ${b[k] - 4} 54 L ${b[k] + 4} 54 L ${b[k]} 41 Z" fill="${accent2}"></path>`
  }
  s += `<text x="8" y="51" font-size="12" fill="${ink}" ${halo}>CP</text>`
  // pulse numbers
  for (let k = 1; k <= 7; k++) {
    s += `<text x="${b[k - 1] + 27}" y="75" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>${k}</text>`
  }
  s += `<text x="8" y="75" font-size="10.5" fill="${muted}" ${halo}>pulse</text>`
  // input x: 0,1,1,0,1,1,1 (changes just after each edge)
  s += `<path d="M 64 104 H ${b[1]} V 88 H ${b[3]} V 104 H ${b[4]} V 88 H ${b[7]}" fill="none" stroke="${accent}" stroke-width="1.8"></path>`
  s += `<text x="8" y="101" font-size="12" fill="${ink}" ${halo}>x</text>`
  // Mealy y = 0,0,1,0,0,1,1 (fires during the pulse)
  s += `<path d="M 64 144 H ${b[2]} V 128 H ${b[3]} V 144 H ${b[5]} V 128 H ${b[7]}" fill="none" stroke="${accent2}" stroke-width="1.8"></path>`
  s += `<text x="8" y="137" font-size="12" fill="${ink}" ${halo}>Mealy y</text>`
  s += `<text x="8" y="151" font-size="10.5" fill="${muted}" ${halo}>y = xB</text>`
  // Moore y = 0,0,0,1,0,0,1 (one clock later) + dotted echo stub
  s += `<path d="M 64 184 H ${b[3]} V 168 H ${b[4]} V 184 H ${b[6]} V 168 H ${b[7]}" fill="none" stroke="${success}" stroke-width="1.8"></path>`
  s += `<path d="M ${b[7]} 168 H 512" fill="none" stroke="${success}" stroke-width="1.8" stroke-dasharray="2 4"></path>`
  s += `<text x="517" y="173" font-size="12" fill="${muted}" ${halo}>…</text>`
  s += `<text x="8" y="177" font-size="12" fill="${ink}" ${halo}>Moore y</text>`
  s += `<text x="8" y="191" font-size="10.5" fill="${muted}" ${halo}>y = AB</text>`
  // the one-clock-later arrows
  s += `<path d="M 258 131 Q 280 150 297 164" fill="none" stroke="${warn}" stroke-width="1.6"></path>`
  s += `<path d="M 299 166 L 291 163 L 295 172 Z" fill="${warn}"></path>`
  s += `<path d="M 418 131 Q 440 150 457 164" fill="none" stroke="${warn}" stroke-width="1.6"></path>`
  s += `<path d="M 459 166 L 451 163 L 455 172 Z" fill="${warn}"></path>`
  s += `<text x="356" y="160" text-anchor="middle" font-size="11" fill="${warn}" ${halo}>one clock later</text>`
  // run brackets under the input
  s += `<path d="M ${b[1]} 192 L ${b[1]} 200 M ${b[1]} 196 H ${b[3]} M ${b[3]} 192 L ${b[3]} 200" fill="none" stroke="${muted}" stroke-width="1.2"></path>`
  s += `<text x="${(b[1] + b[3]) / 2}" y="212" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>run of two 1s</text>`
  s += `<path d="M ${b[4]} 192 L ${b[4]} 200 M ${b[4]} 196 H ${b[7]} M ${b[7]} 192 L ${b[7]} 200" fill="none" stroke="${muted}" stroke-width="1.2"></path>`
  s += `<text x="${(b[4] + b[7]) / 2}" y="212" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>run of three 1s</text>`
  s += `</svg>`
  return s
}

export function dld62TraceSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const b = [96, 148, 200, 252, 304, 356, 408, 460]
  const xv = ['0', '1', '1', '0', '1', '1', '1']
  const sv = ['00', '00', '01', '11', '00', '01', '11', '11']
  const yv = ['0', '0', '1', '0', '0', '1', '1']
  let s = ''
  s += `<svg viewBox="0 0 560 240" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The witness trace of the double-1 detector as a timeline: an input row with 0,1,1,0,1,1,1, a state row reading 00, 00, 01, 11, 00, 01, 11 with a final outcome cell of 11, and an output row reading 0,0,1,0,0,1,1">`
  // column-3 highlight band (the first fire), drawn under everything
  s += `<rect x="201.5" y="32" width="49" height="172" fill="${accent}" fill-opacity="0.06"></rect>`
  // guides at every boundary
  for (let i = 0; i <= 7; i++) {
    s += `<line x1="${b[i]}" y1="30" x2="${b[i]}" y2="208" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"></line>`
  }
  s += `<text x="90" y="26" text-anchor="end" font-size="10.5" fill="${muted}" ${halo}>reset</text>`
  // CP wave with seven rising edges
  let cp = `M 40 50 H ${b[1]}`
  for (let k = 1; k <= 7; k++) {
    cp += ` V 36 H ${Math.min(b[k] + 27, 496)}`
    if (k < 7) cp += ` V 50 H ${b[k + 1]}`
  }
  s += `<path d="${cp}" fill="none" stroke="${muted}" stroke-width="1.4"></path>`
  for (let k = 1; k <= 7; k++) {
    s += `<path d="M ${b[k] - 4} 48 L ${b[k] + 4} 48 L ${b[k]} 37 Z" fill="${accent2}"></path>`
  }
  s += `<text x="8" y="47" font-size="12" fill="${ink}" ${halo}>CP</text>`
  // header: pulse numbers + the outcome-cell tag
  s += `<text x="8" y="68" font-size="10.5" fill="${muted}" ${halo}>pulse</text>`
  for (let k = 1; k <= 7; k++) {
    s += `<text x="${b[k - 1] + 26}" y="68" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>${k}</text>`
  }
  s += `<text x="480" y="68" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>after pulse 7</text>`
  // input row
  s += `<text x="8" y="100" font-size="12" fill="${ink}" ${halo}>input x</text>`
  for (let k = 0; k < 7; k++) {
    s += `<rect x="${b[k] + 1.5}" y="80" width="49" height="32" rx="5" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.4"></rect>`
    s += `<text x="${b[k] + 26}" y="100" text-anchor="middle" font-size="13" fill="${xv[k] === '1' ? accent : muted}" ${xv[k] === '1' ? 'font-weight="bold"' : ''} ${halo}>${xv[k]}</text>`
  }
  // state row: 8 cells (7 present states + the outcome), cell 1 tagged reset
  s += `<text x="8" y="146" font-size="12" fill="${ink}" ${halo}>state AB</text>`
  for (let k = 0; k < 7; k++) {
    s += `<rect x="${b[k] + 1.5}" y="124" width="49" height="36" rx="5" fill="${accent2}" fill-opacity="0.07" stroke="${accent2}" stroke-width="1.4"></rect>`
    s += `<text x="${b[k] + 26}" y="143" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${sv[k]}</text>`
  }
  s += `<text x="122" y="157" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>reset</text>`
  s += `<rect x="461.5" y="124" width="37" height="36" rx="5" fill="${accent2}" fill-opacity="0.04" stroke="${accent2}" stroke-width="1.4" stroke-dasharray="5 4"></rect>`
  s += `<text x="480" y="143" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${sv[7]}</text>`
  // output row: y = xB, firing cells tinted
  s += `<text x="8" y="191" font-size="12" fill="${ink}" ${halo}>output y = xB</text>`
  for (let k = 0; k < 7; k++) {
    if (yv[k] === '1') {
      s += `<rect x="${b[k] + 1.5}" y="172" width="49" height="32" rx="5" fill="${success}" fill-opacity="0.15" stroke="${success}" stroke-width="1.6"></rect>`
      s += `<text x="${b[k] + 26}" y="192" text-anchor="middle" font-size="13" font-weight="bold" fill="${success}" ${halo}>1</text>`
    } else {
      s += `<rect x="${b[k] + 1.5}" y="172" width="49" height="32" rx="5" fill="none" stroke="${muted}" stroke-width="1.2"></rect>`
      s += `<text x="${b[k] + 26}" y="192" text-anchor="middle" font-size="13" fill="${muted}" ${halo}>0</text>`
    }
  }
  // the worked-column note
  s += `<text x="97" y="224" font-size="11" fill="${ink}" ${halo}>column 3: state 01, x = 1 → y = 1, next state 11</text>`
  s += `</svg>`
  return s
}

export function dld62MintermMapsSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  // rows AB in Gray order 00, 01, 11, 10; columns x = 0, 1
  const rows = ['00', '01', '11', '10']
  const maps: { mx: number; title: string; ones: number[][]; result: string; col: boolean }[] = [
    { mx: 14, title: 'A(t+1) = Σm(3,7)', ones: [[1, 1], [2, 1]], result: '= xB', col: false },
    { mx: 162, title: 'B(t+1) = Σm(1,3,5,7)', ones: [[0, 1], [1, 1], [2, 1], [3, 1]], result: '= x', col: true },
    { mx: 310, title: 'y = Σm(3,7)', ones: [[1, 1], [2, 1]], result: '= xB', col: false },
  ]
  let s = ''
  s += `<svg viewBox="0 0 420 166" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="Three three-variable Karnaugh maps over A, B and x for the detector: A of t plus one equals Sigma m of 3 and 7, B of t plus one equals Sigma m of 1, 3, 5 and 7, and y equals Sigma m of 3 and 7, each with its chosen group">`
  for (const m of maps) {
    s += `<text x="${m.mx + 59}" y="20" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${m.title}</text>`
    s += `<text x="${m.mx + 24}" y="40" text-anchor="end" font-size="10" fill="${muted}" ${halo}>AB</text>`
    s += `<text x="${m.mx + 43}" y="40" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>x=0</text>`
    s += `<text x="${m.mx + 69}" y="40" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>x=1</text>`
    for (let r = 0; r < 4; r++) {
      s += `<text x="${m.mx + 24}" y="${57 + 22 * r + 4}" text-anchor="end" font-size="10.5" fill="${muted}" ${halo}>${rows[r]}</text>`
      for (let c = 0; c < 2; c++) {
        const isOne = m.ones.some(o => o[0] === r && o[1] === c)
        s += `<rect x="${m.mx + 30 + 26 * c}" y="${46 + 22 * r}" width="26" height="22" fill="${isOne ? accent : 'none'}" fill-opacity="${isOne ? 0.12 : 0}" stroke="${muted}" stroke-width="1"></rect>`
        s += `<text x="${m.mx + 43 + 26 * c}" y="${57 + 22 * r + 4}" text-anchor="middle" font-size="12" fill="${isOne ? accent : muted}" ${isOne ? 'font-weight="bold"' : ''} ${halo}>${isOne ? '1' : '0'}</text>`
      }
    }
    // the chosen group
    if (m.col) {
      s += `<rect x="${m.mx + 54}" y="44" width="30" height="92" rx="6" fill="none" stroke="${accent2}" stroke-width="1.8"></rect>`
    } else {
      s += `<rect x="${m.mx + 54}" y="66" width="30" height="48" rx="6" fill="none" stroke="${accent2}" stroke-width="1.8"></rect>`
    }
    s += `<text x="${m.mx + 59}" y="152" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${accent2}" ${halo}>${m.result}</text>`
  }
  s += `</svg>`
  return s
}

export const blocks62c: Block[] = [
  // ------------------------------------------------------------------ section 7
  { kind: 'heading', text: 'Mealy versus Moore: where the output lives' },
  { kind: 'para', text: 'The XOR machine of the previous section ended on the two-letter convention — name the input first, the flip-flop second, as in $J_A = K_A = x$ — and with it the algebraic picture of analysis was complete: diagram, table, equations, input functions. One property, however, has been shared by every machine in this lesson, and it deserves its name before we close. The double-1 detector’s output $y = xB$ is an AND of one state variable and one input: the output is computed from the present state AND the present input, combinationally, the instant the input arrives. That is the **Mealy** character. The alternative — the **Moore** character — lets the output be a function of the state alone: whatever the input does, the output can change only when a clock edge moves the state. In the diagram the difference is where the output lives: a Mealy output rides the edge, labelled $input/output$, exactly as our detector’s $1/1$ edges do; a Moore output sits inside the circle, beside the state’s name, because no incoming edge can alter it.' },
  { kind: 'terms', items: [
    { term: 'Mealy machine', def: 'a clocked sequential circuit whose output is a function of the present state and the inputs together; in the state diagram the output rides the edges, labelled input/output, and it can change the instant the input changes.' },
    { term: 'Moore machine', def: 'a clocked sequential circuit whose output is a function of the present state alone; in the state diagram the output sits inside the state circle, and it changes only when a clock edge moves the state.' },
  ] },
  { kind: 'formula', name: 'Mealy and Moore outputs', latex: 'y_{\\mathrm{Mealy}} = f(\\text{state},\\ x) \\qquad y_{\\mathrm{Moore}} = f(\\text{state})', note: 'The input variable may appear in a Mealy output function and can never appear in a Moore one; the Moore output answers one clock later, and that latency is the price of the input-free output.' },
  { kind: 'para', text: 'The two characters are not rival machines; they are two encodings of one behaviour, and the trade between them is worth watching executed by hand on our own detector. The idea of a re-encode: keep what the machine knows, change only how it announces. Now, the detector’s three reachable states already carry meanings — $00$ is “no 1 pending”, $01$ is “exactly one consecutive 1 seen”, $11$ is “a run of two or more” — and those meanings are facts about the state alone. A Moore machine is allowed to read its output straight off such a meaning, because the meaning IS the state. So we re-name the ladder $S_0, S_1, S_2$, keep the binary codes, and move the announcement from the edge into the circle.' },
  { kind: 'example', title: 'Illustration 3. Re-encode the double-1 detector as a Moore machine', steps: [
    'Take the meanings the detector’s states already carry: $00$ is the idle state (no 1 pending), $01$ is “one consecutive 1 seen”, $11$ is “a run of two or more”. Each is a fact about the state alone — no input is needed to read it off.',
    'So, give the meanings names and codes: $S_0 = 00$ idle, $S_1 = 01$ one 1 seen, $S_2 = 11$ run of two or more. The announcement the machine owes the world is “a run of two or more has happened”, and that is true exactly in $S_2$ — so the Moore output is $y = 1$ in $S_2$ and $y = 0$ in $S_0$ and $S_1$.',
    'Now, with the codes kept as the pair $AB$, that output rule is a single product of state variables: $y = AB$ — one in $11$, zero in $00$ and $01$ — and no $x$ appears in it at all.',
    'Check the transition census against the detector’s own table: under $x = 1$ the rows read $00 \\to 01$, $01 \\to 11$, $11 \\to 11$, which is $S_0 \\to S_1$, $S_1 \\to S_2$, $S_2 \\to S_2$ (absorbing); under $x = 0$ every row of the table returns to $00$, so every state returns to $S_0$.',
    'Hence the Moore re-encode is a three-state ladder — $S_0 \\xrightarrow{x=1} S_1 \\xrightarrow{x=1} S_2 \\xrightarrow{x=1} S_2$, with every $x = 0$ edge pointing home to $S_0$ — and its entire output section is one line: $y = AB$.'
  ], answer: 'Three states $S_0 = 00$, $S_1 = 01$, $S_2 = 11$ with output $y = AB$ (1 only in $S_2$); on $x = 1$: $S_0 \\to S_1 \\to S_2 \\to S_2$; on $x = 0$: every state to $S_0$.' },
  { kind: 'table', caption: 'The Moore re-encode of the double-1 detector — the output column no longer depends on x', head: ['Present state', 'Code $AB$', 'Next, $x=0$', 'Next, $x=1$', 'Output $y = AB$'], rows: [
    ['$S_0$ — idle', '00', '$S_0$', '$S_1$', '0'],
    ['$S_1$ — one 1 seen', '01', '$S_0$', '$S_2$', '0'],
    ['$S_2$ — run of two or more', '11', '$S_0$', '$S_2$', '1'],
  ] },
  { kind: 'para', text: 'Now run both machines on the same witness input $0,1,1,0,1,1,1$ from reset and watch the clock, not the table. The Mealy detector fires during the pulse: at pulse 3 — the second member of the first run — the machine stands in state 01 while $x = 1$, so $y = xB = 1$ during that very pulse; at pulses 6 and 7 the same product fires again, and the full output list is $0,0,1,0,0,1,1$. The Moore re-encode receives the same input and walks the same ladder — $S_0, S_0, S_1, S_2, S_0, S_1, S_2$, with the outcome cell holding $S_2$ — but its output can only speak when the state speaks. It enters $S_2$ at pulse 3’s clock edge, so its first 1 lands during pulse 4, one clock later — and pulse 4 carries $x = 0$! The announcement says “I have seen two consecutive 1s”, and it says it during the pulse after the fact, regardless of what that pulse carries. The full Moore list is $0,0,0,1,0,0,1$: the same pattern, slid one pulse to the right. The second run repeats the slide — the Mealy fires at pulses 6 and 7, the Moore answers at pulse 7, and its echo of pulse 7 would land one pulse beyond the witness window.' },
  { kind: 'figure', caption: 'Mealy versus Moore on the witness input $0,1,1,0,1,1,1$: the input $x$, the Mealy output $y = xB$ firing during the qualifying pulses, and the Moore output $y = AB$ firing one clock later. The amber arrows mark the one-clock slide in each run of 1s.', svg: dld62MealyMooreSvg() },
  { kind: 'para', text: 'Here is the quiet surprise that makes this re-encode worth performing by hand: with the natural codes $S_0 = 00$, $S_1 = 01$, $S_2 = 11$, the flip-flop wiring does not change at all. Push the Moore census through the detector’s own input functions: from $S_0$ with $x = 1$, $D_A = xB = 1 \\cdot 0 = 0$ and $D_B = x = 1$, so the next state is $01$ — which is $S_1$, exactly where the ladder must go; from $S_1$ with $x = 1$, $D_A = 1 \\cdot 1 = 1$ and $D_B = 1$, giving $11 = S_2$; from $S_2$ the same product holds the machine at $11$. The ladder the Mealy machine walked is, wire for wire, the ladder the Moore machine walks. On the maps this becomes a one-map edit: the first two maps — $A(t+1) = \\Sigma m(3,7)$ and $B(t+1) = \\Sigma m(1,3,5,7)$ — carry over untouched, and only the third map is replaced. The Mealy $y$ groups the pair at $m_3, m_7$ into $xB$; the Moore $y = AB$ instead fills the whole $AB = 11$ row, and a group that spans both $x$ columns eliminates $x$ — the algebraic signature of a Moore output. The bill arrives as one gate: the Mealy machine borrowed its announcement from the AND gate it already needed (one gate, two jobs), while the Moore machine must build a second AND for $y = AB$. Cleaner timing is not free; here it costs exactly one gate.' },
  { kind: 'figure', caption: 'The detector’s three functions as 3-variable maps over $(A, B, x)$, rows $AB$ in Gray order: the chosen groups are the vertical pair at $m_3, m_7$ — read $xB$, appearing twice — and the four-cell $x = 1$ column — read $x$. A Moore re-encode keeps the first two maps and replaces only the third.', svg: dld62MintermMapsSvg() },
  { kind: 'table', caption: 'Mealy versus Moore, the census in one glance', head: ['', 'Mealy form', 'Moore form'], rows: [
    ['Where the output lives', 'on the edge, labelled $input/output$', 'inside the circle, beside the state'],
    ['The output function', '$y = xB$ — state AND input', '$y = AB$ — state only'],
    ['On the witness $0,1,1,0,1,1,1$', 'fires during the pulse: $0,0,1,0,0,1,1$', 'fires one clock later: $0,0,0,1,0,0,1$'],
    ['States for a behaviour', 'typically fewer states', 'may need an extra state to say what the edge said'],
    ['Timing character', 'tracks the raw input — can move mid-cycle', 'settles with the state — blind to input glitches'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'Which form should you reach for?', text: 'Reach **Mealy** when states are the scarce resource: because a Mealy edge label reacts to the input on the spot, a Mealy machine typically needs fewer states than the Moore twin announcing the same behaviour — sometimes a whole state less, since the Moore machine must remember in a state what the Mealy says on the edge. Reach **Moore** when timing is the scarce resource: the output is a function of settled flip-flop outputs alone, so after the brief settling window it is stable for the rest of the clock cycle — glitch-free in exactly the sense a combinational function of the raw input can never be, because the input $x$ simply cannot appear in $y = AB$. The price is stated in one clock: a Moore machine always answers one pulse later than its Mealy twin. Our detector is a comfortable case — both forms fit in three states and two flip-flops, and the whole difference lands in one output gate — but the trade, states against a clean clock, is general.' },
  // ------------------------------------------------------------------ section 8
  { kind: 'heading', text: 'The trace craft: reading a timing chart column by column' },
  { kind: 'para', text: 'The state table is a census, the diagram is a map, the equations are algebra — and the timing chart is the machine unfolded in time. A chart is drawn in rows but read in columns: one row per signal (the input $x$, the state $AB$, the output $y$), one column per clock pulse, with the clock’s rising edges ruling the column boundaries. The state row always runs one cell longer than the input row, and the reason is mechanical: the first cell holds the reset state the machine wakes in, every later state cell is the outcome of the pulse to its left, and so the final cell — the outcome of the last pulse — has no pulse to its right and still must be drawn. Reading order is the whole craft: top to bottom within a column, then one column right. A chart read row by row is noise; the same chart read column by column is the machine thinking.' },
  { kind: 'algorithm', title: 'Reading a timing chart, column by column', lines: [
    { code: 'set the first state cell to the reset state (here 00)', note: 'the direct inputs of lesson 6.1 deliver this before any pulse' },
    { code: 'read column k: present state (state row) and input (input row)' },
    { code: 'write the output during the pulse: y = xB — present state AND present input' },
    { code: 'apply the clock edge: next state = the state-table row for (present state, input); write it into the next state cell' },
    { code: 'advance to column k + 1 and repeat until the input row ends', note: 'the leftover final state cell is the outcome of the last pulse — the state row runs one cell longer by design' },
  ], note: 'Every column is one lookup in the state table: a timing chart is just the table with time running left to right.' },
  { kind: 'figure', caption: 'The pinned witness trace: the input row $0,1,1,0,1,1,1$, the state row $00, 00, 01, 11, 00, 01, 11$ with the outcome cell $11$, and the output row $0,0,1,0,0,1,1$. Column 3 is tinted: state 01 with $x = 1$ fires $y = 1$ during the pulse and the edge delivers 11.', svg: dld62TraceSvg() },
  { kind: 'para', text: 'Here is the pinned witness trace, drawn to the ritual. The reset fills the first state cell with $00$. Column 1: state $00$, input $0$ — output $y = 0 \\cdot 0 = 0$, edge delivers $00$. Column 2: state $00$, input $1$ — $y = 1 \\cdot 0 = 0$, edge delivers $01$. Column 3: state $01$, input $1$ — $y = 1 \\cdot 1 = 1$, the first fire, and the edge delivers $11$. Column 4: state $11$, input $0$ — $y = 0$, and the edge resets to $00$. Columns 5, 6 and 7 walk the same ladder again, outputs $0, 1, 1$, ending in the absorbing $11$. Read off the rows: the state cells spell $00, 00, 01, 11, 00, 01, 11$ with the outcome cell holding $11$, and the output row spells $0,0,1,0,0,1,1$ — every engine-pinned value, reproduced by seven table lookups.' },
  { kind: 'para', text: 'This is the craft’s payoff: a witness trace is the cheapest proof of life a circuit can offer, and the habit to build is deliberate. After any analysis — and after any design, as 6.4’s procedure will demand of you — pick a short input that exercises the interesting rows and drive the machine through it by hand. A good witness is lazy but thorough: our $0,1,1,0,1,1,1$ contains a run of two 1s (to test the fire), a 0 (to test the reset), and a run of three (to test the absorbing self-loop) — three behaviours, seven pulses, no waste. Then compare against the machine itself: in practice this is what a simulator does at scale, and the waveform viewer it prints IS this chart; the engine behind this chapter certified the run-of-1s law the same way, exhaustively on all sixteen inputs of length four. And when your hand trace and the table disagree, you have not merely found a bug — you have localised it to one column, one lookup, one row.' },
  { kind: 'callout', tone: 'warn', title: 'The three classic trace errors', text: 'First, the off-by-one: applying the clock edge first and then reading the output from the new state — Moore eyes on a Mealy machine. On our witness that error predicts $0,0,0,1,0,0,1$, exactly the Moore strip, instead of the true Mealy $0,0,1,0,0,1,1$; if you “predict” the Moore list while tracing the Mealy machine, you have made this error, not found a discovery. Second, forgetting the input in the output: $y = xB$ is not $B$ — during column 4 the state is $11$ (so $B = 1$) yet $y = 0$ because $x = 0$. Third, drawing the state row the same length as the input row, which silently deletes the outcome cell and loses the final state $11$. All three are caught by the same two checks: the state row runs one cell longer, and every column is exactly one lookup in the table.' },
  // ------------------------------------------------------------------ section 9
  { kind: 'heading', text: 'Four instruments, one machine — and the road to 6.3' },
  { kind: 'para', text: 'The **state table** is the ground truth. It is complete by construction — the census law of the opening section guarantees $2^m$ state rows crossed with $2^n$ input columns, so nothing the machine can do is missing from it — and it is the form every other instrument is translated from and checked against. It is also the artifact the next lesson consumes: state reduction and state assignment both begin life as operations on a table, exactly like our detector’s eight rows with the unreachable 10 hiding inside them.' },
  { kind: 'para', text: 'The **state diagram** is the specification humans argue over. The table is complete but unreadable at a glance; the diagram shows the machine’s character in one look — the three-step ladder of our detector with its absorbing 11 and its universal reset edge, the closed 4-cycle of the XOR machine under $x = 1$, the dashed circle of the unreachable state. Two audits live naturally in the picture: reachability (which states can never occur from reset?) and component structure (does the machine split under some input?). Before any gate is drawn in practice, it is this picture that a team reviews and signs.' },
  { kind: 'para', text: 'The **state equations** are the algebra: $A(t+1) = \\Sigma m(3,7) = xB$, $B(t+1) = \\Sigma m(1,3,5,7) = x$, $y = \\Sigma m(3,7) = xB$ — each next-state column of the table read as a minterm list over $(A, B, x)$, the same Σ-craft chapter 2 taught on truth tables, now with a clock ticking through it. The D flip-flop shortcut lives here: with D flip-flops the next-state columns ARE the excitation, no excitation table required — while the JK route of the XOR machine, $A(t+1) = x \\oplus A$ and $B(t+1) = A \\oplus B$, shows the honest detour through the characteristic equation when the shortcut is not available.' },
  { kind: 'para', text: 'The **flip-flop input functions** are the wiring as algebra — $D_A = xB$, $D_B = x$, or $J_A = K_A = x$, $J_B = K_B = A$ — named by the two-letter convention, input first, flip-flop second. They are the bridge instrument: analysis reads them off a schematic and pushes them through the characteristic equations to get the table; design, in 6.4, writes them down from the table and hands them to the gates. They are also how a re-encode gets checked: pushing the Moore census of section 7 through $D_A = xB$, $D_B = x$ and finding the ladder intact was the proof that the re-wiring touches only the output gate.' },
  { kind: 'para', text: 'Where does all of this go? Straight into 6.3, because a state table is not a record — it is raw material. Two states whose table rows agree everywhere are equivalent, and equivalent states merge: state reduction is the search for such mergers, and 6.3 will watch a six-state machine shrink to four and hand back a whole flip-flop (three flip-flops, $2^3 = 8$ slots, compressed to two, $2^2 = 4$). State assignment then asks which binary codes the surviving states should carry — a free choice that is anything but free, because the choice is priced in gate literals. And 6.4 closes the circle by running the machinery forward: design, with analysis — this lesson — as its final audit step.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens', text: 'State-table completion is a repeat performer in the GATE exam’s Digital Logic section: given a logic diagram, fill in the next-state and output columns; given a state diagram, translate it into a table — and the reverse translation is asked too. Mealy-versus-Moore appears as output placement (edge label versus in-circle value) and as timing: which pulse fires the output, and what the Moore re-encode would print one clock later — our witness $0,1,1,0,1,1,1$ with its two answers $0,0,1,0,0,1,1$ and $0,0,0,1,0,0,1$ is that drill in miniature. Flip-flop conversions from lesson 6.1 plus this lesson’s four instruments are, between them, most of the sequential-logic questions the exam asks.' },
  // ------------------------------------------------------------------ the quiz
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'In the double-1 detector ($D_A = xB$, $D_B = x$, $y = xB$), the present state is $01$ and the input is $x = 1$. What happens?', options: [
      'Next state $10$, output $y = 0$',
      'Next state $11$, output $y = 1$',
      'Next state $00$, output $y = 0$',
      'Next state $11$, output $y = 0$',
      'Next state $01$, output $y = 1$',
    ], answer: 1, explain: 'Substitute directly: $D_A = xB = 1 \\cdot 1 = 1$ and $D_B = x = 1$, so the edge delivers $11$; and the output fires during this very pulse, $y = xB = 1$ — the second consecutive 1. That is option 1. Option 0 is wrong twice over: $D_A = 1$ sends the machine to 11, not 10 — and 10 is unreachable from 00 anyway. Option 2 describes the $x = 0$ behaviour, which resets every state to 00 with $y = 0$. Option 3 gets the state right but the output wrong: a Mealy output sees the present input, so $y = 1$, not 0. Option 4 has the state hold at 01 — impossible under $x = 1$, because $D_B = x = 1$ forces $B$ to 1 — and holding is the $x = 0$ story.' },
    { q: 'The witness input $0,1,1,0,1,1,1$ drives the Mealy detector to outputs $0,0,1,0,0,1,1$. What does the honest Moore re-encode ($S_0 = 00$, $S_1 = 01$, $S_2 = 11$, $y = AB$) output on the same input, cycle by cycle?', options: [
      '$0,0,1,0,0,1,1$ — identical, pulse for pulse',
      '$1,1,0,1,1,0,0$ — the complement',
      '$0,0,1,1,0,0,1$',
      '$0,0,0,1,0,0,1$ — the same pattern, one clock later',
      '$0,1,1,0,1,1,1$ — it echoes the input',
    ], answer: 3, explain: 'A Moore output depends on the state alone, and the state changes only at a clock edge, so every fire slides one pulse to the right: the machine enters $S_2$ at pulse 3’s edge and announces $y = AB = 1$ during pulse 4, giving $0,0,0,1,0,0,1$ — option 3. Option 0 would require the output to see the input during the pulse, precisely the Mealy property the re-encode removes. Option 1 invents a complement: re-encoding changes the timing of an announcement, never its meaning. Option 2 is a near miss that fires a pulse too early on the first run — during pulse 3 the Moore machine is still in $S_1 = 01$, where $y = 0 \\cdot 1 = 0$. Option 4 mistakes the output for an echo of the input; the detector reports runs of two consecutive 1s, not the input itself.' },
    { q: 'The XOR machine has $J_A = K_A = x$ and $J_B = K_B = A$. With $x = 1$ held and the start state $00$, which cycle do the states trace?', options: [
      '$00 \\to 10 \\to 01 \\to 11 \\to 00$',
      '$00 \\to 01 \\to 10 \\to 11 \\to 00$',
      '$00 \\to 10 \\to 11 \\to 01 \\to 00$',
      '$00 \\to 01 \\to 11 \\to 10 \\to 00$',
      'Every state self-loops; nothing moves',
    ], answer: 0, explain: 'With $x = 1$, $A(t+1) = x \\oplus A$ flips $A$ every pulse, while $B(t+1) = A \\oplus B$ flips $B$ exactly when $A = 1$: from 00 the walk runs 10, then 01, then 11, then back to 00 — a reflected walk, the pinned 4-cycle, which is option 0. Options 1 and 3 are straight binary counts, which would need $B$ to answer to $x$ or to the clock, not to $A$. Option 2 swaps the middle hops: from 10 ($A = 1$, $B = 0$) the next state is 01 — $A$ flips back while $B$ flips — not 11. Option 4 confuses the machine with its own $x = 0$ behaviour: under $x = 0$ only 00 and 01 self-loop (with 10 and 11 exchanging), and under $x = 1$ nothing holds, because $A$ toggles every pulse.' },
    { q: 'Expanded over the variables $(A, B, x)$, the detector’s next-state function $B(t+1) = x$ is which minterm list?', options: [
      '$\\Sigma m(3,7)$',
      '$\\Sigma m(2,3,6,7)$',
      '$\\Sigma m(1,3,5,7)$',
      '$\\Sigma m(0,2,4,6)$',
      '$\\Sigma m(1,5)$',
    ], answer: 2, explain: '$B(t+1) = x$ is 1 whenever $x = 1$, whatever $A$ and $B$ are — the four minterms with a 1 in the $x$ position: $(0,0,1) = m_1$, $(0,1,1) = m_3$, $(1,0,1) = m_5$, $(1,1,1) = m_7$, so $\\Sigma m(1,3,5,7)$ — option 2. Option 0 is $A(t+1) = xB$ (and also the output $y$): both of its 1s require $B = 1$. Option 1 is the function $B$ alone — state feedback that ignores the input entirely. Option 3 is $x′$, the complement column. Option 4 is $B′x$, which quietly drops the two states where $B = 1$ — exactly the states the detector’s fire depends on.' },
    { q: 'Which statement about state 10 of the double-1 detector is true?', options: [
      'It is reached from 00 by the input sequence 1, 0',
      'It is reached from 01 by a single input of 1',
      'It must be eliminated before the circuit can work',
      'In state 10 the detector outputs $y = 1$ whenever $x = 1$',
      'From reset it can never occur, so its table rows may be treated as synthesis don’t-cares — provided a reset to 00 is guaranteed',
    ], answer: 4, explain: 'The reachability census from reset 00 pins the reachable set at exactly $\\{00, 01, 11\\}$: state 10 never occurs, so its rows are free for a minimizer — the classic synthesis don’t-care, conditional on the reset being real. That is option 4. Option 0 fails on the walk: 00 with $x = 1$ goes to 01, and 01 with $x = 0$ returns to 00 — no route enters 10. Option 1 names the detect edge itself: 01 with $x = 1$ goes to 11, not 10. Option 2 overstates the case: the wired circuit works perfectly with 10 sitting unvisited in its table; an unreachable state is harmless, never a fault. Option 3 mis-evaluates the output: $y = xB$ and $B = 0$ in state 10, so $y = 0$ there — the wired row sends 10 with $x = 1$ to 01 with $y = 0$.' },
  ] },
  // ------------------------------------------------------------------ exercises
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Drive the double-1 detector from reset $00$ with the witness input $0,1,1,0,1,1,1$. List the state present during each pulse, the output during each pulse, and the state after the final pulse.', solution: [
        'Take the reset: before any pulse the machine sits in $00$, and that value fills the first state cell.',
        'So, pulse 1 finds state $00$ with $x = 0$: $y = xB = 0 \\cdot 0 = 0$, and a 0 sends every state to $00$ — the next state cell also reads $00$.',
        'Now, pulse 2 finds $00$ with $x = 1$: $y = 1 \\cdot 0 = 0$, next state $01$; pulse 3 finds $01$ with $x = 1$: $y = 1 \\cdot 1 = 1$ — the first fire, during the pulse — and the edge delivers $11$.',
        'Check pulse 4: state $11$ with $x = 0$ gives $y = 0$ and resets to $00$; pulses 5, 6, 7 then walk $00 \\to 01 \\to 11 \\to 11$ with outputs $0, 1, 1$.',
        'Hence the state cells read $00, 00, 01, 11, 00, 01, 11$ across the pulses, the outputs read $0,0,1,0,0,1,1$, and the outcome cell after pulse 7 holds $11$.'
      ], answer: 'Present states during the pulses: $00, 00, 01, 11, 00, 01, 11$; outputs $0,0,1,0,0,1,1$; after pulse 7 the state is $11$ — the full state list $00, 00, 01, 11, 00, 01, 11, 11$ including reset.', figures: [
        { caption: 'The witness trace: input row, state row, output row — $y$ fires on the second and later pulses of each run of 1s.', svg: dld62TraceSvg() },
      ] },
      { q: 'Use the run-of-1s law to predict the detector’s output on the input $1,1,1,1$ from reset, then confirm every pulse against the state table.', solution: [
        'Take the law: $y = 1$ exactly on the second and every later member of a run of consecutive 1s — the engine checked it on all sixteen inputs of length four.',
        'So, the input $1,1,1,1$ is a single run of length four: the law predicts $y = 0,1,1,1$ — quiet on the first 1, firing on the second, third and fourth.',
        'Now, confirm from the table: pulse 1 finds $00$ with $x = 1$ — next state $01$, $y = 0$; pulse 2 finds $01$ with $x = 1$ — next state $11$, $y = 1$.',
        'Check pulse 3: state $11$ is absorbing under $x = 1$ — next state $11$ again, $y = 1$; pulse 4 repeats the same row, $11 \\to 11$ with $y = 1$.',
        'Hence table and law agree: $y = 0,1,1,1$, with the state list $00, 01, 11, 11, 11$.'
      ], answer: '$y = 0,1,1,1$; the states walk $00 \\to 01 \\to 11 \\to 11 \\to 11$.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Drive the Moore re-encode ($S_0 = 00$, $S_1 = 01$, $S_2 = 11$, output $y = AB$) with the same witness input $0,1,1,0,1,1,1$. List the output during each pulse and compare with the Mealy detector.', solution: [
        'Take the reset state $S_0 = 00$: its Moore output is $y = AB = 0 \\cdot 0 = 0$, announced during every pulse the machine spends there.',
        'So, pulses 1 and 2: the machine sits in $S_0$ with outputs $0, 0$; pulse 2’s edge moves it to $S_1 = 01$, where $y = 0 \\cdot 1 = 0$.',
        'Now, pulse 3: state $S_1$ with $x = 1$ — the second consecutive 1 — yet $y = AB = 0$ still, because the Moore output cannot see $x$; the edge delivers $S_2 = 11$.',
        'Check pulse 4: state $S_2$, so $y = 1 \\cdot 1 = 1$ — the fire lands during pulse 4, one clock after the Mealy fire at pulse 3, and pulse 4 carries $x = 0$; that same $x = 0$ edge then resets the machine to $S_0$.',
        'Hence pulses 5, 6, 7 walk $S_0 \\to S_1 \\to S_2 \\to S_2$ with outputs $0, 0, 1$, giving the full Moore list $0,0,0,1,0,0,1$ — the Mealy list $0,0,1,0,0,1,1$ slid one pulse later.'
      ], answer: 'Moore outputs $0,0,0,1,0,0,1$ — the Mealy pattern $0,0,1,0,0,1,1$ arriving one clock later.', figures: [
        { caption: 'The two timelines aligned: the Mealy fire during each qualifying pulse, the Moore fire one clock after it.', svg: dld62MealyMooreSvg() },
      ] },
      { q: 'Draw 3-variable maps over $(A, B, x)$ for $A(t+1) = \\Sigma m(3,7)$, $B(t+1) = \\Sigma m(1,3,5,7)$ and $y = \\Sigma m(3,7)$; choose the minimal groups and read off the simplified functions.', solution: [
        'Take the frame: rows $AB$ in Gray order $00, 01, 11, 10$; columns $x = 0, 1$; a cell’s address over $(A, B, x)$ is its minterm index.',
        'So, place the 1s: $A(t+1)$ gets $m_3$ at $(AB, x) = (01, 1)$ and $m_7$ at $(11, 1)$; $B(t+1)$ gets the entire $x = 1$ column, all four minterms $m_1, m_3, m_5, m_7$; $y$ repeats the $A(t+1)$ pair.',
        'Now, group on the first map: the two 1s sit vertically adjacent in the $x = 1$ column across rows $01$ and $11$; the pair holds $x = 1$ and $B = 1$ while $A$ varies — read $xB$.',
        'Check the second map: the four-cell column spans all four rows, so both $A$ and $B$ drop out — read $x$, a one-literal next-state function.',
        'Hence $A(t+1) = xB$, $B(t+1) = x$ and $y = xB$ — the wired equations of the detector, recovered by pure map reading: chapter 3’s craft applied to a table with a clock on it.'
      ], answer: '$A(t+1) = xB$, $B(t+1) = x$, $y = xB$ — one vertical pair (twice) and one full column.', figures: [
        { caption: 'The three maps with the chosen groups: the pair at $m_3, m_7$ reading $xB$ on the A and y maps, and the four-cell $x = 1$ column reading $x$.', svg: dld62MintermMapsSvg() },
      ] },
    ] },
    { level: 'L3', questions: [
      { q: 'State 10 of the detector is unreachable from reset. (a) What does the wired circuit do from 10 under each input? (b) Why may a synthesizer treat those two table rows as don’t-cares, and what is the licence’s condition?', solution: [
        'Take the wired equations $D_A = xB$, $D_B = x$, $y = xB$ and evaluate them from the present state $AB = 10$.',
        'So, with $x = 0$: $D_A = 0 \\cdot 0 = 0$ and $D_B = 0$ — next state $00$ with $y = 0$, one clean-up pulse and the machine rejoins the ladder. With $x = 1$: $D_A = 1 \\cdot 0 = 0$ and $D_B = 1$ — next state $01$ ($S_1$), again with $y = 0$.',
        'Now, observe: both destinations, $00$ and $01$, lie inside the reachable set $\\{00, 01, 11\\}$ — even a bad wake-up in 10 rejoins the working machine in a single pulse, so the wired circuit self-recovers.',
        'Check the licence: the reachability census is taken from reset $00$ and pins the reachable set at exactly $\\{00, 01, 11\\}$; rows the machine can never visit impose no behaviour, so a minimizer may resolve them however it likes — chapter 3.4’s don’t-care craft, now earned by reachability rather than granted by a specification.',
        'Hence (a) from 10: $x = 0 \\to 00$ with $y = 0$, $x = 1 \\to 01$ with $y = 0$; (b) the rows are synthesis don’t-cares provided a reset to $00$ is genuinely guaranteed through the direct inputs — and 6.4 will ask exactly this question about a counter’s unused states.'
      ], answer: 'From 10 the wired machine goes to $00$ (when $x = 0$) or $01$ (when $x = 1$), both with $y = 0$; the rows are don’t-cares for synthesis as long as the reset to 00 is guaranteed.' },
      { q: 'The XOR machine has $J_A = K_A = x$ and $J_B = K_B = A$. Hold $x = 1$ and start from $00$: show that the machine walks a closed four-state cycle, then say where $x = 0$ sends each of the four states.', solution: [
        'Take the characteristic-equation route: with $J_A = K_A = x = 1$, flip-flop $A$ toggles every pulse, $A(t+1) = x \\oplus A$; with $J_B = K_B = A$, flip-flop $B$ toggles exactly when $A = 1$, so $B(t+1) = A \\oplus B$.',
        'So, from $00$: pulse 1 flips $A$ and holds $B$ (for $A$ was 0) — the state becomes $10$; pulse 2 flips $A$ back and flips $B$ (for $A$ was 1) — the state becomes $01$.',
        'Now, pulse 3 flips $A$ and holds $B$ — $11$; pulse 4 flips both — $00$: the cycle closes after four pulses as $00 \\to 10 \\to 01 \\to 11 \\to 00$, a reflected walk, not a binary count.',
        'Check $x = 0$: now $A$ holds, since $A(t+1) = 0 \\oplus A = A$, while $B$ still answers to $A$: from $00$ and from $01$ (where $A = 0$) the machine self-loops; from $10$ and $11$ (where $A = 1$) the pair exchanges, $10 \\leftrightarrow 11$.',
        'Hence under $x = 1$ the graph is one closed 4-cycle $00 \\to 10 \\to 01 \\to 11 \\to 00$; under $x = 0$ it splits into two self-loops ($00$, $01$) and one exchanging pair ($10 \\leftrightarrow 11$) — two components.'
      ], answer: 'Under $x = 1$: the closed cycle $00 \\to 10 \\to 01 \\to 11 \\to 00$; under $x = 0$: self-loops on $00$ and $01$, with $10$ and $11$ exchanging.' },
    ] },
  ] },
]
