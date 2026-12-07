// seat 6.R part C (sections 5-6): the doorstep; the close.
import type { Block } from '../../../src/data/library/types'

export function dld6RPipelineSvg(): string {
  const steps: Array<[string, string]> = [
    ['1 · Specification', 'the word statement of the machine'],
    ['2 · State diagram', 'states and labelled transitions'],
    ['3 · State table', 'present · next · output rows'],
    ['4 · Excitation table', 'the characteristic table, read backwards'],
    ['5 · K-maps', 'unused states enter as X'],
    ['6 · Logic diagram', 'draw gates and flip-flops'],
  ]
  const bx = 50
  const bw = 250
  const bh = 54
  const gap = 38
  let body = ''
  steps.forEach((step, i) => {
    const y = 44 + i * (bh + gap)
    body += `  <rect x="${bx}" y="${y}" width="${bw}" height="${bh}" rx="8" fill="#2563eb" fill-opacity="0.1" stroke="#2563eb" stroke-width="1.5"/>\n`
    body += `  <text x="${bx + bw / 2}" y="${y + 21}" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-opacity="0.9">${step[0]}</text>\n`
    body += `  <text x="${bx + bw / 2}" y="${y + 40}" text-anchor="middle" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-opacity="0.9">${step[1]}</text>\n`
    if (i < steps.length - 1) {
      body += `  <line x1="175" y1="${y + bh + 4}" x2="175" y2="${y + bh + gap - 6}" stroke="#1e293b" stroke-width="1.5" marker-end="url(#dld6rpa)"/>\n`
    }
  })
  return `<svg viewBox="0 0 580 622" role="img" aria-label="Flow diagram of the counter-design pipeline: specification, state diagram, state table, excitation table, K-maps, logic diagram, then an audit arrow from the drawn circuit to the unused-state analysis, with a dashed return to the maps if a closed invalid loop is found." font-family="ui-sans-serif, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg">
<defs>
  <marker id="dld6rpa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#1e293b"/></marker>
  <marker id="dld6rpb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#d97706"/></marker>
</defs>
  <text x="290" y="20" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">The design pipeline — the 6.4 procedure with its audit loop</text>
${body}  <line x1="300" y1="511" x2="366" y2="511" stroke="#1e293b" stroke-width="1.5" marker-end="url(#dld6rpa)"/>
  <text x="333" y="503" text-anchor="middle" font-size="11" fill="#64748b">audit</text>
  <rect x="370" y="476" width="180" height="70" rx="8" fill="#d97706" fill-opacity="0.1" stroke="#d97706" stroke-width="1.5"/>
  <text x="460" y="502" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-opacity="0.9">Analyze unused states</text>
  <text x="460" y="522" text-anchor="middle" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-opacity="0.9">hunt closed invalid loops</text>
  <path d="M 460 476 L 460 439 L 306 439" fill="none" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#dld6rpb)"/>
  <text x="383" y="428" text-anchor="middle" font-size="11" fill="#d97706">if lockout — re-cover</text>
  <text x="460" y="586" text-anchor="middle" font-size="12" font-weight="600" fill="#059669">010→001 · 101→111</text>
  <text x="460" y="604" text-anchor="middle" font-size="11" fill="#64748b">both re-enter in one pulse</text>
</svg>`
}

export function dld6RScheduleSvg(): string {
  const colX = (d: number): number => 249 + (d - 1) * 57
  const tracks: Array<{ label: string; y: number; days: number[]; color: string }> = [
    { label: '8-route conversion census', y: 118, days: [1, 3, 7], color: '#d97706' },
    { label: 'pricing table (15/10/13)', y: 146, days: [1, 3, 7], color: '#d97706' },
    { label: 'double-1 detector table', y: 206, days: [7], color: '#059669' },
    { label: 'reflected-Gray cycle', y: 234, days: [7], color: '#059669' },
  ]
  let grid = ''
  for (let d = 1; d <= 7; d++) {
    grid += `  <line x1="${colX(d)}" y1="106" x2="${colX(d)}" y2="246" stroke="#64748b" stroke-width="1" stroke-opacity="0.25"/>\n`
    grid += `  <text x="${colX(d)}" y="100" text-anchor="middle" font-size="12" fill="#1e293b">day ${d}</text>\n`
  }
  let lanes = ''
  tracks.forEach((t) => {
    lanes += `  <line x1="${colX(1)}" y1="${t.y}" x2="${colX(7)}" y2="${t.y}" stroke="#64748b" stroke-width="1.2" stroke-opacity="0.5"/>\n`
    lanes += `  <text x="192" y="${t.y + 4}" text-anchor="end" font-size="12" fill="#1e293b">${t.label}</text>\n`
    t.days.forEach((d) => {
      lanes += `  <circle cx="${colX(d)}" cy="${t.y}" r="7" fill="${t.color}" fill-opacity="0.18" stroke="${t.color}" stroke-width="1.8"/>\n`
    })
  })
  return `<svg viewBox="0 0 640 310" role="img" aria-label="Retention schedule card over seven days: the conversion census and the pricing table are drilled on days one, three and seven; the double-1 detector table and the reflected-Gray cycle get one cold test on day seven." font-family="ui-sans-serif, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">The week after Unit 6 — the retention schedule card</text>
  <text x="320" y="40" text-anchor="middle" font-size="11" fill="#64748b">forgettables drilled on days 1 · 3 · 7 — keepers tested cold once on day 7</text>
  <rect x="12" y="56" width="616" height="196" rx="10" fill="none" stroke="#64748b" stroke-width="1" stroke-opacity="0.35"/>
  <text x="220" y="78" text-anchor="start" font-size="12" font-weight="600" fill="#d97706">forgettables — drill on days 1 · 3 · 7</text>
${grid}  <text x="220" y="182" text-anchor="start" font-size="12" font-weight="600" fill="#059669">keepers — one cold test on day 7</text>
${lanes}  <circle cx="206" cy="268" r="5" fill="#d97706" fill-opacity="0.18" stroke="#d97706" stroke-width="1.8"/>
  <text x="218" y="272" text-anchor="start" font-size="11" fill="#1e293b">drill — re-derive two routes and one pricing row, from scratch</text>
  <circle cx="206" cy="288" r="5" fill="#059669" fill-opacity="0.18" stroke="#059669" stroke-width="1.8"/>
  <text x="218" y="292" text-anchor="start" font-size="11" fill="#1e293b">cold test — quiz yourself from memory once, at the week mark</text>
</svg>`
}

export const blocks6Rc: Block[] = [
  { kind: 'heading', text: "The doorstep: what you now own, and where it goes" },
  {
    kind: 'para',
    text: "When Unit 6 opened, every machine in this book was a snapshot. A combinational circuit — a stack of minterms from 2.3, a map reading from 3.1, a full adder from 4.2, the ROM and PLA of 5.4 — computed a truth about the inputs now present and forgot it the moment they changed. Unit 6 gave those machines a past. The cross-coupled latch's fixed point, disciplined by a clock, became the flip-flop; four characteristic equations became its working alphabet — $Q(t+1) = S + R'Q$ on the 6/6 legal rows, $Q(t+1) = JQ' + K'Q$ on all 8/8, $Q(t+1) = D$ and $Q(t+1) = T \\oplus Q$ on 4/4 each; and the 8-route conversion census made the four alphabets interchangeable. The race-around witness and its two cures settled when the outputs may be believed. Analysis, reduction, assignment, and counter design settled how to build with what may be believed.",
  },
  {
    kind: 'para',
    text: "Chapter 7 does not introduce a new atom; it scales the one you own. A shift register is a row of D flip-flops sharing one clock, each $Q$ feeding the next $D$ — the D law $Q(t+1) = D$ is the entire wiring argument, repeated $n$ times over. A counter is the T law $TA_k = A_{k-1}\\cdots A_0$ given hardware form, in two wirings with one honest trade. The ripple wiring clocks bit $k$ from bit $k-1$'s edge, so the toggle condition holds by construction — but the delay accumulates down the chain, the asynchronous grandchild of the race-around lesson. The synchronous wiring drives every clock from one line and buys the products explicitly: the canonical set $TA_0 = 1$, $TA_1 = A_0$, $TA_2 = A_1A_0$, $TA_3 = A_2A_1A_0$, verified on 16/16 transitions, is precisely the gate bill the synchronous design pays for simultaneity. And the memory unit — the register family drawn to its conclusion — is a bank of flip-flops behind an address decoder: 1.6's storage-register idea and Chapter 5's decoder craft meeting on one chip. None of this is new knowledge; it is your knowledge, wired $n$ deep.",
  },
  {
    kind: 'para',
    text: "The handoff upward has two addresses. Computer Organization and Architecture will re-see this machine at register-transfer level — registers as named state, operations as guarded transfers — and what Unit 6 called a state equation arrives there in working clothes: $A(t+1) = xB$ reads as load A with the AND of x and B on the next clock, and $y = xB$ is a combinational function of register contents. The controller/datapath split you will meet there is the Mealy/Moore distinction scaled up, and its synchronization discipline is the one-clock-later honesty of the Moore re-encode — $0,0,0,1,0,0,1$ against the Mealy's $0,0,1,0,0,1,1$ — generalized into a rule about when a transfer may be observed. Theory of Computation, later still, asks the question no circuit in this book can answer: what can no such machine do at all? Every machine we built has a fixed state budget — $k$ flip-flops buy at most $2^k$ states — and the detector family already shows the strain: the run-of-1s job needed 3 Moore states because a run of length at least 2 must be counted to 2, and a detector for runs of length at least $n$ needs $n$ states; no fixed budget matches an unbounded count. That pigeonhole seed is where Theory of Computation will grow the pumping argument. What you carry across the doorstep is not the answer — it is that you now own enough machine to ask the question precisely.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: "The honest position statement",
    text: "The claim is not that you have memorized Chapter 6. The claim is narrower and checkable: before this unit you could not do the things below, and now, with a blank page and a clock, you can. Anything on the list that wobbles is not a verdict on you; it is a pointer into the week's schedule at the close of this lesson.",
  },
  {
    kind: 'list',
    items: [
      "Take a word specification to a working logic diagram end-to-end — specification, state diagram, state table, excitation table, maps, gates — with the audit loop closed: the reflected-Gray counter self-corrects from both unused states, $010 \\to 001$ and $101 \\to 111$, in one pulse each.",
      "Analyze a clocked circuit backwards to its state equations, table, and diagram — the double-1 detector $D_A = xB$, $D_B = x$, $y = xB$ on 8/8 rows, with $y$ firing exactly on the second and later pulses of every run of 1s.",
      "Convert any flip-flop type into any other — the 8-route census, where every route is one of two moves: gate the SR skeleton by $Q$, or feed the XOR into D.",
      "Reduce a state table by equivalence until the partition is stable — the $6 \\to 4$ reduction that actually returns a flip-flop, 3 → 2 — and price the assignments before drawing: 15/10/13, because the coding IS logic.",
      "Choose the honest flip-flop for the job and state its price: on the same six-state cycle the JK don't-cares buy a 10-literal set with zero external inverters, while the D route matches the behavior at 13 literals.",
      "Read one don't-care as three jobs — the map entries of 3.4, the unused codes of 6.3, the unused states of 6.4: the same X, first a convenience, then a coding choice, then a lockout decision.",
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: "The GATE radar",
    text: "Flip-flop conversions, state reduction and assignment, and synchronous counter design are repeat marks in the GATE exam's Digital Logic section — this unit's census results live on that radar. Note the honest split: the conversion census and the pricing table are exactly the two reference facts scheduled for drilling below, while the detector and the Gray cycle are the two structures scheduled for keeping. The examination tests both kinds of knowing, and so does this lesson's close.",
  },
  { kind: 'heading', text: "The close: the self-test key and the week ahead" },
  {
    kind: 'para',
    text: "If you worked the self-test ladder cold, score it here — one pinned answer per rung: five rungs of recall, three of combination, two of synthesis. The key is not a grade. A missed rung is a pointer: it names the seat to re-read and the drill to schedule, which is exactly what the card below is for. And the ladder was built honestly — every answer is one of the unit's engine-verified pins, so a wrong answer never means opinion differs; it means re-derive this one.",
  },
  {
    kind: 'table',
    caption: "The Unit 6 self-test key — ten rungs, one pinned answer each.",
    head: ["Rung", "The pinned answer"],
    rows: [
      ["L1 · RS law", "$Q(t+1) = S + R'Q$, honest on the 6/6 rows with $SR = 0$; exactly 2 of the 8 rows have $S = R = 1$ and stay indeterminate"],
      ["L1 · JK law", "$Q(t+1) = JQ' + K'Q$ on 8/8 rows — the refinement gates $S = JQ'$, $R = KQ$ inside the SR skeleton and removes the illegal pair"],
      ["L1 · D and T", "$Q(t+1) = D$ (never consulting the present state) and $Q(t+1) = T \\oplus Q$, each on 4/4 rows"],
      ["L1 · excitation rows", "read the characteristic table backwards: $0 \\to 1$ needs $J = 1$ with $K = X$; $1 \\to 0$ needs $K = 1$ with $J = X$; $0 \\to 0$ needs $J = 0$; $1 \\to 1$ needs $K = 0$"],
      ["L1 · orbit formula", "$\\frac{N!}{(N-S)!\\,2^m\\,m!}$ with $N = 2^m$ codes: 3 assignments for 4 states in 2 flip-flops, 140 for 5 in 3, 420 for 6, 840 for 7"],
      ["L2 · conversions as one idea", "two moves cover all 8/8 routes — gate by $Q$ ($S = TQ'$, $R = TQ$ makes T; $S = JQ'$, $R = KQ$ makes JK) or feed the XOR ($D = T \\oplus Q$ makes T; $D = JQ' + K'Q$ makes JK)"],
      ["L2 · pricing as one lesson", "the coding IS logic: swapping $p_3 = 11$, $p_5 = 10$ drops $D_B$ to the single literal $A'$ and wins at 10 literals against 15 and 13 — same machine, same behavior"],
      ["L2 · the Mealy/Moore shift", "the honest Moore re-encode (3 states, $y = AB$ on $S_2$) fires the same pattern one clock later: $0,0,0,1,0,0,1$ against the Mealy's $0,0,1,0,0,1,1$"],
      ["L3 · end-to-end design", "the 6.4 procedure with its audit loop: the T law $TA_k = A_{k-1}\\cdots A_0$ verified 16/16; the Gray flagship's six JK equations at 10 literals, zero external inverters, self-correcting $010 \\to 001$ and $101 \\to 111$ in one pulse each"],
      ["L3 · the reduction that pays", "partition refinement stabilizes at $\\{p_0\\}\\{p_1,p_2\\}\\{p_3,p_4\\}\\{p_5\\}$: $6 \\to 4$ states, 3 → 2 flip-flops — the flip-flop is actually saved, and all 256 length-8 input sequences agree"],
    ],
  },
  {
    kind: 'para',
    text: "Knowledge you do not schedule is knowledge you are planning to lose, and the unit's material splits honestly into two kinds — the split, not preference, sets the schedule. The 8-route conversion census and the 15/10/13 pricing table are reference craft: fixed results, look-up-able, re-derivable in minutes from two moves, and cheap to lose precisely because they are cheap to rebuild. They are the forgettables, and they are drilled — re-derive two conversion routes and one pricing row at day 1, again at day 3, once more at day 7. The double-1 detector table and the reflected-Gray cycle are structural thinking: they carry the unit's real gains — a state equation is a register transfer, and a don't-care is a lockout decision. They are the keepers, and keepers are not drilled; they are tested cold, once, at day 7. The drill would contaminate the test — rehearsing a memory is not the same as having it.",
  },
  {
    kind: 'figure',
    caption: "The week's schedule card for Unit 6: the two forgettables — the 8-route conversion census and the 15/10/13 pricing table — drilled at the day-1, day-3 and day-7 marks; the two keepers — the double-1 detector table and the reflected-Gray cycle — cold-tested once, at day 7.",
    svg: dld6RScheduleSvg(),
  },
  {
    kind: 'para',
    text: "Five seats, one idea. A latch held a bit by argument; a clock disciplined the argument into a flip-flop; equations turned the flip-flop into machines you can analyze backwards, reduce, re-code, re-price, and design forwards to the gate level — with the honesty to audit your own don't-cares for lockout before calling the drawing done. That is the machine Computer Organization and Architecture will drive at register-transfer level, and the machine Theory of Computation will test at its limit. The door to Chapter 7 stands open; on the other side, the register family is your flip-flop wired $n$ deep and waiting.",
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "Which pairing of a Unit 6 seat with its engine-verified flagship is the correct one?",
        options: [
          "6.1 — the 15/10/13 assignment pricing table",
          "6.2 — the 16/16 binary T-counter law",
          "6.4 — the master-slave timeline",
          "6.R — the double-1 detector",
          "6.3 — the 6→4 state reduction that actually saves a flip-flop",
        ],
        answer: 4,
        explain: "The reduction is seat 6.3's verdict: partition refinement stabilizes at the four classes $\\{p_0\\}\\{p_1,p_2\\}\\{p_3,p_4\\}\\{p_5\\}$, the 6-state table collapses to 4 states, and because 4 states fit in $2^2 = 4$ codes, the flip-flop count really drops from 3 to 2. The pricing table also belongs to 6.3, not 6.1 — that seat owns the latches, the four characteristic equations, and the race-around cures. The 16/16 T law belongs to 6.4, the counter-design seat, not 6.2. The master-slave timeline ($000 \\to 110 \\to 110 \\to 011 \\to 011$) is 6.1's race-around cure, not 6.4's. And the double-1 detector ($D_A = xB$, $D_B = x$, $y = xB$) is 6.2's analysis flagship — the review seat owns no flagship of its own, only the census of all five.",
      },
      {
        q: "Which characteristic equation belongs to the RS flip-flop, and on which rows is it honest?",
        options: [
          "$Q(t+1) = JQ' + K'Q$ — honest on all 8/8 rows",
          "$Q(t+1) = T \\oplus Q$ — honest on 4/4 rows",
          "$Q(t+1) = S + R'Q$ — honest on the 6/6 legal rows, with $SR = 0$",
          "$Q(t+1) = D$ — honest on 4/4 rows",
          "$Q(t+1) = R + S'Q$ — honest on the 6/6 legal rows",
        ],
        answer: 2,
        explain: "The RS skeleton is set-dominant: with $S = 1$ the $S$ term drives the bit to 1; with $R = 1$ the hold term $R'Q$ collapses and the bit clears; with $S = R = 0$ the bit holds — so $Q(t+1) = S + R'Q$, honest on the 6/6 legal rows, since exactly 2 of the 8 rows have $S = R = 1$ and are excluded as indeterminate. The first option is the JK refinement — the gating $S = JQ'$, $R = KQ$ is precisely what removes the illegal pair, which is why JK is honest on 8/8. $T \\oplus Q$ is the T law, and $D$ the D law, which never consults the present state. The last option swaps the roles of S and R: on the set row $S = 1$, $R = 0$ it would predict $Q(t+1) = 0 + 0 \\cdot Q = 0$ — a latch that clears when told to set.",
      },
      {
        q: "A circuit with 5 states is to be coded in 3 flip-flops. What does the orbit formula $\\frac{N!}{(N-S)!\\,2^m\\,m!}$ count for it, with $N = 2^m$ the number of available codes?",
        options: [
          "140",
          "3",
          "420",
          "840",
          "120",
        ],
        answer: 0,
        explain: "With $m = 3$ flip-flops there are $N = 2^3 = 8$ codes for $S = 5$ states, so $\\frac{8!}{(8-5)! \\cdot 2^3 \\cdot 3!} = \\frac{40320}{6 \\cdot 8 \\cdot 6} = 140$ distinct assignments — the classic count. The 3 is what the same formula gives for 4 states in 2 flip-flops ($\\frac{24}{4 \\cdot 2} = 3$); 420 and 840 are the 6-state and 7-state counts in 3 flip-flops; and 120 is $5!$ — the answer you get by forgetting that the 8 codes, not the 5 states, are what get assigned, and that the $2^m m!$ division removes the flip-flop relabelings.",
      },
      {
        q: "A 4-bit binary counter is built from T flip-flops. Which expression drives bit 2, the third bit, so that it toggles exactly when it should?",
        options: [
          "$TA_2 = 1$",
          "$TA_2 = A_1A_0$",
          "$TA_2 = A_0$",
          "$TA_2 = A_2A_1A_0$",
          "$TA_2 = Q_2'$",
        ],
        answer: 1,
        explain: "The 16/16 census says bit $k$ toggles exactly when every lower bit is 1 — the law $TA_k = A_{k-1}\\cdots A_0$ — so bit 2 waits for bits 1 and 0: $TA_2 = A_1A_0$. $TA_2 = 1$ is bit 0's law, which toggles on every pulse; $TA_2 = A_0$ is bit 1's law, which toggles every second pulse; $TA_2 = A_2A_1A_0$ is bit 3's law, which waits for all three lower bits; and $Q_2'$ is $J_0$ of the reflected-Gray machine — a different counter entirely, where the lowest pair is $J_0 = Q_2'$, $K_0 = Q_2Q_1$, not a T law at all.",
      },
      {
        q: "Chapter 7 picks up exactly where this unit ends. What does it do with the flip-flop you now own?",
        options: [
          "Retires it — larger combinational blocks make state-holding gates obsolete",
          "Proves it equivalent to a ROM, so memory chips replace it",
          "Hides it inside the ALU — arithmetic only, never memory",
          "Scales it into the register family — shift registers, ripple versus synchronous counters, the memory unit — and hands the machine to Computer Organization at register-transfer level",
          "Replaces it with a software timing loop on the host processor",
        ],
        answer: 3,
        explain: "Chapter 7's move is scale, not substitution: it banks the flip-flop into the register family — a shift register is a chain of D flip-flops, each $Q$ feeding the next $D$, the D law wired $n$ deep; counters come in both wirings, ripple (bit $k-1$'s edge clocks bit $k$, the toggle condition holding by construction) and synchronous (the $A_{k-1}\\cdots A_0$ products drive the T inputs on one clock); and the memory unit is the family drawn to its conclusion. The machine is then handed to Computer Organization and Architecture at register-transfer level. The first option is backwards — combinational blocks have no past, which is exactly why Unit 6 existed. A ROM (5.4's logic-as-memory idea) holds a fixed truth table written at manufacture, while a register is rewritten by the circuit at run time — the second option confuses the two. The third undersells: registers are the substrate of the whole datapath, not an ALU-internal detail. And a software loop cannot substitute for hardware state at clock speed — the last option confuses the machine with its simulator.",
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
            q: "From memory, write the four characteristic equations of the clocked flip-flops, then verify the JK law by hand on the row $J = 1$, $K = 1$, $Q = 0$.",
            solution: [
              "Take: the four laws — RS: $Q(t+1) = S + R'Q$, honest on the 6/6 rows with $SR = 0$; JK: $Q(t+1) = JQ' + K'Q$ on 8/8; D: $Q(t+1) = D$ on 4/4; T: $Q(t+1) = T \\oplus Q$ on 4/4.",
              "So, substitute the row: $JQ' + K'Q = 1 \\cdot 1 + 0 \\cdot 0 = 1$ — the law predicts $Q(t+1) = 1$, the complement of the present bit.",
              "Now, read the same row as a toggle: with $J = K = 1$ the JK pair behaves as $T = 1$, and $T \\oplus Q = 1 \\oplus 0 = 1$ — both readings agree.",
              "Check: the equation is a per-pulse promise. The level-JK race-around witness — $J = K = 1$ with the clock held high — produced $1,0,1,0,1$ across 1…5 propagation deltas, which is why the two cures exist (master–slave and the edge trigger): one pulse, one evaluation.",
              "Hence: on this row the flip-flop toggles to 1; the refinement gates $S = JQ'$, $R = KQ$ are what let the JK skeleton carry this row at all, by making the illegal pair unreachable.",
            ],
            answer: "$Q(t+1) = 1$ on the row $(J,K,Q) = (1,1,0)$ — the flip-flop toggles.",
          },
          {
            q: "Derive two routes of the 8-route conversion census from the SR skeleton: the route from SR to T, and the route from SR to JK. State each wiring law.",
            solution: [
              "Take: the SR skeleton law $Q(t+1) = S + R'Q$, and the two targets: T wants $T \\oplus Q = T'Q + TQ'$, and JK wants $JQ' + K'Q$.",
              "So, for the T route propose $S = TQ'$ and $R = TQ$, and let De Morgan finish: $S + R'Q = TQ' + (TQ)'Q = TQ' + (T' + Q')Q = TQ' + T'Q$ — exactly the T law, verified on 4/4 rows.",
              "Now, for the JK route gate the skeleton by the present bit: $S = JQ'$ and $R = KQ$, so $S + R'Q = JQ' + (KQ)'Q = JQ' + (K' + Q')Q = JQ' + K'Q$ — the JK law on 8/8 rows.",
              "Check: in both routes $S = R = 1$ is unreachable, since each wiring would demand $Q$ and $Q'$ at once — the illegal pair is removed by construction, which is the JK refinement law.",
              "Hence: the census's two moves in action — gate by $Q$ (these two routes) or feed the XOR (as in $D = T \\oplus Q$); 8/8 routes engine-verified.",
            ],
            answer: "SR→T: $S = TQ'$, $R = TQ$; SR→JK: $S = JQ'$, $R = KQ$.",
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Use the orbit formula to count distinct state assignments for (a) 4 states in 2 flip-flops and (b) 5 states in 3 flip-flops, then state the counts the same formula gives for 6 and for 7 states in 3 flip-flops.",
            solution: [
              "Take: the formula $\\frac{N!}{(N-S)!\\,2^m\\,m!}$, with $N = 2^m$ the number of available codes, $S$ the states used, $m$ the flip-flops.",
              "So, (a): $N = 4$, $S = 4$, $m = 2$: $\\frac{4!}{0! \\cdot 2^2 \\cdot 2!} = \\frac{24}{8} = 3$ distinct assignments.",
              "Now, (b): $N = 8$, $S = 5$, $m = 3$: $\\frac{8!}{3! \\cdot 2^3 \\cdot 3!} = \\frac{40320}{288} = 140$ — the classic 140.",
              "Then, keeping $m = 3$: 6 states give $\\frac{8!}{2! \\cdot 8 \\cdot 6} = \\frac{40320}{96} = 420$, and 7 states give $\\frac{8!}{1! \\cdot 8 \\cdot 6} = 840$.",
              "Check: the divisions earn their keep — $m!$ removes the flip-flop relabelings, $2^m$ the bit complementations, $(N-S)!$ the unused codes; assignments in one orbit are one machine with renamed pins.",
              "Hence: 3, 140, 420, 840 — and the reason 6.3 sampled three assignments by hand instead of pricing all of them.",
            ],
            answer: "3, 140, 420, 840 for the four cases in order.",
          },
          {
            q: "The 6.3 pricing table lists three assignments of the reduced 4-state machine at 15, 10 and 13 literals. Explain what the winning assignment changed, and state the verdict in one sentence.",
            solution: [
              "Take: the reduced machine — states $p_0, p_1, p_3, p_5$ in 2 flip-flops — priced under three codings; the literal count is 2.4's gate census, repriced.",
              "So, assignment 1 ($p_0 = 00$, $p_1 = 01$, $p_3 = 10$, $p_5 = 11$) costs $D_A = 6$, $D_B = 3$, $z = 6$ — a total of 15 literals.",
              "Now, assignment 2 swaps $p_3 = 11$ and $p_5 = 10$: $D_B$ collapses to the single literal $A'$ and $D_A$ drops to 3 literals ($B + Ax$) — a total of 10.",
              "Then, assignment 3 ($p_1 = 11$, $p_3 = 01$) prices at $D_A = 3$, $D_B = 4$, $z = 6$ — a total of 13.",
              "Check: all three assignments implement the same reduced state table — the behavior is fixed; the only variable in the three rows is the coding, and the wiring cost swings from 15 to 10 to 13 on that variable alone.",
              "Hence: the verdict — assignment 2 wins at 10 against 15 and 13: same machine, same behavior, a third of the logic saved by the coding alone. The coding IS logic.",
            ],
            answer: "The $p_3 = 11$, $p_5 = 10$ swap wins at 10 literals — the coding IS logic.",
          },
          {
            q: "Walk the double-1 detector $D_A = xB$, $D_B = x$, $y = xB$ from reset $(A,B) = 00$ through the input $0,1,1,0,1,1,1$. Give every state and every output, and state the run-of-1s law the walk witnesses.",
            solution: [
              "Take: the state equations $A(t+1) = xB$ and $B(t+1) = x$, the output $y = xB$, and the start 00.",
              "So, pulse 1 ($x = 0$): $A(t+1) = 0 \\cdot B = 0$, $B(t+1) = 0$, $y = 0$ — hold at 00.",
              "Now, pulses 2 and 3 ($x = 1$, then $x = 1$): from 00, $A(t+1) = 1 \\cdot 0 = 0$ and $B(t+1) = 1$ — state 01, $y = 1 \\cdot 0 = 0$; then from 01, $A(t+1) = 1 \\cdot 1 = 1$ and $B(t+1) = 1$ — state 11, $y = 1 \\cdot 1 = 1$: the run's second pulse fires.",
              "Then, pulse 4 ($x = 0$): from 11, both next-state functions fall to 0 — state 00, $y = 0$.",
              "Now, pulses 5 to 7 ($x = 1,1,1$): 00 → 01 with $y = 0$; 01 → 11 with $y = 1$; 11 → 11 with $y = 1$ — the machine parks at 11 for as long as the run lasts.",
              "Check: the pinned witness — states 00 00 01 11 00 01 11 11, outputs $0,0,1,0,0,1,1$ — and the law: $y = 1$ exactly when the current run of consecutive 1s has length at least 2, verified on all 16 length-4 inputs.",
              "Hence: $y = xB = \\Sigma m(3,7)$ over $(A,B,x)$ — the same function feeds D of A and the output: one gate, two jobs.",
            ],
            answer: "States 00 00 01 11 00 01 11 11; outputs $0,0,1,0,0,1,1$; $y$ fires on the second and later pulses of every run of 1s.",
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "From this word specification — a 3-bit counter that walks the reflected-Gray sequence 000→001→011→111→110→100→000 and recovers from any hang within one pulse, built in JK flip-flops — carry the design through the pipeline to its equation set, audit the unused states, and price the result against the D route.",
            solution: [
              "Take: the specification names 6 states, so $m = \\lceil \\log_2 6 \\rceil = 3$ flip-flops (the mod-N census: 5→3, 6→3, 9→4, 16→4), leaving exactly 2 unused codes — 010 and 101 — as synthesis don't-cares. This pipeline is 4.1's combinational procedure with two sequential rungs added: the state diagram up front, the audit loop at the back.",
              "So, draw the state diagram — the six-state cycle 000→001→011→111→110→100→000 — and copy it into the state table; the excitation table then reads the JK characteristic table backwards: all 18 (state, bit) pairs of the cycle, entries 0/1/X per the JK excitation law.",
              "Now, the maps, with 010 and 101 entered as X, yield the six equations: $J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$.",
              "Check: walk the start — from 000, $J_0 = Q_2' = 1$ and $K_0 = Q_2Q_1 = 0$ flip Q0 while all higher bits hold — 001; the engine confirms the full 6/6 walk around the cycle.",
              "Now, audit the unused states: from 010, $J_0 = 1$ flips Q0 and $K_1 = Q_1Q_0' = 1$ clears Q1 — 010 → 001; from 101, $J_1 = Q_0 = 1$ sets Q1 — 101 → 111; both re-enter the main cycle in one pulse, and the lockout census confirms all 8 states step into the cycle within one pulse: no closed invalid loop exists.",
              "Then, price it: the six functions cost 10 literals ($J_2$: 2, $K_2$: 2, $J_1$: 1, $K_1$: 2, $J_0$: 1, $K_0$: 2) and every input is a raw flip-flop output or its complement — zero external inverters.",
              "Hence: the JK don't-cares earn their keep — the D route ($D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0$, $D_1 = Q_0$, $D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'$) walks the same cycle and self-corrects identically but costs 13 literals: a three-literal win for JK, the honest comparison rather than a superstition.",
            ],
            answer: "The six JK equations above — 10 literals, zero external inverters, self-correcting from both unused states in one pulse; the D route matches the behavior at 13.",
            figures: [
              {
                caption: "The design pipeline as this solution walked it: specification → state diagram → state table → excitation table → maps → logic diagram, with the audit arrow from the drawn circuit back to the unused states — and the dashed return to the maps if the audit finds a closed invalid loop.",
                svg: dld6RPipelineSvg(),
              },
            ],
          },
          {
            q: "Retention engineering. The unit's schedule rates the 8-route conversion census and the 15/10/13 pricing table as forgettables, and the double-1 detector table and the reflected-Gray cycle as keepers. Justify each rating, then design the seven-day schedule that keeps all four alive.",
            solution: [
              "Take: the rating question is not difficulty — it is what re-learning costs and what losing it costs. Conversions and pricing are reference craft: fixed, look-up-able results, re-derivable in minutes from the census's two moves (gate by $Q$, feed the XOR) and from simply trying the codes and counting literals.",
              "So, the forgettables are drilled, not trusted: re-derive two conversion routes and one pricing row at day 1, again at day 3, and once more at day 7 — three drillings spaced across the week.",
              "Now, the detector table and the Gray cycle are structural thinking: they carry the unit's real gains — a state equation is a register transfer wearing a state-table costume, and a don't-care is a lockout decision, as the trap cover 010 → 101 → 010 proves (the machine that resolves its two don't-cares into each other traps itself in a closed invalid 2-cycle forever).",
              "Check: keepers are not drilled but tested cold, once, at day 7 — from a blank page: walk the detector through the input $0,1,1,0,1,1,1$ and expect states 00 00 01 11 00 01 11 11 with outputs $0,0,1,0,0,1,1$; walk the cycle 000→001→011→111→110→100→000 and expect the one-pulse corrections 010→001 and 101→111.",
              "Hence: a failed cold test demotes the keeper — move it into the day-1/3/7 drill rotation and re-test it a week later. The card below is the whole policy: two forgettables drilled at days 1, 3 and 7; two keepers cold-tested once at day 7.",
            ],
            answer: "Drill the census and the pricing table on days 1, 3 and 7; cold-test the detector and the cycle once on day 7; demote any keeper that fails the cold test.",
            figures: [
              {
                caption: "The retention schedule card as designed in this solution: the conversion census and the pricing table drilled at the day-1, day-3 and day-7 marks; the detector table and the reflected-Gray cycle cold-tested once, at day 7.",
                svg: dld6RScheduleSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
