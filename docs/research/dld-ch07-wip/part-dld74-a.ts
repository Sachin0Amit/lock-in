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
import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: "Every machine in this chapter has so far been described by the same double act: a logic diagram that shows the gates, and a paragraph that walks the behaviour. The pair has served us well — it carried the parallel-load register of 7.1, the counters of 7.2 and the memory array of 7.3 — and for machines of that size, a dozen gates wrapped around a handful of flip-flops, the double act genuinely communicates: you can put a finger on a wire and follow a bit from its source to its landing. This lesson begins by admitting the double act's scale limit, because the limit is the reason for everything that follows. Past a few dozen gates a logic diagram stops communicating — and what replaces it is not a better drawing but a different kind of description altogether: a written notation, small enough to learn in one sitting and precise enough to check like arithmetic, that says what a machine does to its registers and leaves the gates implicit. It is called the register-transfer language, and the claim of this lesson is that its nickname is earned: the machine language of design." },
  { kind: 'heading', text: 'The wall every logic-diagram designer hits' },
  { kind: 'para', text: "Watch the wall approach through a chapter you already own. Section 6.2's analysis examples wired a few flip-flops with a gate or two apiece, and the state diagram was still the honest summary of the machine. Lesson 7.1's universal register wrapped four flip-flops in a mode-select network with a 64-row behaviour census; 7.2's BCD counter stacked four D flip-flops behind a fence of AND–OR gating and then had to audit six unused states; 7.3's array drawing needed a legend just to explain word lines, bit lines and cell taps. Each step added ink, and something less visible grew at the same rate: the fraction of a drawing you can verify by eye. Section 2.4's gate census made the original point — beyond a few dozen gates, a diagram stops being an explanation and becomes a test of patience. You can no longer see which wire feeds which gate without tracing; you certainly cannot see at a glance what the machine does. A processor's datapath contains thousands of gates, and no drawing of it communicates: at that scale every logic diagram is documentation, not description — accurate, checkable, and unread." },
  { kind: 'para', text: "Say exactly what breaks, because the diagnosis decides the cure. A logic diagram is a structural record — it says what connects to what — and structure is precisely what we stop needing at scale. What we need at every scale is the behaviour: which register's word lands in which other register, on what condition, at which pulse. Notice how you actually verified the machines of this chapter: you did not re-derive the gating; you said things like *after this pulse the register holds 1011* or *state 0111 falls to 1000 on the next count*. You were already thinking in register transfers, in prose, one sentence at a time — and from 1.6's storage-register forecast to 7.3's MAR and MBR, the whole book has described its registers exactly that way. The wall, then, is not that machines grow too big to understand; it is that our descriptions were aimed at the wrong level. The cure is a language that lives entirely at the register level, and the analogy that sets expectations is exact: a machine language is a small, fixed instruction set that hardware executes verbatim — no interpretation, no ambiguity, no room for style. The register-transfer language offers the same deal one level up: a small fixed notation that clocked hardware executes verbatim, pulse by pulse. What can be written precisely can be checked precisely, and what can be checked can be handed on — to a colleague, to a synthesizer, to the HDL tools of chapter 9." },
  { kind: 'para', text: "The elementary sentence of the language is called a statement, and it has exactly two parts joined by one colon: a control function on the left — the WHEN — and a microoperation on the right — the WHAT. Here is the one this lesson will wear out, with nothing added and nothing hidden:" },
  { kind: 'equation', latex: 'P:\\ R_2 \\leftarrow R_1', note: "One statement in full: a control function, a colon, a microoperation. The arrow points at the register that receives; the whole word to its right is what gets copied." },
  { kind: 'para', text: "Read it with a jeweller's care, because every clause of the reading is load-bearing. WHEN the control function $P$ evaluates to 1 AND a clock pulse arrives, the content of $R_1$ is copied into $R_2$; and $R_1$ is unchanged. Two conditions, two consequences. If $P$ is 0 when the pulse lands, nothing happens: $R_2$ keeps its old word, however long $P$ stays 0 afterwards. If $P$ is 1 between pulses, still nothing happens: a control function is a level, and levels alone never transfer anything — only the pulse edge commits new bits into flip-flops, exactly as 6.1's edge-triggered promise has held since the first flip-flop of chapter 6. And the transfer is a copy, not a move: the arrow points at the receiver, the whole word on the right is read out, and the source keeps every bit it had. One line, read correctly, is already a complete functional description of one act of hardware; the rest of the lesson builds vocabulary around it — first the grammar, then the transfers, then the arithmetic, logic and shift verbs that make the language worth learning." },
  { kind: 'callout', tone: 'definition', title: 'The register-transfer statement', text: "One line, two parts, one colon: control function, then microoperation — $P:\\ R_2 \\leftarrow R_1$. The control function is the WHEN (a Boolean; the operation is armed while it is 1); the colon divides WHEN from WHAT; the microoperation is the WHAT (the arrow points at the register that receives). The full meaning carries two clauses: at a clock pulse with $P = 1$, the whole word of $R_1$ is copied into $R_2$, and $R_1$ keeps its word. No pulse, or $P = 0$ at the pulse: no transfer." },
  { kind: 'figure', caption: "The grammar panel. One register-transfer statement, $P:\\ R_2 \\leftarrow R_1$, exploded into its five parts: the violet control function $P$ (the WHEN — a Boolean that must be 1 for anything to happen), the colon dividing WHEN from WHAT, the blue destination $R_2$ (the receiver — its whole word is replaced), the green arrow (a copy, never a move), and the amber source $R_1$ (read out; its word survives). Below, the timing law on a two-trace strip: four clock pulses numbered 0–3, the control $P$ high only across pulse 2 — the transfer fires at that one edge (dotted) and at no other.", svg: dld74GrammarSvg() },
  { kind: 'example', title: 'Illustration 1. Reading one register-transfer statement aloud', steps: [
    "Take the statement $P:\\ R_2 \\leftarrow R_1$ with real words standing in the registers: $R_1$ holds 0101 (that is, 5) and $R_2$ holds 0000. Nothing has happened yet — a statement is a standing order, not an event; it waits for its two conditions.",
    "Now let pulses 0 and 1 arrive while $P = 0$. Check the registers after each edge: $R_2$ still holds 0000. With the control function low the statement is inert — however many pulses land, none of them is a firing pulse while $P = 0$.",
    "So, raise $P$ to 1 and let pulse 2 arrive: now both conditions hold at the same moment, and the transfer fires. On that edge the four flip-flops of $R_2$ take the bits of $R_1$ — exactly the load path 7.1 wired, with the control function playing the load signal in the per-bit law $d = L \\cdot I + L' \\cdot Q$.",
    "Check both registers after pulse 2: $R_2$ holds 0101, and $R_1$ still holds 0101. The source gave a copy and kept its word — if you predicted $R_1$ would empty to 0000, you read the arrow as a move; read it again as a copy.",
    "Hence the statement said aloud, in full: 'when $P$ is 1 at a clock pulse, $R_2$ receives the word of $R_1$, and $R_1$ keeps it.' The GATE examination asks precisely this prediction — a statement, some register words, one pulse — and the answer is always one careful reading away.",
  ], answer: "At pulse 2 — the first pulse with $P = 1$ — $R_2$ takes 0101; $R_1$ still holds 0101; pulses 0 and 1 changed nothing." },
  { kind: 'heading', text: 'The grammar census' },
  { kind: 'para', text: "Every language is a word list plus joining rules, and the register-transfer language is small enough to census both in one section: names first, then joiners, then the one law that gives it all meaning. Names. A register is named by a single capital letter — $A$, $B$, $R$ — or by a mnemonic when the job deserves one, as 7.3's MAR (memory address register) already practised; the point of the naming law is that a register is ONE object at this level, a word-sized container whose bits move together or not at all. When individual bits must be named they take subscripts: a 4-bit register $A$ has bits $A_3 A_2 A_1 A_0$, written most significant bit first — the same labelling 7.1's shift register used for its stages — and the same register may be written parenthetically as $A(0\\text{–}3)$. Parentheses also slice: $A(0)$ names the low bit alone, $A(1\\text{–}3)$ the upper three bits. One confusion flags itself in every examination hall: a subscript on a numbered FAMILY names a register, not a bit — $R_1$ and $R_2$ are two different registers, while $A_1$ is one bit of $A$. That numbered family is this lesson's working cast: $R_1$ and $R_2$ carry our words through every example that follows." },
  { kind: 'para', text: "The joiners are five small symbols, each with exactly one job, and together they build every sentence the language can say. The transfer arrow $\\leftarrow$ is the verb: it points at the receiver and makes the sentence a copy rather than a move — everything on the right is read out, and the register named on the left is the only one whose word changes. The colon divides WHEN from WHAT; nothing may stand to its left but a control function. The comma binds microoperations under one control function, and the reading is simultaneous: all of them read the OLD words and all of them land on the same pulse — so the pair $T_1:\\ R_2 \\leftarrow R_1,\\ R_1 \\leftarrow R_2$ is a true swap, each register receiving the other's old word, a trick that costs a temporary register in any programming language you have used and costs nothing here. Parentheses name parts of a register; brackets reach one container further and name a word of memory through an address — $M[SP]$ is the memory word whose address sits in the stack pointer, the convention stack operations live on. Table 1 gathers the census: learn it as five flashcards, because names plus these five joiners is the entire grammar." },
  { kind: 'table', caption: 'The basic-symbol census: five characters, five jobs — every register-transfer sentence is names joined by these.',
    head: ['Symbol', 'Name', 'One job', 'In a sentence'],
    rows: [
      ['←', 'the transfer arrow', 'copy what is on the right into the receiver the arrow names', '$R_2 \\leftarrow R_1$'],
      [':', 'the control colon', 'divide the WHEN (left) from the WHAT (right)', '$P:\\ R_2 \\leftarrow R_1$'],
      [',', 'the comma', 'join microoperations that fire together, all reading the old words', '$T_1:\\ R_2 \\leftarrow R_1,\\ R_1 \\leftarrow R_2$'],
      ['( )', 'parentheses', 'name a bit or a slice of one register', '$A(0)$ and $A(1\\text{–}3)$'],
      ['[ ]', 'brackets', 'name a memory or stack word through the address inside', '$M[SP]$'],
    ] },
  { kind: 'para', text: "One alternative word order for the WHEN is worth meeting in the wild: the conditional form. Instead of prefixing the control function with a colon, wrap it in an if–then: If ($T_1$) then ($R_2 \\leftarrow R_1$) says exactly what $T_1:\\ R_2 \\leftarrow R_1$ says, no more and no less, and translating between the two forms is a favourite examination warm-up because the translation is always mechanical. The conditional form earns its keep when the WHEN is a compound sentence about the machine's situation, and control functions are allowed to be as rich as any Boolean the combinational chapters ever built: a bare timing signal $T_1$; a timing signal ANDed with a status bit, $T_1 \\cdot C$, where $C$ might be a carry flag saved by an earlier pulse; the condition $\\text{Count} \\cdot Q_3 Q_2 Q_1 Q_0$ — 7.2's RCO, firing only at its counter's last state 1111 — is a control function observed in the wild. Notice what the colon really is: the border between two kinds of thinking. Left of it lives combinational logic, the WHEN, all of chapter 4's craft; right of it lives the sequential act, the WHAT, chapter 6's flip-flops doing one word-sized thing on command. A designer who can write both halves holds the whole machine in one line." },
  { kind: 'para', text: "Last, the law that turns the grammar from notation into semantics: the timing law. A microoperation fires only when its control function is 1 at a clock pulse — never between pulses, never on a level alone. Nothing new is being decreed; the law is 7.1's clocked register discipline, restated as the meaning of a sentence. Recall what 7.1 actually built: every register is a bank of D flip-flops whose D inputs are computed combinationally from whatever the machine offers — inputs, the words of other registers, its own present word — and a gating network decides, per pulse, whether the offered word or the held word wins, per bit $d = L \\cdot I + L' \\cdot Q$. In that law the load signal $L$ is a control function at component level; in a register-transfer statement the control function is $L$ promoted to the machine's vocabulary. While $P = 1$ the source's bits stand at the destination's D inputs — an oscilloscope would show them, live and changing — and nothing happens: wires are loud, registers are silent. At the pulse edge the flip-flops commit, and the word lands. Every statement in this book is therefore a claim about clock edges; 6.1's edge triggering is the physics underneath the grammar, and chapter 8 will measure exactly how much the clock is doing when it studies circuits that dare to remove it." },
  { kind: 'formula', name: 'The timing law of register transfer', latex: '\\text{the operation fires} \\iff (P = 1) \\wedge (\\text{a clock pulse arrives})', note: "Levels arm, pulses commit: no control function, no transfer; no clock pulse, no transfer either. The clocked register discipline of 7.1 is the semantics underneath." },
  { kind: 'callout', tone: 'warn', title: 'Three ways to misread a statement', text: "(1) Reading $\\leftarrow$ as a move: it is a copy — after $R_2 \\leftarrow R_1$, the register $R_1$ holds exactly what it held before. (2) Reading the control function as sufficient: $P = 1$ by itself transfers nothing; the operation waits for the pulse edge, and until then the source's bits merely stand at the destination's inputs. (3) Assuming half a word can move: a plain statement transfers the WHOLE word, all bits on one edge; a slice transfer must be written with parentheses, as $A(0)$ and $A(1\\text{–}3)$ name slices. Each misreading fails the same way — it adds a clause the notation never said." },
  { kind: 'terms', items: [
    { term: 'Register-transfer language', def: "the notation that describes a digital machine as conditional register operations — one statement per line, each a control function, a colon and a microoperation — precise enough to check pulse by pulse and to hand to a synthesizer." },
    { term: 'Microoperation', def: "an elementary operation on the words of one or more registers — a transfer, an arithmetic step, a bit-wise logic step or a shift — completing within one clock pulse." },
    { term: 'Control function', def: "the Boolean that commands a microoperation; the operation fires only at a clock pulse where the control function evaluates to 1. Levels arm; pulses commit." },
    { term: 'Bus', def: "a shared set of word-width wires within reach of every register: one chosen source drives it per pulse and any register may listen — the highway that replaces register-to-register wiring." },
  ] },
  { kind: 'heading', text: 'First sight of the shared bus' },
  { kind: 'para', text: "Grammar settled, the first sentence every real machine wants to say is the interregister transfer — copy a word from one working register to another — and it immediately raises a question the notation deliberately does not answer: along which wires does the word physically travel? The naive wiring runs a private path from every register to every register it might feed: with four working registers, each needing to reach the other three, that is $4 \\times 3 = 12$ directed paths, four wires wide apiece — 48 wires for four registers — and the count grows with the square of the register count. The engineered answer is the one every city already uses: build a highway. A bus is a small shared set of wires — exactly word-width, four wires for 4-bit words — running within reach of every register: a chosen register drives its word onto the highway, and any register can listen and capture what passes. One iron rule keeps the highway honest: only ONE source may drive the bus at a time, or two words would collide on the same wire and the bus would carry nonsense — a wired OR at best, garbage at worst. So the highway needs a traffic officer, and the combinational toolkit has one ready." },
  { kind: 'para', text: "The officer is the multiplexer — the part that steers one of many inputs onto one output, the mirror image of 5.3's decoder, which lit one of many lines from one input. The census is worth stating once exactly, because it sizes every bus in this book: with $k$ select bits a multiplexer can name one of $2^k$ sources; our witness panel uses the smallest honest size, $k = 2$ — two select bits, four source registers. The four registers hold the words 0000, 0101, 1010 and 1111, in select order 00, 01, 10 and 11. Set the select lines to $s_1 s_0 = 10$ and the register named by that code — $R_2$, holding 1010 — is the one driver: the bus carries 1010, and the engine has verified the witness end to end. Nothing else changes hands: the other three words sit in their registers, unharmed and unheard, until some later pulse names their code. And however many registers hang on it, the bus itself is still four wires — the flat cost that makes the highway worth building. The full interregister-transfer census — the tri-state alternative, the wire-count ledger, the honest comparison of the two — belongs to the next section; the panel below is the machine you will be asked to reason about." },
  { kind: 'figure', caption: "The bus multiplexer panel. Four source registers — $R_0$ = 0000, $R_1$ = 0101, $R_2$ = 1010, $R_3$ = 1111 — each feed a word-wide 4-to-1 multiplexer; the select bits are set to $s_1 s_0 = 10$, the highlighted row of the census table, so $R_2$ is the one driver and the shared highway (green) carries its word 1010 to any listening register. The other three words wait in their registers; the bus stays four wires wide however many registers hang on it.", svg: dld74BusSvg() },
  { kind: 'para', text: "The bus panel closes this part and sets the next one's agenda, but it is already enough to reason with, and reasoning with it is the skill examinations test: given a select code and four register words, predict the bus. Two honest questions remain open, and both belong to the section ahead. First, enforcement: the multiplexer is one way to keep the one-driver law; tri-state buffers — gates with a third state Z that disconnects a register's drive entirely — are the other, and each route has a cost story worth telling. Second, the ledger: a bus needs word-width wires however many registers listen — four wires for four registers, four for forty — the flat cost that beats the growing one. And beyond transfers, the machine language of design needs its full instruction set: the arithmetic, logic and shift families of microoperation, each with its own pinned witnesses, each checked the way you just checked this one — read the statement, note the register words, apply the pulse, and say what the registers hold afterwards." },
]
