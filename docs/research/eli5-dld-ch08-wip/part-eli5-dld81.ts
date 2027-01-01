export const blocks81a: Block[] = [
  { kind: 'heading', text: '8.1 Designing Without the Clock' },
  { kind: 'para', text: "Every machine in this book so far has worn a clock. A clock is a referee: it says when play happens and when everyone must freeze. The flip-flops of chapter 6 sample their inputs only at a clock transition. That was the whole point of 6.1's triggering census. It took the race-around condition — the level-sensitive cell that answered itself too fast — and tamed it three ways: pulse-width discipline, the master–slave pair, and the edge trigger. The registers of 7.1, the ripple and synchronous counters of 7.2 and the memory unit of 7.3 all inherit the discipline. One master pulse CP runs to every state-holding cell, raw and undelayed. Between its sanctioned instants the machine is frozen. Freeze means freeze, like the statues game: nothing moves until the signal says so. The freezing is what made analysis tractable. Inside a clock period every wire settles, every loop closes or holds, and the next edge takes one clean sample of a world that has momentarily stopped moving. Looked at this way, the clock was never really a component at all. It was a contract about time. Changes come in batches. Between batches, nothing happens. And the batches stay short enough for the slowest family in 1.7's survey — the budget that lesson 7.5 made explicit. This chapter tears the contract up and asks what remains." },
  { kind: 'para', text: "Take the clock away and the honest question is: what is left? The answer is startlingly little, and startlingly general — **a combinational circuit with feedback**. That is Mano's own framing of the asynchronous sequential circuit. In plain words: just some logic gates. Wire a few of their outputs back around to their own inputs. That is all. No flip-flops, no trigger, no pulse — only the gates of chapters 2 through 4, wired so that some outputs come home to join their own inputs. In the clocked machines, memory was a manufactured part. The flip-flop of 6.1 was built precisely to hold a bit against the passage of time. Here nobody manufactures anything. The memory is parasitic — it arrives free with the wiring. Why? A signal takes real time to travel the loop. The gates are real, and their propagation delays are real — the same physics that separates the logic families of section 1.7. While a signal is in flight, the loop remembers. The delay is the memory. The panel below draws the arrangement once and for all, and it deserves a long stare. Every circuit in this chapter — latch, gated latch, oscillator, and the races and hazards of 8.2 — is that same panel with the middle box filled in differently." },
  { kind: 'figure', caption: "Read this picture like a mail loop. The input variables $x_1, x_2, \\ldots, x_n$ enter a combinational circuit (gates only, no flip-flops inside) from the left. The output variables $z_1, \\ldots, z_m$ leave on the right. But the excitation variables $Y_1, Y_2$ never leave at all. Each folds back through a delay $\\Delta t$ and returns as a secondary variable $y_1, y_2$ — a fresh input the logic must compute with. The $\\Delta t$ boxes are the memory. In practice they are the gates' own propagation delays. And a loop rests only when its excitation equals its secondary, $Y = y$.", svg: dld81AsyncBlockSvg() },
  { kind: 'para', text: "Read the panel from the world inward. The **input variables** $x_1, x_2, \\ldots, x_n$ arrive as levels, unbidden. Nothing gates them. Nothing qualifies them. The circuit must live with whatever the world does, whenever it does it. The combinational circuit — gates only, nothing sequential inside — computes two kinds of things from those inputs. The **output variables** $z$ face the world: they are the answers handed out the door. The **excitation variables** $Y_1, Y_2$ never leave the machine. Each one folds back through a delay $\\Delta t$ and returns as a **secondary variable** $y$, a fresh input the logic must now compute with. Two honest admissions complete the picture. First, nobody solders those delay boxes. In a physical asynchronous circuit the memory is the gates' own propagation delay along the loop, drawn as a box only so the analysis can point at it. Second — and this is the warning the whole chapter stands on — feedback without a clock can become unstable. A clocked loop is safe between edges whatever it is doing, because nothing commits until the pulse arrives. An asynchronous loop has no such rail. Every change — of an input, or of a secondary arriving home — launches a fresh computation through the gates. If the freshly computed excitation never agrees with the secondary that produced it, the loop never rests." },
  { kind: 'callout', tone: 'warn', title: 'The honest warning — feedback without a clock can become unstable', text: "Chapter 6 met this disease in miniature as the race-around condition. The JK loop answered its own output while the enabling level stayed high. It was cured three ways, and each cure was a way of reinstalling a clock's authority inside the cell. The asynchronous circuit walks in without the cure, on purpose. Its loops are not a defect to be timed away. They are the machine itself. So instability is not an embarrassment this chapter apologises for. It is the chapter's whole subject. Later in this lesson, a one-loop circuit will refuse to rest anywhere in its census. Lesson 8.2 will watch two loops race each other through a transition. And chapter 9's synthesis flow will turn out to exist partly because keeping this ledger by hand is so hard. The design question of asynchronous logic is exactly this: which feedback arrangements rest, which wander, and which never stop." },
  { kind: 'heading', text: 'The excitation-variable view' },
  { kind: 'para', text: "Fix one feedback loop and give its two ends names. The whole chapter runs on this pair. The excitation variable $Y$ is what the combinational logic computes right now — a function of the external inputs and of whatever the loops are feeding back, $Y = f(x, y)$. It is the asynchronous counterpart of the next-state logic that chapter 6 built in front of every flip-flop. There, the logic drove a D input and waited for a pulse. Here, it drives a wire that turns around and comes home. The secondary variable $y$ is what the loop presently holds — the excitation as it was one trip around the feedback path ago, arriving back as an input. The law binding them is almost too plain to write down. After the loop delay $\\Delta t$, the secondary takes the excitation's value, $y(t + \\Delta t) = Y(t)$. The clocked machine said: 'at the next pulse, Q takes the value D had.' The asynchronous machine says: 'after $\\Delta t$, $y$ takes the value $Y$ had'. And it says it continuously — on every wire, every time anything changes, not once per pulse. That difference is the entire budget of trouble. The chapter spends on nothing else." },
  { kind: 'equation', latex: 'y(t + \\Delta t) = Y(t)', note: "The loop law: one trip around the feedback path takes $\\Delta t$ to turn the present excitation into the future secondary. Nobody buys the delay. It is the gates' own propagation delay along the loop — the same physics that separates the logic families of section 1.7." },
  { kind: 'para', text: "Both variables named, stability becomes a one-line definition, and everything in the chapter is built on it. A loop — more precisely, a total state of the circuit — is stable exactly when the excitation equals the secondary: $Y = y$. What does that mean? If the two agree, the loop is arguing with itself in agreement. The logic recomputes the very value already on its way home. So after $\\Delta t$ nothing changes. And after that, nothing changes either. The machine rests. It is like a see-saw with two children of exactly the same weight: nothing tips, nothing moves. If they differ, the loop is in motion. The value on the wire is about to change, because one $\\Delta t$ from now, the secondary takes the excitation's present value. The instant it does, the logic is computing with a new $y$, and it produces a new $Y$, which travels home in its turn. And notice carefully what stability is not. It is not a property of the circuit alone. The same wiring can rest at one input value and race at another. The SR latch ahead rests somewhere in each of its four input columns. The oscillation witness later in this lesson has no resting cell anywhere. Stability belongs to the cell, and a cell is input and secondary together." },
  { kind: 'formula', name: 'The stability condition', latex: 'Y = y', note: "The one-line test every cell of every flow table in this chapter must face. If the excitation the logic computes equals the secondary the loop holds, the cell rests. If not, the cell moves." },
  { kind: 'para', text: "Now count. The chapter's central bookkeeping device is a census, and the census needs its size stated exactly. The **total state** of an asynchronous circuit is the pair (input vector, secondary vector): what the world is doing and what the loops are holding, jointly and simultaneously. A circuit with $n$ input variables and $m$ secondary variables therefore has $2^n \\times 2^m$ total states: $2^n$ input columns crossed with $2^m$ secondary rows. Our running example — two inputs, two secondaries — counts $2^2 \\times 2^2 = 4 \\times 4 = 16$ total states. Every one of the 16 must be examined for stability before the circuit can be trusted. Think of a teacher checking every seat before the class photo: no chair may be left unchecked. That sounds like a lot of counting. It is — the same exhausting honesty as 2.4's gate census and 7.1's 32-row mux-law census. Never assert a property of a machine you have not counted, cell by cell. The census also has a canonical drawing: the flow table. Input vectors label the columns. Secondary vectors label the rows. Each cell holds the excitation the logic computes for that total state. Circling the cells where $Y = y$ turns the table into a map of every place the machine can rest. And finding a column with no circle at all is the census's way of screaming." },
  { kind: 'equation', latex: '2^n \\times 2^m', note: "Count the census this way: $n$ inputs give $2^n$ columns, and $m$ secondaries give $2^m$ rows. The 2-input, 2-secondary running example counts $4 \\times 4 = 16$ total states. The SR latch, with one secondary, counts $4 \\times 2 = 8$." },
  { kind: 'terms', items: [
    { term: 'Excitation variable', def: "the value $Y$ a feedback loop's combinational logic computes right now, from the external inputs and the secondaries. It is the loop's next-state proposal — the asynchronous counterpart of the D input a clocked next-state logic drives." },
    { term: 'Secondary variable', def: "the value $y$ a loop presently holds — the excitation as it was one trip around the feedback path ago, returned to the logic as an input. The set of secondaries is the circuit's state. Each one obeys the loop law $y(t + \\Delta t) = Y(t)$." },
    { term: 'Total state', def: "the pair (input vector, secondary vector) — one cell of the $2^n \\times 2^m$ census. Stability is a property of a total state. The same circuit rests at one input value and moves at another." },
    { term: 'Fundamental mode', def: "the two-promise contract for asynchronous circuits. Promise one: only one input changes at a time. Promise two: the circuit is stable when it changes. Every legal transition is then a single-input walk between neighbouring columns of the flow table." },
    { term: 'Pulse mode', def: "the contrast family. Inputs arrive as pulses, never two at once. The state changes only on a pulse. And the circuit is stable between pulses." },
  ] },
  { kind: 'heading', text: 'Fundamental mode: the two-assumption contract' },
  { kind: 'para', text: "The census says where the machine can rest. Nothing yet says when anything is allowed to happen — and with the clock gone, something must supply the missing discipline. The supply is **fundamental mode**, and it is stated as two assumptions about the circuit's environment. First, only one input variable changes at a time. Second, the change is made only when the circuit is stable — never while a loop is still in motion. Only step off a swing when it has stopped. Both halves earn their place. Why one at a time? Because 'simultaneous' input changes are physically meaningless in a machine whose wires have different lengths. Two signals launched together from two different switches travel two different paths. They reach the gates in an order nobody chose and nobody can predict. Analysis cannot follow a move it cannot put in order, so fundamental mode forbids the move outright. Why only from stability? Because a change launched mid-transient interleaves two motions. The loops have not finished answering the last change. There is no well-defined cell the machine is 'in'. The census walk has no origin to walk from. Together the two assumptions buy the analyst exactly one clean move at a time — from a resting cell, across one column of the table, then all the time needed to settle before the next move. Lesson 8.2 shows what breaks when even this is not enough: races between secondaries, and the essential hazard, where one input change reaches different parts of the circuit at different times." },
  { kind: 'callout', tone: 'definition', title: 'Fundamental mode — the two assumptions', text: "An asynchronous circuit operates in fundamental mode when (1) only one input variable changes at a time, and (2) the circuit is stable before that change arrives. The pair is a contract with physics, not a property of the wiring: the designer promises the environment will obey both laws, and in exchange every transition is a single-input walk between neighbouring columns of the flow table. Break assumption (1) and the analysis has no order to follow; break assumption (2) and it has no origin to start from. In five-year-old words: think of a child crossing a stream on stepping stones. One foot moves at a time. And it only moves while the child is standing still on a stone. Move a foot while hopping, and nobody — not even the child — can say where the next step lands." },
  { kind: 'para', text: "Fundamental mode is not the only way to discipline a clockless machine. The chapter's title names the second: **pulse mode**. Here the inputs are not levels but pulses — brief excursions that return to rest — and the census reads: inputs arrive as pulses, never two at once; the state changes only on a pulse; and the circuit is stable between pulses. The contrast is worth a table, because the two modes quiet the same anxiety at different places. Fundamental mode polices the inputs' behaviour while letting them be levels held as long as the world pleases. Pulse mode polices their very shape — and gains something fundamental mode cannot offer. Since a pulse is assumed over before a new state can circulate around the loops, a pulse-mode circuit never has to watch an input level and an answering output fight for the same wire at the same time. Chapter 6 smuggled the idea past us once already. The pulse-width cure for the race-around condition was a pulse-mode discipline wearing a clocked badge. Computer Organization will meet the family again in bus handshaking, where a request and its acknowledgement are exactly two signals agreeing never to be simultaneous. Both families are genuinely asynchronous — neither contains a clock anywhere. And both inherit the chapter's central worry: state held in loops of wire and gate delay, with no edge to tidy up afterwards." },
  { kind: 'table', caption: 'Fundamental mode versus pulse mode — the level/pulse contrast pair', head: ['', 'Fundamental mode', 'Pulse mode'], rows: [
    ['What the inputs are like', 'Levels — held as long as the world pleases', 'Pulses — brief excursions that return to rest'],
    ['Changing at the same time', 'Forbidden by law: exactly one input changes at a time', 'Never two pulses at once, by construction'],
    ['When the state may change', 'On a single-input change made from a stable cell', 'Only on a pulse — never between pulses'],
    ['Between events', 'The loops must settle and rest before the next change', 'The circuit is stable between pulses'],
  ] },
  { kind: 'para', text: "The contract is stated and the census is counted, so we can at last read a real table. The specimen is the oldest memory device in the book: the SR latch. 6.1 built it as cross-coupled gates and then locked it behind clocked discipline for two chapters. Read at asynchronous level, it is one feedback loop — a single secondary $y$, two inputs $S$ and $R$, and the excitation $Y = S + R'y$. The next section derives that formula gate by gate. We take it on loan here, because it makes the census walk concrete. The table has four input columns — the pairs $(S,R) = (0,0), (0,1), (1,1), (1,0)$ in Gray order, so that neighbouring columns differ in exactly one input. That is precisely the fundamental-mode move. The columns cross two secondary rows, $y = 0$ and $y = 1$: four pairs times two secondaries, $4 \\times 2 = 8$ total states. The reading discipline is one rule: a cell rests if $Y = y$ and moves if not. Walk it column by column below. And note, before you do: this exact exercise — spotting the circled cells of a flow table — is a repeat mark in the GATE examination's Digital Logic section." },
  { kind: 'figure', caption: "The SR-latch flow table for the excitation $Y = S + R'y$. Four input columns in Gray order — each adjacent pair differs in exactly one input, the fundamental-mode move — crossed with two secondary rows. A circled entry is stable ($Y = y$); an arrowed entry moves to the row the arrow names. The tinted $(0,0)$ column is the memory column: both rows stable, so the latch holds its bit. Settlements: $(1,0)$ at $y = 1$ (set), $(0,1)$ at $y = 0$ (clear), $(1,1)$ at $y = 1$ — the single-output idealization. Four input pairs × two secondaries = 8 total states, 5 stable and 3 in motion.", svg: dld81SrlatchFlowSvg() },
  { kind: 'example', title: 'Illustration 1. The SR-latch census walked column by column', steps: [
    "Take the excitation on loan: $Y = S + R'y$, derived gate by gate in the next section. Read every cell against the one-line test: a cell rests exactly when $Y = y$. The four columns are the input pairs $(S,R) = (0,0), (0,1), (1,1), (1,0)$. A fundamental-mode move is always one column left or right.",
    "Now the memory column, $(S,R) = (0,0)$. At $y = 0$ the excitation is $Y = 0 + 1 \\cdot 0 = 0$, and $Y = y$ — stable. At $y = 1$ it is $Y = 0 + 1 \\cdot 1 = 1$, again $Y = y$ — stable. One column, two resting cells. The latch holds whichever bit it already had, with no clock in sight.",
    "So, the set column, $(S,R) = (1,0)$. At $y = 0$, $Y = 1 + 1 \\cdot 0 = 1 \\ne 0$ — in motion. The loop rises to $y = 1$, where $Y = 1 = y$ — and rests. The column settles at $y = 1$: set.",
    "Check the clear column, $(S,R) = (0,1)$. At $y = 0$, $Y = 0 + 0 \\cdot 0 = 0 = y$ — stable. At $y = 1$, $Y = 0 \\ne 1$ — in motion. The loop falls to $y = 0$ and rests there. The column settles at $y = 0$: clear.",
    "Hence the fourth column, $(S,R) = (1,1)$. Here $Y = 1 + 0 \\cdot y = 1$ on both rows, so the $y = 1$ cell rests while the $y = 0$ cell rises. The column settles at $y = 1$. That is the single-output idealization. The forbidden pair $S = R = 1$ tells its real story in the two-output cross-coupled census of 6.1, and it returns in the next section.",
  ], answer: "Column by column: $(0,0)$ holds two stable states — the memory column; $(1,0)$ settles at $y = 1$ — set; $(0,1)$ settles at $y = 0$ — clear; $(1,1)$ settles at $y = 1$ in the single-output idealization. The census: $4 \\times 2 = 8$ total states, of which 5 are stable and 3 are in motion." },
]

// ==================== seat 81 — part-dld81-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 8.1 — part B (spec sections 4-5, plus the bridge into the oscillation
// witness): the SR latch read as a fundamental-mode circuit — the excitation
// Y = S + R'y, the engine's stability census with the double-stable memory
// column, and Illustration 2, the memory law pulse walk; then the gated D
// latch at async level — Y = DE + yE', the 8-row census with the write/hold
// split, 7.1's mux law reappearing without a clock. CS RUN 31 swarm.
// Carries the two part-B SVG builders:
//   dld81GatedDLatchSvg — the eight-total-state census table, write and hold
//     regimes tinted apart, stable Y cells circled (section 5);
//   dld81OscillatorSvg — the y = NOT y square wave at the loop-delay period
//     (placed at the section-6 bridge that closes this part).
// Parts a/c import nothing from here; they only CALL these builders.
// ---------------------------------------------------------------------------

export function dld81GatedDLatchSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 660 478" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The gated D latch fundamental-mode census drawn as an eight-row table with columns D, E, y, the excitation Y = DE + yE prime, and a verdict. Green rows hold: with E = 0 the excitation is Y = y, so both rows are stable and D is a don't-care. Blue rows write: with E = 1 the excitation is Y = D, so the cell either lands on D or pulls toward it. Six of the eight total states are stable; the two unsettled cells are the writes against the held bit. Stable Y values are circled.">`
  s += `<text x="330" y="28" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>the gated-D latch census — the eight total states of Y = DE + yE′</text>`
  // the write/hold split, stated as the two regime pills
  s += `<rect x="44" y="42" width="270" height="22" rx="11" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.2"></rect>`
  s += `<text x="179" y="57" text-anchor="middle" font-size="10.5" fill="${ink}" ${halo}>E = 0 → hold: Y = y — the loop keeps its bit</text>`
  s += `<rect x="330" y="42" width="286" height="22" rx="11" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="1.2"></rect>`
  s += `<text x="473" y="57" text-anchor="middle" font-size="10.5" fill="${ink}" ${halo}>E = 1 → write: Y = D — the loop takes the bit</text>`
  // header row
  s += `<rect x="44" y="82" width="592" height="24" fill="${ink}" fill-opacity="0.06"></rect>`
  s += `<text x="78" y="98" text-anchor="middle" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>D</text>`
  s += `<text x="146" y="98" text-anchor="middle" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>E</text>`
  s += `<text x="214" y="98" text-anchor="middle" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>y</text>`
  s += `<text x="294" y="98" text-anchor="middle" font-size="10.5" font-weight="600" fill="${ink}" ${halo}>Y = DE + yE′</text>`
  s += `<text x="350" y="98" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>what the loop does</text>`
  // the eight total states, hold rows tinted green, write rows tinted blue
  const rows = [
    { d: '0', e: '0', y: '0', Y: '0', stable: true, verdict: 'hold — still at 0' },
    { d: '0', e: '0', y: '1', Y: '1', stable: true, verdict: 'hold — still at 1' },
    { d: '0', e: '1', y: '0', Y: '0', stable: true, verdict: 'write 0 lands — already at 0' },
    { d: '0', e: '1', y: '1', Y: '0', stable: false, verdict: 'write 0 pulls the bit down: 1 → 0' },
    { d: '1', e: '0', y: '0', Y: '0', stable: true, verdict: 'hold — still at 0' },
    { d: '1', e: '0', y: '1', Y: '1', stable: true, verdict: 'hold — still at 1' },
    { d: '1', e: '1', y: '0', Y: '1', stable: false, verdict: 'write 1 pulls the bit up: 0 → 1' },
    { d: '1', e: '1', y: '1', Y: '1', stable: true, verdict: 'write 1 lands — already at 1' },
  ]
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const top = 106 + 40 * i
    const cy = top + 20
    const base = cy + 4
    if (r.e === '0') {
      s += `<rect x="44" y="${top}" width="592" height="40" fill="${success}" fill-opacity="0.07"></rect>`
    } else {
      s += `<rect x="44" y="${top}" width="592" height="40" fill="${accent}" fill-opacity="0.07"></rect>`
    }
    s += `<text x="38" y="${base}" text-anchor="end" font-size="10" fill="${muted}" ${halo}>${i + 1}</text>`
    s += `<text x="78" y="${base}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${r.d}</text>`
    s += `<text x="146" y="${base}" text-anchor="middle" font-size="12" font-weight="600" fill="${r.e === '0' ? success : accent}" ${halo}>${r.e}</text>`
    s += `<text x="214" y="${base}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${r.y}</text>`
    if (r.stable) {
      s += `<circle cx="294" cy="${cy}" r="12.5" fill="none" stroke="${accent2}" stroke-width="1.6"></circle>`
      s += `<text x="294" y="${base}" text-anchor="middle" font-size="12" font-weight="600" fill="${ink}" ${halo}>${r.Y}</text>`
      s += `<text x="350" y="${base}" font-size="11" fill="${ink}" ${halo}>${r.verdict}</text>`
    } else {
      s += `<text x="294" y="${base}" text-anchor="middle" font-size="12" font-weight="600" fill="${warn}" ${halo}>${r.Y}</text>`
      s += `<text x="350" y="${base}" font-size="11" font-weight="600" fill="${warn}" ${halo}>${r.verdict}</text>`
    }
  }
  // grid: column separators, row boundaries, outer frame
  const cols = [112, 180, 248, 340]
  for (const cx of cols) {
    s += `<line x1="${cx}" y1="82" x2="${cx}" y2="426" stroke="${grid}" stroke-width="0.7"></line>`
  }
  for (let i = 0; i <= 8; i++) {
    const y = 106 + 40 * i
    s += `<line x1="44" y1="${y}" x2="636" y2="${y}" stroke="${grid}" stroke-width="0.7"></line>`
  }
  s += `<rect x="44" y="82" width="592" height="344" fill="none" stroke="${ink}" stroke-width="1.4"></rect>`
  // footnotes
  s += `<text x="330" y="448" text-anchor="middle" font-size="10.5" font-style="italic" fill="${muted}" ${halo}>circled = stable (Y = y): six of eight cells settle — the two unsettled ones sit in the write columns</text>`
  s += `<text x="330" y="466" text-anchor="middle" font-size="10.5" font-style="italic" fill="${muted}" ${halo}>while E = 0 the D column is a don’t-care: rows 1 and 5 agree, rows 2 and 6 agree</text>`
  s += `</svg>`
  return s
}

export function dld81OscillatorSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const danger = '#dc2626'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 660 350" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The oscillation witness: a single loop whose excitation is Y = x y prime with the input x held at 1, so Y = NOT y at every instant. The input x is a flat amber line at 1. The secondary y is a blue square wave toggling once at every loop delay: low, high, low, high across delays 0 to 8, with red dots marking the eight toggle instants. One full period spans two loop delays, 2 times delta t. The excitation Y, in violet, is the exact complement of y. No cell of the census is stable, so the loop complements itself forever.">`
  s += `<text x="330" y="28" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>the oscillation witness — the excitation Y = xy′ held at x = 1</text>`
  s += `<text x="330" y="48" text-anchor="middle" font-size="10.5" font-style="italic" fill="${muted}" ${halo}>the census has no stable cell: after every loop delay Δt the secondary complements itself once</text>`
  // shared x-grid: one column per loop delay elapsed, 0..8
  for (let k = 0; k <= 8; k++) {
    const gx = 100 + 60 * k
    s += `<line x1="${gx}" y1="64" x2="${gx}" y2="292" stroke="${grid}" stroke-width="0.7"></line>`
  }
  // input trace: x held at 1
  s += `<text x="92" y="92" text-anchor="end" font-size="12" font-weight="600" fill="${warn}" ${halo}>x = 1</text>`
  s += `<line x1="100" y1="88" x2="580" y2="88" stroke="${warn}" stroke-width="1.8"></line>`
  // one full period bracket, between two rising edges of y
  s += `<line x1="160" y1="134" x2="280" y2="134" stroke="${accent}" stroke-width="1.4"></line>`
  s += `<line x1="160" y1="130" x2="160" y2="138" stroke="${accent}" stroke-width="1.4"></line>`
  s += `<line x1="280" y1="130" x2="280" y2="138" stroke="${accent}" stroke-width="1.4"></line>`
  s += `<text x="220" y="127" text-anchor="middle" font-size="9.5" font-weight="600" fill="${accent}" ${halo}>one period = 2Δt</text>`
  // secondary trace: the square wave y, toggling once per delay
  s += `<text x="92" y="172" text-anchor="end" font-size="12" font-weight="600" fill="${accent}" ${halo}>y</text>`
  s += `<path d="M 100 186 H 160 V 152 H 220 V 186 H 280 V 152 H 340 V 186 H 400 V 152 H 460 V 186 H 520 V 152 H 580 V 186" fill="none" stroke="${accent}" stroke-width="2"></path>`
  for (let k = 1; k <= 8; k++) {
    s += `<circle cx="${100 + 60 * k}" cy="169" r="3.2" fill="${danger}"></circle>`
  }
  // the corridor between the two traces, with one instant marked
  s += `<text x="360" y="216" text-anchor="middle" font-size="9.5" font-style="italic" fill="${muted}" ${halo}>Y = y′ at every instant — and after each delay Δt the loop copies Y into y</text>`
  s += `<line x1="160" y1="186" x2="160" y2="240" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"></line>`
  // excitation trace: Y = y′, the exact complement
  s += `<text x="92" y="260" text-anchor="end" font-size="12" font-weight="600" fill="${accent2}" ${halo}>Y = y′</text>`
  s += `<path d="M 100 240 H 160 V 274 H 220 V 240 H 280 V 274 H 340 V 240 H 400 V 274 H 460 V 240 H 520 V 274 H 580 V 240" fill="none" stroke="${accent2}" stroke-width="2"></path>`
  // loop-delay indices under the grid
  for (let k = 0; k <= 8; k++) {
    s += `<text x="${100 + 60 * k}" y="300" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>${k}</text>`
  }
  s += `<text x="340" y="318" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>loop delays elapsed — the loop oscillates at the gate-delay period</text>`
  s += `<text x="330" y="338" text-anchor="middle" font-size="10" font-style="italic" fill="${muted}" ${halo}>6.1’s race-around with the clock stripped away — the loop cannot stop</text>`
  s += `</svg>`
  return s
}

export const blocks81b: Block[] = [
  // ============ SECTION 4 — the SR latch as a fundamental-mode circuit ============
  { kind: 'heading', text: 'The SR latch as a fundamental-mode circuit' },
  { kind: 'para', text: "The machinery is now on the bench: excitation, secondary, total state, and the fundamental-mode contract. It deserves a worthy first customer — the oldest circuit in this book. Take the SR latch of 6.1. Refuse to remember that chapters 6 and 7 ever clocked it. Ask the async question plainly: what does the loop compute? Section 1’s block diagram says how to find out. Open the feedback path and name the two signals the opening creates. The excitation $Y$ is what the combinational residue computes from the inputs and the loop’s present value. The secondary $y$ is what the loop presently holds. Then write one equation. For the latch that equation has been on file since 6.1: the characteristic equation $Q(t+1) = S + R'Q$, derived on the six legal rows of the cross-coupled pair. The async reading simply retimes it. The clocked promise “the state after the next pulse” becomes the feedback promise “the value the loop computes now, delivered to $y$ after the loop delay $\\Delta t$”:" },
  { kind: 'equation', latex: "Y = S + R'y", note: "The SR-latch excitation in the single-output idealization: one feedback loop, one excitation variable, one secondary. The right side is 6.1’s characteristic equation wearing async clothes. It no longer promises the state after the next clock pulse. It promises the value the feedback logic is computing right now — and the secondary receives it after the loop delay $\\Delta t$." },
  { kind: 'para', text: "The name single-output idealization must be paid for honestly before the census earns anything. The physical latch of 6.1 was a *cross-coupled pair* — two gates, two outputs, $Q$ and $Q'$, each feeding the other. Our model tracks only one of the two loops. It promotes $Q$ to the secondary $y$ and declines to see the second output at all. On every legal input, where $SR = 0$, the idealization and the wired pair agree cell for cell. That is exactly why 6.1 could use the one-line law in the first place. On the forbidden input $S = R = 1$ they will disagree — the silicon does something the one-loop model cannot even express. When the census reaches that column, we will flag the disagreement rather than hide it. This is the honest shape of modelling: a smaller machine that agrees where it is used and confesses where it is not." },
  { kind: 'para', text: "Now take the census. The input vector $(S, R)$ prices four columns. The single secondary prices two rows. Section 2’s law totals the census at $2^2 \\times 2^1 = 8$ total states — the same bill the gated D latch will pay in the next section, because steering gates spend inputs, not loops. Each cell holds one number: the excitation $Y$ evaluated at that column and row. The reading rule is Section 2’s definition of stability. The cell is stable iff $Y = y$. Walk it column by column. In $(S,R) = (0,0)$ the equation collapses to $Y = y$ on both rows, so both cells are stable — the memory column. In $(1,0)$ the excitation reads $Y = 1 + y = 1$ on both rows. The $y = 0$ cell rises, the $y = 1$ cell rests, and the whole column settles at $y = 1$ — set. In $(0,1)$ the excitation reads $Y = 0 + 0 \\cdot y = 0$ on both rows, and the column settles at $y = 0$ — clear." },
  { kind: 'table', caption: "The SR-latch fundamental-mode census — the excitation $Y = S + R'y$ evaluated over four input columns against two secondary rows. Bold cells are stable ($Y = y$): they are the cells a flow table circles. Column $(S,R) = (0,0)$ is the only one holding two stable cells — that is why it is the memory column. The $(1,1)$ column’s verdict belongs to the idealization alone, as the next paragraph confesses.", head: ['Secondary', '$(S,R) = (0,0)$', '$(S,R) = (0,1)$', '$(S,R) = (1,0)$', '$(S,R) = (1,1)$'], rows: [
    ['$y = 0$', '**$Y = 0$ — stable**', '$Y = 0$ — stable', '$Y = 1$ — rises', '$Y = 1$ — rises'],
    ['$y = 1$', '**$Y = 1$ — stable**', '$Y = 0$ — falls', '**$Y = 1$ — stable**', '**$Y = 1$ — stable**'],
    ['column verdict', 'two stable cells — memory', 'settles at $y = 0$ — clear', 'settles at $y = 1$ — set', 'settles at $y = 1$ — the forbidden pair lives in the two-output model'],
  ] },
  { kind: 'para', text: "The fourth column is where the idealization pays its debt. Evaluated as written, the excitation at $(1,1)$ reads $Y = 1 + 0 \\cdot y = 1$, so the census settles at $y = 1$. That is the number the engine verified, and it is the number the table prints. But the wired pair does no such thing. With both inputs asserted, the cross-coupled NOR pair drives *both* outputs to 0. Complementarity — the very thing $Q$ and $Q'$ were named for — is broken. That is 6.1’s forbidden pair returning in async dress. And the danger is not the column itself but the exit. When both inputs drop together toward $(0,0)$, which gate releases first decides which memory the latch recovers into. Propagation delays settle that, not logic — a race, and 8.2’s whole subject. This is why 6.1 banned the input outright. The single-output census can print a verdict, but the two-output silicon cannot keep the promise. Flow-table stability questions are repeat marks in the GATE examination’s Digital Logic section, and the examiner’s favourite cell is this one — the column that is stable only in the model." },
  { kind: 'para', text: "Set the forbidden column aside and read what remains. The honest headline of this census is the first column. In $(S,R) = (0,0)$ the excitation degenerates to $Y = y$: the loop’s next value is its present value. That is the definition of stillness. Now pulse the set input — walk the column to $(1,0)$ for a moment. The excitation reads $Y = 1$, and the loop rises within one $\\Delta t$. Return the input to $(0,0)$ and the excitation becomes $Y = y$ again, with $y = 1$ now. The loop settles into the *other* stable cell of the same column and stays there. No clock was consulted at any point of that walk. The realization deserves to be said slowly. Chapters 6 and 7 never used the clock to hold bits. The hold path of every register in 7.1 was a wire from $Q$ back around the mux — this very loop, one level down. The clock’s job was never storage. It was scheduling: deciding *when* the loop was allowed to listen. Illustration 2 walks the pulse and watches the bit survive." },
  { kind: 'example', title: 'Illustration 2. The memory law pulse walk — set, release, and the bit survives', steps: [
    "Take the latch resting in the hold column at $(S,R) = (0,0)$ with $y = 0$. The census cell reads $Y = 0 + 1 \\cdot 0 = 0$, so $Y = y$ and the loop is still. That is a stable total state.",
    "Now pulse the set input. The column moves to $(S,R) = (1,0)$, and the excitation jumps to $Y = 1 + 1 \\cdot y = 1$ on both rows. The whole column pulls toward 1, exactly as the engine’s census records.",
    "So, after one loop delay $\\Delta t$, the secondary catches up: $y \\leftarrow Y = 1$. The cell now occupied — column $(1,0)$, row $y = 1$ — reads $Y = 1 = y$: stable. The set has landed, one $\\Delta t$ after the input moved. No clock pulse was needed.",
    "Now release the input. The environment walks the column back to $(S,R) = (0,0)$, and the excitation becomes $Y = 0 + 1 \\cdot 1 = 1$. The cell — hold column, row $y = 1$ — reads $Y = y$: stable again. The bit survived the input’s departure.",
    "Check the timing ledger: one $\\Delta t$ was spent on the write, none on the hold. The only quantity that mattered was the loop delay — a property of the gate family (1.7’s census of families), not of any schedule.",
    "Hence the memory law at async level. Pulse through $(1,0)$, return to $(0,0)$, and the loop holds $y = 1$ until someone pulses the clear column $(0,1)$. The engine pinned both halves — the pulse drives $Y = 1$, the return keeps $Y = y$.",
  ], answer: "One pulse, one return, and the excitation reads $Y = 1$ then $Y = y$: the written bit is held by feedback alone — no clock anywhere in the story." },
  { kind: 'callout', tone: 'theorem', title: 'The memory law at async level', text: "In the hold column $(S,R) = (0,0)$ the SR excitation collapses to $Y = y$ — stillness, by definition. The census’s two stable cells in that column are two different memories. Both $y = 0$ and $y = 1$ satisfy $Y = y$, so one column stores one bit with no clock and no schedule. What chapters 6 and 7 called flip-flop storage was always this column. The clocked circuits wrapped a scheduler around it, and the wrapper was so successful that the storage underneath was nearly forgotten. Fundamental mode removes the wrapper, and the storage stands alone. Hold is not something a clocked circuit does for a latch. It is what the latch is. In five-year-old words: the loop is a hallway, and a little message keeps walking around it. As long as the message comes home looking the way it left, the hallway remembers it. That remembering is storage." },

  // ============ SECTION 5 — the gated D latch at async level ============
  { kind: 'heading', text: 'The gated D latch at async level' },
  { kind: 'para', text: "6.1 met the forbidden column and cured it with steering. The gated D latch never lets the SR pair see both inputs at once. Two gates stand in front of the pair: $S = DE$ and $R = D'E$. The enable $E$ opens exactly one door, and the input $D$ decides which. So the product $S \\cdot R = DE \\cdot D'E = 0$ structurally, on every input, without a promise from anyone. Two guards stand at two doors, and their schedules never overlap. Run the steered circuit through the async machinery now. The input vector $(D, E)$ prices four columns, and the single secondary prices two rows. Section 2’s census law totals $2^2 \\times 2^1 = 8$ total states — the same bill as the bare latch, because the steering gates spent two input pins and no new loop. What the machinery wants is the excitation. It comes cheap: substitute the steering into the SR law and simplify." },
  { kind: 'derivation', title: 'From the steering gates to the gated-D excitation', statement: "Feed the steering $S = DE$, $R = D'E$ into the SR excitation $Y = S + R'y$ and simplify. The gated D latch’s fundamental-mode excitation falls out in three moves. The latch’s two regimes are visible in the algebra before any table is drawn.", steps: [
    { label: 'Substitute the steering', formula: "Y = DE + (D'E)'\\,y", explanation: "The enable gates both doors. With $E = 0$ neither door opens. With $E = 1$ exactly one of $D$ and $D'$ is presented, so the pair can never see $S = R = 1$. The forbidden column is unreachable by wiring, not by promise." },
    { label: 'Open the complement', formula: "Y = DE + (D + E')\\,y = DE + Dy + E'y", explanation: "De Morgan on $(D'E)' = D + E'$. The held bit now enters through two separate terms — one carrying the input’s level, one carrying the loop’s." },
    { label: 'Absorb the covered term', formula: "Y = DE + E'y", explanation: "The middle term $Dy$ is covered by its neighbours. Whenever $D = y = 1$, either $E = 1$ makes $DE = 1$, or $E = 0$ makes $E'y = 1$. It is the same covering argument 3.1’s map readings traded on, done here in one line." },
  ], result: "$Y = DE + yE'$ — the gated-D excitation. One term per regime: the enable selects between writing the input and holding the loop." },
  { kind: 'formula', name: 'The gated-D excitation law', latex: "Y = DE + yE'", note: "Two regimes, two terms. When $E = 1$ the law forces $Y = D$ — the write. When $E = 0$ it forces $Y = y$ — the hold. The engine verified all eight total states of this excitation. The census below prints every one, and the figure draws the split." },
  { kind: 'para', text: "Read the census the way the engine did, regime by regime. The enabled columns write. At $(D,E) = (0,1)$ the excitation reads $Y = 0$ on both rows, so the column settles at $y = 0$. At $(1,1)$ it reads $Y = 1$ on both rows and settles at $y = 1$. In both cases the loop takes the input — that is the whole meaning of “writes $D$”. The disabled columns hold. At $(D,E) = (0,0)$ and $(1,0)$ alike the excitation is $Y = y$: four stable cells in a row-pair, and the $D$ column is a don’t-care. Rows 1 and 5 of the figure read identically, and rows 2 and 6 read identically, because while $E = 0$ the input is simply not wired to anything the loop can see. Six of the eight total states are stable. The two unsettled cells are exactly the writes against the held bit — row 4, writing 0 over a held 1, and row 7, writing 1 over a held 0 — and each pulls toward the value being written. And where the SR census needed a confession, this one needs none. The steering gates spent themselves making the dangerous column unreachable, so no cell of this census is forbidden. A door left open lets the world walk in; a door shut tight lets the room keep what it had." },
  { kind: 'figure', caption: "The gated-D latch census — all eight total states of the excitation $Y = DE + yE'$. Green rows hold ($E = 0$: $Y = y$, four stable cells). Blue rows write ($E = 1$: $Y = D$ — the cell either lands on $D$ or pulls toward it). Stable $Y$ values are circled. The two unsettled rows are the writes against the held bit, each pulling toward the written value. While $E = 0$ the $D$ column is a don’t-care — rows 1 and 5 agree, rows 2 and 6 agree.", svg: dld81GatedDLatchSvg() },
  { kind: 'para', text: "Now read the excitation as a multiplexer: $Y = E \\cdot D + E' \\cdot y$. A mux is a railway switch: it picks which track the train takes. Chapter 7 opened with this exact equation. 7.1’s parallel-load law, $d = L \\cdot I + L' \\cdot Q$, wired a 2-to-1 mux ahead of every flip-flop in the register. The select line chose between the input bus and the held bit, verified row by row in the 32-row census. The clock decided when the mux’s answer would be sampled into the register. The gated-D excitation is the same mux with the sampler deleted. $E$ takes the select role, $D$ is the input bus, $y$ is the held bit, and the answer acts the moment it is computed. The law survives because the job survives — select between new data and held data — and it survives unchanged, term for term. What changed is the timing. The register bit trusted its mux only at an edge. The latch trusts its mux continuously. Everything this chapter has to say about hazards, races and oscillation lives inside that difference." },
  { kind: 'callout', tone: 'insight', title: 'The mux law, clock-free', text: "7.1 needed $d = L \\cdot I + L' \\cdot Q$ because the register’s storage was an edge-triggered flip-flop — a device that ignores its input except at one instant. So the choosing had to be finished before the instant arrived. The gated-D excitation $Y = DE + yE'$ is the same choosing. But the storage is the loop itself, and the loop never stops listening. Same equation, two levels of the timing hierarchy. Sampled at an edge, it is a register bit. Acting continuously, it is a latch bit — and acting continuously, as the next section will show, is not always survivable. In five-year-old words: a latch listens all the time; a flip-flop only listens when the bell rings." },
  { kind: 'para', text: "Level-sensitivity is the property that makes the latch two circuits in one. The census shows both faces in a single flow table. While $E = 1$ the excitation is $Y = D$ regardless of $y$. The held bit is a don’t-care, the feedback is irrelevant, and for the entire enabled interval the circuit is a combinational circuit — an input driving an output through gates. While $E = 0$ the excitation is $Y = y$. The input is a don’t-care, the loop closes on itself, and the circuit is pure memory. One async circuit, wearing a combinational hat — and the hat changes on a level, not on an edge. The consequence is honest: writing is an interval, not an event. It is less like a snapshot and more like a video: everything the data does while the gate is open gets recorded. There is no instant at which “the bit was taken” can be named. So everything $D$ does while $E = 1$ is written — including the transient glitches a combinational path can emit, the disease 8.2 will name precisely as the static hazard. That is why 6.1’s first race-around cure was pulse-width discipline. Hold $E$ open only as long as you want the door open, and drop it only after the loop has settled. The ripple counter of 7.2 was already living this way — each stage clocked off its neighbour’s output, no master tick anywhere — and its timing law was the price of that freedom, paid down the chain." },
  { kind: 'terms', items: [
    { term: 'memory column', def: "The input column of a fundamental-mode census in which every secondary row is stable. For the SR latch it is the column $(S,R) = (0,0)$: $Y = y$ holds on both rows, and the loop stores one bit with no clock. The column’s stable cells are the stored values." },
    { term: 'single-output idealization', def: "The model that collapses a cross-coupled pair to one excitation $Y$ and one secondary $y$, deliberately blind to the second output. It agrees with the wired pair wherever $SR = 0$. It parts company on the forbidden pair, where the two-output circuit breaks complementarity." },
    { term: 'transparent regime', def: "The enabled interval of a gated latch. With $E = 1$ the excitation is $Y = D$, independent of the held bit, so the output follows the input combinationally — the loop behaves as a wire for as long as the enable lasts." },
    { term: 'level-sensitive', def: "Acting for as long as an input level persists, rather than at an instant: writing is an interval, not an event. The gated D latch is level-sensitive. The edge-triggered flip-flop of 6.1 is the clocked cure for exactly this property." },
  ] },

  // ============ the bridge into section 6 — the oscillation witness ============
  { kind: 'para', text: "Every census drawn in this lesson so far has had somewhere to rest. Every column held at least one stable cell, so the loop could always stop moving. The chapter’s honest cost is the circuit that cannot. Take a single loop whose excitation is $Y = xy'$, and hold the input at $x = 1$. The excitation becomes $Y = y'$. On the row $y = 0$ it reads 1. On the row $y = 1$ it reads 0. Both rows fail the stability test $Y = y$. The engine’s census returns no circled cell anywhere in that column: no stable state exists. With nothing to rest on, the loop complements itself once per delay — $y^+ = \\lnot y$, a square wave at the gate-delay period. The figure traces it: eight loop delays, eight toggles, one full period every $2\\Delta t$. 6.1’s race-around — the level-triggered JK with $J = K = 1$ complementing once every propagation delay — was this disease with a clock wrapped around it. Section 6 strips the wrapper away and names what is left." },
  { kind: 'figure', caption: "The oscillation witness — a single loop with excitation $Y = xy'$ held at $x = 1$. No stable cell exists, so the secondary complements itself once every loop delay $\\Delta t$. The $y$ trace is a square wave of period $2\\Delta t$ — the red dots mark the eight toggle instants. The excitation $Y = y'$ is its exact complement at every instant, and after each delay the loop copies $Y$ into $y$. This is 6.1’s race-around, with the clock stripped away.", svg: dld81OscillatorSvg() },
]

// ==================== seat 81 — part-dld81-c.ts ====================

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

  { kind: 'para', text: 'The stability census has been kind to us so far. Every column of the SR latch held at least one cell where the excitation agreed with the secondary — the memory column held two. And the gated D latch settled wherever its enable sent it. But the definition we have been using makes no promise that such a cell exists. A cell of the total state is stable exactly when $Y = y$. Nothing forces a combinational circuit with feedback to compute an excitation that ever agrees with the secondary it is fed. The opening section of this lesson carried Mano’s warning in its plainest form — feedback without a clock can become unstable. A debt recorded in an opening section is always called in later on. Here is the collection notice: the smallest circuit in the chapter that refuses to settle. One input, one secondary, and the excitation $Y = xy′$.' },

  { kind: 'para', text: 'Hold the input at $x = 1$ and read the excitation. It collapses to $Y = y′$: pure inversion. The combinational half of the circuit is an inverter, and the inverter’s output is fed straight back into its own input through the loop delay. Now walk the column. On the row $y = 0$ the excitation reads $Y = 1$: the loop is commanded to rise, so one delay later the secondary is 1. On the row $y = 1$ the excitation reads $Y = 0$: the loop is commanded to fall. The two total states $(1, 0)$ and $(1, 1)$ point at each other. Each one’s excitation names the other, and neither satisfies $Y = y$. The $x = 1$ column of the census has **zero stable cells**. The machine walks $(1,0) \\to (1,1) \\to (1,0) \\to (1,1)$ for as long as power holds. One flip per gate-delay period — so a full up-and-down cycle costs two. Picture a ball bouncing: down, up, down, up, never stopping. The loop’s own delay line is the drumbeat. The output is a square wave tuned by physics alone, with no designer anywhere in the tuning.' },

  { kind: 'derivation', title: 'Why the x = 1 column has no stable cell', statement: 'The circuit $Y = xy′$ is held at $x = 1$. Show that no row of that column can satisfy the stability condition $Y = y$. Conclude that the column has no stable state at all.', steps: [
    { label: 'Substitute the held input', formula: "Y = 1 \\cdot y′ = y′", explanation: 'With $x = 1$ the product collapses: the excitation is the complement of the secondary, whatever the secondary happens to be. The loop is an inverter feeding itself.' },
    { label: 'Test the low row', formula: "y = 0 \\;\\Rightarrow\\; Y = 1", explanation: 'The total state $(1, 0)$ commands the secondary to rise after the loop delay, so the cell is unstable.' },
    { label: 'Test the high row', formula: "y = 1 \\;\\Rightarrow\\; Y = 0", explanation: 'The total state $(1, 1)$ commands the secondary to fall, so this cell is unstable too — the column fails the test on both of its rows.' },
    { label: 'Apply the stability test', formula: "Y \\ne y \\text{ on both rows}", explanation: 'The definition asks for $Y = y$. The column offers $Y = y′$ instead. No delay value repairs a contradiction — a slower loop only rings slower.' },
  ], result: 'The $x = 1$ column has zero stable cells. The total states $(1,0)$ and $(1,1)$ form a closed two-cell cycle, and the circuit oscillates at the gate-delay period. This is the instability the opening section warned about, now met in person.' },

  { kind: 'para', text: 'Notice what the oscillation does to the *analysis*, not just to the voltage. The flow-table method of this chapter works by circling the stable cells and naming them. A circled cell is a state the machine can be said to **hold**. The table’s arrows are promises about how one held state yields to the next. A column with no circled cell gives the method nothing to name. The circuit is not broken in the sense of computing a wrong output. It is broken in the sense of not being a memory at all. What it *is*, incidentally, is a timing source. The ring oscillator of engineering practice is exactly this loop — an inverter closed on itself, run in earnest to measure a fabrication line’s gate delay. The disease and the instrument are the same circuit. Only the intention differs.' },

  { kind: 'para', text: 'You have met this disease before, wearing a clock. Section 6.1 diagnosed the **race-around condition**. A level-triggered JK flip-flop with $J = K = 1$, driven by a pulse held longer than the loop’s propagation delay, toggles not once inside the pulse but repeatedly. The output races around, flip after flip, for exactly as long as the level stays up. Read that condition structurally, and it is the sentence we just proved: a feedback loop allowed to see its own consequences and act on them again, and again, because the input level is still asserted to enable it. The pure asynchronous oscillator is the race-around condition with the clock deleted. There, the toggling was an episode. It lasted as long as one over-wide pulse and died when the pulse did. Here, with the input simply held at 1, the episode never meets an edge to end it. The sea has no shore.' },

  { kind: 'example', title: 'Illustration 3. The oscillator read as the race-around’s pure form', steps: [
    'Take the two machines side by side. One is the 6.1 level-triggered JK cell with $J = K = 1$, sitting on a wide pulse. The other is the loop $Y = xy′$ with its input held at $x = 1$.',
    'So, read the JK cell’s toggle row as an excitation. The feedback returns the cell’s own state to its input gates. While the pulse is up, the gates keep computing flip — the same law $y^+ = \\lnot y$ we proved for the loop, merely wearing a clock pin.',
    'Now, time the two. The JK cell toggles only while its pulse is held: shorten that pulse below the loop’s propagation delay and the race-around dies, because the level that enables the feedback is gone before the second flip can be seen. The loop at $x = 1$ has no pulse to shorten — the level *is* the pulse, held forever.',
    'Check both censuses. The JK cell’s race-around lives inside one over-wide pulse: repeated transitions until the pulse drops, and then the cell rests. The loop’s $x = 1$ column has zero stable cells on both rows. The transitions are not an episode the column recovers from — they are the column.',
    'Hence the three cures of 6.1, reread as one sentence each. Pulse-width discipline shortens the window so the feedback never sees its own echo. The master–slave pair blinds the loop to its own output while the gates are open. Edge triggering shrinks the window to an instant, so held stops being a word the input can say. Every cure is the same move — bound the feedback window — and the clocked discipline won because it makes that bounding automatic: the clock quantizes time into slices, and between slices the loop is deaf.',
  ], answer: 'The loop $Y = xy′$ at $x = 1$ is the race-around condition with the clock deleted: $y^+ = \\lnot y$ on both rows, no stable cell in the column, a square wave at the gate-delay rhythm — curable, as 6.1 showed, only by bounding the feedback window.' },

  { kind: 'callout', tone: 'warn', title: 'A column with no stable cell is a diagnosis, not a delay problem', text: 'When a stability census finds an input column where no row satisfies $Y = y$, the honest reading is that the circuit holds no state in that column — it rings at the gate-delay period. The tempting repair is to wait longer or slow the loop down. Both are category errors. A slower loop is still an inverter chasing its tail. It oscillates at a slower period, which changes the pitch of the failure, not the fact of it. No delay value can reconcile an excitation with a secondary it is built to contradict. The repair is structural: change the excitation so that agreement becomes possible. The SR latch’s law $Y = S + R′y$ keeps the $y$ term alive precisely so the quiet column can agree with itself. The memory law and the oscillation witness are the two faces of one choice. Keep the feedback term, and the loop can hold. Feed it the complement instead, and the loop can only sing. In five-year-old words: a recording plays back what you said into it. An echo only repeats the fact that you spoke. The loop with a feedback term is a recording; the loop with a contradicted term is an echo that never stops.' },

  { kind: 'para', text: 'This is the honest cost the chapter’s title advertised, and it explains in one stroke why the digital world clocked itself. The clock is not a convenience. It is a **containment field** for exactly this failure. A synchronous designer never asks whether a level might still be asserted when the loop comes around. The edge decides when the loop is allowed to look, and between edges the loop is deaf. An asynchronous designer has no such field. The designer must instead keep the two fundamental-mode promises by discipline — and the sections ahead will show how much machinery that discipline costs: race-free state assignments, controlled path delays, hazard-free covers. What the clock hides is not nothing. It is this square wave, waiting in any loop whose excitation contradicts its secondary.' },

  // -------------------------------------------------------------------
  // SECTION 7 — CLOSE
  // -------------------------------------------------------------------

  { kind: 'heading', text: 'Close — fundamental mode is a contract' },

  { kind: 'para', text: 'Here is the right way to carry this lesson out. It is the phrase we have been leaning on all along: **fundamental mode is a contract between the designer and physics**. The designer promises two things. Only one input changes at a time. And every change is made while the circuit is stable. Physics pays back with something remarkable: the flow table *predicts* the machine. Neither promise is arbitrary. Two inputs changed simultaneously is a fiction at gate scale. The wires have different lengths and loads. So what the circuit actually receives is one change, then the other, in an order the designer never chose. 8.2’s races are that hidden order made visible, and a critical race makes the machine’s destination depend on it. And a change launched while the circuit is still settling departs from a state that has no name yet. The flow table’s arrows all begin at circled cells, so an unsettled starting point leaves the analysis with nothing to say.' },

  { kind: 'para', text: 'What did this lesson build? Here is the inventory. The asynchronous block view: a combinational circuit with memory in the feedback paths, the memory being the gates’ own propagation delays. The excitation–secondary pair — $Y$ is what the logic computes, $y$ is what the loop holds — and the one-line stability law $Y = y$ that decides every cell. The total-state census: $n$ inputs and $m$ secondaries give $2^n \\times 2^m$ cells, and our two-input, two-secondary example ran $4 \\times 4 = 16$. The SR latch as a fundamental-mode circuit, $Y = S + R′y$, with its double-stable memory column at $(S, R) = (0, 0)$, its set column settling $y = 1$, its clear column settling $y = 0$, and its $(1, 1)$ column settling $y = 1$ in the single-output idealization — the forbidden pair living on in the two-output cross-coupled model, exactly as 6.1’s census left it. The gated D latch, $Y = DE + yE′$: writing when $E = 1$, holding when $E = 0$ — the 7.1 mux law rebuilt with no clock anywhere. It is the strongest hint yet that a latch is an asynchronous circuit wearing a combinational hat. And the oscillation witness: the one census that came back empty.' },

  { kind: 'para', text: 'Three doors open from here. The chapter takes them in order.' },

  { kind: 'list', items: [
    '**8.2 — Races and the essential hazards**: what happens when the contract is broken from either side. The user breaks it by changing two inputs at once, and the two secondaries race. From $y = 00$ with both excitations reading 11, the y1-first order settles $00 \\to 10$ while the y0-first order settles $00 \\to 01$ — when the destination depends on the order, the race is critical. Physics breaks it by delivering one intended change twice: an input reaching one part of the circuit on a short path and another part on a long one, so a single intended $0 \\to 1$ comes out $0 \\to 1 \\to 0$. The cures are structural — race-free assignments that put every required transition at Hamming distance 1, and delay ordering that makes the affected path the longest.',
    '**8.3 — The analysis procedure**: the census you have been running by hand, formalized into six steps. Label every feedback loop. Write the excitation equations. Plot the transition table. Circle the stable cells. Name the states. Write the outputs. Everything in this seat was those six steps in narrative dress.',
    '**COA and beyond — asynchronous handshaking**: real subsystems talk without a shared clock. The request/acknowledge handshake is fundamental mode scaled up to protocol. The arbiter problem — two requests at once — is the contract’s simultaneity ban confronting physics at system scale. Ch.9’s synthesis flow then hands much of the hazard bookkeeping to tools, but the flow table stays yours to read.',
  ] },

  { kind: 'para', text: 'The carry-out for your own study: the flow table is this unit’s signature artifact, and its stability cells are where the marks live. Every question in this family reduces to the one-line test you now own. Circle each cell where $Y = y$. Read what its column does to every other cell in it. The machine’s story falls out of the circles. Run that cold twice this week and once next, and 8.2’s races will arrive as an old acquaintance rather than a new disease.' },

  { kind: 'callout', tone: 'exam', title: 'The GATE lens — stability cells are quick marks', text: 'A recurring pattern in the GATE exam’s Digital Logic section: a transition table is handed over, and the ask is to circle the stable cells, name the states, or count the total states — minutes of marks for one line of law. The test is always $Y = y$. Three traps recur with it. The SR latch’s $(S, R) = (0, 0)$ column circles TWO cells, $y = 0$ and $y = 1$ — a candidate who circles only one has lost the memory row. The gated D’s $E = 0$ columns circle both rows — the hold is symmetric. And a column like the oscillator’s $x = 1$ circles nothing — any option that claims a settling there is lying. Before circling anything, write the census. $n$ inputs and $m$ secondaries mean $2^n \\times 2^m$ cells — our example’s 16. So a flow table with the wrong cell count was mistranscribed before you read a single entry.' },

  // ======================================================================
  // THE QUIZ — V-DLD81, key [3, 0, 1, 4, 2]
  // ======================================================================
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A fundamental-mode circuit has excitation $Y$ and secondary $y$. When is a total-state cell stable? And why does that one condition carry the whole analysis?',
      options: [
        'The cell is stable when the input vector equals the secondary vector — matching codes are what the flow table circles.',
        'The cell is stable when the excitation is 0 — a quiet gate cannot push the loop anywhere.',
        'The cell is stable when the output $z$ tracks the input $x$ — stability is an input-to-output property.',
        'The cell is stable exactly when $Y = y$: the logic’s own computation agrees with what the loop already holds, so the next secondary equals the present one.',
        'The cell is stable when the feedback path is cut — an open loop cannot push itself anywhere.',
      ],
      answer: 3,
      explain: 'Correct — stability is a property of the loop, not of the input–output pair. The cell (input vector, secondary vector) is stable exactly when $Y = y$, because then the value the logic computes is the value the loop already holds, the delay $\\Delta t$ delivers the secondary back unchanged, and the machine has nowhere to move. Option 0 confuses the two halves of the total state: inputs and secondaries live in different worlds and need not match. In the SR memory column $(S, R) = (0, 0)$ the circuit is stable at BOTH $y = 0$ and $y = 1$ while the inputs sit at 00 — which would be impossible if stability required them to agree. Option 1 confuses calm with stability: $Y = 0$ is just an excitation value, and on the row $y = 1$ it is a command to fall — the opposite of stability. Option 2 drags the output $z$ into a question it cannot answer: outputs are read off the state, they do not define it, and a stable cell can carry either output value. Option 4 describes a combinational circuit — cutting the loop removes the memory, but the closed loop is the whole point. Stability is about what the closed loop does, not about escaping it.',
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
      explain: 'Correct — with $S = R = 0$ the law gives $Y = 0 + 1 \\cdot y = y$, so the excitation agrees with the secondary on BOTH rows. Both $y = 0$ and $y = 1$ are each stable, the column holds its bit by feedback alone, and no clock ever visits it. Option 1 mistakes the memory column for the set column: $(1, 0)$ is where the latch settles to the single stable $y = 1$, but that is a command column — its inputs are not quiet, which is the entire difference. Option 2 makes the symmetric error — the clear column $(0, 1)$ settles to $y = 0$; neither command column remembers, which is exactly why the quiet one is precious. Option 3 hands the quiet column the oscillator’s disease: ringing needs an excitation that contradicts the secondary, like $Y = y′$. The memory column is the one place the SR law cannot ring, because its $y$ term survives both inputs at zero. Option 4 offers three stable states in a column with only two rows — a census error before it is a logic error, since two rows can hold at most two stable cells.',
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
      explain: 'Correct — with $E = 1$ the law collapses: $Y = D \\cdot 1 + y \\cdot 0 = D$, so with $D = 1$ the only stable cell of the column sits at $y = 1$. The enable writes the data, and the shape is 7.1’s mux law $d = L \\cdot I + L′ \\cdot Q$ rebuilt with no clock anywhere. Option 0 describes the other half of the census: $E = 0$ gives $Y = y$ with both rows stable — the hold. The enable does not merely arm the latch; it selects the write path outright. Option 2 needs an excitation that complements the secondary, the oscillator’s $Y = xy′$ at $x = 1$. The gated D law contains no $y′$ term anywhere, so it cannot ring. Option 3 describes the SR latch’s clear column $(S, R) = (0, 1)$ settling $y = 0$ — and with $D = 0, E = 1$ the D latch does clear too, but here $D = 1$, and the latch respects its data. Option 4 describes the SR latch’s $(1, 1)$ column, where the single-output idealization settles $y = 1$ no matter what — set-dominance. The D latch’s whole contract is that the data decides, not the enable.',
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
      explain: 'Correct — at $x = 1$ the excitation collapses to $Y = y′$, so the next value obeys $y^+ = \\lnot y$. The row $y = 0$ computes $Y = 1$, and the row $y = 1$ computes $Y = 0$. Neither row satisfies $Y = y$, the column has zero stable cells, and the loop cycles $(1,0) \\to (1,1) \\to (1,0)$, one flip per gate-delay period. Options 0 and 1 ask for a settling the algebra forbids. Settling requires a row where excitation and secondary agree, and this column offers pure disagreement by construction. The SR set column settles only because its law keeps a $y$ term, so $Y = 1$ can agree with the row $y = 1$. Option 2 asks for a hold, which is the same condition again: the memory column of $Y = S + R′y$ holds precisely because its excitation reduces to $Y = y$; complementing the feedback term burns the memory down. Option 3 invokes delay, the classic category error — a slower loop rings at a slower period, it never parks. No delay value reconciles a contradiction, which is why the repair is structural (keep the feedback term) rather than temporal.',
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
      explain: 'Correct — fundamental mode is exactly those two promises: only one input changes at a time, and the change is made only when the circuit is stable. The sibling is pulse mode, which keeps the same spirit with pulses — inputs arrive as pulses, never two at once, the state changes only on a pulse, and the circuit is stable between pulses. Option 0 breaks the first promise outright: simultaneous changes are a fiction at gate scale. Wires differ in length, so the circuit receives one change then the other in an order nobody chose — that is 8.2’s race territory. Option 1 breaks the second: a change from an unsettled cell departs from a state with no name, and the flow table’s arrows all begin at stable cells. Option 3 is half true and wholly beside the point — fundamental-mode inputs are indeed levels, but the two named assumptions appear nowhere in it. The clause about responding throughout the hold is the hazard (the race-around sea), not a promise; its sibling description, gating inputs to an edge, is edge triggering, a 6.1 cure, not pulse mode. Option 4 describes opening loops — a thought experiment from the block diagram, not an operating rule. The loops stay closed the whole time, because the closed loop is what makes the circuit sequential at all.',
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
          'Take the memory law and read it structurally. With $R = 0$ the term $R′y = y$ survives, so the loop keeps its feedback term unless the reset asserts. That surviving $y$ is what makes holding possible at all.',
          'So, the quiet column $(S, R) = (0, 0)$: $Y = 0 + y = y$. The excitation agrees with the secondary on BOTH rows — $y = 0$ and $y = 1$ are each stable. Two stable cells; the bit is held by feedback alone with no clock anywhere.',
          'Now, the command columns. $(1, 0)$ gives $Y = 1 + y = 1$, so from $y = 0$ the secondary rises to the single stable $y = 1$ — set, one stable cell. $(0, 1)$ gives $Y = 0 + 0 = 0$, so from $y = 1$ the secondary falls to the stable $y = 0$ — clear, one stable cell.',
          'Check the forbidden-looking column $(1, 1)$: $Y = 1 + 0 = 1$. The single-output idealization settles $y = 1$, one stable cell. The honest fight between the two outputs lives in the two-output cross-coupled model, exactly where 6.1’s census left it.',
          'Hence the census card. Four columns over two rows — $4 \\times 2 = 8$ total states — with two stable cells in $(0,0)$ and one in each of $(1,0)$, $(0,1)$ and $(1,1)$. Five stable cells; and the only column that remembers is the one carrying no command.',
        ],
        answer: 'The $(0,0)$ column holds two stable states ($y = 0$ and $y = 1$ — the memory column); $(1,0)$ settles $y = 1$; $(0,1)$ settles $y = 0$; $(1,1)$ settles $y = 1$ in the single-output idealization — 8 total states, 5 stable cells.',
      },
      {
        q: 'The gated D latch runs at async level with $Y = DE + yE′$. Census all 8 total states: which cells are stable, and what does each input pair do to the loop?',
        solution: [
          'Take the census arithmetic first: 2 inputs ($D, E$) and 1 secondary ($y$) give $2^2 \\times 2^1 = 4 \\times 2 = 8$ total states — the pinned 8-row census.',
          'So, the hold half, $E = 0$: $Y = 0 + y = y$. Both rows are stable in column $(D, E) = (0, 0)$, and both in $(1, 0)$. The data bit is ignored — four stable cells in all, the loop keeping its bit.',
          'Now, the write half, $E = 1$: $Y = D + 0 = D$. Column $(0, 1)$ has its single stable cell at $y = 0$, and column $(1, 1)$ at $y = 1$. The data is copied in — 7.1’s mux law $d = L \\cdot I + L′ \\cdot Q$ with the clock deleted.',
          'Check the stable tally. 4 from the hold columns plus 1 plus 1 from the write columns = 6 stable cells of 8. Every column owns at least one, so no column can ring.',
          'Hence the card. $E = 0$ holds (both rows stable), $E = 1$ writes $D$ (the column settles at $y = D$). A level-sensitive latch is an async circuit wearing a combinational hat, and its census never comes back empty.',
        ],
        answer: '8 total states; stable cells: $(0,0)$ and $(1,0)$ hold on both rows (4 cells), $(0,1)$ settles $y = 0$, $(1,1)$ settles $y = 1$ — 6 stable cells of 8, no oscillation column.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'One designer drives a fundamental-mode circuit from a debounced push-button. Once pressed, the button stays closed for a long time — many gate-delay periods. Another designer drives the circuit from a pulse source emitting short pulses, never two overlapping. Classify each input family. State what the circuit does between the source’s events. Name the discipline each design must obey.',
        figures: [{ caption: 'The level/pulse contrast strip. Above: one level input held across many gate-delay periods — a sea the circuit may keep responding to. Below: two short non-overlapping pulses, with the state stepping exactly at the pulse edges and resting between them.', svg: dld81PulseModeSvg() }],
        solution: [
          'Take the push-button first. Pressed for many gate-delay periods, it presents a LEVEL. The input value is asserted and held, and a level-sensitive circuit may respond throughout the hold, not just at its start.',
          'So, the button circuit must live under the fundamental-mode contract. One input change at a time — press, later release — each made only when the circuit has settled. And the held level must never reach a loop like $Y = xy′$, which rings for exactly as long as the level stays up.',
          'Now, the pulse source. It presents PULSES. Inputs arrive as pulses, never two simultaneous. The state changes only on a pulse. The circuit is stable between pulses — the pulse-mode census, item by item.',
          'Check the strip. The top trace holds its level across the whole span: one rising edge and one long plateau. The lower traces show two short non-overlapping pulses, with the state stepping exactly at the two pulse edges and resting everywhere else.',
          'Hence the classification. The button is a level input under fundamental mode’s two promises. The pulse source is a pulse-mode input under its narrower one. The level/pulse pair — two contracts for two input families.',
        ],
        answer: 'The button is a level input — fundamental mode applies (one change at a time, changes only from stability); the source is a pulse-mode input — never two pulses at once, state changes only on a pulse, stable between pulses.',
      },
      {
        q: 'A 2-input, 2-secondary machine has loop excitations $Y_1 = x_1 + y_1$ (an SR latch with $S = x_1$, $R = 0$ driving loop 1) and $Y_0 = x_1′x_0 + x_1y_0$ (a gated D latch with $E = x_1′$, $D = x_0$ driving loop 0). Build the total-state census. Mark every stable cell. Say whether any column can ring.',
        figures: [{ caption: 'The total-state grid: 4 input columns ($x_1x_0 = 00, 01, 10, 11$) against 4 secondary rows ($y_1y_0$) — 16 cells, each printing the excitation $Y_1Y_0$ it computes. The 8 cells where $Y = y$ are circled, two per column, so no column is without a stable cell.', svg: dld81TotalStateSvg() }],
        solution: [
          'Take the census arithmetic first: $n = 2$ inputs and $m = 2$ secondaries give $2^2 \\times 2^2 = 4 \\times 4 = 16$ total states — the pinned example’s grid.',
          'So, loop 1: $Y_1 = x_1 + y_1$. With $x_1 = 0$ it reads $Y_1 = y_1$, so both values of $y_1$ can be stable (hold). With $x_1 = 1$ it forces $Y_1 = 1$, so only $y_1 = 1$ can be stable (set-dominant).',
          'Now, loop 0: $Y_0 = x_1′x_0 + x_1y_0$. With $x_1 = 0$ the enable $E = x_1′$ is high, so it reads $Y_0 = x_0$ (write the data). With $x_1 = 1$ the enable is low, and it reads $Y_0 = y_0$ (hold, the data gated out).',
          'Check the grid column by column. $(x_1x_0) = 00$ is stable at $y = 00$ and $10$; $01$ is stable at $y = 01$ and $11$; $10$ and $11$ are each stable at $y = 10$ and $11$. The two data columns differ, the two hold columns agree — exactly as the gated latch demands.',
          'Hence the census: 16 cells with 8 stable — exactly two per column. Every column owns a stable cell, so no column can ring. The machine is a set-hold pair and a gated memory sharing two wires.',
        ],
        answer: '16 total states, 8 stable cells: column 00 at rows 00 and 10; column 01 at rows 01 and 11; columns 10 and 11 each at rows 10 and 11 — two stable cells per column, so there is no oscillation anywhere in the machine.',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'Prove that the loop $Y = xy′$ admits no stable state when $x = 1$, state the rhythm of the resulting motion, and explain why each of 6.1’s three cures would have prevented it.',
        solution: [
          'Take the held input $x = 1$: the excitation collapses to $Y = y′$, so the next secondary value obeys $y^+ = \\lnot y$ — the loop is an inverter chasing its own tail.',
          'So, test both rows of the column. At $y = 0$, $Y = 1$ — unstable; the secondary must rise. At $y = 1$, $Y = 0$ — unstable; it must fall. The stability test $Y = y$ fails on every row the column has.',
          'Now, the motion. The total states $(1, 0)$ and $(1, 1)$ form a closed two-cell cycle. The machine walks $(1,0) \\to (1,1) \\to (1,0)$ forever, one flip per gate-delay period. A full up-and-down cycle costs two flips.',
          'Check the contrast that makes the disease structural. The memory column of the SR latch keeps a $y$ term — $Y = S + R′y$ with $S = R = 0$ gives $Y = y$ — so agreement is possible. The oscillator’s excitation contradicts the secondary by construction, so no delay, however long, can park it. A slower loop only rings slower.',
          'Hence the 6.1 reading: this is the race-around condition in pure form. The JK cell with $J = K = 1$ on a pulse held wider than the loop delay toggles repeatedly inside one pulse. Delete the clock and hold the level, and the episode becomes the machine. Pulse-width discipline shortens the window. The master–slave pair blinds the loop to its own echo. Edge triggering shrinks the window to an instant. Every cure bounds the feedback — which is exactly what the pure async setting refuses to do for you.',
        ],
        answer: 'No row of the $x = 1$ column satisfies $Y = y$; the loop cycles $(1,0) \\to (1,1) \\to (1,0)$, one flip per gate-delay period — the race-around condition with the clock deleted, curable only by bounding the feedback window, as 6.1’s three cures each do.',
      },
      {
        q: 'A machine with 2 inputs and 2 secondaries — 16 total states — is operated by a user who changes both inputs at once, on a cell that has not settled. Which fundamental-mode promises are broken? What can the flow table no longer promise? What do 8.2’s witnesses say physics does instead? And what does the pulse-mode alternative promise?',
        figures: [{ caption: 'The pulse-mode promise, drawn: two short non-overlapping pulses — never two at once — with the state stepping only at the pulse edges and stable in between. This is the shape the broken contract would need to adopt.', svg: dld81PulseModeSvg() }],
        solution: [
          'Take the two promises one by one. Fundamental mode assumes (1) only one input changes at a time and (2) the change is made only when the circuit is stable. The user broke both at once: two simultaneous changes, launched from an unsettled cell.',
          'So, name the void. The flow table’s predictions are all walks from stable cells through single-input changes. With neither assumption, there is no departure state with a name, and no single next column to read. The analysis is not merely wrong — it is undefined.',
          'Now, what physics does instead — 8.2’s race witness. From $y = 00$ with both excitations reading 11, the y1-first order settles $00 \\to 10$ while the y0-first order settles $00 \\to 01$ — when the destination depends on the order (the critical race), the machine’s final state is a wire-length accident, not a design decision.',
          'Check the second witness — the essential hazard. Even ONE input change can be read twice when the paths differ in length. The intended single move $0 \\to 1$ comes out $0 \\to 1 \\to 0$, because the old input view arrives late on the long path. The cure there is delay ordering, making the affected path the longest — not more logic.',
          'Hence the repair menu. Keep fundamental mode and honor the contract — one input at a time, from stability — enforced with 8.2’s race-free assignments (every required transition at Hamming distance 1) and 8.3’s procedure. Or move the inputs to pulse mode — never two pulses at once, state changes only on a pulse, stable between pulses, the strip below. And at system scale, COA’s request/acknowledge handshakes are this same contract worn as a protocol.',
        ],
        answer: 'Both promises are broken — simultaneous changes from an unsettled cell void the flow table; physics answers with races (order-dependent destinations: $00 \\to 10$ versus $00 \\to 01$) and essential hazards (one change read twice: $0 \\to 1 \\to 0$). The repairs: the fundamental-mode contract, race-free assignments, delay ordering — or the pulse-mode promise: never two pulses at once, stable between pulses.',
      },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 8.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson81: Lesson = {
  id: 'dld-designing-without-the-clock',
  number: '8.1',
  title: 'Designing Without the Clock',
  concepts: ['the async block diagram: memory as time-delay devices in the feedback paths', 'the excitation-variable view: Y the excitation, y the secondary, stability iff Y = y', 'the total-state census: 2^n inputs x 2^m secondaries', 'the fundamental-mode contract: one input change at a time, only on a stable circuit', 'the SR latch as a fundamental-mode circuit: the memory column', 'the gated D latch at async level: Y = DE + yE′', 'the oscillation witness: a column with no stable state'],
  objectives: ['state the async block diagram in plain words: a combinational circuit with feedback', 'label the feedback paths and test stability cell by cell', 'count total states with the 2^n x 2^m census', 'recite the two fundamental-mode promises and the pulse-mode contrast', 'walk the SR-latch census column by column and name the memory column', 'prove the oscillation witness and connect it to 6.1’s race-around'],
  prerequisites: ['dld-flip-flops-triggering', 'dld-binary-codes-and-storage-registers', 'dld-boolean-algebra-axioms'],
  sources: ['cs-dld-mano-ch6', 'cs-dld-async-census'],
  blocks: [...blocks81a, ...blocks81b, ...blocks81c],
}
