// ---------------------------------------------------------------------------
// Seat 6.1 — part C (sections 5-7): direct inputs; the conversion craft; the
// close. CS RUN 29 swarm. Carries Illustration 2 (the SR→T derivation, table
// to wiring), the three part-C figures, quiz V-DLD61 and the lesson exercises.
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'

export function dld61SrToTSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const arr = (x: number, y: number, c: string) =>
    `<path d="M ${x - 8} ${y - 4} L ${x} ${y} L ${x - 8} ${y + 4} Z" fill="${c}"></path>`
  let s = ''
  s += `<svg viewBox="0 0 560 300" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The SR to T conversion wiring: the T input and the flip-flop's own Q and Q-complement outputs feed two AND gates, whose outputs S equals T times Q-complement and R equals T times Q drive the S and R inputs of the SR flip-flop box.">`
  // panel title
  s += `<text x="282" y="84" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>conversion logic</text>`
  // ---- T input: enters gate 2 upper (y=208), branch rises to gate 1 lower (y=134)
  s += `<text x="10" y="212" font-size="12" fill="${ink}" ${halo}>T</text>`
  s += `<path d="M 24 208 H 244" fill="none" stroke="${accent}" stroke-width="1.8"></path>`
  s += `<path d="M 120 208 V 134 H 244" fill="none" stroke="${accent}" stroke-width="1.8"></path>`
  s += `<circle cx="120" cy="208" r="2.6" fill="${accent}"></circle>`
  s += arr(252, 208, accent)
  s += arr(252, 134, accent)
  // ---- gate 1: S = TQ'
  s += `<path d="M 252 106 H 284 A 20 20 0 0 1 284 146 H 252 Z" fill="${accent2}" fill-opacity="0.06" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<text x="278" y="98" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${warn}" ${halo}>S = TQ′</text>`
  s += `<path d="M 304 126 H 374" fill="none" stroke="${warn}" stroke-width="1.8"></path>`
  s += arr(382, 126, warn)
  // ---- gate 2: R = TQ
  s += `<path d="M 252 196 H 284 A 20 20 0 0 1 284 236 H 252 Z" fill="${accent2}" fill-opacity="0.06" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<text x="278" y="188" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${warn}" ${halo}>R = TQ</text>`
  s += `<path d="M 304 216 H 340 V 186 H 374" fill="none" stroke="${warn}" stroke-width="1.8"></path>`
  s += arr(382, 186, warn)
  // ---- the SR flip-flop box
  s += `<rect x="382" y="90" width="128" height="120" rx="8" fill="none" stroke="${ink}" stroke-width="1.8"></rect>`
  s += `<text x="446" y="108" text-anchor="middle" font-size="13" font-weight="bold" fill="${ink}" ${halo}>SR</text>`
  s += `<path d="M 330 156 H 380" fill="none" stroke="${muted}" stroke-width="1.4"></path>`
  s += `<path d="M 382 150 L 394 156 L 382 162 Z" fill="none" stroke="${ink}" stroke-width="1.4"></path>`
  s += `<text x="334" y="148" font-size="10.5" fill="${muted}" ${halo}>CP</text>`
  s += `<text x="350" y="119" font-size="10.5" fill="${ink}" ${halo}>S</text>`
  s += `<text x="352" y="179" font-size="10.5" fill="${ink}" ${halo}>R</text>`
  // ---- Q' output (top right), wraps the top rail back to gate 1 upper (y=118)
  s += `<path d="M 510 116 H 528" fill="none" stroke="${success}" stroke-width="1.8"></path>`
  s += arr(536, 116, success)
  s += `<text x="522" y="104" text-anchor="middle" font-size="12" font-weight="bold" fill="${success}" ${halo}>Q′</text>`
  s += `<circle cx="518" cy="116" r="2.6" fill="${success}"></circle>`
  s += `<path d="M 518 116 V 52 H 100 V 118 H 244" fill="none" stroke="${success}" stroke-width="1.6"></path>`
  s += arr(252, 118, success)
  // ---- Q output (bottom right), wraps the bottom rail to gate 2 lower (y=224)
  s += `<path d="M 510 194 H 528" fill="none" stroke="${accent2}" stroke-width="1.8"></path>`
  s += arr(536, 194, accent2)
  s += `<text x="522" y="182" text-anchor="middle" font-size="12" font-weight="bold" fill="${accent2}" ${halo}>Q</text>`
  s += `<circle cx="518" cy="194" r="2.6" fill="${accent2}"></circle>`
  s += `<path d="M 518 194 V 272 H 150 V 224 H 244" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
  s += arr(252, 224, accent2)
  s += `</svg>`
  return s
}

export function dld61RaceZoomSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const xs = [110, 178, 246, 314, 382, 450]
  const dm = [144, 212, 280, 348, 416]
  const dn = ['Δ1', 'Δ2', 'Δ3', 'Δ4', 'Δ5']
  let s = ''
  s += `<svg viewBox="0 0 580 246" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The race-around zoom: CP rises and stays high while a level-triggered JK flip-flop with J = K = 1 races — Q complements once per propagation delay, reading 1, 0, 1, 0, 1 across deltas one to five, then holds once CP falls.">`
  s += `<text x="40" y="24" font-size="11" fill="${muted}" ${halo}>level-triggered JK · J = K = 1</text>`
  // the race window band: CP high from x=110 to x=470
  s += `<rect x="110" y="34" width="360" height="134" fill="${danger}" fill-opacity="0.04"></rect>`
  for (const x of xs) {
    s += `<line x1="${x}" y1="34" x2="${x}" y2="168" stroke="${muted}" stroke-width="1" stroke-dasharray="3 4"></line>`
  }
  // CP wave: low, high 110..470, low
  s += `<path d="M 40 64 H 110 V 40 H 470 V 64 H 540" fill="none" stroke="${muted}" stroke-width="1.6"></path>`
  s += `<text x="12" y="56" font-size="12" fill="${ink}" ${halo}>CP</text>`
  s += `<text x="478" y="58" font-size="10.5" fill="${muted}" ${halo}>CP falls</text>`
  // delta labels between the guides
  for (let i = 0; i < 5; i++) {
    s += `<text x="${dm[i]}" y="78" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>${dn[i]}</text>`
  }
  // Q wave: 0 until 178, then 1,0,1,0,1 at each delta
  s += `<path d="M 40 150 H 178 V 126 H 246 V 150 H 314 V 126 H 382 V 150 H 450 V 126 H 540" fill="none" stroke="${accent}" stroke-width="1.8"></path>`
  s += `<text x="12" y="144" font-size="12" fill="${ink}" ${halo}>Q</text>`
  s += `<text x="74" y="166" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>0</text>`
  s += `<text x="212" y="118" text-anchor="middle" font-size="11" font-weight="bold" fill="${accent}" ${halo}>1</text>`
  s += `<text x="280" y="166" text-anchor="middle" font-size="11" font-weight="bold" fill="${accent}" ${halo}>0</text>`
  s += `<text x="348" y="118" text-anchor="middle" font-size="11" font-weight="bold" fill="${accent}" ${halo}>1</text>`
  s += `<text x="416" y="166" text-anchor="middle" font-size="11" font-weight="bold" fill="${accent}" ${halo}>0</text>`
  s += `<text x="495" y="118" text-anchor="middle" font-size="11" font-weight="bold" fill="${accent}" ${halo}>1</text>`
  s += `<text x="290" y="184" text-anchor="middle" font-size="10.5" fill="${danger}" ${halo}>the race window — Q complements once per propagation delay</text>`
  s += `<text x="290" y="212" text-anchor="middle" font-size="12" font-weight="bold" fill="${ink}" ${halo}>Q after Δ1…Δ5 = 1, 0, 1, 0, 1 — the pinned witness</text>`
  s += `<text x="290" y="230" text-anchor="middle" font-size="11" fill="${muted}" ${halo}>the final value depends only on how long CP stayed high</text>`
  s += `</svg>`
  return s
}

export function dld61DirectInputsSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const warn = '#d97706'
  const danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const combos = [
    ['0', '0', '0'],
    ['0', '0', '1'],
    ['0', '1', '0'],
    ['0', '1', '1'],
    ['1', '0', '0'],
    ['1', '0', '1'],
    ['1', '1', '0'],
    ['1', '1', '1'],
  ]
  let s = ''
  s += `<svg viewBox="0 0 580 326" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="Left: a master-slave JK flip-flop box with J, CP and K inputs, Q and Q-complement outputs, and dashed direct preset and clear rails entering from above and below. Right: the override census table — with clear = 0, all eight J, K, CP rows force Q to 0.">`
  // ---- left panel: the JK box with its direct pins
  s += `<rect x="52" y="92" width="180" height="160" rx="8" fill="none" stroke="${ink}" stroke-width="1.8"></rect>`
  s += `<text x="142" y="112" text-anchor="middle" font-size="13" font-weight="bold" fill="${ink}" ${halo}>JK</text>`
  s += `<text x="142" y="126" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>master-slave</text>`
  // clocked inputs: J, CP (dynamic wedge), K
  s += `<text x="8" y="144" font-size="12" fill="${ink}" ${halo}>J</text>`
  s += `<path d="M 24 140 H 52" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 52 136 L 62 140 L 52 144 Z" fill="${ink}"></path>`
  s += `<text x="8" y="175" font-size="12" fill="${ink}" ${halo}>CP</text>`
  s += `<path d="M 26 171 H 52" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 52 165 L 64 171 L 52 177 Z" fill="none" stroke="${ink}" stroke-width="1.4"></path>`
  s += `<text x="8" y="206" font-size="12" fill="${ink}" ${halo}>K</text>`
  s += `<path d="M 24 202 H 52" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 52 198 L 62 202 L 52 206 Z" fill="${ink}"></path>`
  // outputs
  s += `<path d="M 232 140 H 256" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 256 136 L 264 140 L 256 144 Z" fill="${ink}"></path>`
  s += `<text x="268" y="144" font-size="12" fill="${ink}" ${halo}>Q</text>`
  s += `<path d="M 232 202 H 256" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 256 198 L 264 202 L 256 206 Z" fill="${ink}"></path>`
  s += `<text x="268" y="206" font-size="12" fill="${ink}" ${halo}>Q′</text>`
  // direct pins, dashed: they act without the clock
  s += `<text x="105" y="46" text-anchor="middle" font-size="12" font-weight="bold" fill="${warn}" ${halo}>PRE′</text>`
  s += `<path d="M 105 52 V 92" fill="none" stroke="${warn}" stroke-width="1.6" stroke-dasharray="5 4"></path>`
  s += `<path d="M 100 92 L 105 102 L 110 92 Z" fill="${warn}"></path>`
  s += `<path d="M 105 292 V 252" fill="none" stroke="${warn}" stroke-width="1.6" stroke-dasharray="5 4"></path>`
  s += `<path d="M 100 252 L 105 242 L 110 252 Z" fill="${warn}"></path>`
  s += `<text x="105" y="304" text-anchor="middle" font-size="12" font-weight="bold" fill="${warn}" ${halo}>CLR′</text>`
  // ---- right panel: the override census
  s += `<text x="426" y="56" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${ink}" ${halo}>clear = 0 — the override census</text>`
  s += `<text x="426" y="72" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>all eight (J, K, CP) combinations</text>`
  s += `<text x="340" y="92" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${ink}" ${halo}>J</text>`
  s += `<text x="386" y="92" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${ink}" ${halo}>K</text>`
  s += `<text x="436" y="92" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${ink}" ${halo}>CP</text>`
  s += `<text x="512" y="92" text-anchor="middle" font-size="11.5" font-weight="bold" fill="${ink}" ${halo}>Q</text>`
  s += `<line x1="300" y1="100" x2="548" y2="100" stroke="${muted}" stroke-width="1"></line>`
  for (let i = 0; i < 8; i++) {
    const y = 120 + 22 * i
    if (i % 2 === 1) {
      s += `<rect x="300" y="${y - 14}" width="248" height="20" fill="${ink}" fill-opacity="0.03"></rect>`
    }
    s += `<text x="340" y="${y}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${combos[i][0]}</text>`
    s += `<text x="386" y="${y}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${combos[i][1]}</text>`
    s += `<text x="436" y="${y}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${combos[i][2]}</text>`
    s += `<rect x="488" y="${y - 14}" width="48" height="20" rx="4" fill="${danger}" fill-opacity="0.08" stroke="${danger}" stroke-width="1.2"></rect>`
    s += `<text x="512" y="${y}" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${danger}" ${halo}>0</text>`
  }
  s += `<text x="426" y="298" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>preset = 0 forces Q = 1 on the same 8 rows</text>`
  s += `</svg>`
  return s
}

export const blocks61c: Block[] = [
  // ---------------------------------------------------------------- section 5
  { kind: 'heading', text: 'Direct inputs: asynchronous preset and clear' },
  { kind: 'para', text: 'Everything the clocked inputs promise is conditional. $J$, $K$ and CP decide the next state — but only at an edge, and only in obedience to the clocked discipline, which leaves the flip-flop helpless at the moment that matters most: power-up. When supply first reaches a register, every cell wakes in an arbitrary state, 0 or 1, decided by noise and transient physics, and a machine started in an unknown state cannot be trusted to do anything at all. The clocked inputs cannot repair this in one stroke either: they act one edge at a time, and until the present state is known, not even the effect of the next edge can be predicted. What the register needs is a way to FORCE the state — immediately, with the clock neither consulted nor required. That is the job of the direct inputs: asynchronous preset and asynchronous clear, two extra pins that reach inside the cell and clamp it.' },
  { kind: 'para', text: 'The word asynchronous is doing precise work: the direct pins act whether CP is 0 or 1, mid-pulse or between pulses, before the first pulse has ever arrived. On typical packages both pins are active-low — preset = 0 forces the cell to 1, clear = 0 forces it to 0 — so their idle value 1 quietly means "do nothing". The engine ran the honest audit for us: holding clear = 0, it walked a JK flip-flop through all eight $(J, K, CP)$ combinations — both clock levels crossed with all four data pairs — and Q read 0 every single time. The clocked inputs were not merely outvoted; they were fully overridden, as if the cell had been lifted out of its circuit. The mirror census holds at the other pin: preset = 0 forces Q = 1 on the same eight combinations.' },
  { kind: 'table', caption: 'The direct-input override census (engine-verified)', head: ['Direct input', 'J, K, CP', 'Q'], rows: [
    ['clear = 0', 'all 8 combinations', '0 — forced; the clock is fully overridden'],
    ['preset = 0', 'all 8 combinations', '1 — forced; the clock is fully overridden'],
    ['clear = preset = 0', 'any combination', 'invalid — set and clear fighting; never wire this'],
  ] },
  { kind: 'figure', caption: 'A master-slave JK with its direct pins: the preset rail enters from above, the clear rail from below, drawn dashed because they act with no clock pulse required. Right, the override census: with clear = 0, all eight (J, K, CP) rows force Q = 0 — and the preset mirror forces Q = 1 on the same eight.', svg: dld61DirectInputsSvg() },
  { kind: 'para', text: 'This override is the foundation of the master-reset ritual. A sequential machine is only as good as its promise that the register starts in a known state, and the ritual delivers that promise in one move: after power-up, hold clear = 0 for as long as one pulse period — the clock may be running or stalled, it makes no difference — then release. Every flip-flop in the register now reads 0, and the machine sits in its reset state, the all-zero code that our detectors and counters of 6.2 through 6.4 start from. Notice the quiet convention this buys: state 0 is almost always the reset state because reset is free — one shared rail, held low once, zeroes the whole register, which is the storage-register idea of section 1.6 grown a forcing pin. And when 6.3 spends the rows of an unreachable state as synthesis don\'t-cares, the licence always carries the same small print — "provided a reset is guaranteed" — and this pin is the guarantee being named.' },
  { kind: 'para', text: 'Why must the direct clear reach BOTH stages of a master-slave pair? Follow the output. While CP is high the slave drives Q and the master is free to change; a clear that clamped only the master would leave the slave broadcasting the stale bit until the next negative edge — up to one full pulse of wrong output after the "reset". A clear wired only to the slave fails in mirror image: the un-clamped master keeps the old bit and re-infects the slave at the very next negative edge, so the "reset" would last half a pulse. The cure is structural — inside the package the direct rails clamp master and slave together, so the forced state is the state on the pins at every instant of the override. The same argument governs the preset rail and the internal stages of an edge-triggered cell, which is why datasheets draw preset and clear entering the box itself rather than the clocked logic around it.' },
  { kind: 'terms', items: [
    { term: 'Direct inputs', def: 'the asynchronous preset and clear pins of a flip-flop: extra inputs that force the cell to 1 or 0 immediately, without a clock pulse and in override of every clocked input.' },
    { term: 'Override', def: 'the direct pins\' authority over the cell: with clear = 0, Q = 0 on all eight (J, K, CP) combinations — the clock and the data inputs are not consulted at all.' },
    { term: 'Master reset', def: 'the power-up ritual: assert clear (or preset) until every flip-flop sits at the chosen start state, then release into clocked operation from a known state.' },
  ] },
  { kind: 'callout', tone: 'warn', title: 'Never assert both direct inputs', text: 'Preset and clear at 0 together is the forbidden pair reborn at pin level: one rail commands a set, the other a reset, and the internal latch does what the basic SR latch of section 2 always did under S = R = 1 — it lands on an invalid output pair, and releasing the two lows together is a race whose winner is gate physics, not your design. Each rail alone is a guaranteed override; the two together are guaranteed nothing. Wire the controller so the two lows can never coincide — and prefer a reset strategy that uses exactly one of them.' },
  // ---------------------------------------------------------------- section 6
  { kind: 'heading', text: 'The conversion craft: one flip-flop dressed as another' },
  { kind: 'para', text: 'Now the exam repeat — and, quietly, the deepest idea of the lesson. You designed around T flip-flops and opened the parts cabinet to find a shelf of D flip-flops; or the question says "realise a JK using an SR flip-flop" and offers four wirings. The saving observation is that the family is ONE family: every member\'s next state is a function of its inputs and the present Q, so any member can impersonate any other — provided a little conversion logic computes, from the required inputs and Q, the excitation the given cell actually wants to see. Building that logic is flip-flop conversion. The ritual is short enough to memorise and general enough to scale: run it on one cell here, and in 6.3 and 6.4 the same loop — required behaviour, excitation, maps, wiring — grows up into the excitation-table method for whole registers.' },
  { kind: 'algorithm', title: 'The conversion ritual — from the given cell to the required cell', lines: [
    { code: 'write the required cell\'s truth table: (inputs, Q) → Q(t+1)', note: 'the law you must deliver — for a T, the four rows of Q(t+1) = T ⊕ Q' },
    { code: 'append the given cell\'s excitation column, row by row', note: 'read the given cell\'s characteristic table backwards: what inputs force each Q → Q(t+1)?' },
    { code: 'map each given input against (required inputs, Q) and read the minimal cover', note: 'chapter 3\'s maps; X-cells are free, as always' },
    { code: 'wire the functions; clock both cells from the same rail', note: 'one clock — the conversion must not add timing of its own' },
  ], note: 'Four steps, one page, every route in the census.' },
  { kind: 'callout', tone: 'definition', title: 'Excitation table — the reverse gear', text: 'A characteristic table reads forward: given the inputs and Q, what is Q(t+1)? An excitation table reads BACKWARD: given the transition Q → Q(t+1) you want, what must the inputs be? The SR pair asks 0, X for 0 → 0 (a hold needs no reset), 1, 0 for 0 → 1, 0, 1 for 1 → 0, and X, 0 for 1 → 1. The JK is looser still — every row can be bought with one input free: set is 1, X; clear is X, 1; hold is 0, X from 0 or X, 0 from 1; and the toggle rows can also ride J = K = 1. D answers in one line, D = Q(t+1), whatever the transition. T answers a single question — T = 1 exactly when the bit must change. That X-wealth ranking (JK richest, D and T poorest) will price every route below.' },
  { kind: 'table', caption: 'The excitation tables of the four clocked cells', head: ['Transition', 'SR needs', 'JK needs', 'D needs', 'T needs'], rows: [
    ['$0 \\to 0$', '0, X', '0, X', '0', '0'],
    ['$0 \\to 1$', '1, 0', '1, X', '1', '1'],
    ['$1 \\to 0$', '0, 1', 'X, 1', '0', '1'],
    ['$1 \\to 1$', 'X, 0', 'X, 0', '1', '0'],
  ] },
  { kind: 'para', text: 'Watch the ritual run once, end to end, on the route the exam loves best — and let it also show the craft\'s two recurring moves in their natural habitat.' },
  { kind: 'example', title: 'Illustration 2. Dress an SR flip-flop as a T — the full ritual, table to wiring', steps: [
    'Take the required law: a T flip-flop toggles, $Q(t+1) = T \\oplus Q$, so the required truth table has four rows — $(T, Q) = (0, 0) \\to 0$, $(0, 1) \\to 1$, $(1, 0) \\to 1$, $(1, 1) \\to 0$.',
    'So, append the given cell\'s excitation column: $0 \\to 0$ needs $S = 0$ with R free; $1 \\to 1$ needs $R = 0$ with S free; $0 \\to 1$ needs $S = 1, R = 0$; $1 \\to 0$ needs $S = 0, R = 1$.',
    'Now, read the S column against $(T, Q)$: its forced 1 sits at $(1, 0)$ alone, and its one don\'t-care at $(0, 1)$ cannot buy anything cheaper — so $S = TQ\'$. The R column\'s forced 1 sits at $(1, 1)$ alone: $R = TQ$.',
    'Check the wiring on every row: with $T = 0$ both gates deliver 0 — a hold, whatever Q is; with $T = 1$ exactly one gate fires — $S = TQ\'$ when Q = 0 (a set), $R = TQ$ when Q = 1 (a reset) — a toggle, and only a toggle. The illegal pair is structurally dead: $S \\cdot R = TQ\' \\cdot TQ = 0$ on every row, X-cells included.',
    'Hence two AND gates turn the SR into a T — and the engine confirms the toggle law on all 4 of 4 rows.',
  ], answer: 'The conversion wiring is $S = TQ\'$ and $R = TQ$: two AND gates reading T and the cell\'s own outputs, delivering $Q(t+1) = T \\oplus Q$ on 4/4 rows.' },
  { kind: 'figure', caption: 'The SR → T conversion wiring: the T rail feeds both AND gates; the box\'s own $Q$ and $Q\'$ outputs feed back — $Q\'$ into the set gate, $Q$ into the reset gate — and the gate outputs land on $S$ and $R$. With $T = 0$ both gates are quiet (hold); with $T = 1$ exactly one fires: set when $Q = 0$, reset when $Q = 1$.', svg: dld61SrToTSvg() },
  { kind: 'para', text: 'That is one route. The engine has walked all eight, and the full census deserves to be seen in one glance before we derive it.' },
  { kind: 'table', caption: 'The full conversion census — all eight routes engine-verified', head: ['Route', 'Conversion wiring', 'Engine verdict'], rows: [
    ['SR → D', '$S = D$, $R = D\'$', 'D law, 4/4 rows'],
    ['SR → T', '$S = TQ\'$, $R = TQ$', 'T law, 4/4 rows'],
    ['SR → JK', '$S = JQ\'$, $R = KQ$', 'JK law, 8/8 rows'],
    ['JK → D', '$J = D$, $K = D\'$', 'D law, 4/4 rows'],
    ['JK → T', '$J = K = T$', 'T law, 4/4 rows'],
    ['D → T', '$D = T \\oplus Q$', 'T law, 4/4 rows'],
    ['D → JK', '$D = JQ\' + K\'Q$', 'JK law, 8/8 rows'],
    ['T → JK', '$T = JQ\' + KQ$', 'JK law, 8/8 rows'],
  ] },
  { kind: 'para', text: 'THE SR AS BASE — three routes. For SR → D the required law is $Q(t+1) = D$: the excitation column asks the SR for a set-or-hold whenever D = 1 and a reset-or-hold whenever D = 0, and the maps collapse to $S = D$, $R = D\'$ — one inverter and a wire. Pause on what that wiring is: the D flip-flop of section 3 is exactly this conversion soldered permanent, the inverter pre-wired between the pins of an SR skeleton. For SR → T we have just walked the whole ritual in Illustration 2 — $S = TQ\'$, $R = TQ$, two AND gates. For SR → JK the required table is the full eight-row JK law, and the maps read $S = JQ\'$, $R = KQ$: the set gate may fire only when the cell sits at 0 and J asks for 1, the reset gate only when the cell sits at 1 and K asks for 0 — and the illegal pair dies structurally, $S \\cdot R = JQ\' \\cdot KQ = 0$, which is precisely the JK-refinement law of section 3. The refinement and this conversion route are one and the same wiring.' },
  { kind: 'para', text: 'THE JK AS BASE — two routes, and the cheapest conversions in the census. JK → D reads $J = D$, $K = D\'$: with D = 1 the pair 1, 0 forces the next state to 1 from either present state, and with D = 0 the pair 0, 1 forces 0 — one inverter, mirroring the SR route. JK → T is the census bargain: the excitation for a toggle is simply $J = K = 1$ and for a hold $J = K = 0$, so the entire conversion is one wire — tie both pins to T and spend no gate at all. The X-wealth of the JK excitation table is paying that bill, and the reason deserves saying aloud: a base whose transitions can be bought with one input free is a base that converts cheaply — every other route in the census pays at least one gate for the same costume.' },
  { kind: 'para', text: 'THE D AS BASE — the most obedient cell to feed, and the most expensive to costume. The D law is $Q(t+1) = D$: the cell merely loads, so the conversion\'s whole job is to COMPUTE the required next state and hand it to the D pin. For D → T the required next state is the toggle law itself, so $D = T \\oplus Q$ — one XOR gate, the "feed the XOR" route: with T = 0 it hands the cell $D = Q$, the perfect hold; with T = 1 it hands over $D = Q\'$, the perfect complement. For D → JK the required next state is the entire JK characteristic equation, $D = JQ\' + K\'Q$ — two inverters feeding an AND-OR network, the priciest wiring in the census. The pattern is the lesson: converting INTO D is cheap, because D forgives — it never consults Q; converting OUT of D costs gates, because the conversion must do the consulting on D\'s behalf.' },
  { kind: 'para', text: 'THE T AS BASE — one route, and it states the toggle\'s exact price. To dress a T as a JK, the T input must fire precisely when the JK would change the bit: a change is demanded when $J = 1$ with the cell at 0 (the set rows) and when $K = 1$ with the cell at 1 (the clear rows), so $T = JQ\' + KQ$. Check it around the corners: $J = 1, Q = 0$ gives T = 1 and the T cell toggles up to 1; $K = 1, Q = 1$ gives T = 1 and it toggles down to 0; $J = K = 1$ gives $T = Q\' + Q = 1$ — the JK\'s famous toggle, delivered honestly; $J = K = 0$ gives T = 0 — the hold. The engine confirms the JK law on 8/8 rows, at the price of two ANDs and an OR.' },
  { kind: 'para', text: 'Read the census as a whole and two ideas recur. The first is GATE BY Q: $S = JQ\'$, $R = KQ$, $T = JQ\' + KQ$, $D = JQ\' + K\'Q$ — four different routes, one move: consult the present state to decide which action the required inputs imply. This is feedback in miniature, the cell\'s own output reaching around into its own input logic — the seed of everything the rest of the chapter builds, for 6.2 will trace exactly such wires backwards to reconstruct a state table, and 6.4 will design them forwards. The second idea is FEED THE XOR: wherever the required behaviour is "complement the bit", the XOR appears — $D = T \\oplus Q$ is the conversion, and the T law $Q(t+1) = T \\oplus Q$ is the same sentence spoken as a characteristic equation. Toggle means XOR; the family has been telling us so since section 3.' },
  { kind: 'callout', tone: 'insight', title: 'One family, eight doors', text: 'The eight routes are not eight tricks; they are one ritual run eight times — and the engine has walked them all, 8/8 routes green. Read as a whole, the census is an engineering menu: convert out of the JK when you can, because its X-cells make the wiring vanish; convert into the D when you can, because it merely loads; and expect the SR and the T to charge for what the JK gives free. When 6.4 later prices a whole counter in JK versus D and finds the JK\'s don\'t-cares worth a three-literal win, that verdict is this census scaled up from one bit to a register.' },
  { kind: 'formula', name: 'SR → T conversion', latex: "S = TQ',\\; R = TQ", note: 'two AND gates on an SR box deliver the toggle law on 4/4 rows' },
  { kind: 'formula', name: 'D → T conversion', latex: 'D = T \\oplus Q', note: 'one XOR gate: hold when T = 0, complement when T = 1' },
  // ---------------------------------------------------------------- section 7
  { kind: 'heading', text: 'The close: flip-flops are the atoms of state' },
  { kind: 'para', text: 'Look at what the lesson assembled, in order. Two cross-coupled gates held a bit by pure feedback; a clocked discipline made changing that bit a discrete, deliberate event; a family census — SR, D, JK, T — filled one law apiece; the race-around was exposed and cured three ways, the master-slave timeline and the edge trigger among them; and the direct inputs reached past all of it at pin level. The product is small enough to hold in one hand and central enough to carry the chapter: one bit, reliably stored, reliably changed, reliably forced — the atom of state. Every machine from here on is these atoms in combination, because the state of a sequential circuit IS the contents of its flip-flops, and nothing else.' },
  { kind: 'para', text: 'The road forward is short and steep. Lesson 6.2 takes circuits built from flip-flops and reads them backwards to their state tables — the analysis craft, and our first real machines. 6.3 asks when two machines are the same machine, then re-codes them; 6.4 runs the design pipeline forwards onto counters. Chapter 7 assembles the atoms into banks: registers are flip-flops on a shared clock rail, counters are registers wired to walk their own codes, and the memory unit grants chapter 5\'s "logic as memory" the one thing a read-only fabric never had — a write line. Beyond that, Computer Organization and Architecture builds the register-transfer machine on exactly these cells, and every one of those subjects opens by asking what the flip-flops hold. The exam asks first, which is the lens below.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens', text: 'Flip-flop questions are among the fastest marks in the exam\'s Digital Logic section. Know cold: the characteristic equations ($Q(t+1) = S + R\'Q$ with $SR = 0$; $= D$; $= JQ\' + K\'Q$; $= T \\oplus Q$); the conversion census — one-question material, and the eight-route table above is the whole of it; the race-around (level JK, J = K = 1, CP held high: Q complements every propagation delta, witness 1, 0, 1, 0, 1) with the master-slave timeline 000 → 110 → 110 → 011 → 011; and the direct-input override — clear = 0 forces Q = 0 on all eight (J, K, CP) combinations. Excitation tables with their X-cells are the working tool behind both conversions and 6.4\'s counter design: one mark now, a method later.' },
  // ------------------------------------------------------------------- quiz
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'A master-slave JK flip-flop is running when the direct clear is asserted: clear = 0. Across all eight (J, K, CP) combinations, how many leave Q = 1?', options: [
      'All 8 — the clocked inputs still control the cell',
      'Exactly 4 — the rows where J dominates K',
      'None — clear = 0 forces Q = 0 on all eight; the clock and the data pins are fully overridden',
      'Only the row (J, K, CP) = (1, 1, 1), where the toggle would otherwise win',
      'It depends on the present state Q — the clear only works when Q = 1',
    ], answer: 2, explain: 'The engine census is unambiguous: with clear = 0 the cell read Q = 0 on all eight (J, K, CP) rows — both clock levels crossed with all four data pairs — so the answer is "none", option 2. Option 0 inverts the census: the clocked inputs are not weakened during an override, they are bypassed entirely. Option 1 imagines a vote among the data pins; an override holds no elections. Option 3 names the row a designer might fear most — the toggle — but even J = K = 1 with CP high is overridden, exactly as the census shows. Option 4 describes the clocked law\'s habit of depending on the present state; a direct clear FORCES the state whatever it was, which is the whole point of the pin.' },
    { q: 'An SR flip-flop must be dressed as a T flip-flop. Which conversion wiring delivers the toggle law $Q(t+1) = T \\oplus Q$ on all four (T, Q) rows?', options: [
      '$S = TQ\'$ and $R = TQ$',
      '$S = TQ$ and $R = TQ\'$',
      '$S = T$ and $R = T\'$',
      '$S = Q\'$ and $R = Q$',
      '$S = T \\oplus Q$ and $R = T \\oplus Q\'$',
    ], answer: 0, explain: 'Run the ritual: the row $(T, Q) = (1, 0)$ needs a set, so S must be 1 exactly there — $S = TQ\'$; the row $(1, 1)$ needs a reset, so $R = TQ$; and the hold rows keep both gates quiet. The engine confirms the toggle law on 4/4 rows — option 0. Option 1 swaps the gates: from $(1, 0)$ it drives $R = 1$, the cell stays at 0, and the toggle is killed. Option 2 ignores Q: with T = 1 it sets from either state — a data load of the constant 1, not a complement — and with T = 0 it clears, failing both hold rows. Option 3 ignores T entirely and toggles unconditionally every clock. Option 4 borrows the XOR of the D → T route and lands on the illegal pair $S = R = 1$ on the row $(1, 0)$ — an SR cannot be fed both rails at once.' },
    { q: 'A level-triggered JK flip-flop holds J = K = 1 and starts from Q = 0. CP rises and stays high. What does Q read after 1, 2, 3, 4, 5 propagation deltas?', options: [
      '1, 1, 1, 1, 1 — it sets once and stays',
      '0, 0, 0, 0, 0 — nothing may change while CP is high',
      '1, 0, 1, 0, 1, and then it stops — five toggles exhaust the cell',
      '1, 0, 1, 0, 1 — and the final value depends only on how long CP stayed high',
      '0, 1, 0, 1, 0 — the first toggle waits for the second delta',
    ], answer: 3, explain: 'While CP is high the cell is transparent and the JK law collapses to $Q(t+1) = Q\'$: every propagation delta complements Q once, giving 1, 0, 1, 0, 1 across deltas one to five — the pinned witness — so option 3 is right, and its moral is the race-around condition: the final value is a function of pulse width, not of inputs. Option 0 forgets the feedback: with J = K = 1 the cell keeps complementing and never settles. Option 1 inverts the level discipline — holding is what happens when CP is LOW; high is precisely when the race runs. Option 2 invents an exhaustion — a sixth delta would deliver 0; only CP falling stops the race. Option 4 misplaces the first toggle: the first complement lands one delta after the edge, not two, and starting from 0 the first reading must be 1.' },
    { q: 'A master-slave JK pair idles at (CP, master Y, slave Q) = 000 with J = K = 1 held. CP now runs one full pulse — up, then down. Which timeline is the pinned witness?', options: [
      '000 → 011 → 011 → 110 → 110 — the slave moves first',
      '000 → 110 → 110 → 011 → 011 — the master samples at the positive edge, the slave copies at the negative edge',
      '000 → 111 → 111 → 111 — master and slave move together at the positive edge',
      '000 → 100 → 100 → 001 → 001 — the master holds its 0; only the slave ever toggles',
      '000 → 000 → 000 → 000 — nothing moves until CP returns low, and then both move',
    ], answer: 1, explain: 'At the positive edge the master — the only stage enabled while CP is high — samples J = K = 1 and toggles Y to 1, so the state reads 110 with the slave still at 0; at the negative edge the slave copies Y into Q while the now-disabled master holds, giving 011 and then 011 again — the pinned timeline, option 1, one output transition per pulse. Option 0 cannot happen: the slave is disabled while CP is high, so nothing it does can precede the master\'s sample. Option 2 breaks the construction itself — simultaneous movement is the level-triggered behaviour the pair exists to prevent. Option 3 gets the stages\' roles right but denies the master its toggle: with J = K = 1 the enabled master does change, 110 not 100, and once disabled it holds its sample rather than returning to 0. Option 4 mistakes "the slave waits for CP low" for "everything waits" — the master is exactly the stage that does not wait.' },
    { q: 'Which characteristic equation holds on all eight (J, K, Q) rows — the family law with no illegal row anywhere?', options: [
      '$Q(t+1) = S + R\'Q$ with $SR = 0$',
      '$Q(t+1) = JQ + K\'Q$',
      '$Q(t+1) = T \\oplus Q$',
      '$Q(t+1) = JQ\' + KQ$',
      '$Q(t+1) = JQ\' + K\'Q$',
    ], answer: 4, explain: 'The JK law is $Q(t+1) = JQ\' + K\'Q$, engine-verified on 8/8 rows with no constraint and no illegal pair — option 4. Option 0 is the RS law, another family\'s equation, and it drags the constraint $SR = 0$ behind it — exactly the illegal pair the JK was built to remove. Option 1 mis-gates the feedback: at $J = K = 1$ it evaluates to $Q$, a hold — a device that never toggles. Option 2 is the T law, true of the one-input cell, not of the JK\'s eight rows. Option 3 is the T → JK conversion wiring, $T = JQ\' + KQ$ — the function you would feed a T cell to impersonate a JK, not the JK\'s own law; as a characteristic equation it would force the cell to 1 whenever $J = K = 1$.' },
  ] },
  // -------------------------------------------------------------- exercises
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'A master-slave JK flip-flop with direct preset and clear pins powers up in an unknown state. The designer asserts clear = 0, walks (J, K, CP) through all eight combinations, then releases the clear and delivers one clock pulse with J = K = 0. (a) What does Q read during the override, on each of the eight rows? (b) What is Q after the release pulse? (c) Why must the package\'s clear rail reach the slave, not just the master?', solution: [
        'Take the override law first: with clear = 0 the direct rail wins before the clocked inputs are even consulted — the pinned census forced Q = 0 on all eight (J, K, CP) combinations, both clock levels crossed with all four data pairs.',
        'So, during the override the answer is the same eight times over: Q = 0 — whether CP sits at 0 or at 1, and whatever J and K hold, the clock and the data pins are fully overridden, not merely outvoted.',
        'Now, the release: clear returns to 1, the cell re-enters clocked operation from the known state Q = 0, and the pulse arrives with J = K = 0. The JK law gives $Q(t+1) = JQ\' + K\'Q = 0 + 1 \\cdot Q = Q$, and Q is 0 here — a hold, so Q stays 0, which is precisely what the master-reset ritual banks on.',
        'Check the master-slave half: during the override the slave is the stage driving Q, so a clear wired only to the master would leave the slave broadcasting the stale bit until the next negative edge — up to one full pulse of wrong output after the "reset" — and an un-cleared master would re-infect the slave at the next edge just as fast.',
        'Hence (a) Q = 0 on all eight rows, (b) Q = 0 still — the hold preserves the reset state — and (c) both stages must be clamped together, or the forced state is not the state on the pins.',
      ], answer: '(a) Q = 0 on all 8 combinations; (b) Q = 0 — a hold from the reset state; (c) the slave drives Q and the master re-arms it, so a one-stage clear leaks a stale bit for up to a full pulse.', figures: [
        { caption: 'The direct-input panel: the dashed preset and clear rails act with no clock required, and the override census shows clear = 0 forcing Q = 0 on all eight (J, K, CP) rows.', svg: dld61DirectInputsSvg() },
      ] },
      { q: 'A level-triggered JK flip-flop holds J = K = 1 and starts from Q = 0. CP rises and stays high. (a) List Q after each of the first five propagation deltas. (b) What would Q have been had CP fallen after exactly four deltas? (c) What does the comparison prove about level triggering, and what are the three cures?', solution: [
        'Take the mechanism: while CP is high the cell is transparent to J = K = 1, and the JK law collapses to $Q(t+1) = JQ\' + K\'Q = Q\'$ — every propagation delta complements Q once.',
        'So, count the deltas from Q = 0: delta 1 gives Q = 1, delta 2 gives 0, delta 3 gives 1, delta 4 gives 0, delta 5 gives 1 — the pinned witness 1, 0, 1, 0, 1.',
        'Now, cut the pulse early: had CP fallen after exactly four deltas, the toggling would stop at Q = 0 — same circuit, same inputs, a different final state.',
        'Check the moral: the final value is not a function of the inputs at all; it is a function of HOW LONG CP stayed high — pulse width and gate delays decide the outcome. That is the race-around condition.',
        'Hence (a) 1, 0, 1, 0, 1; (b) 0; and (c) level triggering cannot host a toggling cell until it is cured — by pulse-width discipline, by the master-slave construction, or by edge-triggering.',
      ], answer: '(a) 1, 0, 1, 0, 1; (b) 0; (c) the final value depends only on how long CP stayed high — cured by pulse-width discipline, master-slave, or edge-triggering.', figures: [
        { caption: 'The race-around witness: CP high across five propagation deltas, Q complementing once per delta — 1, 0, 1, 0, 1 — then holding once CP falls.', svg: dld61RaceZoomSvg() },
      ] },
    ] },
    { level: 'L2', questions: [
      { q: 'Dress an SR flip-flop as a D flip-flop using the four-step ritual — table, excitation column, maps, wiring. Check the row (D, Q) = (1, 0) explicitly, then name the familiar device the finished wiring turns out to be.', solution: [
        'Take the required law: the D cell must deliver $Q(t+1) = D$ — next state 1 on the rows $(D, Q) = (1, 0)$ and $(1, 1)$, next state 0 on $(0, 0)$ and $(0, 1)$.',
        'So, read the SR excitation column row by row: $0 \\to 0$ needs $S = 0$ with R free; $1 \\to 1$ needs $R = 0$ with S free; $0 \\to 1$ needs $S = 1, R = 0$; $1 \\to 0$ needs $S = 0, R = 1$.',
        'Now, the maps: the S column is 1 at $(1, 0)$ and free at $(1, 1)$ — the whole D = 1 column of the two-variable map — and the cheapest cover reads $S = D$; the R column is 1 at $(0, 1)$ and free at $(0, 0)$ — the D = 0 column — reading $R = D\'$.',
        'Check the row $(D, Q) = (1, 0)$: the wiring drives $S = 1, R = 0$, a clean set, so Q goes to 1 = D as the law demands; the engine confirms the D law on 4/4 rows.',
        'Hence $S = D$, $R = D\'$ — one inverter and a wire — and the finished wiring IS the D flip-flop of section 3: that cell is this conversion, frozen into silicon with the inverter pre-wired between the pins.',
      ], answer: '$S = D$, $R = D\'$ — the SR box with one inverter pre-wired, which is exactly what a D flip-flop is.' },
      { q: 'The toggle routes, both directions. (a) Dress a JK flip-flop as a T. (b) Dress a T flip-flop as a JK. Derive both wirings with the ritual, price each, and explain the asymmetry in the bills.', solution: [
        'Take (a) first: the T law $Q(t+1) = T \\oplus Q$ demands a hold on the T = 0 rows ($0 \\to 0$ and $1 \\to 1$) and a change on the T = 1 rows ($0 \\to 1$ and $1 \\to 0$).',
        'So, consult the JK excitation table: a hold is bought with $J = K = 0$ and a change with $J = K = 1$ — the toggle row the JK owns by right — and the maps collapse to a single wire, $J = K = T$. Cost: zero gates; engine verdict, the T law on 4/4 rows.',
        'Now, (b): the JK\'s eight rows demand a change exactly when $J = 1$ with the cell at 0 (the set rows) or $K = 1$ with the cell at 1 (the clear rows), so the T input — 1 precisely on the change rows — reads $T = JQ\' + KQ$.',
        'Check the corners of (b): $J = K = 1$ gives $T = Q\' + Q = 1$, the toggle; $J = K = 0$ gives T = 0, the hold; $J = 1, Q = 0$ sets; $K = 1, Q = 1$ clears — the JK law on 8/8 rows, engine-verified, at the price of two ANDs and an OR.',
        'Hence (a) is one wire and (b) is a gate network, and the asymmetry is the excitation wealth of the bases: the JK\'s X-cells make it cheap to costume into others, while the T\'s forced table — a 1 on every change row, no freedom anywhere — makes it expensive to costume into the JK\'s full eight-row law.',
      ], answer: '(a) $J = K = T$ — one wire, no gates; (b) $T = JQ\' + KQ$ — two ANDs and an OR; the JK\'s X-cells pay the first bill, the T\'s forced table sets the second.' },
    ] },
    { level: 'L3', questions: [
      { q: 'The D flip-flop as base. (a) Dress a D as a T. (b) Dress a D as a JK. Derive both wirings, check each on its toggle corner, and account for the difference in price.', solution: [
        'Take the D law seriously: the cell merely loads, $Q(t+1) = D$, so the conversion\'s entire job is to compute the required next state and hand it to the D pin.',
        'So, for (a) the required next state is the T law\'s $Q(t+1) = T \\oplus Q$; handing it over gives $D = T \\oplus Q$ directly — one XOR gate. Check the toggle corner: $T = 1, Q = 1$ gives $D = 0$, the cell clears — a complement; and $T = 0$ gives $D = Q$, the perfect hold.',
        'Now, (b): the required next state is the JK characteristic equation itself, so $D = JQ\' + K\'Q$ — two inverters ($Q\'$ and $K\'$) feeding an AND-OR network, the priciest wiring in the census.',
        'Check the toggle corner of (b): $J = K = 1$ gives $D = 1 \\cdot Q\' + 0 \\cdot Q = Q\'$ — the cell loads the complement and the bit toggles; the engine confirms the JK law on 8/8 rows (and 4/4 for part (a)).',
        'Hence (a) costs one XOR and (b) costs an AND-OR network plus two inverters: D never consults Q, so any required behaviour that reads Q — toggle, JK gating — must be built for it gate by gate. That is the "feed the XOR" and "gate by Q" ideas with their price tags attached.',
      ], answer: '(a) $D = T \\oplus Q$ — one XOR gate; (b) $D = JQ\' + K\'Q$ — an AND-OR network with two inverters; D forgives nothing that reads Q.' },
      { q: 'The wiring panel below claims the SR → T conversion is $S = TQ\'$ and $R = TQ$. (a) Verify all four (T, Q) rows against the toggle law. (b) Show the illegal pair S = R = 1 is structurally impossible in this wiring. (c) Count the conversion cost, assuming the package exposes Q and its complement as native outputs.', solution: [
        'Take the wiring from the panel: the T rail feeds both AND gates; the set gate also reads the cell\'s complement output, the reset gate the cell\'s Q — so $S = TQ\'$ and $R = TQ$ reach the box.',
        'So, walk the T = 0 rows: $(0, 0)$ gives $S = 0, R = 0$ — a hold, next state 0 as the law demands; $(0, 1)$ gives the same quiet pair — a hold, next state 1; both rows agree with $Q(t+1) = T \\oplus Q$.',
        'Now, the T = 1 rows: $(1, 0)$ gives $S = 1, R = 0$ — a set, next state 1 as required; $(1, 1)$ gives $S = 0, R = 1$ — a reset, next state 0 as required. The toggle law holds on 4/4 rows, the engine\'s verdict exactly.',
        'Check the illegal pair: $S \\cdot R = (TQ\') \\cdot (TQ) = T^2(Q\'Q) = 0$ on every row — the forbidden combination cannot be wired into existence, and no X-cells are even needed to dodge it.',
        'Hence (a) verified on all four rows, (b) $S \\cdot R = 0$ identically — the gating by Q kills the illegal pair by construction — and (c) two 2-input AND gates and nothing else: the native complement output makes the inverter free.',
      ], answer: 'All four rows deliver $Q(t+1) = T \\oplus Q$; $S \\cdot R = 0$ identically; the cost is two AND gates and zero inverters.', figures: [
        { caption: 'The SR → T wiring under audit: T feeds both AND gates, the box\'s $Q$ and $Q\'$ outputs feed back, and the gate outputs land on S and R — two AND gates, zero inverters.', svg: dld61SrToTSvg() },
      ] },
    ] },
  ] },
]
