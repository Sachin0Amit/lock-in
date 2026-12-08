// CS RUN 31 · seat 8.2 Races and the Essential Hazards · PART c
// Sections 5-7 + the quiz block (V-DLD82) + the exercises block.
// Builders assigned by the orchestrator: dld82ConsensusSvg(), dld82StaticZeroSvg().

import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Solution-figure builders (part-c registry names — must match)      */
/* ------------------------------------------------------------------ */

/**
 * The consensus bridge panel. Top: the uncovered wire of f = xy + x'z
 * walks 1 -> 0 -> 1 (the census [1, 0, 1]) because the xy gate drops
 * before the x'z gate answers. Bottom: the yz term holds the wire at 1
 * through the gap.
 */
export function dld82ConsensusSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  return `<svg viewBox="0 0 680 400" role="img" aria-label="Two timing panels. Top: without the cover, the output of f = xy + x′z walks 1, 0, 1 across the x-change gap. Bottom: with the yz term added, the wire holds 1 throughout.">
<text x="120" y="34" ${font} font-size="13" font-weight="600" fill="#1e293b">No cover: f = xy + x′z walks 1 → 0 → 1</text>
<line x1="200" y1="48" x2="200" y2="252" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="290" y1="48" x2="290" y2="252" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="430" y1="48" x2="430" y2="252" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<rect x="290" y="206" width="140" height="36" fill="#dc2626" opacity="0.12"/>
<path d="M 120 70 H 200 V 90 H 660" fill="none" stroke="#64748b" stroke-width="2"/>
<path d="M 120 118 H 290 V 138 H 660" fill="none" stroke="#1e293b" stroke-width="2"/>
<path d="M 120 186 H 430 V 166 H 660" fill="none" stroke="#1e293b" stroke-width="2"/>
<path d="M 120 214 H 290 V 234 H 430 V 214 H 660" fill="none" stroke="#dc2626" stroke-width="2"/>
<text x="112" y="84" text-anchor="end" ${font} font-size="12" fill="#1e293b">x</text>
<text x="112" y="132" text-anchor="end" ${font} font-size="12" fill="#1e293b">xy gate</text>
<text x="112" y="180" text-anchor="end" ${font} font-size="12" fill="#1e293b">x′z gate</text>
<text x="112" y="228" text-anchor="end" ${font} font-size="12" fill="#1e293b">f = xy + x′z</text>
<circle cx="255" cy="214" r="3.5" fill="#dc2626"/>
<circle cx="360" cy="234" r="3.5" fill="#dc2626"/>
<circle cx="470" cy="214" r="3.5" fill="#dc2626"/>
<text x="255" y="206" text-anchor="middle" ${font} font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">1</text>
<text x="360" y="252" text-anchor="middle" ${font} font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">0</text>
<text x="470" y="206" text-anchor="middle" ${font} font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">1</text>
<text x="200" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">x falls</text>
<text x="290" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">xy drops</text>
<text x="430" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">x′z rises</text>
<text x="560" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">the census [1, 0, 1]</text>
<line x1="120" y1="290" x2="660" y2="290" stroke="#64748b" stroke-width="1" stroke-dasharray="2 4"/>
<text x="120" y="312" ${font} font-size="13" font-weight="600" fill="#1e293b">With the yz cover: the wire holds 1 through the gap</text>
<line x1="290" y1="320" x2="290" y2="384" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="430" y1="320" x2="430" y2="384" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<rect x="290" y="326" width="140" height="58" fill="#059669" opacity="0.10"/>
<line x1="120" y1="338" x2="660" y2="338" stroke="#d97706" stroke-width="2"/>
<line x1="120" y1="374" x2="660" y2="374" stroke="#059669" stroke-width="2"/>
<text x="112" y="342" text-anchor="end" ${font} font-size="12" fill="#1e293b">yz = 1</text>
<text x="112" y="378" text-anchor="end" ${font} font-size="12" fill="#1e293b">cured f = 1</text>
<text x="360" y="360" text-anchor="middle" ${font} font-size="11" fill="#059669" paint-order="stroke" stroke="#ffffff" stroke-width="3">yz holds 1 through the gap</text>
</svg>`
}

/**
 * The static-0 dual. Top: the uncovered wire of g = (x + y)(x' + z) with
 * y = z = 0 walks 0 -> 1 -> 0 (the dual census [0, 1, 0]) because both OR
 * gates read 1 mid-transition. Bottom: the consensus factor (y + z) clamps
 * the wire at 0 through the gap.
 */
export function dld82StaticZeroSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  return `<svg viewBox="0 0 680 400" role="img" aria-label="Two timing panels. Top: without the cover, the output of g = (x + y)(x′ + z) walks 0, 1, 0 across the x-change gap. Bottom: with the (y + z) factor multiplied in, the wire stays 0 throughout.">
<text x="120" y="34" ${font} font-size="13" font-weight="600" fill="#1e293b">No cover: g = (x + y)(x′ + z) walks 0 → 1 → 0</text>
<line x1="200" y1="48" x2="200" y2="252" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="290" y1="48" x2="290" y2="252" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="430" y1="48" x2="430" y2="252" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<rect x="290" y="206" width="140" height="36" fill="#dc2626" opacity="0.12"/>
<path d="M 120 90 H 200 V 70 H 660" fill="none" stroke="#64748b" stroke-width="2"/>
<path d="M 120 138 H 290 V 118 H 660" fill="none" stroke="#1e293b" stroke-width="2"/>
<path d="M 120 166 H 430 V 186 H 660" fill="none" stroke="#1e293b" stroke-width="2"/>
<path d="M 120 234 H 290 V 214 H 430 V 234 H 660" fill="none" stroke="#dc2626" stroke-width="2"/>
<text x="112" y="84" text-anchor="end" ${font} font-size="12" fill="#1e293b">x</text>
<text x="112" y="132" text-anchor="end" ${font} font-size="12" fill="#1e293b">(x + y) gate</text>
<text x="112" y="180" text-anchor="end" ${font} font-size="12" fill="#1e293b">(x′ + z) gate</text>
<text x="112" y="228" text-anchor="end" ${font} font-size="12" fill="#1e293b">g (no cover)</text>
<circle cx="255" cy="234" r="3.5" fill="#dc2626"/>
<circle cx="360" cy="214" r="3.5" fill="#dc2626"/>
<circle cx="470" cy="234" r="3.5" fill="#dc2626"/>
<text x="255" y="252" text-anchor="middle" ${font} font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">0</text>
<text x="360" y="206" text-anchor="middle" ${font} font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">1</text>
<text x="470" y="252" text-anchor="middle" ${font} font-size="11" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">0</text>
<text x="200" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">x rises</text>
<text x="290" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">(x + y) rises</text>
<text x="430" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">(x′ + z) falls</text>
<text x="560" y="270" text-anchor="middle" ${font} font-size="11" fill="#64748b">the dual census [0, 1, 0]</text>
<line x1="120" y1="290" x2="660" y2="290" stroke="#64748b" stroke-width="1" stroke-dasharray="2 4"/>
<text x="120" y="312" ${font} font-size="13" font-weight="600" fill="#1e293b">With the (y + z) factor: the wire stays 0</text>
<line x1="290" y1="320" x2="290" y2="384" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="430" y1="320" x2="430" y2="384" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<rect x="290" y="326" width="140" height="58" fill="#059669" opacity="0.10"/>
<line x1="120" y1="338" x2="660" y2="338" stroke="#d97706" stroke-width="2"/>
<line x1="120" y1="374" x2="660" y2="374" stroke="#059669" stroke-width="2"/>
<text x="112" y="342" text-anchor="end" ${font} font-size="12" fill="#1e293b">(y + z) = 0</text>
<text x="112" y="378" text-anchor="end" ${font} font-size="12" fill="#1e293b">cured g = 0</text>
<text x="360" y="360" text-anchor="middle" ${font} font-size="11" fill="#059669" paint-order="stroke" stroke="#ffffff" stroke-width="3">(y + z) = 0 clamps the wire</text>
</svg>`
}

/* ------------------------------------------------------------------ */
/* Blocks — sections 5, 6, 7, then the quiz and the exercises           */
/* ------------------------------------------------------------------ */

export const blocks82c: Block[] = [
  { kind: 'heading', text: 'Combinational hazards recap (the level cousins)' },

  {
    kind: 'para',
    text: 'Strip the feedback loop out of an asynchronous machine and the delay physics keeps misbehaving. A **hazard** is a momentary output glitch — a spurious 0, a spurious 1, or a spurious extra transition — produced by unequal path delays inside a combinational network whose steady-state truth table is perfectly correct. The qualifier matters: nothing in this section is wrong at rest; everything in it is wrong in motion — the same correct-at-rest, defective-in-transition theme the race witnesses and the essential hazard of the previous section already exposed. The census names three kinds: a **static-1 hazard** dips a should-stay-1 wire down to 0, a **static-0 hazard** spikes a should-stay-0 wire up to 1, and a **dynamic hazard** delivers three output transitions where one was intended. Chapter 2 built these two-level AND-OR and OR-AND networks as the standard forms; chapter 8 is where their hidden timing bill comes due, because an asynchronous machine — unlike the clocked machines of chapter 7 — reads the wire at every instant.',
  },
  {
    kind: 'para',
    text: 'The static-1 witness fits in one hand. Take $f = xy + x\'z$ with $y = z = 1$ pinned high: the steady-state function collapses to $f = x + x\' = 1$, a constant 1 for both values of $x$, so the wire is not supposed to move at all when $x$ changes. Now build $f$ as the natural two-level AND-OR network and let $x$ fall from 1 to 0. The $xy$ gate sees the new level after one gate delay and drops to 0. The $x\'z$ path is slower — the inverter must flip first, and only then can its AND gate answer — so there is an interval in which the $xy$ gate has already dropped, the $x\'z$ gate has not yet risen, both product gates read 0, and the OR gate faithfully reports $0 + 0 = 0$. The wire walks 1 → 0 → 1. Sample it at the three instants — before the fall, inside the gap, after the slow gate answers — and the census reads $[1, 0, 1]$: a 0-glitch on a constant-1 function, invisible to the truth table and fatal to a machine that is watching the wire.',
  },
  {
    kind: 'table',
    caption: 'The 8-row consensus identity — the cover column never disagrees with the original, and the $yz$ column is never the sole 1.',
    head: ['$x$', '$y$', '$z$', '$xy$', "$x'z$", '$yz$', "$xy + x'z$", "$xy + x'z + yz$"],
    rows: [
      ['0', '0', '0', '0', '0', '0', '0', '0'],
      ['0', '0', '1', '0', '1', '0', '1', '1'],
      ['0', '1', '0', '0', '0', '0', '0', '0'],
      ['0', '1', '1', '0', '1', '1', '1', '1'],
      ['1', '0', '0', '0', '0', '0', '0', '0'],
      ['1', '0', '1', '0', '0', '0', '0', '0'],
      ['1', '1', '0', '1', '0', '0', '1', '1'],
      ['1', '1', '1', '1', '0', '1', '1', '1'],
    ],
  },
  {
    kind: 'para',
    text: 'The cure is one redundant gate, and its name is the **consensus term**. Two product terms that disagree on exactly one variable and agree on the rest — here $xy$ and $x\'z$, disagreeing on $x$ — have a consensus: the product of the literals they share, here $yz$. Add it, and the cover becomes $f = xy + x\'z + yz$. The table above prices the addition in logic: nothing, on all 8 rows — the two function columns agree everywhere, because $yz$ reads 1 only on rows where one of the original terms already reads 1. But with $y = z = 1$ the new gate outputs 1 for both values of $x$, so through the transition gap the OR gate reads $0 + 0 + 1$ instead of $0 + 0$: the consensus term bridges the gap and the wire never dips. Notice the honest contrast with the essential hazard of the previous section — there, no added logic helped, and the cure was delay ordering, making the affected path the longest. Here the delays are left alone and logic does the work. The two cures are duals of engineering intent, not of algebra.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. the consensus cure on the static-1 witness',
    steps: [
      "Take $f = xy + x'z$ built as a two-level AND-OR network, with $y = z = 1$ pinned high, and let $x$ fall from 1 to 0.",
      "So, while $x = 1$ the $xy$ gate reads 1 and the $x'z$ gate reads 0 — the OR holds the wire at 1, and the steady-state function is $x + x' = 1$ either way.",
      "Now, the fall reaches the two product gates at different times: the $xy$ gate drops after one gate delay, while the $x'z$ path must wait for the inverter to flip and then for its AND gate to answer.",
      "Check the three instants: before the fall the wire reads 1; inside the gap both product gates read 0, so the wire reads 0; after the slow path answers it reads 1 — the census $[1, 0, 1]$, a 0-glitch on a constant-1 function.",
      "Now, add the consensus term: $f = xy + x'z + yz$. With $y = z = 1$ the new gate outputs 1 for both values of $x$ — it cannot blink while $x$ changes.",
      "Hence through the gap the OR reads $0 + 0 + 1 = 1$ and the wire holds 1 at all three instants: the hazard is gone, and the 8-row identity promises the function never changed at all.",
    ],
    answer:
      "The consensus term $yz$ is redundant on all 8 rows yet holds the wire at 1 through the x-change gap — the static-1 hazard is removed without touching the function.",
  },
  {
    kind: 'derivation',
    title: 'Why the consensus term is redundant',
    statement:
      "The cover $xy + x'z + yz$ equals the original $xy + x'z$ on every input row — the algebra behind the 8-row identity in the table.",
    steps: [
      {
        label: 'Start from the cover',
        formula: "xy + x'z + yz",
        explanation:
          "The added term is the consensus of the pair $xy$ and $x'z$: the two products disagree on $x$ and share the literals $y$ and $z$.",
      },
      {
        label: 'Multiply the new term by 1',
        formula: "yz = yz(x + x') = xyz + x'yz",
        explanation:
          "Split $yz$ on the identity $x + x' = 1$ — a step that changes nothing, since the multiplier is identically 1.",
      },
      {
        label: 'Absorb the pieces',
        formula: "xy + xyz = xy(1 + z) = xy",
        explanation:
          "Each new piece is covered by an old one: $xy + xyz = xy(1 + z) = xy$, and likewise $x'z + x'yz = x'z(1 + y) = x'z$.",
      },
      {
        label: 'Collect the survivors',
        formula: "xy + x'z",
        explanation: 'Nothing new survives the absorption — the cover collapses back to the original expression.',
      },
    ],
    result:
      "Hence $xy + x'z + yz = xy + x'z$: the $yz$ term is redundant on all 8 rows — logically free, yet with $y = z = 1$ it is the bridge that holds the wire at 1 through the gap.",
  },
  {
    kind: 'para',
    text: "Every SOP story has a POS mirror, and duality writes this one for free. Take $g = (x + y)(x' + z)$ with $y = z = 0$ pinned low: the steady-state function collapses to $g = x \\cdot x' = 0$, a constant 0 for both values of $x$. Let $x$ rise from 0 to 1. The $(x + y)$ OR gate answers after one gate delay and reads 1, while the $(x' + z)$ path — waiting behind the inverter — still reads its old 1; for one interval both sum gates read 1, the AND gate faithfully reports $1 \\cdot 1 = 1$, and the wire walks 0 → 1 → 0: the dual census $[0, 1, 0]$, a 1-glitch on a constant-0 function. The cure is the dual of the cure — multiply in the consensus **factor** $(y + z)$, giving $g = (x + y)(x' + z)(y + z)$, and with $y = z = 0$ the factor reads 0 for both values of $x$ and clamps the product at 0 through the gap. The third cousin needs only a name here: a **dynamic hazard** shows three output transitions where one was intended — 1 → 0 → 1 → 0 when a single 1 → 0 was meant — and it requires at least three unequally delayed paths reconverging on one gate. The consensus covers tame the static pair; the dynamic case resists a one-gate fix, which is one more reason the discipline of the next section exists.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The hazard taxonomy is a repeat mark',
    text: "The Digital Logic section of GATE returns to this table, and the marks go to clean classification. Static-1: a 0-glitch on a wire that should hold 1 — SOP territory; the cure is to add the consensus term. Static-0: a 1-glitch on a wire that should hold 0 — POS territory; the cure is to multiply in the consensus factor. Dynamic: three transitions where one was intended. Essential: the sequential kind — unequal delays along two paths from one input, cured by delay ordering, not by logic. The classic trap is calling every glitch a race: races run between secondary variables inside a feedback machine, while hazards live in the combinational cloud. And when a paper asks why a useless-looking gate sits in a netlist, the pinned answer travels well: the consensus term is redundant on all 8 rows — its entire job is the transient.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Static-1 hazard',
        def: "A transient 0-glitch on a combinational wire whose steady-state value should stay 1 across an input change. The witness $f = xy + x'z$ with $y = z = 1$ walks the census $[1, 0, 1]$; the cure is the consensus term $yz$.",
      },
      {
        term: 'Static-0 hazard',
        def: "The dual: a transient 1-glitch on a wire that should stay 0. The witness $g = (x + y)(x' + z)$ with $y = z = 0$ walks $[0, 1, 0]$; the cure is the consensus factor $(y + z)$.",
      },
      {
        term: 'Dynamic hazard',
        def: 'Three output transitions where one was intended; it needs three or more unequally delayed paths reconverging on one gate, and a consensus cover does not automatically remove it.',
      },
      {
        term: 'Consensus term',
        def: "The redundant product of the literals shared by two product terms that disagree on exactly one variable: for $xy$ and $x'z$ the consensus is $yz$ — logically free on all 8 rows, physically the bridge that holds the wire through the transition.",
      },
      {
        term: 'Consensus factor',
        def: "The POS dual of the consensus term: for $(x + y)$ and $(x' + z)$ the consensus factor is $(y + z)$; multiplying it in removes the static-0 hazard without changing the function.",
      },
    ],
  },
  {
    kind: 'formula',
    name: 'The consensus cover law',
    latex: "xy + x'z = xy + x'z + yz",
    note: 'Redundant on all 8 rows of the truth table, yet with $y = z = 1$ the $yz$ term holds the wire at 1 through the x-change gap — the static-1 cover.',
  },

  { kind: 'heading', text: 'Why the clock won (the honest close)' },

  {
    kind: 'para',
    text: 'Now the honest close, and it is a story about blindness. In 6.1 the race-around condition had three cures — pulse-width discipline, the master-slave pair, edge triggering — and edge triggering won because it turned the question of when the state may change into one global decision. Scaled to whole machines, that decision is the clock, and its power is a blind window. The flip-flops of a synchronous machine sample only inside the setup-and-hold window of 7.5 around each clock edge; between edges, the combinational cloud may glitch as wildly as it pleases, because no storage element is looking. The design obligation shrinks to timing closure — every path settles before the next edge — and every hazard of this chapter is thereby rendered harmless. The asynchronous machine enjoys no blind window: it is level-sensitive, correct in fundamental mode at every instant, so every glitch on a feedback-relevant wire is a real event — a captured 0-glitch, a spurious spike, an essential-hazard double move. Races, essential hazards, static glitches: the itemized bill the clock was quietly paying all along.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The engineering ledger',
    text: 'Asynchronous logic buys speed: it responds the moment its gates settle — no clock period, no idle waiting, no clock tree to feed. The clock buys correctness-by-construction: storage reads only at edges, so any transient that settles before the edge never happened. Neither column is free. The asynchronous designer pays in verification — the machine must be right at every instant, and its races, essential hazards and static glitches must be cured by hand, one adjacency coding, one delay order, one consensus cover at a time. The synchronous designer pays in speed — the period is set by the slowest path — and in the power and skew of the clock network itself. Read both columns before choosing; the honest answer is usually both, in different corners of the same system.',
  },
  {
    kind: 'para',
    text: 'None of this makes asynchronous design a museum piece; it earns its keep exactly where a clock cannot reach. An **arbiter corner** — two requesters, one resource, and no clock on hand to serialize the requests — must decide in fundamental mode, and the arbiter problem you will meet again in computer organization is built right there. A **low-power wait** — a clocked machine burns its clock tree while polling a flag that changes once a second, while an asynchronous waiter sits perfectly still until the request arrives — spends nothing while idle. A **handshake interface** — a request and an acknowledge crossing between two domains that no single clock governs — is asynchronous by definition, and it stands on the doorstep of computer organization. Fundamental mode, races, race-free coding, hazard covers: the toolkit of this chapter is the working toolkit for precisely these corners.',
  },

  { kind: 'heading', text: 'Close' },

  {
    kind: 'para',
    text: 'This lesson took the clock away and watched what fell out: races critical and non-critical, the race-free assignment that removes them, the essential hazard with its delay-order cure, and the combinational cousins with their consensus covers. The next lesson, 8.3, turns the inventory into a procedure — the six-step analysis that labels the feedback paths, writes the excitation equations, plots the transition table, circles the stable cells, names the states into a flow table, and writes the output equations — so auditing a fundamental-mode circuit for races and hazards stops being an art and becomes a checklist, the same disciplined census spirit as the six-step procedure of 4.1. Chapter 9 then hands the whole problem to the synthesis flow: the tool inserts hazard covers automatically, and the consensus term you added by hand in this lesson appears in its netlist by construction. For the GATE lens, keep the classification cold: critical versus non-critical races, the Hamming-distance-1 requirement, and the static, dynamic and essential hazard taxonomy are repeat marks — and the favorite exam question is which cure fits which defect, answered by the list below.',
  },
  {
    kind: 'list',
    items: [
      'A critical race — the final state depends on the order the secondaries flip: re-code the states so every required transition sits at Hamming distance 1 (the race-free assignment).',
      'An essential hazard — unequal delays along two paths from the same input: enforce the delay order and make the affected path the longest; no added logic helps.',
      "A static-1 hazard — the wire dips to 0 where it should hold 1: add the consensus term ($yz$ on the witness $xy + x'z$).",
      "A static-0 hazard — the wire spikes to 1 where it should hold 0: multiply in the consensus factor ($(y + z)$ on the dual $(x + y)(x' + z)$).",
      'A dynamic hazard — three transitions where one was intended: balance the reconvergent paths, or let the sampling discipline of the clock hide the transient.',
      'A glitch between clock edges — invisible to a synchronous machine, fatal to a fundamental-mode machine that must be right at every instant.',
    ],
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "In the 2-level delay model, the wire of $f = xy + x'z$ with $y = z = 1$ is sampled at three instants as $x$ falls from 1 to 0. What is the census?",
        options: ['$[0, 1, 0]$', '$[1, 0, 1]$', '$[1, 1, 0]$', '$[0, 0, 1]$', '$[1, 0, 0]$'],
        answer: 1,
        explain:
          "Correct is $[1, 0, 1]$: before the fall the $xy$ gate holds the wire at 1; inside the gap the $xy$ gate has already dropped while the slower $x'z$ path (inverter, then AND) has not yet answered, so both product gates read 0; once the slow gate rises the wire returns to 1 — a 0-glitch on a constant-1 function, since with $y = z = 1$ the steady-state value is $x + x' = 1$ for both values of $x$. $[0, 1, 0]$ is the census of the static-0 dual, not of this witness. $[1, 1, 0]$ and $[0, 0, 1]$ end or begin at the wrong level — the steady state is 1 on both sides of the change. $[1, 0, 0]$ would mean the slow path never answers, but the $x'z$ gate does rise once the inverter settles.",
      },
      {
        q: "The consensus cure for the static-1 hazard on $f = xy + x'z$ adds which term?",
        options: ['$xz$', "$x'y$", '$y + z$', "$y'z'$", '$yz$'],
        answer: 4,
        explain:
          "Correct is $yz$: the consensus of the pair $xy$ and $x'z$ — product terms that disagree on $x$ and share $y$ and $z$ — is the product of the shared literals. With $y = z = 1$ it reads 1 for both values of $x$, so it holds the wire at 1 through the gap; and it is redundant on all 8 rows, so the function is untouched. $xz$ changes the function — it is 1 on the row $x = 1, z = 1, y = 0$ where $f = 0$. $x'y$ likewise changes it — 1 on the row $x = 0, y = 1, z = 0$ where $f = 0$. $y + z$ is the cure of the dual, a consensus factor for the POS form, and an OR of two literals is not a product term at all. $y'z'$ reads 1 only when $y = z = 0$, exactly when the witness is not on stage — it never bridges anything.",
      },
      {
        q: "The static-0 dual is $g = (x + y)(x' + z)$ with $y = z = 0$. What does the wire do when $x$ rises from 0 to 1, and what is the cure?",
        options: [
          "It walks $0 \\to 1 \\to 0$; multiply in the consensus factor $(y + z)$",
          "It walks $1 \\to 0 \\to 1$; add the consensus term $yz$",
          "It walks $0 \\to 1 \\to 0$; add the consensus term $yz$",
          "It walks $1 \\to 0 \\to 1$; multiply in the consensus factor $(y + z)$",
          'It stays $0$ throughout; no cure is needed',
        ],
        answer: 0,
        explain:
          "Correct: with $y = z = 0$ the steady-state function is $g = x \\cdot x' = 0$, but the $(x + y)$ OR gate rises as soon as $x$ does, while the $(x' + z)$ path — waiting behind the inverter — still reads its old 1; for one interval both sum gates read 1, the AND emits 1, and the wire walks 0 → 1 → 0, the dual census $[0, 1, 0]$. The cure is the dual cure: multiply in the consensus factor $(y + z)$, which reads 0 for both values of $x$ when $y = z = 0$ and clamps the wire at 0. The two options that walk $1 \\to 0 \\to 1$ quote the static-1 census — backwards for a constant-0 wire. Adding the term $yz$ is the wrong algebra: as a factor here it is not redundant, because it forces 0 on the row $x = 0, y = 1, z = 0$ where $g = 1$, so it would change the function instead of merely bridging the gap. And the wire does not stay 0 — the glitch is real between the two gate responses.",
      },
      {
        q: 'A dynamic hazard is best described as:',
        options: [
          'A hazard that appears only in circuits whose inputs change while a clock is high',
          'A 0-glitch on a wire whose steady-state value should be 1',
          'A 1-glitch on a wire whose steady-state value should be 0',
          'Three output transitions where one was intended',
          'A race between two secondary variables inside a feedback loop',
        ],
        answer: 3,
        explain:
          'Correct: a dynamic hazard is three output transitions where one was intended — for instance 1 → 0 → 1 → 0 when a single 1 → 0 was meant — and it needs three or more unequally delayed paths reconverging on one gate. The 0-glitch on a should-stay-1 wire is the static-1 hazard, the $[1, 0, 1]$ witness of this section; the 1-glitch on a should-stay-0 wire is the static-0 dual — those are the level cousins, where the intended output level never changes. A race between two secondary variables inside a feedback loop is the sequential defect this lesson opened with — races live in the machine, hazards in the combinational cloud. And a dynamic hazard needs no clock at all: it is a delay phenomenon, which is exactly why the asynchronous machine must respect it at every instant while a synchronous one can sample it away.',
      },
      {
        q: 'Which line of the engineering ledger between asynchronous and synchronous design is the honest one?',
        options: [
          'Asynchronous logic is strictly faster, so the clock is obsolete',
          'The clock buys speed and asynchronous logic buys correctness',
          'Asynchronous logic buys speed by responding as soon as gates settle; the clock buys correctness-by-construction at its edges',
          'Asynchronous machines are hazard-free because they have no clock to glitch',
          'A synchronous machine must be correct at every instant, like an asynchronous one',
        ],
        answer: 2,
        explain:
          'Correct: that is the ledger. The asynchronous machine reacts the moment its gates settle — no clock period, no idle waiting — but it must be correct at every instant, because every glitch is a real event. The clocked machine hands correctness to the sampling discipline: flip-flops read only at edges, so any transient that settles before the edge is invisible. The claim that asynchronous logic is strictly faster overstates one column — the speed is real but so is the verification bill, which is why the clock dominates general-purpose machines. The option that gives the clock speed and asynchronous logic correctness swaps the ledger: the clock buys correctness-by-construction and pays in speed, since the period is set by the slowest path. Asynchronous machines are not hazard-free — they are the designs that must live with every hazard. And it is the asynchronous machine that must be right at every instant; the synchronous one only at its edges.',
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
            q: "Walk the static-1 witness. For $f = xy + x'z$ built as a two-level AND-OR network with $y = z = 1$, let $x$ fall from 1 to 0. Give the wire census at the three instants and name the defect.",
            solution: [
              "Take $f = xy + x'z$ with $y = z = 1$ pinned high, so the steady-state function is $f = x + x' = 1$ for both values of $x$ — the wire is meant to sit at a constant 1 through the change.",
              "So, while $x = 1$ the $xy$ gate reads 1, the $x'z$ gate reads 0, and the OR holds the wire at 1.",
              "Now, let $x$ fall: the $xy$ gate sees the new level after one gate delay and drops to 0, but the $x'z$ path must wait for the inverter to flip and then for its AND gate to answer — it is the slower path.",
              "Check the three instants: before the fall the wire reads 1; inside the gap both product gates read 0, so the wire reads 0; after the slow path answers the wire reads 1 — the census $[1, 0, 1]$.",
              "Hence the defect is a 0-glitch on a constant-1 function — a static-1 hazard, caught by the 3-instant census even though the steady-state truth is perfect.",
            ],
            answer: 'The census is $[1, 0, 1]$ — a static-1 hazard on the constant-1 witness.',
            figures: [
              {
                caption:
                  "the top panel — the $xy$ gate drops before the $x'z$ gate answers, and the wire walks $[1, 0, 1]$ across the gap",
                svg: dld82ConsensusSvg(),
              },
            ],
          },
          {
            q: "Apply the consensus cure to the witness of the previous question: add the consensus term, verify the 8-row identity, and explain why the bridge works only in motion.",
            solution: [
              "Take the cover $f = xy + x'z + yz$; the new term is the consensus of the pair $xy$ and $x'z$ — the two products disagree on $x$ and share $y$ and $z$, so the consensus is the product of the shared literals.",
              "So, check redundancy row by row: $yz$ reads 1 only where $y = z = 1$, that is on the rows $011$ and $111$ — and on both rows the original already reads 1 (via $x'z$ on $011$, via $xy$ on $111$), so the two function columns agree on all 8 rows.",
              "Now, check the bridge in motion: with $y = z = 1$ the $yz$ gate outputs 1 for both values of $x$, so it cannot blink while $x$ changes.",
              "Check the gap instant: when the $xy$ gate has dropped and the $x'z$ gate has not yet answered, the OR reads $0 + 0 + 1 = 1$ instead of $0 + 0$ — the wire never dips.",
              "Hence the cover is logically free and dynamically decisive: the function is untouched on all 8 rows, and the transient glitch is gone — one extra gate buys correctness at every instant.",
            ],
            answer:
              "The cover $xy + x'z + yz$ equals $xy + x'z$ on all 8 rows, and with $y = z = 1$ the $yz$ term holds the wire at 1 through the gap.",
            figures: [
              {
                caption:
                  'the bottom panel — the $yz$ term holds the wire at 1 while the two original gates swap roles across the gap',
                svg: dld82ConsensusSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "The static-0 dual. For $g = (x + y)(x' + z)$ with $y = z = 0$, let $x$ rise from 0 to 1. Derive the wire census and the cure by duality.",
            solution: [
              "Take $g = (x + y)(x' + z)$ with $y = z = 0$ pinned low, so the steady-state function is $g = x \\cdot x' = 0$ for both values of $x$ — the wire is meant to sit at a constant 0.",
              "So, while $x = 0$ the $(x + y)$ gate reads 0 and the $(x' + z)$ gate reads 1; the AND holds the wire at 0.",
              "Now, let $x$ rise: the $(x + y)$ OR gate answers after one gate delay, while the $(x' + z)$ path — waiting behind the inverter — still reads its old 1; for one interval both sum gates read 1 and the AND emits $1 \\cdot 1 = 1$.",
              "Check the three instants: 0 before the rise, 1 inside the interval where both sum gates read 1, 0 after the slow gate falls — the dual census $[0, 1, 0]$, a 1-glitch on a constant-0 function.",
              "Now, the cure by duality: multiply in the consensus factor, giving $g = (x + y)(x' + z)(y + z)$; with $y = z = 0$ the factor reads 0 for both values of $x$ and clamps the wire at 0 through the gap.",
              "Hence the static-0 hazard is removed without changing the function on any row — the mirror image of the term-shaped cure on the SOP side.",
            ],
            answer: 'The census is $[0, 1, 0]$; the cure is the consensus factor $(y + z)$ multiplied into the product.',
            figures: [
              {
                caption:
                  'the dual walk and its clamp — both sum gates read 1 mid-transition, and the $(y + z)$ factor holds the wire at 0',
                svg: dld82StaticZeroSvg(),
              },
            ],
          },
          {
            q: 'Classify the four defects and give each cure in one line. (a) From $y = 00$ with excitations $Y = 11$, the order 00 → 10 → 11 and the order 00 → 01 → 11 both settle at the stable 11. (b) One input change should move a secondary from 0 to 1 once; unequal delays from that single input make the machine walk 0 → 1 → 0. (c) $f = xy + x\'z$ with $y = z = 1$ walks $[1, 0, 1]$ when $x$ changes. (d) $g = (x + y)(x\' + z)$ with $y = z = 0$ walks $[0, 1, 0]$ when $x$ changes.',
            solution: [
              'Take (a): the final state is the same stable 11 whichever secondary flips first, so the order does not matter — a non-critical race; the cure is nothing at all, or a race-free assignment (every required transition at Hamming distance 1) to banish the whole class.',
              'So, take (b): a single input change produces the spurious double move 0 → 1 → 0 because two paths from the same input deliver their views in the wrong order — an essential hazard; the cure is delay ordering, making the affected path the longest.',
              "Now, (c): a 0-glitch on a constant-1 combinational wire — a static-1 hazard; the cure is the consensus term $yz$, redundant on all 8 rows yet bridging the gap.",
              "Check (d): a 1-glitch on a constant-0 combinational wire — the static-0 dual; the cure is the consensus factor $(y + z)$ multiplied into the product.",
              'Hence the taxonomy sorts by where the defect lives (feedback machine versus combinational cloud) and by what moves (secondary variables versus one wire level); the dynamic hazard — three transitions where one was intended — appears in none of the four, which is exactly why it is the odd cousin of the census.',
            ],
            answer:
              '(a) non-critical race; (b) essential hazard, delay-order cure; (c) static-1 hazard, consensus term; (d) static-0 hazard, consensus factor.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "Prove the cover is free. Starting from $xy + x'z + yz$, show algebraically that the consensus term is redundant, and explain why a term that never changes the function is still worth a gate.",
            solution: [
              "Take the cover $xy + x'z + yz$ and isolate the new term: write $yz = yz \\cdot 1 = yz(x + x') = xyz + x'yz$, using the identity $x + x' = 1$.",
              "So, the cover becomes $xy + x'z + xyz + x'yz$; now absorb each new piece into an old one: $xy + xyz = xy(1 + z) = xy$ and $x'z + x'yz = x'z(1 + y) = x'z$.",
              "Now, collect the survivors: nothing new is left — the cover collapses back to $xy + x'z$, so the identity $xy + x'z = xy + x'z + yz$ holds on every row.",
              'Check the count: the truth table has 8 rows, and on all 8 the two columns agree — the census that pins the term as logically free.',
              "Hence the engineering point: redundancy is a statement about steady states, but the hazard is a transient — with $y = z = 1$ the $yz$ gate outputs 1 for both values of $x$ and never blinks while the two original gates swap, so the gate buys correctness at every instant at the price of one product term.",
            ],
            answer:
              "The identity $xy + x'z = xy + x'z + yz$ makes the term redundant on all 8 rows; its value is transient — it bridges the gap.",
          },
          {
            q: 'The blind window. A synchronous controller shows a visible glitch on the scope between clock edges, yet every functional test passes. Explain why, and what changes if the same combinational cloud feeds the level-sensitive input of a fundamental-mode machine instead.',
            solution: [
              'Take the scope trace at face value: the wire really does walk $1 \\to 0 \\to 1$ (or the dual) between edges — the static hazard is present in the hardware, not an artifact of the instrument.',
              'So, ask what samples it: the flip-flops of the controller are edge-triggered, and by the setup-and-hold discipline of 7.5 they read the cloud only in the window around each clock edge.',
              'Now, check the glitch against the window: it appears and settles well before the next edge, so no storage element ever sees it — between edges the synchronous machine is blind, which is why every test passes.',
              'Now, the asynchronous contrast: the fundamental-mode machine is level-sensitive at every instant — its latches and feedback loops treat the glitch as a real input event, and the machinery of this chapter (races, essential hazards) says exactly how that turns into a spurious state change.',
              "So, the asynchronous designer must fix the cloud itself: add the consensus cover (the term $yz$ or the dual factor $(y + z)$) so the wire never blinks, or enforce the delay order on the offending paths.",
              'Hence the ledger in one line: the clock buys correctness-by-construction by refusing to look between edges; the asynchronous machine earns its speed by agreeing to be right at every instant.',
            ],
            answer:
              'The edge-triggered sampler never looks between edges, so the settled glitch is invisible; the level-sensitive machine would capture it, so the cloud itself must be cured.',
          },
        ],
      },
    ],
  },
]
