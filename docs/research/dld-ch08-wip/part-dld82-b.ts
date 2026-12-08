import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 8.2 — PART b (the middle third: 'Race-free state assignment',
// 'Essential hazards: the sequential hazard').
// Builders assigned to this part: dld82EssentialSvg (the essential-hazard
// delay diagram — two paths from one input, the walk 0 → 1 → 0, and the
// 3-vs-1 delay-order cure) and dld82StaticHazardSvg (the static-1 hazard
// timing chart — the 1 → 0 → 1 glitch with the gate traces).
// ---------------------------------------------------------------------------

/**
 * The essential-hazard delay diagram. Top panel: one input change
 * X: 0 → 1 reaches the excitation logic by two paths — the row-flip path
 * at delay 1 (arrives first) and the X-view path at delay 3 (the old X
 * lingers, arrives last) — so the logic computes on the stale mix (new row,
 * old X) and the secondary walks 0 → 1 → 0: two transitions from one
 * change. Bottom panel: the cure — the delay order enforced 3 vs 1 the safe
 * round, the row-flip path made the longest — and the single transition
 * 0 → 1 survives.
 */
export function dld82EssentialSvg(): string {
  return `<svg viewBox="0 0 780 700" role="img" aria-label="Two panels. Top: the essential hazard — one input change, X rising from 0 to 1, reaches the excitation logic by two paths, the row-flip path at delay 1 arriving first and the X-view path at delay 3 arriving last, so the secondary y walks 0 to 1 and back to 0, two transitions from one change. Bottom: the cure — the delay order enforced 3 versus 1 the safe round, the row-flip path made the longest, so the secondary moves 0 to 1 once and rests at 1." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="390" y="44" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">THE ESSENTIAL HAZARD — one input change, two paths, the order inverted</text>
  <rect x="52" y="74" width="88" height="44" rx="6" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1"/>
  <text x="96" y="93" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">input X</text>
  <text x="96" y="109" text-anchor="middle" font-size="12" fill="#1e293b">0 → 1</text>
  <rect x="480" y="68" width="200" height="84" rx="6" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1"/>
  <text x="580" y="92" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">excitation logic</text>
  <text x="580" y="112" text-anchor="middle" font-size="11" fill="#64748b">computes Y from both views</text>
  <text x="580" y="134" text-anchor="middle" font-size="11" fill="#64748b">secondary: y</text>
  <path d="M 680 110 H 706" fill="none" stroke="#1e293b" stroke-width="2"/>
  <polygon points="706,106 706,114 714,110" fill="#1e293b"/>
  <text x="722" y="114" font-size="12" font-weight="600" fill="#1e293b">y</text>
  <path d="M 140 88 H 220 V 80 H 472" fill="none" stroke="#2563eb" stroke-width="2"/>
  <polygon points="472,76 472,84 480,80" fill="#2563eb"/>
  <path d="M 330 76 V 84" stroke="#2563eb" stroke-width="1.5"/>
  <text x="350" y="70" text-anchor="middle" font-size="11.5" fill="#2563eb">row-flip path — delay 1, arrives FIRST</text>
  <path d="M 140 104 H 170 V 200 H 540 V 160" fill="none" stroke="#d97706" stroke-width="2"/>
  <polygon points="536,160 544,160 540,152" fill="#d97706"/>
  <path d="M 250 196 V 204 M 350 196 V 204 M 450 196 V 204" stroke="#d97706" stroke-width="1.5"/>
  <text x="355" y="216" text-anchor="middle" font-size="11.5" fill="#d97706">X-view path — delay 3, the old X lingers, arrives LAST</text>
  <text x="142" y="286" text-anchor="end" font-size="11" fill="#64748b">y = 1</text>
  <text x="142" y="314" text-anchor="end" font-size="11" fill="#64748b">y = 0</text>
  <path d="M 150 310 H 300 V 282 H 470 V 310 H 690" fill="none" stroke="#1e293b" stroke-width="2"/>
  <circle cx="300" cy="282" r="3.5" fill="#2563eb"/>
  <circle cx="470" cy="310" r="3.5" fill="#dc2626"/>
  <text x="300" y="266" text-anchor="middle" font-size="11.5" fill="#2563eb">the intended 0 → 1</text>
  <text x="470" y="266" text-anchor="middle" font-size="11.5" fill="#dc2626">the spurious 1 → 0</text>
  <text x="595" y="302" text-anchor="middle" font-size="11.5" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">one change, two transitions — rests at 0</text>
  <path d="M 150 336 H 700" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M 150 336 V 342 M 300 336 V 342 M 470 336 V 342" stroke="#1e293b" stroke-width="1.5"/>
  <text x="150" y="356" text-anchor="middle" font-size="11" fill="#64748b">t0 — X changes</text>
  <text x="300" y="356" text-anchor="middle" font-size="11" fill="#64748b">t1 — row flips</text>
  <text x="470" y="356" text-anchor="middle" font-size="11" fill="#64748b">t3 — X view lands</text>
  <text x="390" y="384" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">THE CURE — the delay order enforced, 3 vs 1 the safe round</text>
  <rect x="52" y="414" width="88" height="44" rx="6" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1"/>
  <text x="96" y="433" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">input X</text>
  <text x="96" y="449" text-anchor="middle" font-size="12" fill="#1e293b">0 → 1</text>
  <rect x="480" y="408" width="200" height="84" rx="6" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1"/>
  <text x="580" y="432" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">excitation logic</text>
  <text x="580" y="452" text-anchor="middle" font-size="11" fill="#64748b">computes Y from both views</text>
  <text x="580" y="474" text-anchor="middle" font-size="11" fill="#64748b">secondary: y</text>
  <path d="M 680 452 H 706" fill="none" stroke="#1e293b" stroke-width="2"/>
  <polygon points="706,448 706,456 714,452" fill="#1e293b"/>
  <text x="722" y="456" font-size="12" font-weight="600" fill="#1e293b">y</text>
  <path d="M 140 428 H 220 V 420 H 472" fill="none" stroke="#d97706" stroke-width="2"/>
  <polygon points="472,416 472,424 480,420" fill="#d97706"/>
  <path d="M 330 416 V 424" stroke="#d97706" stroke-width="1.5"/>
  <text x="330" y="406" text-anchor="middle" font-size="11.5" fill="#d97706">X-view path — delay 1: the new X lands FIRST</text>
  <path d="M 140 444 H 170 V 540 H 540 V 500" fill="none" stroke="#2563eb" stroke-width="2"/>
  <polygon points="536,500 544,500 540,492" fill="#2563eb"/>
  <path d="M 250 536 V 544 M 350 536 V 544 M 450 536 V 544" stroke="#2563eb" stroke-width="1.5"/>
  <text x="355" y="556" text-anchor="middle" font-size="11.5" fill="#2563eb">row-flip path — delay 3: the affected path made the LONGEST</text>
  <text x="142" y="622" text-anchor="end" font-size="11" fill="#64748b">y = 1</text>
  <text x="142" y="650" text-anchor="end" font-size="11" fill="#64748b">y = 0</text>
  <path d="M 150 646 H 470 V 618 H 690" fill="none" stroke="#1e293b" stroke-width="2"/>
  <circle cx="470" cy="618" r="3.5" fill="#059669"/>
  <text x="560" y="604" text-anchor="middle" font-size="11.5" fill="#059669">the single transition 0 → 1 survives</text>
  <text x="300" y="634" text-anchor="middle" font-size="11.5" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">at t1 the new X is everywhere — no stale mix can form</text>
  <path d="M 150 668 H 700" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M 150 668 V 674 M 300 668 V 674 M 470 668 V 674" stroke="#1e293b" stroke-width="1.5"/>
  <text x="150" y="688" text-anchor="middle" font-size="11" fill="#64748b">t0 — X changes</text>
  <text x="300" y="688" text-anchor="middle" font-size="11" fill="#64748b">t1 — new X seen</text>
  <text x="470" y="688" text-anchor="middle" font-size="11" fill="#64748b">t3 — row flips</text>
</svg>`
}

/**
 * The static-1 hazard timing chart. The input x falls 1 → 0 while y and z
 * are held at 1; the xy term drops at t1 (one AND delay), while x′ — and
 * then the x′z term — needs until t2 (inverter plus AND), so for one
 * gate delay the OR gate sees two zeros and the output f walks
 * 1 → 0 → 1: the 3-instant census [1, 0, 1] on a constant-1 function.
 */
export function dld82StaticHazardSvg(): string {
  return `<svg viewBox="0 0 780 460" role="img" aria-label="The static-1 hazard timing diagram. The input x falls from 1 to 0 while y and z are held at 1. The xy term drops at t1, while the inverted term x-prime-z rises only at t2 after the inverter and its AND gate respond, so the output f walks 1 to 0 to 1 — a zero-glitch one gate delay wide on a function that never changes value." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="390" y="38" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">THE STATIC-1 HAZARD — f = xy + x′z, held at y = z = 1, walks 1 → 0 → 1</text>
  <text x="390" y="58" text-anchor="middle" font-size="12" fill="#64748b">the 2-level delay model — one input change, three instants, a 0-glitch on a constant-1 function</text>
  <path d="M 250 76 V 374" stroke="#64748b" stroke-width="1" stroke-dasharray="3 4" opacity="0.5"/>
  <path d="M 340 76 V 374" stroke="#64748b" stroke-width="1" stroke-dasharray="3 4" opacity="0.5"/>
  <path d="M 430 76 V 374" stroke="#64748b" stroke-width="1" stroke-dasharray="3 4" opacity="0.5"/>
  <text x="142" y="106" text-anchor="end" font-size="12" fill="#1e293b">x — the input</text>
  <path d="M 150 92 H 250 V 112 H 700" fill="none" stroke="#1e293b" stroke-width="2"/>
  <circle cx="250" cy="112" r="3" fill="#2563eb"/>
  <text x="142" y="138" text-anchor="end" font-size="12" fill="#1e293b">y = 1 (held)</text>
  <path d="M 150 134 H 700" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <text x="142" y="180" text-anchor="end" font-size="12" fill="#1e293b">z = 1 (held)</text>
  <path d="M 150 176 H 700" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <text x="142" y="232" text-anchor="end" font-size="12" fill="#1e293b">x′ — rises at t1</text>
  <path d="M 150 238 H 340 V 218 H 700" fill="none" stroke="#1e293b" stroke-width="2"/>
  <text x="142" y="274" text-anchor="end" font-size="12" fill="#1e293b">xy — drops at t1</text>
  <path d="M 150 260 H 340 V 280 H 700" fill="none" stroke="#1e293b" stroke-width="2"/>
  <circle cx="340" cy="280" r="2.5" fill="#dc2626"/>
  <text x="142" y="316" text-anchor="end" font-size="12" fill="#1e293b">x′z — rises at t2</text>
  <path d="M 150 322 H 430 V 302 H 700" fill="none" stroke="#1e293b" stroke-width="2"/>
  <circle cx="430" cy="302" r="2.5" fill="#059669"/>
  <rect x="340" y="336" width="90" height="36" fill="#dc2626" fill-opacity="0.10"/>
  <text x="385" y="330" text-anchor="middle" font-size="11.5" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">the 0-glitch — one gate-delay wide</text>
  <text x="142" y="358" text-anchor="end" font-size="12" font-weight="600" fill="#2563eb">f — the output</text>
  <path d="M 150 344 H 340 V 364 H 430 V 344 H 700" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <circle cx="250" cy="344" r="3" fill="#2563eb"/>
  <circle cx="385" cy="364" r="3" fill="#dc2626"/>
  <circle cx="500" cy="344" r="3" fill="#059669"/>
  <path d="M 150 392 H 700" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M 250 392 V 398 M 340 392 V 398 M 430 392 V 398" stroke="#1e293b" stroke-width="1.5"/>
  <text x="250" y="412" text-anchor="middle" font-size="11" fill="#64748b">t0 — x falls</text>
  <text x="344" y="412" text-anchor="middle" font-size="11" fill="#64748b">t1 — xy drops</text>
  <text x="434" y="412" text-anchor="middle" font-size="11" fill="#64748b">t2 — x′z rises</text>
  <text x="390" y="436" text-anchor="middle" font-size="12" fill="#1e293b">the function value never changes — both x values give f = 1 — yet the wire reads [1, 0, 1]</text>
</svg>`
}

// ---------------------------------------------------------------------------
// Blocks — the middle third of seat 8.2 (sections 3 and 4).
// ---------------------------------------------------------------------------

export const blocks82b: Block[] = [
  { kind: 'heading', text: 'Race-free state assignment: the adjacency requirement' },

  { kind: 'para', text: 'The critical race of the previous section is ugly, but it arrives with a gift: it is a design defect, not a fact of nature. We can never make two gate delays equal — wire lengths differ, loads differ, no two fabricated gates are twins — so the race cannot be cured by wishing the delays into symmetry. It can be cured by making the race structurally impossible, and the lever is to notice what a race actually needs: two or more secondary variables changing at the same time. Remove that coincidence and the race starves. Hence the load-bearing rule of asynchronous synthesis, the adjacency requirement: every required state transition — every arc of the state diagram — must be assigned codes that sit at Hamming distance 1, so that exactly one secondary variable changes on the move. The fundamental-mode contract of 8.1 promised one input change at a time; the assignment discipline now extends the same courtesy to the secondaries. One input change, one secondary change — and a single variable cannot race against itself, because there is no second runner on the track.' },

  { kind: 'terms', items: [
    { term: 'Race-free state assignment', def: 'A choice of binary codes for the states under which every required transition pair sits at Hamming distance 1, so exactly one secondary variable changes per transition and no race can form.' },
    { term: 'Adjacency requirement', def: 'The rule the assignment must obey: for every arc of the state diagram, the two codes it joins must differ in exactly one bit — adjacent corners of the secondary-variable cube.' },
    { term: 'Hamming distance', def: 'The number of bit positions in which two equal-length codes differ; two codes at Hamming distance 1 differ in exactly one position.' },
  ] },

  { kind: 'para', text: 'Watch the rule do its work on the four-state cycle this lesson has been carrying, a → b → d → c → a. Assign the codes a = 00, b = 01, d = 11, c = 10, reading each pair as the secondary pair $(y_1, y_0)$, and walk the cycle arc by arc. The a → b transition is 00 → 01: only $y_0$ moves. The b → d transition is 01 → 11: only $y_1$ moves. The d → c transition is 11 → 10: only $y_0$ moves again. The c → a transition is 10 → 00: only $y_1$ moves again. Every required pair sits at distance 1 — every move the machine is ever asked to make is a single-variable move — so the excitation logic re-settles one gate path at a time, and no second variable is ever racing the first toward a different corner. The four codes occupy the four corners of the state square, and the cycle runs the square\'s perimeter: each step lands on an adjacent corner. The audit table below is the whole inspection, and it is short because the coding is good — four required transitions, four single-bit moves, zero simultaneous changes.' },

  { kind: 'table', caption: 'The race-free coding audit: a = 00, b = 01, d = 11, c = 10 on the cycle a → b → d → c → a — every required arc at Hamming distance 1',
    head: ['Required transition', 'Code move', 'Secondaries that change', 'Hamming distance'],
    rows: [
      ['a → b', '00 → 01', '$y_0$ only', '1'],
      ['b → d', '01 → 11', '$y_1$ only', '1'],
      ['d → c', '11 → 10', '$y_0$ only', '1'],
      ['c → a', '10 → 00', '$y_1$ only', '1'],
      ['the whole cycle', 'four arcs', 'never two at once', 'every arc at 1'],
    ] },

  { kind: 'formula', name: 'The adjacency requirement', latex: 'd(s_i,\\, s_j) \\;=\\; 1 \\quad \\text{for every required arc } s_i \\to s_j \\text{ of the state diagram}', note: 'The codes joined by any required transition must differ in exactly one bit. With one secondary changing per move, no two secondaries ever race — the coding itself is the cure.' },

  { kind: 'para', text: 'Now commit the sin deliberately. Keep the same state cycle, the same flow table, the same intended behaviour — and assign the codes lazily, wiring a = 00 and b = 11. The a → b transition now sits at Hamming distance 2: both secondaries must change simultaneously. A machine leaving a is ordered to flip $y_0$ and $y_1$ at once, and the previous section has already shown what happens next: one gate wins the delay race, the other loses, and the machine drifts through whichever intermediate corner the winner opens — 00 → 10 → 11 on one order, 00 → 01 → 11 on the other — settling wherever the silicon happens to steer it. Nothing in the state diagram changed between the two designs; only the codes moved. The race was manufactured by the coding choice, and a better coding unmakes it — which is the honest lesson of this whole step: the state assignment is not bookkeeping performed after the design. It is logic, in the strict sense that the excitation equations are functions of the codes: change the codes and you have built a different machine, with different dynamics, not the same machine wearing different labels. And note how little it takes to hang the design: one arc at distance 2 — a single lazy pair of codes — is enough, because the machine is only as race-free as its worst required arc.' },

  { kind: 'para', text: 'The synchronous chapter taught this coding-is-logic lesson first. In 6.3\'s assignment-orbit census we counted the ways to hang binary codes on a counter\'s states: the 24 assignments of a four-state machine fold into a small census of orbits under the cube\'s symmetries, and the orbit you choose fixes the excitation logic wired between the flip-flops — some orbits give cheap gates, some give expensive ones, and not one of them changes the sequence the counter walks, because the clock walks it. The asynchronous edition of the lesson is harsher. Here the coding does not merely price the logic; it decides whether the machine races at all. An orbit choice that was an economy in chapter 6 is a correctness condition in chapter 8 — remove the clock, and the labels pasted on the states become the roads the machine must physically travel between them. The same census, read without a clock, turns from a cost table into a safety table.' },

  { kind: 'para', text: 'The honest footnote is that adjacency is a scarce resource. On the two-secondary state square each corner touches only two neighbours, so a state that must reach three other states directly can never obtain all three transitions at distance 1 — the geometry refuses, no matter how the codes are shuffled. The standard escapes are exactly what they sound like: grow a third secondary variable, so the cube gains a dimension and every corner gains a neighbour; or route the crowded transition through an unused code as a planned transient stop, one single-bit move at a time. Both escapes cost hardware and both enlarge the flow table — race freedom is bought, never free. Our four-state cycle is the friendly case: the cycle is exactly the perimeter of the state square, so the good coding exists and the audit closes with every arc at 1. Bigger state graphs demand the same audit with a growing risk that some arc will not fit, and that is where the assignment step stops being routine and becomes design.' },

  { kind: 'heading', text: 'Essential hazards: the sequential hazard' },

  { kind: 'para', text: 'A race-free coding settles where the secondaries must go — but it says nothing about how the input\'s own change travels through the network, and in that silence hides the last hazard of fundamental mode. An input lead is not a point; it is a fan, the fan-out the gate census of 2.4 priced gate by gate. The single change of X reaches many gates through many wires of different lengths, and if two of those routes reconverge at the excitation logic carrying different delays, the logic briefly computes on a mixture the flow table never specified — part new view, part old. The census definition is precise: an essential hazard is caused by unequal delays along two or more paths from the same input. It is called essential because it belongs to the flow table itself. The excitation equations are correct at every stable total state; no rearrangement of the Boolean cover removes the defect. The combinational hazards of the next section are cover defects and take logic cures; this one is a timing defect in a machine whose logic is already right — and that distinction decides the cure before the witness even runs.' },

  { kind: 'terms', items: [
    { term: 'Essential hazard', def: 'The sequential hazard of fundamental mode: unequal delays along two or more paths from the same input make the machine execute a spurious extra transition — one input change, the walk 0 → 1 → 0.' },
    { term: 'Delay order', def: 'The enforced ranking of path delays that cures the essential hazard: the affected path is made the longest — 3 against 1 — so the new input view settles everywhere before the state row responds.' },
    { term: 'Static-1 hazard', def: 'The combinational cousin: a function that must hold 1 across an input change briefly reads 0 — the three-instant census [1, 0, 1] — because one cover term drops before the other rises.' },
  ] },

  { kind: 'para', text: 'The engine witness is almost embarrassingly small, and that is what makes it frightening. A fundamental-mode machine sits in a stable total state with input X = 0 and secondary y = 0. The design\'s order reads: when X rises to 1, the secondary moves 0 → 1 once and rests. But the lead carrying X fans into two routes of different length. The short route — the row-flip path, delay 1 — carries the change into the logic that selects the state row. The long route — the X-view path, delay 3 — carries the same change into the gates that read the input itself, and it delivers late: while it lags, those gates still hold the old view of X as 0. The machine therefore computes, for one fatal interval, on the pair (new row, old X) — a combination no flow-table row ever specified — and that unsolicited pair orders a second transition. The walk the engine records: 0 → 1 → 0. Two executed transitions from one intended change. The figure draws both routes, the inverted order that produces the double transition, and the enforced order that cures it.' },

  { kind: 'figure', caption: 'The essential hazard and its cure. Top: the one input change X: 0 → 1 reaches the excitation logic by two paths — the row-flip path at delay 1 and the X-view path at delay 3 — so the row flips before the new X view lands, the logic computes on the stale mix (new row, old X), and the secondary walks 0 → 1 → 0: two transitions from one change. Bottom: the cure enforces the delay order the safe round, 3 vs 1 — the row-flip path made the longest — and the single transition 0 → 1 survives.', svg: dld82EssentialSvg() },

  { kind: 'example', title: 'Illustration 2. The essential-hazard double transition, narrated instant by instant',
    steps: [
      'Take the machine at rest: input $X = 0$, secondary $y = 0$, and the excitation agrees with the state, $Y = 0$ — a stable total state. The design\'s order is explicit: when $X$ rises to 1, the secondary moves $0 \\to 1$ once and rests there.',
      'So $X$ rises — one change, on one lead, in a machine whose coding is race-free and whose excitation equations are correct at every stable point. The lead fans into two routes: the row-flip path, short, delay 1, into the row-selection logic; the X-view path, long, delay 3, into the gates that read $X$ itself.',
      'Now the first delivery, at time 1: the row-flip path arrives. The excitation logic sees the new row and drives the secondary upward: $0 \\to 1$ — exactly the intended move, on time and correct.',
      'Check what the logic computes at that instant: the row is new, but the X-view path still delivers the old view — it needs 3 units and only 1 has passed — so the gates read the pair (new row, old $X$), a combination the flow table never specified. That stale mix yields an excitation of 0, and the secondary is driven back down: $1 \\to 0$.',
      'Hence the ledger: one physical change of the input, two executed transitions of the secondary — the walk $0 \\to 1 \\to 0$ — and the machine settles at 0, the state that two changes of $X$ would have produced. The circuit has counted a single change as two; the intended single move $0 \\to 1$ never gets to rest.',
    ],
    answer: 'Intended walk 0 → 1; actual walk 0 → 1 → 0 — the spurious second transition fires because the old X view (delay 3) arrives after the state-row flip (delay 1), and the machine rests at 0, the state two input changes would give.' },

  { kind: 'para', text: 'The cure is the honest surprise of the topic: nothing in the logic changes. The excitation equations were correct at every stable point before the fix and remain correct after it — what was wrong was the order in which the two views arrived. So the fix enforces that order: make the affected path the longest. Slow the row-flip route to 3 units while the X-view route answers in 1, and now every gate holds the new X view before the row is allowed to flip; the stale mix can never form; the single intended transition 0 → 1 survives, exactly as ordered. The pinned delay order is 3 vs 1, and the trade it encodes is real: the cure is controlling delays, not adding logic. In practice that means buffer delay on the affected route, a deliberately lengthened wire, or a topology in which the safe order holds by construction — and it means accepting that the row flip now waits three units where one used to do. An asynchronous machine sells speed as its whole advantage over the clocked discipline of chapters 6 and 7, and the essential-hazard cure spends some of that speed to buy correctness. Every handshake interface on COA\'s doorstep encodes the same discipline: wire the views so the order can never invert.' },

  { kind: 'callout', tone: 'warn', title: 'The hazard you cannot gate out', text: 'An essential hazard survives every rewrite of the excitation equations — the cover is already correct at every stable total state; what is wrong is the arrival order of two views of one input. Before signing off a fundamental-mode design, trace every input to every secondary through every path and check the delay order: the input\'s own view must settle everywhere before the state row responds. If one route can outrun another, no Karnaugh cleverness and no added gate will save the machine — slow the affected path (the pinned order 3 vs 1) or redraw the topology. The GATE exam\'s hazard questions bank on exactly this distinction: cover defects take logic cures, timing defects take delay cures.' },

  { kind: 'para', text: 'The essential hazard has a combinational cousin, and setting the two side by side shows exactly what the feedback loop adds. Hold $f = xy + x\'z$ at $y = z = 1$: for both values of $x$ the function evaluates to 1, so the wire must simply stay 1 through an $x$ change — yet when $x$ falls, the $xy$ term drops promptly while the $x\'z$ term waits out the inverter and then its own AND gate, and for that gap the OR gate sees two zeros: the wire walks 1 → 0 → 1, the three-instant census [1, 0, 1], a 0-glitch on a function that never changed value. The static-1 glitch is a wire event that recovers to the correct 1; the essential hazard is a state event that does not recover, because the feedback loop remembers the mis-step and settles the machine in the wrong place — store a glitch and it becomes an error. The next section finishes the family portrait: the consensus cure (the redundant term $yz$, agreeable with $f$ on all 8 rows yet holding the wire at 1 through the gap), the static-0 dual on $g = (x + y)(x\' + z)$, and the dynamic hazards named. The timing diagram below draws the static-1 witness at gate level — read it against the essential-hazard figure above: the same two-unequal-routes story, but the combinational wire forgives what the sequential loop does not.' },

  { kind: 'figure', caption: 'The static-1 hazard in the two-level delay model. With y = z = 1 held constant, the input x falls at t0; the xy term drops at t1 while x′ — and then the x′z term — needs until t2, so the output f walks 1 → 0 → 1: the three-instant census [1, 0, 1] on a function that never changes value. The wire recovers to the correct 1 — the essential-hazard machine of the previous figure does not.', svg: dld82StaticHazardSvg() },
]
