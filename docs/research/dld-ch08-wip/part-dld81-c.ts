import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 8.1 part c — 'Designing Without the Clock', the LAST third.
// Owns section 6 (the oscillation witness), section 7 (the close), the quiz
// (V-DLD81 key [3, 0, 1, 4, 2]) and the exercises.
// Orchestrator registry for this part: the builders dld81PulseModeSvg and
// dld81TotalStateSvg are defined HERE and called only by this file's exercise
// solutions (the pulse-vs-level contrast strip and the 4 × 4 = 16 total-state
// grid). Parts a and b own their own builders; nothing is imported across
// part files.
// ---------------------------------------------------------------------------

export function dld81PulseModeSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 600 254" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The level and pulse input contrast drawn as three aligned timing traces on one shared time axis. The top trace x is a level input: it rises once and stays high across many gate-delay periods before falling, a held sea the circuit may keep responding to, with a dimension line marking the hold. The middle trace p is a pulse-mode input: two short non-overlapping pulses, never two at once, with small dots marking the counted rising edges. The bottom trace q is the state: it steps only at the two pulse edges, up at the first pulse and down at the second, and rests unchanged between pulses and everywhere else.">`
  s += `<text x="300" y="20" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>the level/pulse contrast — two input families</text>`
  // trace 1: the level input, held across many gate-delay periods
  s += `<text x="86" y="55" text-anchor="end" font-size="12" fill="${ink}" ${halo}>x (level)</text>`
  s += `<path d="M 100 62 H 160 V 40 H 470 V 62 H 560" fill="none" stroke="${ink}" stroke-width="2"></path>`
  s += `<line x1="160" y1="72" x2="470" y2="72" stroke="${muted}" stroke-width="1"></line>`
  s += `<line x1="160" y1="68" x2="160" y2="76" stroke="${muted}" stroke-width="1"></line>`
  s += `<line x1="470" y1="68" x2="470" y2="76" stroke="${muted}" stroke-width="1"></line>`
  s += `<text x="315" y="89" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>the level is held — many gate-delay periods of it</text>`
  // trace 2: the pulse-mode input, two short non-overlapping pulses
  s += `<text x="86" y="125" text-anchor="end" font-size="12" fill="${ink}" ${halo}>p (pulse)</text>`
  s += `<path d="M 100 132 H 200 V 110 H 230 V 132 H 340 V 110 H 370 V 132 H 560" fill="none" stroke="${accent}" stroke-width="2"></path>`
  s += `<circle cx="200" cy="132" r="3.5" fill="${accent}"></circle>`
  s += `<circle cx="340" cy="132" r="3.5" fill="${accent}"></circle>`
  s += `<text x="215" y="150" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>pulse 1</text>`
  s += `<text x="355" y="150" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>pulse 2</text>`
  s += `<text x="465" y="150" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>stable between pulses</text>`
  // trace 3: the state, stepping only at pulse edges
  s += `<text x="86" y="215" text-anchor="end" font-size="12" fill="${ink}" ${halo}>q (state)</text>`
  s += `<path d="M 100 222 H 200 V 200 H 340 V 222 H 560" fill="none" stroke="${accent2}" stroke-width="2"></path>`
  s += `<circle cx="200" cy="222" r="3.5" fill="${accent2}"></circle>`
  s += `<circle cx="340" cy="200" r="3.5" fill="${accent2}"></circle>`
  s += `<text x="330" y="240" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>the state steps only at pulse edges — it rests between them</text>`
  s += `</svg>`
  return s
}

export function dld81TotalStateSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const cols = [126.5, 211.5, 296.5, 381.5]
  const rows = [98, 158, 218, 278]
  const codes = ['00', '01', '10', '11']
  // the excitation Y1Y0 each cell computes, indexed [row y1y0][column x1x0],
  // for Y1 = x1 + y1 and Y0 = x1'x0 + x1y0
  const cell = [
    ['00', '01', '10', '10'],
    ['00', '01', '11', '11'],
    ['10', '11', '10', '10'],
    ['10', '11', '11', '11'],
  ]
  // stable exactly where the printed excitation equals its row code
  const stable = [
    [true, false, false, false],
    [false, true, false, false],
    [true, false, true, true],
    [false, true, true, true],
  ]
  let s = ''
  s += `<svg viewBox="0 0 440 344" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The total-state grid of the two-loop machine: four input columns x1x0 equal to 00, 01, 10 and 11 across four secondary rows y1y0 equal to 00, 01, 10 and 11 — sixteen cells, each printing the excitation Y1Y0 it computes. Eight cells are circled in green where the excitation equals the secondary: column 00 at rows 00 and 10, column 01 at rows 01 and 11, and columns 10 and 11 each at rows 10 and 11 — two stable cells per column, so no column is without a stable cell.">`
  // corner labels: rows run down, columns run across
  s += `<text x="50" y="27" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>y1y0 ↓</text>`
  s += `<text x="50" y="44" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>x1x0 →</text>`
  // column headers
  for (let i = 0; i < 4; i++) {
    s += `<text x="${cols[i]}" y="58" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${codes[i]}</text>`
  }
  // the 4 x 4 grid itself
  s += `<rect x="84" y="68" width="340" height="240" fill="none" stroke="${ink}" stroke-width="1.6"></rect>`
  for (let i = 1; i < 4; i++) {
    s += `<line x1="${84 + i * 85}" y1="68" x2="${84 + i * 85}" y2="308" stroke="${ink}" stroke-width="1"></line>`
  }
  for (let i = 1; i < 4; i++) {
    s += `<line x1="84" y1="${68 + i * 60}" x2="424" y2="${68 + i * 60}" stroke="${ink}" stroke-width="1"></line>`
  }
  // row headers
  for (let i = 0; i < 4; i++) {
    s += `<text x="50" y="${rows[i] + 4}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${codes[i]}</text>`
  }
  // cells: stable ones circled and weighted, unstable ones muted
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (stable[r][c]) {
        s += `<ellipse cx="${cols[c]}" cy="${rows[r]}" rx="26" ry="15" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"></ellipse>`
        s += `<text x="${cols[c]}" y="${rows[r] + 4}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>${cell[r][c]}</text>`
      } else {
        s += `<text x="${cols[c]}" y="${rows[r] + 4}" text-anchor="middle" font-size="12.5" fill="${muted}" ${halo}>${cell[r][c]}</text>`
      }
    }
  }
  s += `<text x="254" y="332" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>16 total states — 8 stable cells circled (Y = y)</text>`
  s += `</svg>`
  return s
}

// ---------------------------------------------------------------------------
// SECTION 6 — THE OSCILLATION WITNESS
// ---------------------------------------------------------------------------

export const blocks81c: Block[] = [
  { kind: 'heading', text: 'The oscillation witness — the honest cost' },

  { kind: 'para', text: 'The stability census has been kind to us so far. Every column of the SR latch held at least one cell where the excitation agreed with the secondary — the memory column held two — and the gated D latch settled wherever its enable sent it. But the definition we have been using makes no promise that such a cell exists: a cell of the total state is stable exactly when $Y = y$, and nothing forces a combinational circuit with feedback to compute an excitation that ever agrees with the secondary it is fed. The opening section of this lesson carried Mano’s warning in its plainest form — feedback without a clock can become unstable — and a debt recorded in an opening section is always called in later on. Here is the collection notice: the smallest circuit in the chapter that refuses to settle. One input, one secondary, and the excitation $Y = xy′$.' },

  { kind: 'para', text: 'Hold the input at $x = 1$ and read the excitation: it collapses to $Y = y′$, pure inversion — the combinational half of the circuit is an inverter, and the inverter’s output is fed straight back into its own input through the loop delay. Now walk the column. On the row $y = 0$ the excitation reads $Y = 1$: the loop is commanded to rise, so one delay later the secondary is 1. On the row $y = 1$ the excitation reads $Y = 0$: the loop is commanded to fall. The two total states $(1, 0)$ and $(1, 1)$ point at each other, each one’s excitation naming the other, and neither satisfies $Y = y$. The $x = 1$ column of the census has **zero stable cells**. The machine walks $(1,0) \\to (1,1) \\to (1,0) \\to (1,1)$ for as long as power holds — one flip per gate-delay period, so a full up-and-down cycle costs two. The loop’s own delay line is the drumbeat, and the output is a square wave tuned by physics alone, with no designer anywhere in the tuning.' },

  { kind: 'derivation', title: 'Why the x = 1 column has no stable cell', statement: 'The circuit $Y = xy′$ is held at $x = 1$. Show that no row of that column can satisfy the stability condition $Y = y$, and conclude that the column has no stable state at all.', steps: [
    { label: 'Substitute the held input', formula: "Y = 1 \\cdot y′ = y′", explanation: 'With $x = 1$ the product collapses: the excitation is the complement of the secondary, whatever the secondary happens to be. The loop is an inverter feeding itself.' },
    { label: 'Test the low row', formula: "y = 0 \\;\\Rightarrow\\; Y = 1", explanation: 'The total state $(1, 0)$ commands the secondary to rise after the loop delay, so the cell is unstable.' },
    { label: 'Test the high row', formula: "y = 1 \\;\\Rightarrow\\; Y = 0", explanation: 'The total state $(1, 1)$ commands the secondary to fall, so this cell is unstable too — the column fails the test on both of its rows.' },
    { label: 'Apply the stability test', formula: "Y \\ne y \\text{ on both rows}", explanation: 'The definition asks for $Y = y$; the column offers $Y = y′$ instead. No delay value repairs a contradiction — a slower loop only rings slower.' },
  ], result: 'The $x = 1$ column has zero stable cells: the total states $(1,0)$ and $(1,1)$ form a closed two-cell cycle, and the circuit oscillates at the gate-delay period — the instability the opening section warned about, now met in person.' },

  { kind: 'para', text: 'Notice what the oscillation does to the *analysis*, not just to the voltage. The flow-table method of this chapter works by circling the stable cells and naming them — a circled cell is a state the machine can be said to **hold**, and the table’s arrows are promises about how one held state yields to the next. A column with no circled cell gives the method nothing to name. The circuit is not broken in the sense of computing a wrong output; it is broken in the sense of not being a memory at all. What it *is*, incidentally, is a timing source — the ring oscillator of engineering practice is exactly this loop, an inverter closed on itself, run in earnest to measure a fabrication line’s gate delay. The disease and the instrument are the same circuit; only the intention differs.' },

  { kind: 'para', text: 'You have met this disease before, wearing a clock. Section 6.1 diagnosed the **race-around condition**: a level-triggered JK flip-flop with $J = K = 1$, driven by a pulse held longer than the loop’s propagation delay, toggles not once inside the pulse but repeatedly — the output races around, flip after flip, for exactly as long as the level stays up. Read that condition structurally and it is the sentence we just proved: a feedback loop allowed to see its own consequences and act on them again, and again, because the input level is still asserted to enable it. The pure asynchronous oscillator is the race-around condition with the clock deleted. There, the toggling was an episode — it lasted as long as one over-wide pulse and died when the pulse did. Here, with the input simply held at 1, the episode never meets an edge to end it. The sea has no shore.' },

  { kind: 'example', title: 'Illustration 3. The oscillator read as the race-around’s pure form', steps: [
    'Take the two machines side by side: the 6.1 level-triggered JK cell with $J = K = 1$ sitting on a wide pulse, and the loop $Y = xy′$ with its input held at $x = 1$.',
    'So, read the JK cell’s toggle row as an excitation: the feedback returns the cell’s own state to its input gates, and while the pulse is up the gates keep computing flip — the same law $y^+ = \\lnot y$ we proved for the loop, merely wearing a clock pin.',
    'Now, time the two. The JK cell toggles only while its pulse is held: shorten that pulse below the loop’s propagation delay and the race-around dies, because the level that enables the feedback is gone before the second flip can be seen. The loop at $x = 1$ has no pulse to shorten — the level *is* the pulse, held forever.',
    'Check both censuses. The JK cell’s race-around lives inside one over-wide pulse: repeated transitions until the pulse drops, and then the cell rests. The loop’s $x = 1$ column has zero stable cells on both rows: the transitions are not an episode the column recovers from — they are the column.',
    'Hence the three cures of 6.1, reread as one sentence each. Pulse-width discipline shortens the window so the feedback never sees its own echo. The master–slave pair blinds the loop to its own output while the gates are open. Edge triggering shrinks the window to an instant, so held stops being a word the input can say. Every cure is the same move — bound the feedback window — and the clocked discipline won because it makes that bounding automatic: the clock quantizes time into slices, and between slices the loop is deaf.',
  ], answer: 'The loop $Y = xy′$ at $x = 1$ is the race-around condition with the clock deleted: $y^+ = \\lnot y$ on both rows, no stable cell in the column, a square wave at the gate-delay rhythm — curable, as 6.1 showed, only by bounding the feedback window.' },

  { kind: 'callout', tone: 'warn', title: 'A column with no stable cell is a diagnosis, not a delay problem', text: 'When a stability census finds an input column where no row satisfies $Y = y$, the honest reading is that the circuit holds no state in that column — it rings at the gate-delay period. The tempting repair is to wait longer or slow the loop down; both are category errors. A slower loop is still an inverter chasing its tail — it oscillates at a slower period, which changes the pitch of the failure, not the fact of it. No delay value can reconcile an excitation with a secondary it is built to contradict. The repair is structural: change the excitation so that agreement becomes possible. The SR latch’s law $Y = S + R′y$ keeps the $y$ term alive precisely so the quiet column can agree with itself — the memory law and the oscillation witness are the two faces of one choice. Keep the feedback term, and the loop can hold; feed it the complement instead, and the loop can only sing.' },

  { kind: 'para', text: 'This is the honest cost the chapter’s title advertised, and it explains in one stroke why the digital world clocked itself. The clock is not a convenience; it is a **containment field** for exactly this failure. A synchronous designer never asks whether a level might still be asserted when the loop comes around — the edge decides when the loop is allowed to look, and between edges the loop is deaf. An asynchronous designer has no such field, and must instead keep the two fundamental-mode promises by discipline — and the sections ahead will show how much machinery that discipline costs: race-free state assignments, controlled path delays, hazard-free covers. What the clock hides is not nothing. It is this square wave, waiting in any loop whose excitation contradicts its secondary.' },

  // -------------------------------------------------------------------
  // SECTION 7 — CLOSE
  // -------------------------------------------------------------------

  { kind: 'heading', text: 'Close — fundamental mode is a contract' },

  { kind: 'para', text: 'The right way to carry this lesson out is the phrase we have been leaning on all along: **fundamental mode is a contract between the designer and physics**. The designer promises two things — only one input changes at a time, and every change is made while the circuit is stable — and physics pays back with something remarkable: the flow table *predicts* the machine. Neither promise is arbitrary. Two inputs changed simultaneously is a fiction at gate scale: the wires have different lengths and loads, so what the circuit actually receives is one change, then the other, in an order the designer never chose — 8.2’s races are that hidden order made visible, and a critical race makes the machine’s destination depend on it. And a change launched while the circuit is still settling departs from a state that has no name yet: the flow table’s arrows all begin at circled cells, so an unsettled starting point leaves the analysis with nothing to say.' },

  { kind: 'para', text: 'What this seat built, in one inventory. The asynchronous block view: a combinational circuit with memory in the feedback paths, the memory being the gates’ own propagation delays. The excitation–secondary pair — $Y$ is what the logic computes, $y$ is what the loop holds — and the one-line stability law $Y = y$ that decides every cell. The total-state census: $n$ inputs and $m$ secondaries give $2^n \\times 2^m$ cells, and our two-input, two-secondary example ran $4 \\times 4 = 16$. The SR latch as a fundamental-mode circuit, $Y = S + R′y$, with its double-stable memory column at $(S, R) = (0, 0)$, its set column settling $y = 1$, its clear column settling $y = 0$, and its $(1, 1)$ column settling $y = 1$ in the single-output idealization — the forbidden pair living on in the two-output cross-coupled model, exactly as 6.1’s census left it. The gated D latch, $Y = DE + yE′$, writing when $E = 1$ and holding when $E = 0$ — the 7.1 mux law rebuilt with no clock anywhere, the strongest hint yet that a latch is an asynchronous circuit wearing a combinational hat. And the oscillation witness: the one census that came back empty.' },

  { kind: 'para', text: 'Three doors open from here, and the chapter takes them in order.' },

  { kind: 'list', items: [
    '**8.2 — Races and the essential hazards**: what happens when the contract is broken from either side. The user breaks it by changing two inputs at once, and the two secondaries race: from $y = 00$ with both excitations reading 11, the y1-first order settles $00 \\to 10$ while the y0-first order settles $00 \\to 01$ — when the destination depends on the order, the race is critical. Physics breaks it by delivering one intended change twice: an input reaching one part of the circuit on a short path and another part on a long one, so a single intended $0 \\to 1$ comes out $0 \\to 1 \\to 0$. The cures are structural — race-free assignments that put every required transition at Hamming distance 1, and delay ordering that makes the affected path the longest.',
    '**8.3 — The analysis procedure**: the census you have been running by hand, formalized into six steps — label every feedback loop, write the excitation equations, plot the transition table, circle the stable cells, name the states, write the outputs. Everything in this seat was those six steps in narrative dress.',
    '**COA and beyond — asynchronous handshaking**: real subsystems talk without a shared clock, and the request/acknowledge handshake is fundamental mode scaled up to protocol; the arbiter problem — two requests at once — is the contract’s simultaneity ban confronting physics at system scale. Ch.9’s synthesis flow then hands much of the hazard bookkeeping to tools, but the flow table stays yours to read.',
  ] },

  { kind: 'para', text: 'The carry-out for your own study: the flow table is this unit’s signature artifact, and its stability cells are where the marks live. Every question in this family reduces to the one-line test you now own — circle each cell where $Y = y$, read what its column does to every other cell in it, and the machine’s story falls out of the circles. Run that cold twice this week and once next, and 8.2’s races will arrive as an old acquaintance rather than a new disease.' },

  { kind: 'callout', tone: 'exam', title: 'The GATE lens — stability cells are quick marks', text: 'A recurring pattern in the GATE exam’s Digital Logic section: a transition table is handed over, and the ask is to circle the stable cells, name the states, or count the total states — minutes of marks for one line of law. The test is always $Y = y$. Three traps recur with it. The SR latch’s $(S, R) = (0, 0)$ column circles TWO cells, $y = 0$ and $y = 1$ — a candidate who circles only one has lost the memory row. The gated D’s $E = 0$ columns circle both rows — the hold is symmetric. And a column like the oscillator’s $x = 1$ circles nothing — any option that claims a settling there is lying. Before circling anything, write the census: $n$ inputs and $m$ secondaries mean $2^n \\times 2^m$ cells — our example’s 16 — so a flow table with the wrong cell count was mistranscribed before you read a single entry.' },

  // ======================================================================
  // THE QUIZ — V-DLD81, key [3, 0, 1, 4, 2]
  // ======================================================================
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A fundamental-mode circuit has excitation $Y$ and secondary $y$. When is a total-state cell stable, and why does that one condition carry the whole analysis?',
      options: [
        'The cell is stable when the input vector equals the secondary vector — matching codes are what the flow table circles.',
        'The cell is stable when the excitation is 0 — a quiet gate cannot push the loop anywhere.',
        'The cell is stable when the output $z$ tracks the input $x$ — stability is an input-to-output property.',
        'The cell is stable exactly when $Y = y$: the logic’s own computation agrees with what the loop already holds, so the next secondary equals the present one.',
        'The cell is stable when the feedback path is cut — an open loop cannot push itself anywhere.',
      ],
      answer: 3,
      explain: 'Correct — stability is a property of the loop, not of the input–output pair: the cell (input vector, secondary vector) is stable exactly when $Y = y$, because then the value the logic computes is the value the loop already holds, the delay $\\Delta t$ delivers the secondary back unchanged, and the machine has nowhere to move. Option 0 confuses the two halves of the total state: inputs and secondaries live in different worlds and need not match — in the SR memory column $(S, R) = (0, 0)$ the circuit is stable at BOTH $y = 0$ and $y = 1$ while the inputs sit at 00, which would be impossible if stability required them to agree. Option 1 confuses calm with stability: $Y = 0$ is just an excitation value, and on the row $y = 1$ it is a command to fall — the opposite of stability. Option 2 drags the output $z$ into a question it cannot answer: outputs are read off the state, they do not define it, and a stable cell can carry either output value. Option 4 describes a combinational circuit — cutting the loop removes the memory, but the closed loop is the whole point; stability is about what the closed loop does, not about escaping it.',
    },
    {
      q: 'The SR latch runs as a fundamental-mode circuit with $Y = S + R′y$. What does the input column $(S, R) = (0, 0)$ contain?',
      options: [
        'Two stable states — $y = 0$ and $y = 1$ both satisfy $Y = y$: the memory column, holding its bit with no clock in sight.',
        'One stable state, $y = 1$ — the set command lingers on after the inputs fall back to zero.',
        'One stable state, $y = 0$ — with both inputs low, the loop drains to zero and stays there.',
        'No stable state — the all-quiet input column is precisely where the circuit rings.',
        'Three stable states — the pair $y = 0$ and $y = 1$, plus the transitional cell between them.',
      ],
      answer: 0,
      explain: 'Correct — with $S = R = 0$ the law gives $Y = 0 + 1 \\cdot y = y$, so the excitation agrees with the secondary on BOTH rows: $y = 0$ and $y = 1$ are each stable, the column holds its bit by feedback alone, and no clock ever visits it. Option 1 mistakes the memory column for the set column: $(1, 0)$ is where the latch settles to the single stable $y = 1$, but that is a command column — its inputs are not quiet, which is the entire difference. Option 2 makes the symmetric error — the clear column $(0, 1)$ settles to $y = 0$; neither command column remembers, which is exactly why the quiet one is precious. Option 3 hands the quiet column the oscillator’s disease: ringing needs an excitation that contradicts the secondary, like $Y = y′$; the memory column is the one place the SR law cannot ring, because its $y$ term survives both inputs at zero. Option 4 offers three stable states in a column with only two rows — a census error before it is a logic error, since two rows can hold at most two stable cells.',
    },
    {
      q: 'The gated D latch runs at async level with $Y = DE + yE′$. With the enable high, $E = 1$, and the data at $D = 1$, what does the census say?',
      options: [
        'The loop holds whatever $y$ already carried — an enable only arms the memory, it does not write it.',
        'The excitation reduces to $Y = D = 1$, so the column settles at $y = 1$: the enable writes the data — the 7.1 mux law with the clock deleted.',
        'The column has no stable state — an asserted enable is the oscillator’s habitat.',
        'The loop clears to $y = 0$ — the enable selects the reset path of the internal SR pair.',
        'The loop sets $y = 1$ regardless of $D$ — the enable turns the latch into a pure set-dominant cell.',
      ],
      answer: 1,
      explain: 'Correct — with $E = 1$ the law collapses: $Y = D \\cdot 1 + y \\cdot 0 = D$, so with $D = 1$ the only stable cell of the column sits at $y = 1$ — the enable writes the data, and the shape is 7.1’s mux law $d = L \\cdot I + L′ \\cdot Q$ rebuilt with no clock anywhere. Option 0 describes the other half of the census: $E = 0$ gives $Y = y$ with both rows stable, the hold — the enable does not merely arm the latch, it selects the write path outright. Option 2 needs an excitation that complements the secondary, the oscillator’s $Y = xy′$ at $x = 1$; the gated D law contains no $y′$ term anywhere, so it cannot ring. Option 3 describes the SR latch’s clear column $(S, R) = (0, 1)$ settling $y = 0$ — and with $D = 0, E = 1$ the D latch does clear too, but here $D = 1$, and the latch respects its data. Option 4 describes the SR latch’s $(1, 1)$ column, where the single-output idealization settles $y = 1$ no matter what — set-dominance; the D latch’s whole contract is that the data decides, not the enable.',
    },
    {
      q: 'The loop $Y = xy′$ is held at $x = 1$. What is the honest census of the $x = 1$ column?',
      options: [
        'It settles at $y = 0$ — the loop drains away, like the SR latch’s clear column.',
        'It settles at $y = 1$ — the loop fills up, like the SR latch’s set column.',
        'It holds its entry value — with the input steady, the loop is a memory column.',
        'It settles at $y = 0$ or $y = 1$ depending on the loop’s gate delay — a slow loop parks, a fast loop flips.',
        'No stable state exists: $y^+ = \\lnot y$ on both rows, so the loop oscillates at the gate-delay period — the race-around condition with the clock deleted.',
      ],
      answer: 4,
      explain: 'Correct — at $x = 1$ the excitation collapses to $Y = y′$, so the next value obeys $y^+ = \\lnot y$: the row $y = 0$ computes $Y = 1$ and the row $y = 1$ computes $Y = 0$; neither row satisfies $Y = y$, the column has zero stable cells, and the loop cycles $(1,0) \\to (1,1) \\to (1,0)$, one flip per gate-delay period. Options 0 and 1 ask for a settling the algebra forbids: settling requires a row where excitation and secondary agree, and this column offers pure disagreement by construction — the SR set column settles only because its law keeps a $y$ term, so $Y = 1$ can agree with the row $y = 1$. Option 2 asks for a hold, which is the same condition again: the memory column of $Y = S + R′y$ holds precisely because its excitation reduces to $Y = y$; complementing the feedback term burns the memory down. Option 3 invokes delay, the classic category error — a slower loop rings at a slower period, it never parks; no delay value reconciles a contradiction, which is why the repair is structural (keep the feedback term) rather than temporal.',
    },
    {
      q: 'Which pair of promises defines fundamental-mode operation — and which sibling discipline replaces level inputs with a narrower promise?',
      options: [
        'Inputs may change any number at a time, provided the circuit was stable beforehand; the sibling narrows the other promise instead.',
        'Inputs may change while the circuit is still settling, provided only one changes at a time; the sibling demands settling before every change.',
        'Only one input changes at a time, and only when the circuit is stable; the sibling — pulse mode — forbids simultaneous pulses and asks for stability between them.',
        'Inputs are levels held across many gate-delay periods, and the circuit responds throughout the hold; the sibling gates every input into a single edge.',
        'Every feedback loop is opened before an input change and re-closed after the secondary settles; the sibling times the re-closing to a clock.',
      ],
      answer: 2,
      explain: 'Correct — fundamental mode is exactly those two promises: only one input changes at a time, and the change is made only when the circuit is stable; the sibling is pulse mode, which keeps the same spirit with pulses — inputs arrive as pulses, never two at once, the state changes only on a pulse, and the circuit is stable between pulses. Option 0 breaks the first promise outright: simultaneous changes are a fiction at gate scale — wires differ in length, so the circuit receives one change then the other in an order nobody chose, which is 8.2’s race territory. Option 1 breaks the second: a change from an unsettled cell departs from a state with no name, and the flow table’s arrows all begin at stable cells. Option 3 is half true and wholly beside the point — fundamental-mode inputs are indeed levels, but the two named assumptions appear nowhere in it, and the clause about responding throughout the hold is the hazard (the race-around sea), not a promise; its sibling description, gating inputs to an edge, is edge triggering, a 6.1 cure, not pulse mode. Option 4 describes opening loops — a thought experiment from the block diagram, not an operating rule; the loops stay closed the whole time, because the closed loop is what makes the circuit sequential at all.',
    },
  ] },

  // ======================================================================
  // THE EXERCISES — L1/L2/L3 with worked chains and solution figures
  // ======================================================================
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'Run the SR latch as a fundamental-mode circuit: $Y = S + R′y$. Walk all four input columns and report each settlement, with the stable-cell count per column.',
        solution: [
          'Take the memory law and read it structurally: with $R = 0$ the term $R′y = y$ survives, so the loop keeps its feedback term unless the reset asserts — that surviving $y$ is what makes holding possible at all.',
          'So, the quiet column $(S, R) = (0, 0)$: $Y = 0 + y = y$, the excitation agreeing with the secondary on BOTH rows — $y = 0$ and $y = 1$ are each stable, two stable cells, the bit held by feedback alone with no clock anywhere.',
          'Now, the command columns: $(1, 0)$ gives $Y = 1 + y = 1$, so from $y = 0$ the secondary rises to the single stable $y = 1$ — set, one stable cell; $(0, 1)$ gives $Y = 0 + 0 = 0$, so from $y = 1$ the secondary falls to the stable $y = 0$ — clear, one stable cell.',
          'Check the forbidden-looking column $(1, 1)$: $Y = 1 + 0 = 1$, so the single-output idealization settles $y = 1$, one stable cell — the honest fight between the two outputs lives in the two-output cross-coupled model, exactly where 6.1’s census left it.',
          'Hence the census card: four columns over two rows — $4 \\times 2 = 8$ total states — with two stable cells in $(0,0)$ and one in each of $(1,0)$, $(0,1)$ and $(1,1)$: five stable cells, and the only column that remembers is the one carrying no command.',
        ],
        answer: 'The $(0,0)$ column holds two stable states ($y = 0$ and $y = 1$ — the memory column); $(1,0)$ settles $y = 1$; $(0,1)$ settles $y = 0$; $(1,1)$ settles $y = 1$ in the single-output idealization — 8 total states, 5 stable cells.',
      },
      {
        q: 'The gated D latch runs at async level with $Y = DE + yE′$. Census all 8 total states: which cells are stable, and what does each input pair do to the loop?',
        solution: [
          'Take the census arithmetic first: 2 inputs ($D, E$) and 1 secondary ($y$) give $2^2 \\times 2^1 = 4 \\times 2 = 8$ total states — the pinned 8-row census.',
          'So, the hold half, $E = 0$: $Y = 0 + y = y$, so both rows are stable in column $(D, E) = (0, 0)$ and both in $(1, 0)$ — the data bit is ignored, four stable cells in all, the loop keeping its bit.',
          'Now, the write half, $E = 1$: $Y = D + 0 = D$, so column $(0, 1)$ has its single stable cell at $y = 0$ and column $(1, 1)$ at $y = 1$ — the data is copied in, which is 7.1’s mux law $d = L \\cdot I + L′ \\cdot Q$ with the clock deleted.',
          'Check the stable tally: 4 from the hold columns plus 1 plus 1 from the write columns = 6 stable cells of 8 — and every column owns at least one, so no column can ring.',
          'Hence the card: $E = 0$ holds (both rows stable), $E = 1$ writes $D$ (the column settles at $y = D$) — a level-sensitive latch is an async circuit wearing a combinational hat, and its census never comes back empty.',
        ],
        answer: '8 total states; stable cells: $(0,0)$ and $(1,0)$ hold on both rows (4 cells), $(0,1)$ settles $y = 0$, $(1,1)$ settles $y = 1$ — 6 stable cells of 8, no oscillation column.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'One designer drives a fundamental-mode circuit from a debounced push-button that, once pressed, stays closed for a long time — many gate-delay periods. Another drives it from a pulse source emitting short pulses, never two overlapping. Classify each input family, state what the circuit does between the source’s events, and name the discipline each design must obey.',
        figures: [{ caption: 'The level/pulse contrast strip: above, one level input held across many gate-delay periods — a sea the circuit may keep responding to; below, two short non-overlapping pulses, with the state stepping exactly at the pulse edges and resting between them.', svg: dld81PulseModeSvg() }],
        solution: [
          'Take the push-button first: pressed for many gate-delay periods, it presents a LEVEL — the input value is asserted and held, and a level-sensitive circuit may respond throughout the hold, not just at its start.',
          'So, the button circuit must live under the fundamental-mode contract: one input change at a time — press, later release — each made only when the circuit has settled; and the held level must never reach a loop like $Y = xy′$, which rings for exactly as long as the level stays up.',
          'Now, the pulse source: it presents PULSES — inputs arrive as pulses, never two simultaneous, the state changes only on a pulse, and the circuit is stable between pulses: the pulse-mode census, item by item.',
          'Check the strip: the top trace holds its level across the whole span, one rising edge and one long plateau; the lower traces show two short non-overlapping pulses, with the state stepping exactly at the two pulse edges and resting everywhere else.',
          'Hence the classification: button = level input under fundamental mode’s two promises; pulse source = pulse-mode input under its narrower one — the level/pulse pair, two contracts for two input families.',
        ],
        answer: 'The button is a level input — fundamental mode applies (one change at a time, changes only from stability); the source is a pulse-mode input — never two pulses at once, state changes only on a pulse, stable between pulses.',
      },
      {
        q: 'A 2-input, 2-secondary machine has loop excitations $Y_1 = x_1 + y_1$ (an SR latch with $S = x_1$, $R = 0$ driving loop 1) and $Y_0 = x_1′x_0 + x_1y_0$ (a gated D latch with $E = x_1′$, $D = x_0$ driving loop 0). Build the total-state census, mark every stable cell, and say whether any column can ring.',
        figures: [{ caption: 'The total-state grid: 4 input columns ($x_1x_0 = 00, 01, 10, 11$) against 4 secondary rows ($y_1y_0$) — 16 cells, each printing the excitation $Y_1Y_0$ it computes; the 8 cells where $Y = y$ are circled, two per column, so no column is without a stable cell.', svg: dld81TotalStateSvg() }],
        solution: [
          'Take the census arithmetic first: $n = 2$ inputs and $m = 2$ secondaries give $2^2 \\times 2^2 = 4 \\times 4 = 16$ total states — the pinned example’s grid.',
          'So, loop 1: $Y_1 = x_1 + y_1$ — with $x_1 = 0$ it reads $Y_1 = y_1$, so both values of $y_1$ can be stable (hold); with $x_1 = 1$ it forces $Y_1 = 1$, so only $y_1 = 1$ can be stable (set-dominant).',
          'Now, loop 0: $Y_0 = x_1′x_0 + x_1y_0$ — with $x_1 = 0$ the enable $E = x_1′$ is high, so it reads $Y_0 = x_0$ (write the data); with $x_1 = 1$ the enable is low and it reads $Y_0 = y_0$ (hold, the data gated out).',
          'Check the grid column by column: $(x_1x_0) = 00$ is stable at $y = 00$ and $10$; $01$ is stable at $y = 01$ and $11$; $10$ and $11$ are each stable at $y = 10$ and $11$ — the two data columns differ, the two hold columns agree, exactly as the gated latch demands.',
          'Hence the census: 16 cells with 8 stable — exactly two per column — so every column owns a stable cell and no column can ring; the machine is a set-hold pair and a gated memory sharing two wires.',
        ],
        answer: '16 total states, 8 stable cells: column 00 at rows 00 and 10; column 01 at rows 01 and 11; columns 10 and 11 each at rows 10 and 11 — two stable cells per column, so there is no oscillation anywhere in the machine.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Prove that the loop $Y = xy′$ admits no stable state when $x = 1$, state the rhythm of the resulting motion, and explain why each of 6.1’s three cures would have prevented it.',
        solution: [
          'Take the held input $x = 1$: the excitation collapses to $Y = y′$, so the next secondary value obeys $y^+ = \\lnot y$ — the loop is an inverter chasing its own tail.',
          'So, test both rows of the column: at $y = 0$, $Y = 1$ — unstable, the secondary must rise; at $y = 1$, $Y = 0$ — unstable, it must fall. The stability test $Y = y$ fails on every row the column has.',
          'Now, the motion: the total states $(1, 0)$ and $(1, 1)$ form a closed two-cell cycle — the machine walks $(1,0) \\to (1,1) \\to (1,0)$ forever, one flip per gate-delay period, and a full up-and-down cycle costs two flips.',
          'Check the contrast that makes the disease structural: the memory column of the SR latch keeps a $y$ term — $Y = S + R′y$ with $S = R = 0$ gives $Y = y$ — so agreement is possible; the oscillator’s excitation contradicts the secondary by construction, so no delay, however long, can park it — a slower loop only rings slower.',
          'Hence the 6.1 reading: this is the race-around condition in pure form — the JK cell with $J = K = 1$ on a pulse held wider than the loop delay toggles repeatedly inside one pulse; delete the clock and hold the level, and the episode becomes the machine. Pulse-width discipline shortens the window, the master–slave pair blinds the loop to its own echo, edge triggering shrinks the window to an instant — every cure bounds the feedback, which is exactly what the pure async setting refuses to do for you.',
        ],
        answer: 'No row of the $x = 1$ column satisfies $Y = y$; the loop cycles $(1,0) \\to (1,1) \\to (1,0)$, one flip per gate-delay period — the race-around condition with the clock deleted, curable only by bounding the feedback window, as 6.1’s three cures each do.',
      },
      {
        q: 'A machine with 2 inputs and 2 secondaries — 16 total states — is operated by a user who changes both inputs at once, on a cell that has not settled. Which fundamental-mode promises are broken, what can the flow table no longer promise, what do 8.2’s witnesses say physics does instead, and what does the pulse-mode alternative promise?',
        figures: [{ caption: 'The pulse-mode promise, drawn: two short non-overlapping pulses — never two at once — with the state stepping only at the pulse edges and stable in between; the shape the broken contract would need to adopt.', svg: dld81PulseModeSvg() }],
        solution: [
          'Take the two promises one by one: fundamental mode assumes (1) only one input changes at a time and (2) the change is made only when the circuit is stable — the user broke both at once: two simultaneous changes, launched from an unsettled cell.',
          'So, name the void: the flow table’s predictions are all walks from stable cells through single-input changes — with neither assumption, there is no departure state with a name and no single next column to read; the analysis is not merely wrong, it is undefined.',
          'Now, what physics does instead — 8.2’s race witness: from $y = 00$ with both excitations reading 11, the y1-first order settles $00 \\to 10$ while the y0-first order settles $00 \\to 01$ — when the destination depends on the order (the critical race), the machine’s final state is a wire-length accident, not a design decision.',
          'Check the second witness — the essential hazard: even ONE input change can be read twice when the paths differ in length; the intended single move $0 \\to 1$ comes out $0 \\to 1 \\to 0$, because the old input view arrives late on the long path — the cure there is delay ordering, making the affected path the longest, not more logic.',
          'Hence the repair menu: keep fundamental mode and honor the contract — one input at a time, from stability — enforced with 8.2’s race-free assignments (every required transition at Hamming distance 1) and 8.3’s procedure; or move the inputs to pulse mode — never two pulses at once, state changes only on a pulse, stable between pulses, the strip below; and at system scale, COA’s request/acknowledge handshakes are this same contract worn as a protocol.',
        ],
        answer: 'Both promises are broken — simultaneous changes from an unsettled cell void the flow table; physics answers with races (order-dependent destinations: $00 \\to 10$ versus $00 \\to 01$) and essential hazards (one change read twice: $0 \\to 1 \\to 0$). The repairs: the fundamental-mode contract, race-free assignments, delay ordering — or the pulse-mode promise: never two pulses at once, stable between pulses.',
      },
    ] },
  ] },
]
