
// ==================== seat 74 — part-dld74-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.4 — part A (spec sections 1-2 + the bridge to the bus): the wall
// every logic-diagram designer hits and the notation that gets over it; the
// register-transfer statement P: R2 <- R1 read precisely; THE GRAMMAR CENSUS
// (register naming, the five basic symbols, the conditional form, the timing
// law with 7.1's clocked register discipline as semantics); the shared-bus
// multiplexer panel as the bridge into part B. CS RUN 30 swarm. Carries the
// two part-A SVG builders:
//   dld74GrammarSvg — the grammar panel: one register-transfer statement
//     exploded into its five parts (control function, colon, destination,
//     arrow, source) with the two-condition clock semantics on a two-trace
//     strip below (section 1);
//   dld74BusSvg — the bus multiplexer panel: 4 source registers
//     0000/0101/1010/1111, 2 select bits, the shared highway, sel = 10
//     selecting R2 = 1010 as the one driver (the bridge that closes this
//     part).
// Parts b/c import nothing from here; they only CALL these builders.
// Illustration numbering note: this part opens with Illustration 1 (reading
// one register-transfer statement aloud); downstream parts continue from
// Illustration 2.
// ---------------------------------------------------------------------------

export function dld74GrammarSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 720 408" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The grammar panel: a register-transfer statement P colon R2 left-arrow R1, written large with each part colour-coded and joined by leader lines to five explanation cards — the violet control function P (a Boolean of state and control lines, arming the transfer only while 1), the colon dividing WHEN from WHAT, the blue destination R2 (the receiver whose whole word is replaced on the firing pulse), the green arrow (a copy, never a move), and the amber source R1 (read out during the pulse, its word survives unchanged). Below, a two-trace timing strip shows the firing law: the clock CP as four step-squared pulses numbered 0 to 3, and the control function P high only across pulse 2; a dashed vertical line marks the rising edge of pulse 2, the only edge where both conditions hold and the transfer fires.">`
  s += `<text x="360" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}" ${halo}>one register-transfer statement, exploded into its parts</text>`
  // ---- the statement itself, glyph by glyph (spaced apart on purpose) ----
  s += `<text x="252" y="122" text-anchor="middle" font-size="38" font-weight="700" fill="${accent2}" ${halo}>P</text>`
  s += `<text x="288" y="122" text-anchor="middle" font-size="36" font-weight="600" fill="${ink}" ${halo}>:</text>`
  s += `<text x="322" y="122" font-size="36" font-weight="600" fill="${accent}" ${halo}>R<tspan dy="10" font-size="22" font-weight="600">2</tspan></text>`
  s += `<text x="400" y="122" text-anchor="middle" font-size="36" font-weight="600" fill="${success}" ${halo}>←</text>`
  s += `<text x="436" y="122" font-size="36" font-weight="600" fill="${warn}" ${halo}>R<tspan dy="10" font-size="22" font-weight="600">1</tspan></text>`
  // ---- leader lines from each part down to its card (no two cross) ----
  s += `<line x1="252" y1="142" x2="80" y2="176" stroke="${accent2}" stroke-width="1.2"></line>`
  s += `<circle cx="252" cy="142" r="2.5" fill="${accent2}"></circle>`
  s += `<line x1="288" y1="142" x2="220" y2="176" stroke="${muted}" stroke-width="1.2"></line>`
  s += `<circle cx="288" cy="142" r="2.5" fill="${muted}"></circle>`
  s += `<line x1="340" y1="142" x2="360" y2="176" stroke="${accent}" stroke-width="1.2"></line>`
  s += `<circle cx="340" cy="142" r="2.5" fill="${accent}"></circle>`
  s += `<line x1="400" y1="142" x2="500" y2="176" stroke="${success}" stroke-width="1.2"></line>`
  s += `<circle cx="400" cy="142" r="2.5" fill="${success}"></circle>`
  s += `<line x1="454" y1="142" x2="640" y2="176" stroke="${warn}" stroke-width="1.2"></line>`
  s += `<circle cx="454" cy="142" r="2.5" fill="${warn}"></circle>`
  // ---- the five cards (tops at y = 176, all 130 wide) ----
  s += `<rect x="15" y="176" width="130" height="88" rx="8" fill="${accent2}" fill-opacity="0.07" stroke="${accent2}" stroke-width="1.4"></rect>`
  s += `<text x="80" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="${accent2}" ${halo}>control function</text>`
  s += `<text x="80" y="214" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>Boolean of state and</text>`
  s += `<text x="80" y="228" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>control lines — the</text>`
  s += `<text x="80" y="242" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>transfer is armed</text>`
  s += `<text x="80" y="256" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>only while P = 1</text>`
  s += `<rect x="155" y="176" width="130" height="88" rx="8" fill="${ink}" fill-opacity="0.05" stroke="${muted}" stroke-width="1.4"></rect>`
  s += `<text x="220" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="${ink}" ${halo}>the colon</text>`
  s += `<text x="220" y="214" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>divides the WHEN</text>`
  s += `<text x="220" y="228" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>from the WHAT</text>`
  s += `<text x="220" y="242" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>of the statement</text>`
  s += `<rect x="295" y="176" width="130" height="88" rx="8" fill="${accent}" fill-opacity="0.07" stroke="${accent}" stroke-width="1.4"></rect>`
  s += `<text x="360" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="${accent}" ${halo}>destination R2</text>`
  s += `<text x="360" y="214" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>the receiver — its</text>`
  s += `<text x="360" y="228" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>whole word is</text>`
  s += `<text x="360" y="242" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>replaced on the</text>`
  s += `<text x="360" y="256" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>firing pulse</text>`
  s += `<rect x="435" y="176" width="130" height="88" rx="8" fill="${success}" fill-opacity="0.07" stroke="${success}" stroke-width="1.4"></rect>`
  s += `<text x="500" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="${success}" ${halo}>the arrow</text>`
  s += `<text x="500" y="214" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>points at the</text>`
  s += `<text x="500" y="228" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>receiver: the word</text>`
  s += `<text x="500" y="242" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>is copied — never</text>`
  s += `<text x="500" y="256" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>moved</text>`
  s += `<rect x="575" y="176" width="130" height="88" rx="8" fill="${warn}" fill-opacity="0.07" stroke="${warn}" stroke-width="1.4"></rect>`
  s += `<text x="640" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="${warn}" ${halo}>source R1</text>`
  s += `<text x="640" y="214" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>read out during</text>`
  s += `<text x="640" y="228" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>the pulse — its</text>`
  s += `<text x="640" y="242" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>word survives</text>`
  s += `<text x="640" y="256" text-anchor="middle" font-size="10" fill="${ink}" ${halo}>unchanged</text>`
  // ---- the timing strip: CP pulses 0..3, P high only across pulse 2 ----
  s += `<text x="360" y="288" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>the timing law — both conditions must hold at the same moment</text>`
  s += `<text x="118" y="313" text-anchor="end" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>CP</text>`
  s += `<path d="M128,318 H160 V300 H204 V318 H280 V300 H324 V318 H400 V300 H444 V318 H520 V300 H564 V318 H648" fill="none" stroke="${ink}" stroke-width="1.8"></path>`
  s += `<text x="182" y="334" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>0</text>`
  s += `<text x="302" y="334" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>1</text>`
  s += `<text x="422" y="334" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>2</text>`
  s += `<text x="542" y="334" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>3</text>`
  s += `<text x="118" y="362" text-anchor="end" font-size="11.5" font-weight="600" fill="${accent2}" ${halo}>P</text>`
  s += `<path d="M128,368 H352 V348 H472 V368 H648" fill="none" stroke="${accent2}" stroke-width="1.8"></path>`
  s += `<line x1="400" y1="296" x2="400" y2="374" stroke="${accent}" stroke-width="1.2" stroke-dasharray="4 3"></line>`
  s += `<circle cx="400" cy="300" r="3.5" fill="${accent}"></circle>`
  s += `<circle cx="400" cy="348" r="3.5" fill="${accent}"></circle>`
  s += `<text x="360" y="394" text-anchor="middle" font-size="11" fill="${ink}" ${halo}>pulse 2 is the only pulse where P = 1 — R2 ← R1 fires at that edge and at no other</text>`
  s += `</svg>`
  return s
}

export function dld74BusSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 720 430" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The bus multiplexer panel: four source registers wired into one word-wide 4-to-1 multiplexer — R0 holding 0000, R1 holding 0101, R2 holding 1010, R3 holding 1111. Two violet select lines are set to s1 = 1 and s0 = 0, the code 10, which names R2 (highlighted, holding 1010) as the single driver. The green shared bus band carries the selected word 1010 to any listening register on the right. A small census table lists the four select codes 00, 01, 10, 11 with the word each steers onto the bus, the row for code 10 highlighted.">`
  s += `<text x="360" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}" ${halo}>the shared bus — one highway, one source at a time</text>`
  // ---- the select census table (top right) ----
  s += `<text x="580" y="44" text-anchor="middle" font-size="10.5" font-weight="600" fill="${muted}" ${halo}>the select census — 2 bits name 1 of 4</text>`
  s += `<text x="476" y="58" font-size="11" font-weight="600" fill="${muted}" ${halo}>s1 s0</text>`
  s += `<text x="548" y="58" font-size="11" font-weight="600" fill="${muted}" ${halo}>source</text>`
  s += `<text x="606" y="58" font-size="11" font-weight="600" fill="${muted}" ${halo}>word on the bus</text>`
  s += `<line x1="462" y1="64" x2="706" y2="64" stroke="${grid}" stroke-width="1"></line>`
  s += `<rect x="468" y="114" width="236" height="19" fill="${accent}" fill-opacity="0.10"></rect>`
  s += `<text x="476" y="80" font-size="11.5" fill="${ink}" ${halo}>00</text>`
  s += `<text x="548" y="80" font-size="11.5" fill="${ink}" ${halo}>R0</text>`
  s += `<text x="606" y="80" font-size="11.5" fill="${ink}" ${halo}>0000</text>`
  s += `<text x="476" y="104" font-size="11.5" fill="${ink}" ${halo}>01</text>`
  s += `<text x="548" y="104" font-size="11.5" fill="${ink}" ${halo}>R1</text>`
  s += `<text x="606" y="104" font-size="11.5" fill="${ink}" ${halo}>0101</text>`
  s += `<text x="476" y="128" font-size="11.5" font-weight="700" fill="${accent}" ${halo}>10</text>`
  s += `<text x="548" y="128" font-size="11.5" font-weight="700" fill="${accent}" ${halo}>R2</text>`
  s += `<text x="606" y="128" font-size="11.5" font-weight="700" fill="${accent}" ${halo}>1010</text>`
  s += `<text x="476" y="152" font-size="11.5" fill="${ink}" ${halo}>11</text>`
  s += `<text x="548" y="152" font-size="11.5" fill="${ink}" ${halo}>R3</text>`
  s += `<text x="606" y="152" font-size="11.5" fill="${ink}" ${halo}>1111</text>`
  // ---- the four source registers (left) ----
  const regs = [
    { name: 'R0', top: 62, bits: ['0', '0', '0', '0'], sel: false },
    { name: 'R1', top: 132, bits: ['0', '1', '0', '1'], sel: false },
    { name: 'R2', top: 202, bits: ['1', '0', '1', '0'], sel: true },
    { name: 'R3', top: 272, bits: ['1', '1', '1', '1'], sel: false },
  ]
  for (const r of regs) {
    const c = r.sel ? accent : accent2
    const op = r.sel ? 0.10 : 0.05
    const sw = r.sel ? 2.0 : 1.4
    s += `<rect x="40" y="${r.top}" width="112" height="44" rx="6" fill="${c}" fill-opacity="${op}" stroke="${r.sel ? accent : grid}" stroke-width="${sw}"></rect>`
    for (let i = 0; i < 4; i++) {
      const cx = 48 + i * 22
      s += `<rect x="${cx}" y="${r.top + 9}" width="22" height="26" fill="none" stroke="${r.sel ? accent : grid}" stroke-width="${r.sel ? 1 : 0.8}"></rect>`
      s += `<text x="${cx + 11}" y="${r.top + 27}" text-anchor="middle" font-size="12" font-weight="${r.sel ? 700 : 600}" fill="${r.sel ? accent : ink}" ${halo}>${r.bits[i]}</text>`
    }
    s += `<text x="40" y="${r.top - 6}" font-size="12" font-weight="${r.sel ? 700 : 600}" fill="${r.sel ? accent : ink}" ${halo}>${r.name}</text>`
  }
  s += `<text x="96" y="345" text-anchor="middle" font-size="10.5" fill="${muted}" ${halo}>four source registers</text>`
  // ---- the word-wide multiplexer ----
  s += `<rect x="214" y="52" width="118" height="282" rx="10" fill="${accent}" fill-opacity="0.06" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="273" y="178" text-anchor="middle" font-size="13" font-weight="600" fill="${accent}" ${halo}>4-to-1</text>`
  s += `<text x="273" y="196" text-anchor="middle" font-size="13" font-weight="600" fill="${accent}" ${halo}>mux</text>`
  s += `<text x="273" y="214" text-anchor="middle" font-size="10" fill="${muted}" ${halo}>(word-wide)</text>`
  // input wires: register 2 is the selected driver (accent), the rest muted
  s += `<line x1="152" y1="84" x2="214" y2="84" stroke="${grid}" stroke-width="1.4"></line>`
  s += `<polygon points="214,84 206,80.5 206,87.5" fill="${grid}"></polygon>`
  s += `<line x1="152" y1="154" x2="214" y2="154" stroke="${grid}" stroke-width="1.4"></line>`
  s += `<polygon points="214,154 206,150.5 206,157.5" fill="${grid}"></polygon>`
  s += `<line x1="152" y1="224" x2="214" y2="224" stroke="${accent}" stroke-width="2"></line>`
  s += `<polygon points="214,224 206,220.5 206,227.5" fill="${accent}"></polygon>`
  s += `<line x1="152" y1="294" x2="214" y2="294" stroke="${grid}" stroke-width="1.4"></line>`
  s += `<polygon points="214,294 206,290.5 206,297.5" fill="${grid}"></polygon>`
  // output wire into the bus band
  s += `<line x1="332" y1="193" x2="360" y2="193" stroke="${accent}" stroke-width="2.2"></line>`
  s += `<polygon points="369,193 361,189.5 361,196.5" fill="${accent}"></polygon>`
  // ---- the bus: a shared highway of word width ----
  s += `<text x="508" y="170" text-anchor="middle" font-size="11" font-weight="600" fill="${success}" ${halo}>the shared bus — one wire per bit (4 wires)</text>`
  s += `<rect x="368" y="186" width="280" height="14" rx="7" fill="${success}" fill-opacity="0.16" stroke="${success}" stroke-width="1.6"></rect>`
  s += `<text x="508" y="197" text-anchor="middle" font-size="13" font-weight="700" fill="${ink}" ${halo}>1010</text>`
  s += `<line x1="648" y1="193" x2="678" y2="193" stroke="${success}" stroke-width="2"></line>`
  s += `<polygon points="687,193 679,189 679,197" fill="${success}"></polygon>`
  s += `<text x="688" y="216" text-anchor="end" font-size="10.5" fill="${muted}" ${halo}>to any listening register</text>`
  // ---- the two select bits (violet, the control colour) ----
  s += `<line x1="244" y1="334" x2="244" y2="354" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<text x="244" y="372" text-anchor="middle" font-size="11" font-weight="700" fill="${accent2}" ${halo}>s1 = 1</text>`
  s += `<line x1="304" y1="334" x2="304" y2="354" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<text x="304" y="372" text-anchor="middle" font-size="11" fill="${accent2}" ${halo}>s0 = 0</text>`
  s += `<text x="360" y="398" text-anchor="middle" font-size="11" fill="${ink}" ${halo}>select code s1 s0 = 10 — the multiplexer names R2 as the one driver, and the bus carries 1010</text>`
  s += `</svg>`
  return s
}

export const blocks74a: Block[] = [
  { kind: 'heading', text: '7.4 Register-Transfer: the Machine Language of Design' },
  { kind: 'para', text: "Have you ever followed a recipe? It is a short list of steps: mix the flour, add one egg, stir. Nobody hands you a photograph of the whole kitchen and says 'find the spoon yourself'. A good recipe says what happens, in tiny lines anyone can check. Machines deserve recipes too. So far, this chapter has described every machine as a pair: a logic diagram that shows the gates, and a paragraph that walks the behaviour. The pair served us well. It carried the parallel-load register of 7.1, the counters of 7.2 and the memory array of 7.3. For machines that size — a dozen gates wrapped around a handful of flip-flops — you can put a finger on a wire and follow a bit from its source to its landing. But past a few dozen gates the drawing stops communicating. There is too much to trace, and eyes are not enough. This lesson begins by admitting that limit, because the limit is the reason for everything that follows. What replaces the drawing is not a better picture. It is a written notation — the machine's own recipe book. It is small enough to learn in one sitting. It is precise enough to check like arithmetic. It says what a machine does to its registers, and leaves the gates quietly in the background. It is called the **register-transfer language**, and the claim of this lesson is that its nickname is earned: the machine language of design." },
  { kind: 'heading', text: 'The wall: when the drawing stops talking' },
  { kind: 'para', text: "Watch the wall come closer, like a map that grows and grows. A map of one street is easy. A map of one town is fine. A map of every pipe and wire under a whole city? Nobody can read that at a glance. Section 6.2's analysis examples wired a few flip-flops with a gate or two apiece, and the state diagram was still the honest summary of the machine. Lesson 7.1's universal register wrapped four flip-flops in a mode-select network with a 64-row behaviour census. 7.2's BCD counter stacked four D flip-flops behind a fence of AND–OR gating and then had to audit six unused states. 7.3's array drawing needed a legend just to explain word lines, bit lines and cell taps. Each step added ink. And something less visible grew at the same rate: the fraction of a drawing you can verify by eye. Section 2.4's gate census made the original point — beyond a few dozen gates, a diagram stops being an explanation and becomes a test of patience. You can no longer see which wire feeds which gate without tracing. You certainly cannot see at a glance what the machine does. A processor's datapath contains thousands of gates, and no drawing of it communicates. At that scale every logic diagram is documentation, not description — accurate, checkable, and unread." },
  { kind: 'para', text: "So say exactly what breaks, because the diagnosis decides the cure. A logic diagram is a structural record — it says what connects to what — and structure is precisely what we stop needing at scale. What we need at every scale is the behaviour: which register's word lands in which other register, on what condition, at which pulse. Here is a quiet secret about how you already checked this chapter's machines. You did not re-derive the gating. You said things like *after this pulse the register holds 1011* or *state 0111 falls to 1000 on the next count*. You were already thinking in register transfers — in prose, one small sentence at a time. And from 1.6's storage-register forecast to 7.3's MAR and MBR, the whole book has described its registers exactly that way. The wall, then, is not that machines grow too big to understand. It is that our descriptions were aimed at the wrong level. The cure is a language that lives entirely at the register level. Think of explaining a board game to a friend. You do not photograph the box. You state the rules. A machine language is a small, fixed instruction set that hardware executes verbatim — no interpretation, no ambiguity, no room for style. The register-transfer language offers the same deal one level up: a small fixed notation that clocked hardware executes verbatim, pulse by pulse. What can be written precisely can be checked precisely. And what can be checked can be handed on — to a colleague, to a synthesizer, to the HDL tools of chapter 9." },
  { kind: 'para', text: "Now meet the smallest sentence of the language. It is called a **statement** — one line that says WHEN something happens and WHAT happens. It has exactly two parts, joined by one colon. Left of the colon sits a **control function**: the WHEN. Right of the colon sits a **microoperation**: the WHAT. Here is the one this lesson will wear out, with nothing added and nothing hidden:" },
  { kind: 'equation', latex: 'P:\\ R_2 \\leftarrow R_1', note: "One statement, in full: a control function, a colon, a microoperation. The arrow points at the register that receives. The whole word to its right is what gets copied." },
  { kind: 'para', text: "Read that line with a jeweller's care, because every clause of the reading is load-bearing. WHEN the control function $P$ evaluates to 1 AND a clock pulse arrives, the content of $R_1$ is copied into $R_2$. And $R_1$ is unchanged. Two conditions; two consequences. Try the ifs and see. If $P$ is 0 when the pulse lands, nothing happens: $R_2$ keeps its old word, however long $P$ stays 0 afterwards. If $P$ is 1 between pulses, still nothing happens. Why? A control function is a level, and levels alone never transfer anything. Only the pulse edge commits new bits into flip-flops — exactly as 6.1's edge-triggered promise has held since the first flip-flop of chapter 6. And the transfer is a copy, not a move. The arrow points at the receiver. The whole word on the right is read out. The source keeps every bit it had — like photocopying a page: the copy is yours, the original never leaves the desk. One line, read correctly, is already a complete functional description of one act of hardware. The rest of the lesson builds vocabulary around it — first the grammar, then the transfers, then the arithmetic, logic and shift verbs that make the language worth learning." },
  { kind: 'callout', tone: 'definition', title: 'The register-transfer statement', text: "One line, two parts, one colon: control function, then microoperation — $P:\\ R_2 \\leftarrow R_1$. The control function is the WHEN (a Boolean; the operation is armed while it is 1); the colon divides WHEN from WHAT; the microoperation is the WHAT (the arrow points at the register that receives). The full meaning carries two clauses: at a clock pulse with $P = 1$, the whole word of $R_1$ is copied into $R_2$, and $R_1$ keeps its word. No pulse, or $P = 0$ at the pulse: no transfer. In five-year-old words: read the colon as 'when' and the arrow as 'gets a copy of'. When the switch is on AND the bell rings, the copy hops across. The old word stays where it was. No switch, or no bell: nothing hops." },
  { kind: 'figure', caption: "The grammar panel. One register-transfer statement, $P:\\ R_2 \\leftarrow R_1$, pulled apart into its five parts: the violet control function $P$ (the WHEN — it must be 1 for anything to happen), the colon dividing WHEN from WHAT, the blue destination $R_2$ (the receiver — its whole word is replaced), the green arrow (a copy, never a move), and the amber source $R_1$ (read out; its word survives). Below, the timing law on a two-trace strip: four clock pulses numbered 0–3, and the control $P$ high only across pulse 2 — the transfer fires at that one edge (dotted) and at no other.", svg: dld74GrammarSvg() },
  { kind: 'example', title: 'Illustration 1. Saying one register-transfer statement out loud', steps: [
    "Take the statement $P:\\ R_2 \\leftarrow R_1$ with real words standing in the registers: $R_1$ holds 0101 (that is, 5) and $R_2$ holds 0000. Nothing has happened yet — a statement is a standing order, not an event. It waits for its two conditions, like a door that needs two keys at once.",
    "Now let pulses 0 and 1 arrive while $P = 0$. Check the registers after each edge: $R_2$ still holds 0000. With the control function low the statement is asleep — however many pulses land, none of them is a firing pulse while $P = 0$.",
    "So, raise $P$ to 1 and let pulse 2 arrive: now both conditions hold at the same moment, and the transfer fires. On that edge the four flip-flops of $R_2$ take the bits of $R_1$ — exactly the load path 7.1 wired, with the control function playing the load signal in the per-bit law $d = L \\cdot I + L' \\cdot Q$.",
    "Check both registers after pulse 2: $R_2$ holds 0101, and $R_1$ still holds 0101. The source gave a copy and kept its word — like a photocopy: the original stays on the desk. If you predicted $R_1$ would empty to 0000, you read the arrow as a move; read it again as a copy.",
    "Hence the statement said aloud, in full: 'when $P$ is 1 at a clock pulse, $R_2$ receives the word of $R_1$, and $R_1$ keeps it.' The GATE examination asks precisely this prediction — a statement, some register words, one pulse. And the answer is always one careful reading away.",
  ], answer: "At pulse 2 — the first pulse with $P = 1$ — $R_2$ takes 0101; $R_1$ still holds 0101; pulses 0 and 1 changed nothing." },
  { kind: 'heading', text: 'The grammar census' },
  { kind: 'para', text: "Every language is a word list plus joining rules, and the register-transfer language is small enough to census both in one section: names first, then joiners, then the one law that gives it all meaning. Names first. A register is named by a single capital letter — $A$, $B$, $R$ — or by a short name when the job deserves one, as 7.3's MAR (memory address register) already practised. The naming law's point is simple: a register is ONE object at this level — a word-sized container whose bits move together or not at all. Think of an egg carton: you carry the whole carton, and every cup comes along. When individual bits must be named they take subscripts: a 4-bit register $A$ has bits $A_3 A_2 A_1 A_0$, written most significant bit first — the same labelling 7.1's shift register used for its stages — and the same register may be written parenthetically as $A(0\\text{–}3)$. Parentheses also slice: $A(0)$ names the low bit alone, $A(1\\text{–}3)$ the upper three bits. One confusion flags itself in every examination hall: a subscript on a numbered FAMILY names a register, not a bit. So $R_1$ and $R_2$ are two different registers, while $A_1$ is one bit of $A$. That numbered family is this lesson's working cast: $R_1$ and $R_2$ carry our words through every example that follows." },
  { kind: 'para', text: "The joiners are five small symbols, each with exactly one job, and together they build every sentence the language can say — five bricks that snap sentences together. The transfer arrow $\\leftarrow$ is the verb: it points at the receiver and makes the sentence a copy rather than a move. Everything on the right is read out, and the register named on the left is the only one whose word changes. The colon divides WHEN from WHAT; nothing may stand to its left but a control function. The comma binds microoperations under one control function, and the reading is simultaneous: all of them read the OLD words and all of them land on the same pulse — so the pair $T_1:\\ R_2 \\leftarrow R_1,\\ R_1 \\leftarrow R_2$ is a true swap — each register receiving the other's old word. In any programming language you have used, that swap costs a temporary register. Here it costs nothing: both registers read first, like two friends showing their marbles before they trade. Parentheses name parts of a register. Brackets reach one container further and name a word of memory through an address — $M[SP]$ is the memory word whose address sits in the stack pointer, the convention stack operations live on. Table 1 gathers the census. Learn it as five flashcards, because names plus these five joiners is the entire grammar." },
  { kind: 'table', caption: 'The basic-symbol census: five characters, five jobs — every register-transfer sentence is names joined by these.',
    head: ['Symbol', 'Name', 'One job', 'In a sentence'],
    rows: [
      ['←', 'the transfer arrow', 'copy what is on the right into the receiver the arrow names', '$R_2 \\leftarrow R_1$'],
      [':', 'the control colon', 'divide the WHEN (left) from the WHAT (right)', '$P:\\ R_2 \\leftarrow R_1$'],
      [',', 'the comma', 'join microoperations that fire together, all reading the old words', '$T_1:\\ R_2 \\leftarrow R_1,\\ R_1 \\leftarrow R_2$'],
      ['( )', 'parentheses', 'name a bit or a slice of one register', '$A(0)$ and $A(1\\text{–}3)$'],
      ['[ ]', 'brackets', 'name a memory or stack word through the address inside', '$M[SP]$'],
    ] },
  { kind: 'para', text: "One alternative word order for the WHEN is worth meeting in the wild: the conditional form. Instead of putting the control function before the colon, wrap it in an if–then: If ($T_1$) then ($R_2 \\leftarrow R_1$) says exactly what $T_1:\\ R_2 \\leftarrow R_1$ says — no more, and no less. Translating between the two forms is a favourite examination warm-up, because the translation is always mechanical. When does the conditional form earn its keep? When the WHEN is a compound sentence about the machine's situation. And control functions are allowed to be as rich as any Boolean the combinational chapters ever built. A bare timing signal $T_1$. A timing signal ANDed with a status bit, $T_1 \\cdot C$, where $C$ might be a carry flag saved by an earlier pulse. And the condition $\\text{Count} \\cdot Q_3 Q_2 Q_1 Q_0$ — 7.2's RCO, firing only at its counter's last state 1111 — is a control function observed in the wild. Notice what the colon really is: the border between two kinds of thinking. Left of it lives combinational logic — the WHEN, all of chapter 4's craft. Right of it lives the sequential act — the WHAT, chapter 6's flip-flops doing one word-sized thing on command. A designer who can write both halves holds the whole machine in one line." },
  { kind: 'para', text: "Last comes the law that turns the grammar from notation into semantics: the timing law. A microoperation fires only when its control function is 1 at a clock pulse. Never between pulses. Never on a level alone. Nothing new is being decreed; the law is 7.1's clocked register discipline, restated as the meaning of a sentence. Recall what 7.1 actually built. Every register is a bank of D flip-flops whose D inputs are computed combinationally from whatever the machine offers: inputs, the words of other registers, its own present word. A gating network decides, per pulse, whether the offered word or the held word wins — per bit, $d = L \\cdot I + L' \\cdot Q$. In that law the load signal $L$ is a control function at component level. In a register-transfer statement the control function is $L$ promoted to the machine's vocabulary. Here is a picture to hold onto. While $P = 1$ the source's bits stand at the destination's D inputs — an oscilloscope would show them, live and changing. And nothing happens. Wires are loud; registers are silent. At the pulse edge the flip-flops commit, and the word lands — like a camera: the scene can pose all day, but the picture is taken only when the shutter clicks. Every statement in this book is therefore a claim about clock edges. 6.1's edge triggering is the physics underneath the grammar. And chapter 8 will measure exactly how much the clock is doing, when it studies circuits that dare to remove it." },
  { kind: 'formula', name: 'The timing law of register transfer', latex: '\\text{the operation fires} \\iff (P = 1) \\wedge (\\text{a clock pulse arrives})', note: "Levels arm; pulses commit. No control function? No transfer. No clock pulse? No transfer either. The clocked register discipline of 7.1 is the meaning underneath." },
  { kind: 'callout', tone: 'warn', title: 'Three ways to misread a statement', text: "(1) Reading $\\leftarrow$ as a move: it is a copy — after $R_2 \\leftarrow R_1$, the register $R_1$ holds exactly what it held before. (2) Reading the control function as sufficient: $P = 1$ by itself transfers nothing. The operation waits for the pulse edge, and until then the source's bits merely stand at the destination's inputs. (3) Assuming half a word can move: a plain statement transfers the WHOLE word, all bits on one edge. A slice transfer must be written with parentheses, as $A(0)$ and $A(1\\text{–}3)$ name slices. Each misreading fails the same way — it adds a clause the notation never said." },
  { kind: 'terms', items: [
    { term: 'Register-transfer language', def: "the machine's recipe language: it describes a digital machine as conditional register operations — one statement per line, each a control function, a colon and a microoperation — precise enough to check pulse by pulse and to hand to a synthesizer." },
    { term: 'Microoperation', def: "one tiny operation on the words of one or more registers — a transfer, an arithmetic step, a bit-wise logic step or a shift — finished within one clock pulse." },
    { term: 'Control function', def: "the Boolean that commands a microoperation: the operation fires only at a clock pulse where the control function is 1. Levels arm; pulses commit." },
    { term: 'Bus', def: "a shared set of word-width wires within reach of every register: one chosen source drives it per pulse, and any register may listen — the highway that replaces register-to-register wiring." },
  ] },
  { kind: 'heading', text: 'First sight of the shared bus' },
  { kind: 'para', text: "Grammar settled. Now, what is the first sentence every real machine wants to say? The interregister transfer — copy a word from one working register to another. And it immediately raises a question the notation deliberately does not answer: along which wires does the word physically travel? The naive plan runs a private path from every register to every register it might feed. Count it for four working registers, each needing to reach the other three: $4 \\times 3 = 12$ directed paths, four wires wide apiece — 48 wires for four registers. And the count grows with the square of the register count. Ouch. The engineered answer is the one every city already uses: build a highway. A **bus** is a small shared set of wires — exactly word-width, four wires for 4-bit words — running within reach of every register. A chosen register drives its word onto the highway, and any register can listen and capture what passes. One iron rule keeps the highway honest: only ONE source may drive the bus at a time. Why so strict? If two words drove the same wire at once, they would collide and the bus would carry nonsense — a wired OR at best, garbage at worst. So the highway needs a traffic officer, and the combinational toolkit has one ready." },
  { kind: 'para', text: "The officer is the multiplexer — the part that steers one of many inputs onto one output. It is the mirror image of 5.3's decoder, which lit one of many lines from one input. The census is worth stating once, exactly, because it sizes every bus in this book: with $k$ select bits a multiplexer can name one of $2^k$ sources. Our witness panel uses the smallest honest size, $k = 2$ — two select bits, four source registers. The four registers hold the words 0000, 0101, 1010 and 1111, in select order 00, 01, 10 and 11. Set the select lines to $s_1 s_0 = 10$ and the register named by that code — $R_2$, holding 1010 — is the one driver. The bus carries 1010, and the engine has verified the witness end to end. Nothing else changes hands. The other three words sit in their registers, unharmed and unheard, until some later pulse names their code. And here is the quiet miracle: however many registers hang on it, the bus itself is still four wires — the flat cost that makes the highway worth building. The full interregister-transfer census — the tri-state alternative, the wire-count ledger, the honest comparison of the two — belongs to the next section. The panel below is the machine you will be asked to reason about." },
  { kind: 'figure', caption: "The bus multiplexer panel. Four source registers — $R_0$ = 0000, $R_1$ = 0101, $R_2$ = 1010, $R_3$ = 1111 — each feed a word-wide 4-to-1 multiplexer. The select bits are set to $s_1 s_0 = 10$ — the highlighted row of the census table — so $R_2$ is the one driver, and the shared highway (green) carries its word 1010 to any listening register. The other three words wait in their registers. The bus stays four wires wide however many registers hang on it.", svg: dld74BusSvg() },
  { kind: 'para', text: "The bus panel closes this part and sets the next one's agenda. But it is already enough to reason with — and reasoning with it is the skill examinations test. Given a select code and four register words, can you predict the bus? Try it before moving on. Two honest questions remain open, and both belong to the section ahead. First, enforcement: the multiplexer is one way to keep the one-driver law. Tri-state buffers — gates with a third state Z that disconnects a register's drive entirely — are the other, and each route has a cost story worth telling. Second, the ledger: a bus needs word-width wires however many registers listen — four wires for four registers, four for forty. That flat cost beats the growing one. And beyond transfers, the machine language of design needs its full instruction set: the arithmetic, logic and shift families of microoperation. Each family comes with its own pinned witnesses, each checked the way you just checked this one. Read the statement. Note the register words. Apply the pulse. Say what the registers hold afterwards." },
]

// ==================== seat 74 — part-dld74-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.4 — part B (lesson sections 3-4): the interregister transfer — the
// shared bus, the 4-to-1 multiplexer select census (sources 0000/0101/1010/
// 1111, sel = 10 steers 1010 onto the wires), the tri-state alternative with
// the third state Z, and the honest economy (bus wires = word width); then the
// microoperation census — the arithmetic-logic-shift triad on R1 = 0110 and
// R2 = 0011: addition 1001, the 2’s-complement subtraction route (1100, 1101,
// 10011, 0011), the bit-wise census (0010/0111/0101) and the four-shift
// distinction table on 1011 (shl 0110, shr 0101, cil 0111, cir 1101).
// Builders: dld74ShiftCensusSvg (the four-shift strip) and dld74AluStripSvg
// (the arithmetic-logic census strip). CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The four-shift strip: the register 1011 shown once at the top, then one row
// per microoperation — shl and shr with the lost end bit flagged in red and
// the padded 0 highlighted in blue at the entering seat, cil and cir with the
// wrap bit traced in violet on a path from the departing end to the entering
// end; a small direction arrow above each row marks the walk’s direction.
export function dld74ShiftCensusSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'

  const bitBoxes = (word: string, y: number, hi: number, hiColor: string): string => {
    let s = ''
    for (let j = 0; j < 4; j++) {
      const x = 330 + 30 * j
      const isHi = j === hi
      s += `<rect x="${x}" y="${y}" width="30" height="30" rx="3" fill="${isHi ? hiColor : ink}" fill-opacity="${isHi ? 0.12 : 0.05}" stroke="${isHi ? hiColor : ink}" stroke-width="${isHi ? 1.6 : 1.2}"></rect>`
      s += `<text x="${x + 15}" y="${y + 20}" text-anchor="middle" ${font} font-size="13" font-weight="700" fill="${ink}" ${halo}>${word[j]}</text>`
    }
    return s
  }

  const dirArrow = (y: number, toRight: boolean, c: string): string => {
    if (toRight)
      return (
        `<line x1="330" y1="${y}" x2="440" y2="${y}" stroke="${c}" stroke-width="1.4"></line>` +
        `<polygon points="450,${y} 442,${y - 4} 442,${y + 4}" fill="${c}"></polygon>`
      )
    return (
      `<line x1="450" y1="${y}" x2="340" y2="${y}" stroke="${c}" stroke-width="1.4"></line>` +
      `<polygon points="330,${y} 338,${y - 4} 338,${y + 4}" fill="${c}"></polygon>`
    )
  }

  let s = ''
  s += `<svg viewBox="0 0 740 400" role="img" aria-label="The four-shift census on the register 1011: shift left gives 0110 with the MSB 1 lost and a 0 entering at b0; shift right gives 0101 with the LSB 1 lost and a 0 entering at b3; circulate left gives 0111 with the MSB 1 wrapping to b0; circulate right gives 1101 with the LSB 1 wrapping to b3; the wrap paths are traced in violet and a small arrow above each row marks the direction of the walk.">`
  s += `<text x="30" y="50" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>The four-shift census on R = 1011</text>`
  s += `<text x="345" y="21" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>MSB</text>`
  s += `<text x="435" y="21" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>LSB</text>`
  s += bitBoxes('1011', 30, -1, ink)
  for (let j = 0; j < 4; j++)
    s += `<text x="${345 + 30 * j}" y="77" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>b${3 - j}</text>`

  const rows: Array<{
    op: string
    desc: string
    word: string
    hi: number
    hiColor: string
    left: string
    leftColor: string
    right: string
    rightColor: string
    wrap: string
    toRight: boolean
  }> = [
    { op: 'shl', desc: 'shift left', word: '0110', hi: 3, hiColor: accent, left: 'b3 = 1 lost', leftColor: danger, right: '0 enters at b0', rightColor: accent, wrap: '', toRight: false },
    { op: 'shr', desc: 'shift right', word: '0101', hi: 0, hiColor: accent, left: '0 enters at b3', leftColor: accent, right: 'b0 = 1 lost', rightColor: danger, wrap: '', toRight: true },
    { op: 'cil', desc: 'circulate left', word: '0111', hi: 3, hiColor: accent2, left: '', leftColor: muted, right: '', rightColor: muted, wrap: 'b3 wraps to b0', toRight: false },
    { op: 'cir', desc: 'circulate right', word: '1101', hi: 0, hiColor: accent2, left: '', leftColor: muted, right: '', rightColor: muted, wrap: 'b0 wraps to b3', toRight: true },
  ]
  rows.forEach((r, i) => {
    const y = 120 + 70 * i
    s += dirArrow(y - 8, r.toRight, muted)
    s += `<text x="30" y="${y + 19}" ${font} font-size="13" font-weight="700" fill="${ink}" ${halo}>${r.op}</text>`
    s += `<text x="78" y="${y + 19}" ${font} font-size="11" fill="${muted}" ${halo}>${r.desc}</text>`
    s += bitBoxes(r.word, y, r.hi, r.hiColor)
    if (r.left !== '') {
      s += `<text x="318" y="${y + 19}" text-anchor="end" ${font} font-size="11" font-weight="600" fill="${r.leftColor}" ${halo}>${r.left}</text>`
      s += `<text x="462" y="${y + 19}" ${font} font-size="11" font-weight="600" fill="${r.rightColor}" ${halo}>${r.right}</text>`
    } else {
      if (r.op === 'cil') {
        s += `<path d="M 324 ${y + 15} H 306 Q 294 ${y + 15} 294 ${y + 27} V ${y + 38} Q 294 ${y + 48} 306 ${y + 48} H 474 Q 486 ${y + 48} 486 ${y + 36} V ${y + 27} Q 486 ${y + 15} 474 ${y + 15} H 462" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
        s += `<polygon points="452,${y + 15} 460,${y + 11} 460,${y + 19}" fill="${accent2}"></polygon>`
      } else {
        s += `<path d="M 456 ${y + 15} H 474 Q 486 ${y + 15} 486 ${y + 27} V ${y + 36} Q 486 ${y + 48} 474 ${y + 48} H 306 Q 294 ${y + 48} 294 ${y + 36} V ${y + 27} Q 294 ${y + 15} 306 ${y + 15} H 318" fill="none" stroke="${accent2}" stroke-width="1.6"></path>`
        s += `<polygon points="328,${y + 15} 320,${y + 11} 320,${y + 19}" fill="${accent2}"></polygon>`
      }
      s += `<text x="390" y="${y + 38}" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${accent2}" ${halo}>${r.wrap}</text>`
    }
  })
  s += `</svg>`
  return s
}

// The arithmetic-logic census strip. Top panel, the arithmetic census on
// R1 = 0110 and R2 = 0011 drawn as vertical additions: the adder gives 1001,
// while subtraction runs the 2’s-complement route — the negated subtrahend
// 1101 in blue, the sum 10011 with the carry-out seat flagged red and
// dropped, leaving 0011. Bottom panel, the bit-wise census: the AND, OR and
// XOR columns on the same two words, results in green.
export function dld74AluStripSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const success = '#059669'
  const danger = '#dc2626'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'

  const wordBoxes = (word: string, x0: number, y: number, color: string, isResult: boolean): string => {
    let s = ''
    for (let j = 0; j < 4; j++) {
      const x = x0 + 30 * j
      s += `<rect x="${x}" y="${y}" width="30" height="30" rx="3" fill="${color}" fill-opacity="${isResult ? 0.1 : 0.05}" stroke="${color}" stroke-width="${isResult ? 1.6 : 1.2}"></rect>`
      s += `<text x="${x + 15}" y="${y + 20}" text-anchor="middle" ${font} font-size="13" font-weight="700" fill="${isResult ? color : ink}" ${halo}>${word[j]}</text>`
    }
    return s
  }

  let s = ''
  s += `<svg viewBox="0 0 760 400" role="img" aria-label="The microoperation census on R1 = 0110 and R2 = 0011. Top: the adder computes 0110 plus 0011 = 1001, which is 9; subtraction runs the 2’s complement route — 0011 is complemented to 1100 and incremented to 1101, the adder produces 10011, and dropping the carry-out leaves 0011, which is 3. Bottom: the bit-wise census gives AND 0010, OR 0111 and XOR 0101.">`
  // top panel: the arithmetic census, addition cluster on the left
  s += `<text x="30" y="42" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>Arithmetic census on R1 = 0110 (6), R2 = 0011 (3)</text>`
  s += `<text x="120" y="66" ${font} font-size="11" fill="${muted}" ${halo}>addition</text>`
  s += `<text x="112" y="95" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>R1</text>`
  s += wordBoxes('0110', 120, 76, ink, false)
  s += `<text x="112" y="129" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>+ R2</text>`
  s += wordBoxes('0011', 120, 110, ink, false)
  s += `<line x1="118" y1="142" x2="242" y2="142" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<text x="112" y="167" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>R1 + R2</text>`
  s += wordBoxes('1001', 120, 148, success, true)
  s += `<text x="254" y="167" ${font} font-size="12" font-weight="700" fill="${success}" ${halo}>= 9</text>`
  // subtraction cluster on the right: add the 2’s complement of R2
  s += `<text x="400" y="66" ${font} font-size="11" fill="${muted}" ${halo}>subtraction — add the 2’s complement</text>`
  s += `<text x="392" y="95" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>R1</text>`
  s += wordBoxes('0110', 400, 76, ink, false)
  s += `<text x="392" y="129" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>− R2</text>`
  s += wordBoxes('1101', 400, 110, accent, true)
  s += `<line x1="366" y1="142" x2="524" y2="142" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<rect x="370" y="148" width="30" height="30" rx="3" fill="${danger}" fill-opacity="0.1" stroke="${danger}" stroke-width="1.6"></rect>`
  s += `<text x="385" y="168" text-anchor="middle" ${font} font-size="13" font-weight="700" fill="${danger}" ${halo}>1</text>`
  s += `<text x="362" y="167" text-anchor="end" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>R1 − R2</text>`
  s += wordBoxes('0011', 400, 148, success, true)
  s += `<text x="536" y="167" ${font} font-size="12" font-weight="700" fill="${success}" ${halo}>= 3</text>`
  s += `<text x="385" y="190" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="${danger}" ${halo}>carry dropped</text>`
  s += `<text x="430" y="196" ${font} font-size="11" fill="${muted}" ${halo}>route: 0011 → 1100 → +1 → 1101</text>`
  // bottom panel: the bit-wise census, three columns
  s += `<text x="30" y="240" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>Logic census: the same two words, bit by bit</text>`
  const cols = [
    { x: 60, op: 'AND', sym: '·', res: '0010', note: 'a 1 only where both words have 1' },
    { x: 300, op: 'OR', sym: '+', res: '0111', note: 'a 1 where either word has 1' },
    { x: 540, op: 'XOR', sym: '⊕', res: '0101', note: '1 wherever the two bits differ' },
  ]
  for (const c of cols) {
    s += `<text x="${c.x}" y="268" ${font} font-size="13" font-weight="700" fill="${ink}" ${halo}>${c.op}</text>`
    s += `<text x="${c.x + 44}" y="268" ${font} font-size="13" fill="${muted}" ${halo}>${c.sym}</text>`
    s += `<text x="${c.x}" y="296" ${font} font-size="13" fill="${ink}" ${halo}>0110</text>`
    s += `<text x="${c.x}" y="318" ${font} font-size="13" fill="${ink}" ${halo}>0011</text>`
    s += `<line x1="${c.x}" y1="328" x2="${c.x + 150}" y2="328" stroke="${ink}" stroke-width="1.2"></line>`
    s += `<text x="${c.x}" y="352" ${font} font-size="14" font-weight="700" fill="${success}" ${halo}>${c.res}</text>`
    s += `<text x="${c.x}" y="376" ${font} font-size="11" fill="${muted}" ${halo}>${c.note}</text>`
  }
  s += `<text x="34" y="296" text-anchor="end" ${font} font-size="10" fill="${muted}" ${halo}>R1</text>`
  s += `<text x="34" y="318" text-anchor="end" ${font} font-size="10" fill="${muted}" ${halo}>R2</text>`
  s += `<text x="40" y="352" text-anchor="end" ${font} font-size="10" fill="${muted}" ${halo}>result</text>`
  s += `</svg>`
  return s
}

export const blocks74b: Block[] = [
  { kind: 'heading', text: 'The interregister transfer — one highway for every register' },
  { kind: 'para', text: "A register-transfer statement is a promise about hardware. The grammar of the previous section kept that promise comfortably vague: $R_2 \\leftarrow R_1$ says that after the pulse the content of $R_1$ is to be found in $R_2$ — and it says nothing at all about wires. Paying the promise in copper raises the honest question this section exists to answer: how many wires does a machine need so that *any* register can hand its word to *any other*? The naive blueprint — give every register a private path to every other register — dies on contact with arithmetic. Take the census we will use throughout: four registers, each four bits wide. A private network needs a directed path from every register to every other. So four registers with three destinations each is $4 \\times 3 = 12$ private paths. Each path is four wires wide. That makes $12 \\times 4 = 48$ wires — to let four small words move among four small registers. The number itself is bearable. The *shape* of the number is fatal: the wire bill grows as the product of register count and word width, and both grow the moment a machine grows." },
  { kind: 'para', text: "The escape is the **shared bus**: one set of wires, exactly as wide as one word — four wires in our census — running past every register in the machine. Every register can read the bus. A word on the wires may be latched by any register whose control function is true when the clock pulse arrives, and listening costs nothing — so one broadcast can feed several destinations at once. Writing is the scarce act, because the physics of a wire imposes a hard rule: at any instant, **at most one source may drive the bus**. Two registers driving the same wire with opposite values do not produce a compromise. They produce a fight — an illegal level in the TTL families of 1.7, and a value no flip-flop of 6.1 should ever be asked to store. So a bus is a ruled highway: many listeners, one speaker, and a mechanism that guarantees the rule. That mechanism is where the two classic designs of this section differ — a multiplexer that chooses the speaker, or tri-state buffers that silence everyone else. Both cut the wire bill from 48 private wires to the width of one word plus two select lines." },
  { kind: 'para', text: "The multiplexer route builds the choice into the data path itself. Every source register presents its word to one input of a 4-to-1 multiplexer. The multiplexer’s outputs *are* the bus. And a pair of **select lines** $S_1 S_0$ decides which word actually reaches the wires. This is the same steering atom 7.1 installed as a 2-to-1 mux inside the parallel-load register — the law $d = L \\cdot I + L' \\cdot Q$ choosing between input and hold — grown two sizes to choose among four sources. Pin the census on four source registers: $A$ holding 0000, $B$ holding 0101, $C$ holding 1010 and $D$ holding 1111. Now read it the way the machine reads it:" },
  { kind: 'list', items: [
    "**00 · source $A$.** Register $A$ holds 0000, so the bus carries 0000.",
    "**01 · source $B$.** Register $B$ holds 0101, so the bus carries 0101.",
    "**10 · source $C$.** Register $C$ holds 1010 — the pinned witness: select word 10, and the word 1010 is steered onto the bus.",
    "**11 · source $D$.** Register $D$ holds 1111, so the bus carries 1111.",
  ] },
  { kind: 'para', text: "Two things in that census deserve a second look before the alternative design. First, the select word is literally the binary index of the chosen source — 00, 01, 10 and 11 pick the first, second, third and fourth register. So two select lines address four sources, exactly as $k$ address bits address $2^k$ words. This is 7.3’s memory-selection law at its smallest possible scale, with 5.3’s decoder hiding inside the multiplexer’s AND gates. Second, the choice can be built into the *drivers* instead of the data path. The **tri-state buffer** is an ordinary buffer with an enable input. Enable 1, and it passes its bit through — a 0 stays 0, a 1 stays 1. Enable 0, and the output enters the **third state** $Z$, high impedance. The buffer behaves as if it were disconnected — as though its wire to the bus had been cut. $Z$ is not a logic value at all. It is the *absence* of a driver, which is exactly what a shared highway needs from everyone who is not speaking. Wire each register to the bus through its own tri-state buffer. Feed the four enables from a 2-to-4 decoder driven by the same select word. The census comes out identical: $S_1 S_0 = 10$ arms exactly one enable, and the bus carries 1010. The multiplexer welds the choice into gates. The tri-state route welds it into wiring. Both obey the one-speaker law." },
  { kind: 'callout', tone: 'insight', title: 'The honest economy of the bus', text: 'A bus costs word-width wires, not registers-times-width wires. The private network for our four 4-bit registers wanted 48 wires. The bus needs 4 — four wires, plus 2 select lines to name the speaker. And the select lines grow only logarithmically: four sources need two select bits, and 7.3’s memory unit reaches 16K words on 14 address bits by exactly the same law. Deeper still is the growth economy. Adding a fifth register costs one multiplexer input leg, or one tri-state buffer and one decoder output — never a new highway. That is why every real data path is built around shared buses, and why the register-transfer language of this lesson can afford to treat the bus as a single named object.' },
  { kind: 'terms', items: [
    { term: 'shared bus', def: 'One set of wires, as wide as one word, running past every register. Any register may read it; at most one register may drive it at a time — many listeners, one speaker.' },
    { term: 'bus select lines', def: 'The lines $S_1 S_0$ that steer one of the source registers onto the bus through a 4-to-1 multiplexer. The select word is the binary index of the chosen source.' },
    { term: 'tri-state buffer', def: 'A buffer with an enable. Enabled, it passes 0 or 1 through. Disabled, its output is $Z$ — high impedance, electrically disconnected, as if its wire were cut.' },
    { term: 'high-impedance state', def: 'The third output state $Z$ — not 0, not 1, but the absence of a driver. It is the state every non-speaking register presents to a shared bus.' },
    { term: 'microoperation', def: 'One tiny operation on register data — arithmetic, logic or shift — performed during one clock pulse under a control function: the verb of a register-transfer statement.' },
  ] },
  { kind: 'heading', text: 'The microoperation census: arithmetic, logic, shift' },
  { kind: 'para', text: "The verbs of this language are **microoperations**: tiny operations on the data stored in registers, each completed during one clock pulse under a control function. The clocked register discipline of 7.1 is the timing law beneath every one of them, and the conditional grammar of the previous section is how they are called. The census of verbs sorts into three families, and every family is an old friend wearing a new title. The **arithmetic** family promotes the full adder of 4.2 into the verb *add*; the **logic** family runs the gate census of 2.4 bit by bit across a whole word; the **shift** family promotes the seat-walking of 7.1’s shift register into verbs of pure position. We will run the entire census on one pinned pair of registers and keep the pair for the rest of the lesson: $R_1 = 0110$ (six) and $R_2 = 0011$ (three) — four-bit words in four-seat registers." },
  { kind: 'para', text: "Arithmetic anchors the census, and addition is the anchor of arithmetic: $R_1 + R_2 = 0110 + 0011 = 1001$, which is nine. Walk it the way the hardware walks it, column by column from the LSB end. The first column computes $0 + 1 = 1$ — sum 1, no carry. The second computes $1 + 1 = 10$: sum 0, carry 1. The third collects three inputs, $1 + 0 + 1 = 10$: sum 0, carry 1 again. The fourth settles $0 + 0 + 1 = 1$. Four columns, four full adders of 4.2 chained carry to carry. And the register-transfer statement $R_1 \\leftarrow R_1 + R_2$ is that entire wall of gates promoted to one line of notation. This is the trade this chapter keeps offering: the notation hides the wall, but it never lies about what the wall computes." },
  { kind: 'derivation', title: 'Subtracting by adding: the 2’s-complement route', statement: 'No sane ALU builds a subtractor beside its adder. It builds one adder and teaches it to subtract. To compute $R_1 - R_2$ on the pinned pair — $0110 - 0011$ — the machine adds the negation of $R_2$ instead, and manufactures the negation on the spot.', steps: [
    { label: 'Complement', formula: '0011 \\to 1100', explanation: 'Flip every bit of $R_2$: each 0 becomes 1 and each 1 becomes 0. The result 1100 is the 1’s complement — the same bit-flip law chapter 1 used on its complement census.' },
    { label: 'Increment', formula: '1100 + 1 = 1101', explanation: 'Add 1 to the flipped word. The result 1101 is the 2’s complement of 0011: the 4-bit encoding of minus three.' },
    { label: 'Add', formula: '0110 + 1101 = 10011', explanation: 'Feed the negated word to the very same adder that computed the census above. The raw sum wants five bits — 10011 — and the register holds only four seats.' },
    { label: 'Discard the carry', formula: '10011 \\to 0011', explanation: 'Drop the carry-out, the fifth bit. The four surviving seats read 0011 — three, exactly $6 - 3$ — and the discarded carry is the sign information a 4-bit container could not keep.' },
  ], result: '0011 — the subtraction $0110 - 0011$ finished by an adder that only knows how to add.' },
  { kind: 'equation', latex: '2^{w} - N \\;=\\; \\overline{N} + 1', note: 'The negation identity for a $w$-bit word $N$: complement every bit, then add 1. One cheap trick lets a single adder serve both signs. On the pinned route it reads $\\overline{0011} = 1100$, then $1100 + 1 = 1101$, and the adder finishes the job with $0110 + 1101 = 10011$.' },
  { kind: 'para', text: "The route deserves a second look, because it is the ALU’s whole philosophy in five lines. The adder is the expensive part, so it is built once and made to serve twice. Subtraction is *defined* as addition of a negation, and the negation is cheap — one inverter per bit plus an increment. Notice, too, what the dropped carry really is. The register is a fixed-size container. When the arithmetic outgrows it, the overflow does not vanish — it surfaces at the carry-out, exactly the fifth bit that 4.2 called carry-out and chapter 1 met as the sign of a signed answer. Notation can hide a wall of gates, and that is its virtue. But notation cannot hide a missing bit: $10011$ keeps only 0011 in four seats, and the 1 that leaves the register is information, not garbage. The doubling program later in this lesson will make exactly that lost bit the whole story." },
  { kind: 'para', text: "The logic family looks smaller and stranger at first, because these microoperations do not treat the word as a number at all — they treat it as four independent bits. Each operation reads both words *bit-wise*, position by position, never mixing neighbours. So the hardware is simply the gate census of 2.4 stamped four times across the width of the register. On the pinned pair the census runs. AND gives $0110 \\wedge 0011 = 0010$: a 1 only where *both* words carry a 1 — that happens only at seat $b_1$, so the answer holds a single 1. OR gives $0110 \\vee 0011 = 0111$: a 1 wherever *either* word has one — every seat except the MSB. XOR gives $0110 \\oplus 0011 = 0101$: a 1 wherever the two words *differ*, at seats $b_2$ and $b_0$ — which makes it the difference detector that every comparator and parity scheme begins from. As working verbs: AND masks a word, zeroing the seats you did not ask for. OR sets chosen seats to 1. XOR toggles seats, or compares two copies bit for bit. Three verbs, three gate types — and not a single carry in sight anywhere." },
  { kind: 'figure', caption: 'The arithmetic-logic census strip. Top: the adder computes $0110 + 0011 = 1001$ (nine), while subtraction runs the 2’s-complement route — the subtrahend 0011 is complemented to 1100 and incremented to 1101 (blue), the adder produces 10011, and the carry-out seat (red) is dropped so the register keeps 0011 (three). Bottom: the bit-wise census on the same two words — AND 0010, OR 0111, XOR 0101.', svg: dld74AluStripSvg() },
  { kind: 'heading', text: 'Shift versus circulate: the wrap bit is the whole difference' },
  { kind: 'para', text: "The shift family moves the whole word one seat at a time, and every member asks the same two questions: which bit leaves, and what enters? The plain shifts answer with a 0 and a quiet loss. Take the witness word $R = 1011$ — three 1s and a 0 in four seats, the same word 7.1 walked through its serial careers. Shift left, and every bit steps one seat toward the MSB. The MSB’s 1 is pushed off the end and lost. A 0 is padded in at the LSB. The register reads 0110. Shift right, and the traffic runs the other way: the LSB’s 1 falls off the end, a 0 pads in at the MSB, and the register reads 0101. The circulates answer the two questions with one refusal: *nothing leaves*. Circulate-left makes the same leftward walk but catches the departing MSB and feeds it straight into the vacated LSB seat — 0111. Circulate-right catches the departing LSB and feeds it into the vacated MSB seat — 1101. That single choice, the **wrap bit**, is the entire difference between shift and circulate. A shift trades a bit for a 0. A circulate trades nothing with nobody — like passing a plate around a circle instead of dropping cups off the end of the table. And this is not a new machine — 7.1’s rotation law is exactly this idea on the serial side. The trace $1011 \\to 1101 \\to 1110 \\to 0111 \\to 1011$ is four circulate-right microoperations walking the word home. A left shift is quietly an arithmetic act too — it doubles a word whenever the MSB is 0 — and the doubling program ahead banks exactly that as its whole algorithm." },
  { kind: 'table', caption: 'The four-shift distinction table on the witness word $R = 1011$ — what leaves, and what enters.', head: ['Microoperation', 'Statement', '1011 becomes', 'What happens at the ends'], rows: [
    ['**Shift left**', '$R \\leftarrow \\mathrm{shl}\\ R$', '0110', 'the MSB 1 is lost; a 0 enters at $b_0$'],
    ['**Shift right**', '$R \\leftarrow \\mathrm{shr}\\ R$', '0101', 'the LSB 1 is lost; a 0 enters at $b_3$'],
    ['**Circulate left**', '$R \\leftarrow \\mathrm{cil}\\ R$', '0111', 'the MSB 1 wraps around to $b_0$'],
    ['**Circulate right**', '$R \\leftarrow \\mathrm{cir}\\ R$', '1101', 'the LSB 1 wraps around to $b_3$'],
  ] },
  { kind: 'example', title: 'Illustration 2. The four shifts on 1011, narrated bit by bit', steps: [
    'Take the witness word $R = 1011$ and name the seats: $b_3 = 1$, $b_2 = 0$, $b_1 = 1$, $b_0 = 1$. Under **shl** every bit steps one seat toward the MSB: the 0 of $b_2$ lands in $b_3$, the 1 of $b_1$ lands in $b_2$, the 1 of $b_0$ lands in $b_1$ — and the old $b_3 = 1$ has nowhere to go, so it is lost, while a 0 is padded into $b_0$. The register reads 0110.',
    'So, under **shr** the traffic runs the other way: the 1 of $b_3$ lands in $b_2$, the 0 of $b_2$ lands in $b_1$, the 1 of $b_1$ lands in $b_0$; the old $b_0 = 1$ falls off the LSB end, and a 0 pads into $b_3$. The register reads 0101.',
    'Now, **cil** repeats the leftward walk but refuses to lose anything: the old $b_3 = 1$ exits at the MSB end and is fed straight into the vacated $b_0$ seat. Every other bit walks left exactly as in the shl case, so the register reads 0111 — nothing lost, nothing padded.',
    'Check **cir** against 7.1’s rotation trace: every bit walks right, the old $b_0 = 1$ exits at the LSB end and re-enters at $b_3$. The register reads 1101 — exactly the first step of the serial trace $1011 \\to 1101 \\to 1110 \\to 0111 \\to 1011$. Four circulate-rights would bring the word home.',
    'Hence the census in one line each: shl gives 0110, shr gives 0101, cil gives 0111 and cir gives 1101 — and the entire difference between the two pairs is the wrap bit: the shifts discard the departing bit and pad a 0 at the other end, while the circulates reroute the departing bit to that same end.',
  ], answer: 'shl → 0110 · shr → 0101 · cil → 0111 · cir → 1101 — the end bit is lost in a shift and rerouted in a circulate.' },
  { kind: 'figure', caption: 'The four-shift census on the witness word $R = 1011$. Each row shows the register after one microoperation, with the entering or wrapped seat highlighted: shl gives 0110 and shr gives 0101 with a padded 0 (blue) at the entering seat and the lost end bit flagged in red; cil gives 0111 and cir gives 1101 with the wrap bit traced in violet from the departing end around to the entering end. The small arrow above each row marks the direction of the walk.', svg: dld74ShiftCensusSvg() },
]

// ==================== seat 74 — part-dld74-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.4 — part C (sections 5-7 + quiz + exercises): the doubling program
// flagship with its truncation-overflow witness, the design-describing
// honesty (checkable, teachable, translatable), and the close of the
// register-transfer lesson. CS RUN 30.
// ---------------------------------------------------------------------------

// The doubling program timeline: a CP trace with its two pulses T0 and T1,
// three register-state columns (start / after T0 / after T1) for R1 and R2
// with the written register highlighted in accent blue, and the truncation
// panel below — from R1 = 1010 the pulse T1 computes 1010 + 1010 = 10100,
// the register keeps 0100, and the lost weight-16 MSB sets the overflow
// flag V = 1.
export function dld74DoublingSvg(): string {
  const ink = '#1e293b', muted = '#64748b', acc = '#2563eb', ac2 = '#7c3aed',
    war = '#d97706', dgr = '#dc2626', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const txt = (x: number, y: number, s: string, size: number, c: string, anchor = 'start', weight = '400') =>
    `<text x="${f(x)}" y="${f(y)}" ${font} font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${anchor}" ${halo}>${s}</text>`
  const line = (x1: number, y1: number, x2: number, y2: number, c: string, w: number, dash?: string) =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}></line>`
  // one register cell: 24 px wide, 26 px tall, one bit centred inside
  const cell = (x: number, y: number, bit: string, hot: boolean) => {
    let s = `<rect x="${f(x)}" y="${f(y)}" width="24" height="26" fill="${acc}" fill-opacity="${hot ? 0.1 : 0}" stroke="${hot ? acc : grid}" stroke-width="${hot ? 1.8 : 1.2}"></rect>`
    s += txt(x + 12, y + 17.5, bit, 12, ink, 'middle', '600')
    return s
  }
  const register = (cx: number, y: number, bits: string[], hot: boolean) => {
    let s = ''
    for (let i = 0; i < 4; i++) s += cell(cx - 48 + i * 24, y, bits[i], hot)
    return s
  }

  let s = ''
  s += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 458" role="img" aria-label="The two-line doubling program traced pulse by pulse. A CP square-wave trace at the top carries two pulses labelled T0 and T1, with accent dots on the rising edges. Below, three columns of register states. Start: R1 holds 0101 and R2 holds 0000. After T0: R2 holds 0101, highlighted as the register just written, with R1 unchanged at 0101. After T1: R1 holds 1010, highlighted, with R2 keeping the copy 0101. A bottom panel shows the truncation run from R1 = 1010: the sum 1010 plus 1010 equals 10100 is drawn as five bit cells, the leftmost lost MSB in red labelled weight 16, the kept four bits 0100 underlined as what R1 keeps, an arrow to a red chip reading overflow flag V = 1, and the note that the true result is 20 while a 4-bit register holds 0 to 15." ${font}>`
  s += txt(390, 30, 'the two-line doubling program — T0 copies, T1 doubles', 13, ink, 'middle', '600')
  s += txt(390, 48, 'from R1 = 0101 (5), R2 = 0000: after T0, R2 = 0101; after T1, R1 = 1010 (10)', 10.5, muted, 'middle')
  // ---- the CP trace: two pulses, rising edges dotted ----
  s += txt(88, 89, 'CP', 11, ink, 'end', '600')
  s += line(100, 86, 295, 86, ink, 1.6)
  s += line(295, 86, 295, 64, ink, 1.6)
  s += line(295, 64, 325, 64, ink, 1.6)
  s += line(325, 64, 325, 86, ink, 1.6)
  s += line(325, 86, 505, 86, ink, 1.6)
  s += line(505, 86, 505, 64, ink, 1.6)
  s += line(505, 64, 535, 64, ink, 1.6)
  s += line(535, 64, 535, 86, ink, 1.6)
  s += line(535, 86, 700, 86, ink, 1.6)
  s += txt(712, 90, '…', 12, muted, 'middle')
  s += `<circle cx="295" cy="64" r="3.5" fill="${acc}"></circle>`
  s += `<circle cx="505" cy="64" r="3.5" fill="${acc}"></circle>`
  s += txt(310, 104, 'T0', 11, acc, 'middle', '700')
  s += txt(520, 104, 'T1', 11, acc, 'middle', '700')
  // ---- the three state columns ----
  s += txt(190, 130, 'start', 11, muted, 'middle', '600')
  s += txt(400, 130, 'after T0 — R2 ← R1', 11, muted, 'middle', '600')
  s += txt(610, 130, 'after T1 — R1 ← R1 + R1', 11, muted, 'middle', '600')
  const cols = [190, 400, 610]
  const r1bits = [['0', '1', '0', '1'], ['0', '1', '0', '1'], ['1', '0', '1', '0']]
  const r2bits = [['0', '0', '0', '0'], ['0', '1', '0', '1'], ['0', '1', '0', '1']]
  const r1hot = [false, false, true]      // T1 writes R1
  const r2hot = [false, true, false]       // T0 writes R2
  s += txt(70, 160, 'R1', 11.5, ink, 'end', '600')
  s += txt(70, 204, 'R2', 11.5, ink, 'end', '600')
  for (let i = 0; i < 3; i++) {
    s += register(cols[i], 142, r1bits[i], r1hot[i])
    s += register(cols[i], 186, r2bits[i], r2hot[i])
  }
  s += txt(190, 234, 'the word to double', 10, muted, 'middle')
  s += txt(400, 234, 'R2 keeps a copy — R1 unchanged', 10, muted, 'middle')
  s += txt(610, 234, 'R1 = 1010 (10) — the double = shl', 10, muted, 'middle')
  // ---- the truncation-overflow panel ----
  s += `<rect x="48" y="252" width="684" height="148" rx="10" fill="${dgr}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.4"></rect>`
  s += txt(390, 274, 'run T1 once more, from R1 = 1010 (10) — the truncation overflow', 12, ink, 'middle', '600')
  s += txt(86, 336, '1010 + 1010 =', 12.5, ink, 'start', '600')
  const sum = ['1', '0', '1', '0', '0']
  for (let i = 0; i < 5; i++) {
    const lost = i === 0
    s += `<rect x="${f(200 + i * 24)}" y="318" width="24" height="26" fill="${dgr}" fill-opacity="${lost ? 0.14 : 0}" stroke="${lost ? dgr : grid}" stroke-width="${lost ? 1.8 : 1.2}"></rect>`
    s += txt(212 + i * 24, 335.5, sum[i], 12, lost ? dgr : ink, 'middle', '600')
  }
  s += txt(212, 306, 'the lost MSB — weight 16', 10, dgr, 'middle', '600')
  s += line(224, 352, 320, 352, ink, 1.2)
  s += line(224, 348, 224, 356, ink, 1.2)
  s += line(320, 348, 320, 356, ink, 1.2)
  s += txt(272, 368, 'R1 keeps 0100', 10.5, ink, 'middle', '600')
  s += `<rect x="540" y="306" width="180" height="28" rx="8" fill="${dgr}" fill-opacity="0.12" stroke="${dgr}" stroke-width="1.6"></rect>`
  s += txt(630, 324, 'overflow flag V = 1', 11.5, dgr, 'middle', '700')
  s += line(286, 311, 530, 313, dgr, 1.4)
  s += `<polygon points="536,313.5 527,310 527,317" fill="${dgr}"></polygon>`
  s += txt(630, 348, 'the true result is 20', 10, muted, 'middle')
  s += txt(630, 364, 'a 4-bit register holds 0…15', 10, muted, 'middle')
  // ---- the honesty strip ----
  s += line(48, 420, 732, 420, grid, 1.0, '2 3')
  s += txt(390, 440, '5 doubled is 10 — clean; 10 doubled is 20 — the register keeps 0100 and the lost MSB sets V = 1', 11, ink, 'middle', '600')
  return s + '</svg>'
}

// The RTL-to-HDL panel: one register-transfer statement on the left (the
// doubling statement T1 : R1 ← R1 + R1, coloured part by part) beside its
// Verilog-style descendant on the right (an always @(posedge CP) block with
// the guarded nonblocking assignment), joined by the bloodline arrow, with
// four mapping rows pairing each part of the statement with the construct
// that carries it.
export function dld74RtlToHdlSvg(): string {
  const ink = '#1e293b', muted = '#64748b', acc = '#2563eb', ac2 = '#7c3aed',
    suc = '#059669', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const txt = (x: number, y: number, s: string, size: number, c: string, anchor = 'start', weight = '400') =>
    `<text x="${f(x)}" y="${f(y)}" ${font} font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${anchor}" ${halo}>${s}</text>`
  const line = (x1: number, y1: number, x2: number, y2: number, c: string, w: number, dash?: string) =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}></line>`

  let s = ''
  s += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 458" role="img" aria-label="One register-transfer statement beside its Verilog-style descendant, joined by an arrow labelled the bloodline. Left panel, RTL: the statement T1 colon R1 arrow-left R1 plus R1, annotated that it fires only when T1 is 1 at a clock pulse. Right panel, Verilog style: the code lines always at posedge CP, if T1, and R1 assigned R1 plus R1 with the nonblocking assignment symbol. Four mapping rows pair the parts: the control function T1 with the if test; the clock pulse with the always trigger; the transfer arrow with the nonblocking assignment; the microoperation R1 plus R1 with the right-hand expression. A closing strip reads: RTL describes structure and timing — placement and the gate-level netlist are synthesis, chapter 9's business." ${font}>`
  s += txt(390, 30, 'one statement, two eras — the register-transfer statement and its HDL descendant', 13, ink, 'middle', '600')
  s += txt(390, 48, 'T1: R1 ← R1 + R1 — the doubling statement, in register-transfer dress and in Verilog dress', 10.5, muted, 'middle')
  // ---- left panel: the RTL statement ----
  s += `<rect x="48" y="70" width="300" height="142" rx="10" fill="${ac2}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.4"></rect>`
  s += txt(198, 92, 'RTL — the register-transfer statement', 12, ink, 'middle', '600')
  s += `<text x="198" y="140" ${font} font-size="16" text-anchor="middle" ${halo}><tspan fill="${acc}" font-weight="700">T1</tspan><tspan fill="${muted}" font-weight="600"> : </tspan><tspan fill="${ink}" font-weight="600">R1</tspan><tspan fill="${ac2}" font-weight="700"> ← </tspan><tspan fill="${ink}" font-weight="600">R1 + R1</tspan></text>`
  s += txt(198, 170, 'fires only when T1 = 1 at a clock pulse', 10.5, muted, 'middle')
  s += txt(198, 190, 'the timing law of 7.1 is the semantics', 10.5, muted, 'middle')
  // ---- right panel: the Verilog-style descendant ----
  s += `<rect x="432" y="70" width="300" height="142" rx="10" fill="${suc}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.4"></rect>`
  s += txt(582, 92, 'Verilog-style — the descendant', 12, ink, 'middle', '600')
  s += txt(456, 122, 'always @(posedge CP)', 12.5, suc, 'start', '700')
  s += txt(464, 144, 'if (T1)', 12.5, acc, 'start', '700')
  s += txt(472, 166, 'R1 &lt;= R1 + R1;', 12.5, ink, 'start', '600')
  s += txt(582, 192, 'the assignment wakes only on the rising edge', 10.5, muted, 'middle')
  // ---- the bloodline arrow between the panels ----
  s += txt(392, 126, 'the bloodline', 10.5, ac2, 'middle', '600')
  s += line(356, 140, 420, 140, ac2, 1.8)
  s += `<polygon points="428,140 419,136.5 419,143.5" fill="${ac2}"></polygon>`
  // ---- the four mapping rows ----
  s += txt(198, 240, 'the RTL part', 11, muted, 'middle', '600')
  s += txt(582, 240, 'the HDL part', 11, muted, 'middle', '600')
  const rows: [string, string][] = [
    ['the control function — T1', 'if (T1) — the guarded branch'],
    ['the clock pulse — when it fires', 'always @(posedge CP) — the trigger'],
    ['the transfer arrow — ←', 'the nonblocking assignment — &lt;='],
    ['the microoperation — R1 + R1', 'the right-hand expression — R1 + R1'],
  ]
  rows.forEach(([l, r], i) => {
    const y = 252 + i * 42
    s += `<rect x="60" y="${f(y)}" width="276" height="30" rx="8" fill="${acc}" fill-opacity="0.07" stroke="${acc}" stroke-width="1.2"></rect>`
    s += txt(198, y + 19, l, 11, ink, 'middle', '600')
    s += `<rect x="444" y="${f(y)}" width="276" height="30" rx="8" fill="${suc}" fill-opacity="0.07" stroke="${suc}" stroke-width="1.2"></rect>`
    s += txt(582, y + 19, r, 11, ink, 'middle', '600')
    s += line(342, y + 15, 422, y + 15, muted, 1.4)
    s += `<polygon points="${f(430)},${f(y + 15)} 422,${f(y + 11.5)} 422,${f(y + 18.5)}" fill="${muted}"></polygon>`
  })
  // ---- the honesty strip ----
  s += line(48, 424, 732, 424, grid, 1.0, '2 3')
  s += txt(390, 444, 'RTL describes structure and timing — placement and the gate-level netlist are synthesis, ch.9’s business', 11, ink, 'middle', '600')
  return s + '</svg>'
}

export const blocks74c: Block[] = [
  // ======================================================================
  // SECTION 5 — the doubling program flagship
  // ======================================================================
  { kind: 'heading', text: 'The doubling program — two lines, one machine, one honest limit' },
  { kind: 'para', text: "Sections 2 through 4 built the vocabulary: the grammar that binds a control function to a microoperation with a colon, the shared bus that moves one word at a time between registers, and the arithmetic–logic–shift census of operations a register can host. But vocabulary alone is not design. A language proves itself in sentences. The flagship of this lesson is therefore the smallest complete program the notation can carry: a two-line machine that doubles a number while keeping the original safe. It has everything a real register-transfer description has — timing signals, conditional transfers, an adder summoned mid-program. And it is short enough to trace by hand in full, pulse by pulse. That is exactly what we will do." },
  { kind: 'algorithm', title: 'The doubling program',
    lines: [
      { code: 'T0:  R2 ← R1', note: 'copy the word — the source R1 is unchanged' },
      { code: 'T1:  R1 ← R1 + R1', note: 'double it — the adder computes R1 + R1 and the pulse loads the sum back' },
    ],
    note: 'Two control signals, two microoperations, one program: T0 and T1 name two clock pulses, one apart.' },
  { kind: 'para', text: "The labels T0 and T1 are the timing signals — consecutive pulses, exactly the single-circulating-1 sequence that 7.5's ring counter manufactures, borrowed here as names. Start the machine at the pinned witness: $R_1 = 0101$ (5) and $R_2 = 0000$. When pulse T0 arrives, its control function is 1, so the copy fires. R2 loads 0101 while R1 keeps 0101 — a transfer never damages its source, the same non-destructive copy the bus census of section 3 demonstrated. When pulse T1 arrives, the adder of 4.2 is summoned: $0101 + 0101 = 1010$, and R1 loads the sum. The machine ends with R1 = 1010 (10) and R2 = 0101 (5): doubled and preserved, in two pulses. Two lines. One machine." },
  { kind: 'para', text: "Look again at that result, because it hides an identity worth carrying forward. 1010 is exactly 0101 moved one place left with a 0 entering at the right — the left shift of section 4's census. Doubling IS a left shift. Adding a binary number to itself pushes every bit one position up, precisely as multiplying by 2 appends a zero in decimal notation. But section 4's four-shift table already showed the warning face of the same fact — shl 1011 → 0110, where the MSB 1 fell off the left end — and that face returns here. A left shift loses its MSB exactly when that bit is 1. So a 4-bit doubling overflows exactly when the register's MSB is 1. Our first run was clean because 0101's leading bit was 0. The second run is not so lucky." },
  { kind: 'table', caption: 'The doubling program on R1 = 0101 (5), R2 = 0000 — pulse by pulse',
    head: ['When', 'Statement', 'R1', 'R2', 'What the pulse did'],
    rows: [
      ['start', '—', '0101', '0000', 'the word to double sits in R1'],
      ['after T0', '$R_2 \\leftarrow R_1$', '0101', '0101', 'the copy lands in R2; the source keeps its word'],
      ['after T1', '$R_1 \\leftarrow R_1 + R_1$', '1010', '0101', 'the double lands in R1: 5 → 10, a left shift with 0 in'],
    ] },
  { kind: 'example', title: 'Illustration 3. The two-line program, traced pulse by pulse',
    figures: [{ caption: "The two-line program as a timeline: the CP trace with its two pulses T0 and T1; from R1 = 0101 and R2 = 0000, pulse T0 writes the copy into R2 (highlighted) and pulse T1 writes the double into R1 (highlighted); below, the truncation run from R1 = 1010 — 1010 + 1010 = 10100, the register keeps 0100 and the lost MSB sets the overflow flag V = 1.", svg: dld74DoublingSvg() }],
    steps: [
      "Take the machine as pinned: $R_1 = 0101$ (5), $R_2 = 0000$, and the program T0: $R_2 \\leftarrow R_1$ then T1: $R_1 \\leftarrow R_1 + R_1$ — two control functions, one pulse each, nothing else in the machine.",
      "So, at pulse T0 the control function T0 is live: the copy fires — R2 loads 0101 while R1 keeps 0101, because a transfer never damages its source.",
      "Now, at pulse T1 the adder of 4.2 is summoned: $0101 + 0101 = 1010$, R1 loads the sum, and R2 keeps its copy of 0101 untouched.",
      "Check the arithmetic two ways: $1010 = 10 = 2 \\times 5$, and bit by bit, 1010 is 0101 moved one place left with 0 entering at the right — the doubling is the left shift, and since 0101's MSB was 0, no bit was lost.",
      "Hence the two-line program is a complete machine: in two pulses it computes the double and keeps the original word safe in R2 — copy, then double, the whole design.",
    ],
    answer: "After T0: R2 = 0101; after T1: R1 = 1010 (10) with R2 = 0101 (5) — the double lands, the original survives." },
  { kind: 'para', text: "Now reset the machine to the second pinned witness: R1 = 1010 (10), and let pulse T1 fire. The adder does its honest work: $1010 + 1010 = 10100$ — twenty, in five bits. But the register is wired four bits wide, and a 4-bit register holds only the 16 values 0…15. It keeps the low four bits, 0100. The fifth bit — the MSB, weight 16 — has nowhere to land. The honest machine does not discard it silently. That bit is the carry-out of 4.2's MSB stage, and it is wired to a one-bit register called the **overflow flag**, V. After the pulse, R1 = 0100 and V = 1 — the machine's own confession that the true answer was 20 and the register could not hold 20. This is the truncation-overflow witness: the honest limit of fixed-width arithmetic." },
  { kind: 'para', text: "The witness has ancestors in earlier chapters, and both deserve a bow. Chapter 1's complements taught the fixed-width circle: a 4-bit register computes modulo 16, so 20 wraps to $20 - 16 = 4$ — which is precisely why the register keeps 0100. Chapter 4's full adder always produced that carry-out. The sum of 4.2 was never really four bits — we simply had nowhere to put the fifth. And the serial adder of 7.1 met this exact fifth bit before: $1011 + 0110 = 10001$ left the register holding 0001 and the carry flip-flop holding the 1 — the same lost MSB, latched in a one-bit home. What register-transfer notation adds is the discipline of naming. If the overflow bit is not written into a statement, it is lost. If it is, every later statement can read it." },
  { kind: 'equation', latex: 'R_1 \\leftarrow (R_1 + R_1) \\bmod 16, \\qquad V \\leftarrow c_{out}',
    note: 'The 4-bit doubling law: the register keeps the low four bits of the true sum; the carry-out of the MSB stage is the overflow flag V — the lost bit, named.' },
  { kind: 'callout', tone: 'warn', title: 'The truncation-overflow law',
    text: "A 4-bit register holds the 16 values 0…15. Any microoperation whose true result leaves that range keeps only the low four bits — unless the carry-out of the MSB stage is wired to a flag. Doubling is the cleanest detector, because it overflows exactly when the MSB is 1. From 0101 (MSB 0): $0101 + 0101 = 1010$, clean — the double is a left shift that loses nothing. From 1010 (MSB 1): $1010 + 1010 = 10100$, the register keeps 0100, and the lost weight-16 bit sets V = 1 — the register cannot hold 20. In the examination's language: predict the register AND the flag; a clean answer with no width check is half an answer. In five-year-old words: the box is only so big. Pour in too much, and the top drop spills out — but a little bell rings to say a drop spilled." },
  // ======================================================================
  // SECTION 6 — the design-describing honesty
  // ======================================================================
  { kind: 'heading', text: 'What the notation is for — three honest answers' },
  { kind: 'para', text: "So what is the notation FOR? Three answers, and the first is checkability. A machine described as a set of conditional transfers can be desk-walked. Each statement is one pulse's worth of behaviour, with pinned before-and-after values — exactly the pulse-by-pulse trace we just performed on the two-line program. Nothing hides in a register-transfer description. No wire you forgot to follow. No gate whose fan-in you miscounted. And every statement checks against hardware, because every destination register is 7.1's clocked register wearing its parallel-load law — $d = L \\cdot I + L' \\cdot Q$ — so each conditional transfer compiles to a known circuit: a source on the bus of section 3, a load enable driven by the control function, and the register itself. The description and the circuit audit one another, statement by statement." },
  { kind: 'para', text: "The second answer is teachability. Show a student a wall of several dozen gates and wires — 2.4's gate-census language exists precisely because such walls stop communicating — and the lesson dies on the page. Show them the two-line program instead, and the whole machine fits in the mind at once. This is the one-page machine: the honest scale at which register-transfer description operates. A small sequential machine — a handful of registers, one adder, a timing unit, and the conditional transfers that command them — is a page of RTL: declarations, timing signals, statements, flags. The same machine as a logic diagram is a page of boxes whose behaviour you must simulate gate by gate to recover what two statements said outright. Notation compresses, and compression is how one person holds a processor in mind." },
  { kind: 'para', text: "The third answer is translatability, and it is the one with the industrial afterlife. Verilog and VHDL — the **hardware description languages** every design house and every chapter 9 toolchain speaks — are register-transfer notation's direct descendants. The correspondence is line for line. The control function becomes the if test. The clock-pulse semantics becomes the always @(posedge CP) trigger. The transfer arrow becomes the nonblocking assignment. The microoperation becomes the right-hand expression. Our T1 statement — $R_1 \\leftarrow R_1 + R_1$ — is, in Verilog dress, if (T1) R1 <= R1 + R1; inside an always block. Ancestor and descendant even agree that the transfer waits for the clock. When chapter 9 hands you a real HDL you will not be learning a new language. You will be learning RTL's grown-up grammar, where continuous assignments and procedural blocks are microoperations wearing modern syntax." },
  { kind: 'para', text: "And the honesty has a boundary, which deserves its own paragraph before the notation gets oversold. Register-transfer description fixes structure and timing: which registers exist, which paths connect them, which microoperations fire at which pulses. It does not fix placement — which register sits beside which on the die, how the wires route, which gate family realises each multiplexer. And it does not choose the netlist: many gate-level circuits satisfy the same page of transfers. That work is **synthesis**, and it is chapter 9's business, not the notation's. RTL is the contract; the synthesis flow is the contractor. Nor does the notation shrink verification. A real processor is thousands of statements, and each must still be walked or simulated. The two-line program is honest because it is small enough to check in your head — which is exactly why we traced it by hand." },
  { kind: 'terms', items: [
    { term: 'Register-transfer program', def: 'a numbered list of conditional transfers executed pulse by pulse. The two-line doubling program — T0: $R_2 \\leftarrow R_1$, T1: $R_1 \\leftarrow R_1 + R_1$ — is the pinned example.' },
    { term: 'Overflow flag', def: 'a one-bit register wired to the carry-out of the adder\u2019s MSB stage. It latches the bit a fixed-width register could not hold — V = 1 marks the truncation.' },
    { term: 'Truncation', def: 'keeping the low four bits of a true result that needed five: $1010 + 1010 = 10100$ keeps 0100 and truncates the weight-16 MSB into the flag.' },
    { term: 'Hardware description language (HDL)', def: 'Verilog, VHDL — the industrial descendants of register-transfer notation, in which a guarded nonblocking assignment plays the part of a conditional transfer.' },
    { term: 'Synthesis', def: 'the tool flow that turns a description into a gate-level netlist and physical layout — chapter 9\u2019s business, deliberately outside the notation.' },
  ] },
  // ======================================================================
  // SECTION 7 — the close
  // ======================================================================
  { kind: 'heading', text: 'The close — notation is compression' },
  { kind: 'para', text: "Notation is compression. The two-line machine, built from parts, is two 4-bit registers with their load logic, a 4-bit adder of four full adders (4.2), the shared bus wiring of section 3, and a control unit that raises T0 then T1 — call it a page of gates and wires. The same machine in register-transfer language is two lines, and the two lines are the ones that explain it. That is what the machine language of design buys: not fewer gates, but a description one person can hold in mind at once. The chapter's census — 7.1's registers and their load law, 4.2's adders, 5.3's decoders, the memory unit of 7.3 — is the dictionary. RTL is the sentence you write with it." },
  { kind: 'para', text: "Three doors lead out of this lesson. Chapter 8 removes the clock — asynchronous circuits — and the state thinking survives the amputation: analysing an asynchronous circuit is still walking states and their transitions, just without the pulse that ordered them. Chapter 9 gives the notation its industrial body: HDL, simulation, synthesis — the register-transfer description becomes executable, and the contract-and-contractor split becomes a real tool flow. And Computer Organization and Architecture builds the whole machine on top of this page: an instruction is a named packet of microoperations, and the machine cycle — fetch, decode, execute — is a timing sequence T0, T1, T2… wearing bigger shoes. When COA says a LOAD moves memory into a register, you already know the sentence underneath: a control function, a colon, and a transfer." },
  { kind: 'para', text: "For the examination, this lesson's repeat mark is the trace: given a program and pinned initial values, predict every register after every pulse. The method is four moves, and they never change. First, read each statement's control function — a statement fires at a pulse only when its control is 1. Second, apply only the live statements; everything else holds. Third, writes land in destinations only — sources are never damaged. That is why R2 kept the pre-double copy 0101 while R1 became 1010. Fourth, audit the width: if the true result needs a fifth bit, the register keeps the low four and the lost MSB sets the flag — from 1010, doubling keeps 0100 and V = 1. Two pulses, two registers, one flag: the examiner's version of this lesson fits in a margin, and the exercises below are its rehearsal." },
  // ======================================================================
  // QUIZ — V-DLD74 pinned key [3, 1, 4, 0, 2]
  // ======================================================================
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'The program T0: $R_2 \\leftarrow R_1$; T1: $R_1 \\leftarrow R_1 + R_1$ runs from $R_1 = 0101$ and $R_2 = 0000$. What do the two registers hold after both pulses?',
      options: [
        '$R_1 = 0101$, $R_2 = 0101$ — the copy lands and nothing else happens.',
        '$R_1 = 1010$, $R_2 = 0000$ — the double lands and R2 is untouched.',
        '$R_1 = 0101$, $R_2 = 1010$ — the copy doubles on its way into R2.',
        '$R_1 = 1010$, $R_2 = 0101$ — the double lands in R1 and the original survives in R2.',
        '$R_1 = 1010$, $R_2 = 1010$ — both registers end holding the double.',
      ],
      answer: 3,
      explain: "Correct — pulse T0 fires the copy first: R2 loads 0101 while R1 keeps 0101, because a transfer never damages its source. Then pulse T1 fires the add: $0101 + 0101 = 1010$ lands in R1 while R2 keeps its copy. So R1 = 1010 (10) and R2 = 0101 (5). Option 0 forgot that T1 ever fired — the second half of the program is not optional, and its control function is live at its own pulse. Option 1 forgot the copy: T0 wrote R2, and no statement ever clears it — so R2 cannot still be 0000. Option 2 doubles the wrong register: T1 writes R1, not R2, and R1 does not revert to 0101 after being overwritten. Option 4 writes R2 twice — the only statement touching R2 is T0, and it copies the pre-double word 0101, not the sum 1010.",
    },
    {
      q: 'The same machine runs with $R_1 = 1010$ (10) when pulse T1 fires. What does the 4-bit register end holding, and what happens to the fifth bit?',
      options: [
        '$R_1 = 10100$ — the register simply widens to five bits for this result.',
        '$R_1 = 0100$, and the lost MSB latches into the overflow flag — the register cannot hold 20.',
        '$R_1 = 1010$ — doubling a number this large is refused, so the register holds.',
        '$R_1 = 0101$ — the addition wraps around to the earlier clean witness.',
        '$R_1 = 0000$ with the flag set — the whole register clears on overflow.',
      ],
      answer: 1,
      explain: "Correct — $1010 + 1010 = 10100$ (20), but a 4-bit register holds only the 16 values 0…15. It keeps the low four bits, 0100, and the weight-16 MSB — the carry-out of 4.2's MSB stage — is wired to the overflow flag, so V = 1. Option 0 invents elasticity: the register is wired four flip-flops wide, and no microoperation grows hardware. Option 2 talks as if the machine could refuse: the pulse fires and the adder adds — hardware has no notion of 'too large', which is exactly why the flag must be wired. Option 3 confuses the witnesses: 0101 is the word that doubles cleanly to 1010 — it is the start of the clean run, not the truncation of 1010. Option 4 invents a clear-on-overflow behaviour no statement commands — the register keeps 0100, not 0000; the flag remembers what the register cannot.",
    },
    {
      q: 'In the Verilog-style descendant of $T_1:\\ R_1 \\leftarrow R_1 + R_1$, which construct carries the timing law — the promise that the transfer fires only at a clock pulse, and only if its control function is 1?',
      options: [
        'The if (T1) test — the guard alone owns both halves of the law.',
        'The + operator — addition is scheduled by its own operator.',
        'The semicolon that ends the statement — it terminates the transfer.',
        'The register name R1 on the left — the destination schedules its own write.',
        'The always @(posedge CP) block guarding the if (T1) test.',
      ],
      answer: 4,
      explain: "Correct — the always block owns the pulse. Its trigger list says @(posedge CP), so the statements inside wake only on the clock's rising edge; within that guard, if (T1) plays the control function. Together they are exactly the two-part timing law — control function 1 AND a clock pulse — that 7.1's clocked register discipline fixes. Option 0 carries only half the law: the if test is the control function, but without the always trigger it would evaluate continuously — the level-sensitive behaviour the clocked register was built to remove. Option 1 is the microoperation itself — grammar, not timing. Option 2 is punctuation: it ends the statement and carries no scheduling meaning at all. Option 3 names the destination register — which register is written says nothing about when the write is allowed to happen.",
    },
    {
      q: 'The statement $P:\\ R_2 \\leftarrow R_1$ transfers the copy exactly when?',
      options: [
        'When P = 1 at the arrival of a clock pulse — both conditions must hold together.',
        'The whole time P = 1, even between clock pulses.',
        'At every clock pulse, whether or not P = 1.',
        'When P = 0 at a clock pulse — the bar of P is part of the load enable.',
        'Only when R1 changes value while P = 1.',
      ],
      answer: 0,
      explain: "Correct — the colon binds a control function to a microoperation, and the semantics are 7.1's clocked register: the load enable needs the control function 1 AND a pulse. Between pulses the register holds, no matter what P does. Option 1 describes a level-sensitive load — the very behaviour the master clocked discipline exists to remove. Option 2 deletes the control function entirely: an ungated pulse train would copy R1 into R2 every pulse — a different and useless machine. Option 3 inverts the guard — P = 0 means the statement is simply off; a designer who wants the complemented condition writes it with a bar in the control function, and does not hope the hardware inverts it. Option 4 confuses the transfer with edge logic on the source — the destination's clocking is its own pulse discipline, and R1's value is irrelevant to when the load fires.",
    },
    {
      q: 'Which claim about register-transfer description is the honest one?',
      options: [
        'It fixes where each register sits on the silicon — placement is part of the notation.',
        'It makes checking unnecessary — a formal-looking notation cannot be wrong.',
        'It describes structure and timing; physical placement and the gate-level realisation belong to the synthesis flow of chapter 9.',
        'It replaces the clock — transfers described in RTL fire whenever their control functions are 1.',
        'It cannot express conditional transfers — only unconditional copies are writable.',
      ],
      answer: 2,
      explain: "Correct — the honest boundary: RTL names registers, paths, microoperations and their pulse timing — the what and the when — and deliberately stops there. Which gates realise each multiplexer, and where the cells sit, is synthesis, chapter 9's business. Option 0 claims a power the notation never had: placement is a physical-design output, not a statement's content. Option 1 over-trusts: checkable is not self-checking — the two-line program still had to be desk-walked pulse by pulse, and the truncation overflow was found by checking, not by trusting the notation. Option 3 re-opens the timing law and gets it backwards — the clock is the semantics of every transfer, not an optional decoration. Option 4 is the reverse of the truth: the conditional transfer (control function, colon, microoperation) is the heart of the grammar — the two-line program is nothing but conditionals.",
    },
  ] },
  // ======================================================================
  // EXERCISES — L1/L2/L3 with worked chains and solution figures
  // ======================================================================
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: "Run the two-line program from the pinned start $R_1 = 0101$ (5) and $R_2 = 0000$. Write what both registers hold after each pulse. Show why the double is also a clean left shift. State the overflow flag at the end.",
        figures: [{ caption: "The clean run of the timeline: after pulse T0 the copy has written R2 = 0101 (highlighted) while R1 still holds 0101; after pulse T1 the adder has written R1 = 1010 (highlighted) while R2 keeps the copy. This run stays above the truncation panel, because no bit is lost.", svg: dld74DoublingSvg() }],
        solution: [
          "Take the pinned start: $R_1 = 0101$ (5), $R_2 = 0000$, and the program T0: $R_2 \\leftarrow R_1$ then T1: $R_1 \\leftarrow R_1 + R_1$ — one microoperation per pulse, each control function live only at its own pulse.",
          "So, at pulse T0 the copy fires: R2 loads 0101, and R1 keeps 0101 — a transfer never damages its source.",
          "Now, at pulse T1 the adder of 4.2 computes $0101 + 0101 = 1010$ and R1 loads the sum, while R2 keeps the copy 0101 untouched.",
          "Check the shift claim bit by bit: 1010 is 0101 moved one place left with 0 entering at the right — doubling is a left shift — and because 0101's MSB was 0, the shift lost nothing.",
          "Hence after both pulses: R1 = 1010 (10), R2 = 0101 (5), and the overflow flag V = 0 — the true result 10 sits inside the 16-value circle, so no bit fell off the end.",
        ],
        answer: "After T0: R2 = 0101; after T1: R1 = 1010 (10), R2 = 0101 (5); V = 0 — the double is a clean shl because the MSB of 0101 is 0.",
      },
      {
        q: "Now start the same machine at $R_1 = 1010$ (10) and fire pulse T1 alone: $R_1 \\leftarrow R_1 + R_1$. What does the register end holding? What happens to the fifth bit? And why is this the honest limit of fixed-width arithmetic?",
        solution: [
          "Take the statement as it stands: the adder is summoned with the register's own word, $1010 + 1010$, and the true sum is 10100 — twenty, in five bits.",
          "So, audit the width: the register is wired four bits wide and holds only the 16 values 0…15 — twenty is off the circle.",
          "Now, keep the low four bits — 0100 — and ask where the fifth bit went: it is the carry-out of 4.2's MSB stage, weight 16, with no cell to land in.",
          "Check against 1.3's fixed-width circle: 20 wraps to $20 - 16 = 4$, and 4 is exactly 0100 — the modular arithmetic and the truncation agree.",
          "Hence R1 = 0100 with the overflow flag V = 1: the register confesses it cannot hold 20, and the lost MSB, wired to the flag, is the confession — the honest limit of fixed-width arithmetic.",
        ],
        answer: "R1 = 0100 and V = 1 — the register keeps the low four bits of 10100; the lost weight-16 MSB latches into the overflow flag, because a 4-bit register cannot hold 20.",
      },
    ] },
    { level: 'L2', questions: [
      {
        q: "Translate the two-line program into Verilog-style HDL. Write the always block that realises T0: $R_2 \\leftarrow R_1$ and T1: $R_1 \\leftarrow R_1 + R_1$. Then say which HDL construct carries which part of each register-transfer statement.",
        figures: [{ caption: "One register-transfer statement beside its Verilog-style descendant, with the correspondence mapped: the control function T1 becomes the if test, the clock-pulse semantics becomes the always @(posedge CP) trigger, the transfer arrow becomes the nonblocking assignment, and the microoperation becomes the right-hand expression.", svg: dld74RtlToHdlSvg() }],
        solution: [
          "Take the timing law first: a transfer fires only when its control function is 1 at a clock pulse — and the always @(posedge CP) trigger is the construct that owns the pulse half of that law.",
          "So, the statements become guarded assignments: the control function T0 turns into if (T0) wrapping the copy, and T1 turns into if (T1) wrapping the add.",
          "Now, write the transfers as nonblocking assignments: R2 <= R1 and R1 <= R1 + R1 — the arrow ← and the symbol <= are the same transfer wearing two notations.",
          "Check the block against the trace: on the first rising edge, if (T0) is live so R2 receives 0101; on the second, if (T1) is live so R1 receives 1010 — the HDL run reproduces the RTL run register for register.",
          "Hence the correspondence, line for line: control function → if test; clock pulse → always trigger; transfer arrow → nonblocking assignment; microoperation → right-hand expression — RTL is the ancestor, and chapter 9 hands you the grown-up grammar.",
        ],
        answer: "always @(posedge CP) begin if (T0) R2 <= R1; if (T1) R1 <= R1 + R1; end — the if tests carry the control functions, the always trigger carries the pulse law, and the <= assignments carry the transfers.",
      },
      {
        q: "A bus-fed variant. Four source registers hold 0000, 0101, 1010 and 1111, and the 2-select-bit multiplexer of section 3 steers one of them onto the shared bus with select code 10. The program then runs T0: $R_1 \\leftarrow$ bus; T1: $R_1 \\leftarrow R_1 + R_1$. What does the bus carry, and how does the program end — register and flag?",
        figures: [{ caption: "The truncation half of the timeline: from R1 = 1010 the pulse T1 computes 1010 + 1010 = 10100 — the register keeps 0100, and the lost MSB, the weight-16 carry-out, sets the overflow flag V = 1.", svg: dld74DoublingSvg() }],
        solution: [
          "Take the bus census as pinned: 2 select bits steer 1 of the 4 source registers onto the highway, and the select code 10 picks the source holding 1010 — the bus carries 1010.",
          "So, pulse T0 fires the copy from the bus: R1 loads 1010, and the source register keeps its word — the bus is a highway, not a mover; reading it changes nothing.",
          "Now, pulse T1 doubles: the adder computes $1010 + 1010 = 10100$ — twenty — and the 4-bit register can hold only 0…15.",
          "Check the truncation: the register keeps the low four bits, 0100, and the lost MSB — the carry-out, weight 16 — sets the overflow flag V = 1.",
          "Hence the program ends with R1 = 0100 and V = 1: the bus chose 1010, 1010 chose to double, and doubling from an MSB of 1 always rings the overflow bell.",
        ],
        answer: "The bus carries 1010 (select code 10 of the four sources 0000, 0101, 1010, 1111); after T0, R1 = 1010; after T1, R1 = 0100 with V = 1 — the truncation-overflow witness.",
      },
    ] },
    { level: 'L3', questions: [
      {
        q: "The adder's double and the shifter's shl agree on 0101 — both leave 1010. Show the agreement. Then take the pinned word 1011: what does each microoperation leave in the register? And what exactly does the add give you that the bare shl does not?",
        solution: [
          "Take the clean case first: from R1 = 0101, T1 computes $0101 + 0101 = 1010$ — and shl moves the same word one place left with 0 entering at the right, giving 1010. The two microoperations agree register for register.",
          "So, this is no coincidence: adding a binary number to itself pushes every bit one place up — doubling IS a left shift, on every word, not just this one.",
          "Now, take 1011: the pinned four-shift table says shl 1011 → 0110, the MSB 1 falling off the left end — and since doubling is that same left shift, T1 leaves the register holding exactly 0110 as well, with the original MSB 1 the bit that fell.",
          "Check the difference: the true double of 1011 (11) is twice that — off the 4-bit circle — and the adder's MSB stage produces a carry-out, the lost 1, which a statement can wire to the flag; the bare shl drops the same bit on the floor and the register alone cannot tell you it happened.",
          "Hence both leave 0110, but the add ends with V = 1 — the lost MSB named and latched — while the shift ends silent: the named fifth bit is the whole difference, and it is why an overflow-aware doubling program doubles by add, not by shift.",
        ],
        answer: "Both leave 1010 from 0101 and both leave 0110 from 1011; the difference is the carry-out — the add latches the lost MSB into V = 1, the bare shl discards it: same register, different honesty.",
      },
      {
        q: "Rewrite the doubling program so the truncation can never pass silently. Replace T1 with a two-microoperation statement (the comma of section 2's grammar) that doubles R1 AND latches the carry-out into the overflow flag V. Write the new program. Trace both pinned runs — from $R_1 = 0101$ and from $R_1 = 1010$. Then say what later statements gain.",
        solution: [
          "Take the grammar first: section 2's comma lets one control function command several microoperations at the same pulse — they fire together or not at all.",
          "So, the rewrite: T1: $R_1 \\leftarrow R_1 + R_1,\\ V \\leftarrow c_{out}$ — the adder's MSB-stage carry-out is copied into the one-bit flag at the very pulse that loads the sum.",
          "Now, trace the clean run: from R1 = 0101, T0 gives R2 = 0101, then T1 loads $0101 + 0101 = 1010$ with $c_{out} = 0$ — so V = 0: doubled, preserved, and certified clean.",
          "Check the overflow run: from R1 = 1010, T1 computes $1010 + 1010 = 10100$, loads 0100, and the weight-16 MSB arrives as $c_{out} = 1$ — so V = 1: the register confesses the truncation instead of hiding it.",
          "Hence what later statements gain: V is now a readable signal, and a control function can test it — the conditional statement of section 2 is exactly the tool. The very next line could refuse to double when V = 1, or route the word to a wider register: the flag turns a silent wrap into a decision.",
        ],
        answer: "T0: $R_2 \\leftarrow R_1$; T1: $R_1 \\leftarrow R_1 + R_1,\\ V \\leftarrow c_{out}$ — from 0101: R1 = 1010, V = 0; from 1010: R1 = 0100, V = 1, and every later control function can read the confession.",
      },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 7.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson74: Lesson = {
  id: 'dld-register-transfer-language',
  number: '7.4',
  title: 'Register-Transfer: the Machine Language of Design',
  concepts: ['the notation wall: why logic diagrams stop communicating', 'the statement grammar: control function, colon, microoperation', 'the timing law: an operation fires at a clock pulse when its control is 1', 'the shared bus and the multiplexer select census', 'the microoperation triad: arithmetic, logic, shift', 'the four-shift distinction: the wrap bit is the whole difference', 'the doubling program and the truncation-overflow witness'],
  objectives: ['read a register-transfer statement out loud, with both of its timing conditions', 'use the grammar census to name registers and write conditional transfers', 'price the bus against private wiring, and say why the bus wins', 'run the arithmetic census, including the 2’s-complement subtraction route', 'tell shl, shr, cil and cir apart on the witness word 1011', 'trace the two-line doubling program and name the overflow flag'],
  prerequisites: ['dld-register-family-shift-registers', 'dld-complements-and-signed-representation', 'dld-adders-subtractors'],
  sources: ['cs-dld-mano-ch7', 'cs-dld-nptel-seq'],
  blocks: [...blocks74a, ...blocks74b, ...blocks74c],
}
