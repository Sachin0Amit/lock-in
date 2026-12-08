import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 7.2 — part B (sections 3-5): the BCD ripple counter (decode-and-clear,
// the 1010 transient); the synchronous family (the T law 16/16, the up-down
// census with mode M, the mixed witness); the BCD synchronous flagship
// (the D-quartet, the 10/10 walk, the unused-state audit — self-correction).
// CS RUN 30 swarm.
// ---------------------------------------------------------------------------

// The BCD ripple decode-and-clear panel: four complementing T flip-flops
// Q0..Q3 chained output-to-clock (negative-edge), the NAND on Q3 and Q1 —
// the two outputs that first stand together at 1 exactly in the transient
// 1010 — driving the active-low asynchronous clear rail into all four
// direct-clear pins; the walk strip marks the 1010 transient (one
// clear-delay) before the snap home to 0000.
export function dld72BcdRippleSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const warn = '#d97706'
  const danger = '#dc2626'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const bx = [130, 320, 510, 700]
  const bw = 100, bh = 92, by = 96, cy = 142
  const names = ['Q0', 'Q1', 'Q2', 'Q3']
  const weights = ['weight 1', 'weight 2', 'weight 4', 'weight 8']
  let s = ''
  s += `<svg viewBox="0 0 860 484" role="img" aria-label="Four complementing T flip-flops Q0 Q1 Q2 Q3 chained output-to-clock, negative-edge triggered, with binary weights 1, 2, 4 and 8: the count pulse clocks Q0, and each stage clocks its neighbour. A NAND gate on the outputs Q3 and Q1 — the two bits standing at 1 in the transient 1010 — drives an active-low clear line that rises to a rail above the chain and drops into the asynchronous direct-clear pin of all four flip-flops, dominant over the clock. A walk strip below shows the wrap: 1001 (count 9), the tenth pulse, 1010 (count 10) — the transient held for one clear-delay — then the clear fires and the register snaps to 0000.">`
  s += `<text x="430" y="24" text-anchor="middle" ${font} font-size="13.5" font-weight="600" fill="${ink}" ${halo}>The BCD ripple counter — decode and clear to a decade</text>`
  s += `<text x="430" y="44" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>four complementing flip-flops, negative-edge chained — the NAND on the eights and twos bits drives the asynchronous clears at the first unused code</text>`
  // the asynchronous clear network: NAND output, riser, top rail, four stubs
  s += `<line x1="560" y1="324" x2="840" y2="324" stroke="${danger}" stroke-width="1.6"></line>`
  s += `<line x1="840" y1="324" x2="840" y2="68" stroke="${danger}" stroke-width="1.6"></line>`
  s += `<line x1="180" y1="68" x2="840" y2="68" stroke="${danger}" stroke-width="1.6"></line>`
  for (const x of [180, 370, 560, 750]) {
    s += `<line x1="${x}" y1="68" x2="${x}" y2="88" stroke="${danger}" stroke-width="1.6"></line>`
    s += `<polygon points="${x},96 ${x - 5.5},88 ${x + 5.5},88" fill="${danger}"></polygon>`
  }
  s += `<text x="190" y="86" text-anchor="start" ${font} font-size="9.5" font-weight="600" fill="${danger}" ${halo}>CLR′</text>`
  s += `<text x="572" y="312" text-anchor="start" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>the clear line — active low, asynchronous</text>`
  // the count pulse into Q0's clock
  s += `<line x1="40" y1="142" x2="112" y2="142" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<polygon points="120,142 112,138 112,146" fill="${ink}"></polygon>`
  s += `<text x="78" y="126" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>count pulse</text>`
  s += `<text x="78" y="162" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>(negative edge)</text>`
  // the four flip-flop boxes
  for (let i = 0; i < 4; i++) {
    const X = bx[i], cx = X + bw / 2
    s += `<rect x="${X}" y="${by}" width="${bw}" height="${bh}" rx="6" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.8"></rect>`
    s += `<text x="${cx}" y="130" text-anchor="middle" ${font} font-size="16" font-weight="700" fill="${ink}" ${halo}>${names[i]}</text>`
    s += `<text x="${cx}" y="150" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>${weights[i]}</text>`
    s += `<text x="${cx}" y="170" text-anchor="middle" ${font} font-size="10.5" fill="${muted}" ${halo}>T = 1</text>`
    s += `<circle cx="${X - 9}" cy="${cy}" r="5.5" fill="none" stroke="${ink}" stroke-width="1.4"></circle>`
    s += `<polygon points="${X},${cy - 6} ${X},${cy + 6} ${X + 10},${cy}" fill="none" stroke="${ink}" stroke-width="1.4"></polygon>`
    s += `<text x="${X + 88}" y="138" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>Q</text>`
  }
  // inter-stage wires (Q feeds the next clock), with the small wire labels
  const wireLabelX = [268, 474, 648]
  const wireLabelText = ['clocks Q1', 'clocks Q2', 'clocks Q3']
  for (let i = 0; i < 3; i++) {
    const x1 = bx[i] + bw, x2 = bx[i + 1] - 22
    s += `<line x1="${x1}" y1="${cy}" x2="${x2}" y2="${cy}" stroke="${ink}" stroke-width="1.6"></line>`
    s += `<polygon points="${bx[i + 1] - 14},${cy} ${x2},${cy - 4} ${x2},${cy + 4}" fill="${ink}"></polygon>`
    s += `<text x="${wireLabelX[i]}" y="164" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>${wireLabelText[i]}</text>`
  }
  // Q3's output stub (the eights read-out) — no later stage to clock
  s += `<line x1="800" y1="${cy}" x2="824" y2="${cy}" stroke="${ink}" stroke-width="1.6"></line>`
  // the decode taps: Q1 on the Q1-to-Q2 wire, Q3 on its output stub
  s += `<circle cx="438" cy="${cy}" r="3.5" fill="${accent2}"></circle>`
  s += `<line x1="438" y1="${cy}" x2="438" y2="334" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<line x1="438" y1="334" x2="486" y2="334" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<text x="444" y="132" text-anchor="start" ${font} font-size="9.5" font-weight="600" fill="${accent2}" ${halo}>Q1</text>`
  s += `<circle cx="812" cy="${cy}" r="3.5" fill="${accent2}"></circle>`
  s += `<line x1="812" y1="${cy}" x2="812" y2="246" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<line x1="812" y1="246" x2="472" y2="246" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<line x1="472" y1="246" x2="472" y2="314" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<line x1="472" y1="314" x2="486" y2="314" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<text x="818" y="160" text-anchor="start" ${font} font-size="9.5" font-weight="600" fill="${accent2}" ${halo}>Q3</text>`
  // the NAND: body, bubble, output, label, note
  s += `<path d="M 486 294 h 34 a 30 30 0 0 1 0 60 h -34 z" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.8"></path>`
  s += `<circle cx="555" cy="324" r="5" fill="none" stroke="${accent2}" stroke-width="1.6"></circle>`
  s += `<text x="516" y="327" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="${ink}" ${halo}>NAND</text>`
  s += `<text x="519" y="378" text-anchor="middle" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>Q3·Q1 = 1 first at 1010 — the decode that ends the lap</text>`
  // the wrap theatre strip: 1001 → 1010 (transient) → 0000
  s += `<rect x="120" y="402" width="84" height="36" rx="4" fill="${accent}" fill-opacity="0.10" stroke="${ink}" stroke-width="1.3"></rect>`
  s += `<text x="162" y="425" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}" ${halo}>1001</text>`
  s += `<text x="162" y="455" text-anchor="middle" ${font} font-size="9.5" fill="${muted}" ${halo}>count 9</text>`
  s += `<line x1="204" y1="420" x2="288" y2="420" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<polygon points="296,420 288,416 288,424" fill="${ink}"></polygon>`
  s += `<text x="250" y="410" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>the tenth pulse</text>`
  s += `<rect x="300" y="402" width="84" height="36" rx="4" fill="${warn}" fill-opacity="0.15" stroke="${warn}" stroke-width="1.6"></rect>`
  s += `<text x="342" y="425" text-anchor="middle" ${font} font-size="14" font-weight="700" fill="${warn}" ${halo}>1010</text>`
  s += `<text x="342" y="455" text-anchor="middle" ${font} font-size="9.5" font-weight="600" fill="${warn}" ${halo}>count 10 — the transient</text>`
  s += `<line x1="384" y1="420" x2="468" y2="420" stroke="${ink}" stroke-width="1.4"></line>`
  s += `<polygon points="476,420 468,416 468,424" fill="${ink}"></polygon>`
  s += `<text x="430" y="410" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>clear fires</text>`
  s += `<rect x="480" y="402" width="84" height="36" rx="4" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.4"></rect>`
  s += `<text x="522" y="425" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}" ${halo}>0000</text>`
  s += `<text x="522" y="455" text-anchor="middle" ${font} font-size="9.5" fill="${muted}" ${halo}>count 0 — the wrap</text>`
  s += `<text x="430" y="471" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>one clear-delay on the pins, every lap — the decade walks 0 through 9 in the 1-2-4-8 weighting</text>`
  s += `</svg>`
  return s
}

// The up-down T-gate wiring: the M-controlled AND-OR steering that sits before
// every T input of the synchronous counter. Left panel: stage 3's cell drawn
// in full — the up product ANDed with M, the down product ANDed with M′, the
// two ORed into T3. Right panel: the whole 4-bit register on the one shared
// CP rail, with each stage's compact steered law and the one M rail below;
// the walk strip runs the mixed witness 0 up×3 → 3, down×2 → 1.
export function dld72UpdownSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  let s = ''
  s += `<svg viewBox="0 0 880 458" role="img" aria-label="Left panel: the steering cell for stage 3 drawn in full — a four-input AND gate on M, Q2, Q1, Q0 above a four-input AND gate on M prime, Q2 prime, Q1 prime, Q0 prime, their outputs fed into one OR gate whose output is T3. Right panel: the four flip-flops Q0 to Q3 of the up-down register all clocked by the one shared CP rail, each T input fed from a compact AND-OR cell labelled with its steered law, and one M rail feeding the cells from below. A walk strip runs the mixed witness: 0000, 0001, 0010 and 0011 under M = 1 for three count-up pulses, then 0010 and 0001 under M = 0 for two count-down pulses, ending at 0001.">`
  s += `<text x="440" y="24" text-anchor="middle" ${font} font-size="13.5" font-weight="600" fill="${ink}" ${halo}>The synchronous up-down counter — the mode-steered T law</text>`
  s += `<text x="440" y="44" text-anchor="middle" ${font} font-size="11" font-style="italic" fill="${muted}" ${halo}>one CP rail clocks all four flip-flops; each T input is an AND-OR pair — the up product gated by M, the down product gated by M′</text>`
  // ---- left panel: the steering cell in detail (stage 3) ----
  s += `<text x="196" y="72" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>The steering cell in detail — stage 3, the widest</text>`
  const upIn = ['M', 'Q2', 'Q1', 'Q0']
  const upY = [97, 109, 121, 133]
  for (let i = 0; i < 4; i++) {
    s += `<line x1="96" y1="${upY[i]}" x2="136" y2="${upY[i]}" stroke="${accent}" stroke-width="1.4"></line>`
    s += `<text x="92" y="${upY[i] + 3.5}" text-anchor="end" ${font} font-size="10.5" fill="${ink}" ${halo}>${upIn[i]}</text>`
  }
  s += `<path d="M 136 90 h 24 a 26 26 0 0 1 0 52 h -24 z" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.6"></path>`
  s += `<text x="152" y="120" text-anchor="middle" ${font} font-size="9" font-weight="600" fill="${ink}" ${halo}>AND</text>`
  const dnIn = ['M′', 'Q2′', 'Q1′', 'Q0′']
  const dnY = [177, 189, 201, 213]
  for (let i = 0; i < 4; i++) {
    s += `<line x1="96" y1="${dnY[i]}" x2="136" y2="${dnY[i]}" stroke="${accent2}" stroke-width="1.4"></line>`
    s += `<text x="92" y="${dnY[i] + 3.5}" text-anchor="end" ${font} font-size="10.5" fill="${ink}" ${halo}>${dnIn[i]}</text>`
  }
  s += `<path d="M 136 170 h 24 a 26 26 0 0 1 0 52 h -24 z" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.6"></path>`
  s += `<text x="152" y="200" text-anchor="middle" ${font} font-size="9" font-weight="600" fill="${ink}" ${halo}>AND</text>`
  // the OR that merges the two products
  s += `<line x1="186" y1="116" x2="212" y2="116" stroke="${accent}" stroke-width="1.4"></line>`
  s += `<line x1="212" y1="116" x2="212" y2="130" stroke="${accent}" stroke-width="1.4"></line>`
  s += `<line x1="212" y1="130" x2="241" y2="130" stroke="${accent}" stroke-width="1.4"></line>`
  s += `<line x1="186" y1="196" x2="212" y2="196" stroke="${accent2}" stroke-width="1.4"></line>`
  s += `<line x1="212" y1="196" x2="212" y2="182" stroke="${accent2}" stroke-width="1.4"></line>`
  s += `<line x1="212" y1="182" x2="241" y2="182" stroke="${accent2}" stroke-width="1.4"></line>`
  s += `<path d="M 234 112 Q 258 156 234 200 Q 284 194 288 156 Q 284 118 234 112 Z" fill="${ink}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<text x="259" y="160" text-anchor="middle" ${font} font-size="9" font-weight="600" fill="${ink}" ${halo}>OR</text>`
  s += `<line x1="288" y1="156" x2="340" y2="156" stroke="${ink}" stroke-width="1.6"></line>`
  s += `<polygon points="348,156 340,152 340,160" fill="${ink}"></polygon>`
  s += `<text x="356" y="160" text-anchor="start" ${font} font-size="12" font-weight="700" fill="${ink}" ${halo}>T3</text>`
  s += `<text x="196" y="250" text-anchor="middle" ${font} font-size="10.5" font-weight="600" fill="${ink}" ${halo}>T3 = M·Q2Q1Q0 + M′·Q2′Q1′Q0′</text>`
  s += `<text x="196" y="270" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>one shared inverter makes M′ for every cell</text>`
  s += `<text x="196" y="286" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>the Q, Q′ inputs are the register outputs</text>`
  // ---- right panel: the 4-bit register with its four steered cells ----
  s += `<text x="632" y="70" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>The 4-bit up-down register — one clock, four steered cells</text>`
  s += `<line x1="368" y1="84" x2="418" y2="84" stroke="${accent}" stroke-width="1.8"></line>`
  s += `<polygon points="424,84 416,80 416,88" fill="${accent}"></polygon>`
  s += `<text x="360" y="88" text-anchor="end" ${font} font-size="11" font-weight="600" fill="${accent}" ${halo}>CP</text>`
  s += `<line x1="424" y1="84" x2="848" y2="84" stroke="${accent}" stroke-width="1.8"></line>`
  const bx = [430, 539, 648, 757]
  const bw = 84, bh = 76
  const cellTop = 212, cellH = 54
  const cellText = [
    ['T0 = 1', 'always toggles'],
    ['M·Q0 +', 'M′·Q0′'],
    ['M·Q1Q0 +', 'M′·Q1′Q0′'],
    ['M·Q2Q1Q0 +', 'M′·Q2′Q1′Q0′'],
  ]
  const cellFs = [11, 10, 9.5, 9]
  for (let i = 0; i < 4; i++) {
    const X = bx[i], cx = X + bw / 2
    // CP stub into the box top
    s += `<line x1="${cx}" y1="84" x2="${cx}" y2="90" stroke="${accent}" stroke-width="1.6"></line>`
    s += `<polygon points="${cx},96 ${cx - 5},89 ${cx + 5},89" fill="${accent}"></polygon>`
    // the box
    s += `<rect x="${X}" y="96" width="${bw}" height="${bh}" rx="6" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.6"></rect>`
    s += `<text x="${cx}" y="126" text-anchor="middle" ${font} font-size="15" font-weight="700" fill="${ink}" ${halo}>Q${i}</text>`
    s += `<text x="${X + 74}" y="114" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>Q</text>`
    s += `<text x="${X + 74}" y="158" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>Q′</text>`
    // the T stub from the cell up into the box bottom
    s += `<line x1="${cx}" y1="${cellTop}" x2="${cx}" y2="177" stroke="${ink}" stroke-width="1.6"></line>`
    s += `<polygon points="${cx},172 ${cx - 5},181 ${cx + 5},181" fill="${ink}"></polygon>`
    s += `<text x="${cx + 8}" y="196" text-anchor="start" ${font} font-size="10" font-style="italic" fill="${muted}" ${halo}>T</text>`
    // the compact steering cell
    s += `<rect x="${cx - 44}" y="${cellTop}" width="88" height="${cellH}" rx="6" fill="${muted}" fill-opacity="0.08" stroke="${muted}" stroke-width="1.4"></rect>`
    if (i === 0) {
      s += `<text x="${cx}" y="234" text-anchor="middle" ${font} font-size="11" font-weight="600" fill="${ink}" ${halo}>${cellText[i][0]}</text>`
      s += `<text x="${cx}" y="252" text-anchor="middle" ${font} font-size="9" font-style="italic" fill="${muted}" ${halo}>${cellText[i][1]}</text>`
    } else {
      s += `<text x="${cx}" y="232" text-anchor="middle" ${font} font-size="${cellFs[i]}" font-weight="600" fill="${ink}" ${halo}>${cellText[i][0]}</text>`
      s += `<text x="${cx}" y="250" text-anchor="middle" ${font} font-size="${cellFs[i]}" font-weight="600" fill="${ink}" ${halo}>${cellText[i][1]}</text>`
    }
    // the M rail stub into the cell bottom
    s += `<line x1="${cx}" y1="296" x2="${cx}" y2="267" stroke="${accent2}" stroke-width="1.4"></line>`
    s += `<polygon points="${cx},262 ${cx - 5},271 ${cx + 5},271" fill="${accent2}"></polygon>`
  }
  s += `<line x1="368" y1="296" x2="418" y2="296" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<polygon points="424,296 416,292 416,300" fill="${accent2}"></polygon>`
  s += `<text x="360" y="300" text-anchor="end" ${font} font-size="11" font-weight="600" fill="${accent2}" ${halo}>M</text>`
  s += `<line x1="424" y1="296" x2="848" y2="296" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<text x="632" y="318" text-anchor="middle" ${font} font-size="9.5" font-style="italic" fill="${muted}" ${halo}>M′ and the Q, Q′ feedback arrive as named stubs — the left panel draws stage 3 in full</text>`
  // ---- the mixed-witness walk strip ----
  s += `<text x="440" y="342" text-anchor="middle" ${font} font-size="12" font-weight="600" fill="${ink}" ${halo}>The mixed witness — one register, both directions</text>`
  s += `<text x="373" y="364" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="${accent}" ${halo}>M = 1 — count-up ×3</text>`
  s += `<text x="613" y="364" text-anchor="middle" ${font} font-size="10" font-weight="600" fill="${accent2}" ${halo}>M = 0 — count-down ×2</text>`
  const states = ['0000', '0001', '0010', '0011', '0010', '0001']
  const sx = [200, 296, 392, 488, 584, 680]
  for (let i = 0; i < 6; i++) {
    const X = sx[i], cx = X + 32
    const last = i === 5
    const third = i === 3
    if (third) s += `<rect x="${X}" y="372" width="64" height="32" rx="4" fill="${accent}" fill-opacity="0.12" stroke="${muted}" stroke-width="1.2"></rect>`
    else if (last) s += `<rect x="${X}" y="372" width="64" height="32" rx="4" fill="${accent2}" fill-opacity="0.12" stroke="${muted}" stroke-width="1.2"></rect>`
    else s += `<rect x="${X}" y="372" width="64" height="32" rx="4" fill="none" stroke="${muted}" stroke-width="1.2"></rect>`
    s += `<text x="${cx}" y="392" text-anchor="middle" ${font} font-size="13" font-weight="600" fill="${ink}" ${halo}>${states[i]}</text>`
    if (i < 5) {
      const col = i < 3 ? accent : accent2
      s += `<line x1="${X + 64}" y1="388" x2="${sx[i + 1] - 8}" y2="388" stroke="${col}" stroke-width="1.6"></line>`
      s += `<polygon points="${sx[i + 1]},388 ${sx[i + 1] - 8},384 ${sx[i + 1] - 8},392" fill="${col}"></polygon>`
    }
  }
  s += `<text x="440" y="424" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>from 0000: three M = 1 pulses reach 0011 (count 3), then two M = 0 pulses land at 0001 (count 1)</text>`
  s += `<text x="440" y="444" text-anchor="middle" ${font} font-size="10" fill="${muted}" ${halo}>the full censuses: M = 1 walks 0 → 15 → 0; M = 0 walks 15 → 0 → 15 — the same canon, reversed</text>`
  s += `</svg>`
  return s
}

export const blocks72b: Block[] = [
  { kind: 'heading', text: 'The BCD ripple counter — decode and clear' },
  { kind: 'para', text: 'Decimal machines do not count to sixteen; they count to ten, and then they start a new digit. A **BCD counter** — a **decade counter**, the two names describe the same machine — is a register that walks ten states and returns home: $0000$ through $1001$, then $0000$ again. Chapter 5 met this encoding in its decoders and its ROM word tables: a decimal digit lives in four bits weighted **1-2-4-8** — the ones bit $Q_0$, the twos bit $Q_1$, the fours bit $Q_2$ and the eights bit $Q_3$ — so the digit 7 is stored as $0111$ and the digit 9 as $1001$. The sizing census of 6.4 prices the register: $m = \\lceil \\log_2 10 \\rceil = 4$ flip-flops, owning sixteen codes of which only ten are legal — six are spare, and a design that means to be honest must say what it intends to do about them. One housekeeping note before the wiring: the binary ripple section numbered its stages $A_1$ through $A_4$; a decade is a weighted register, read as a number, so its outputs wear the weight names $Q_0$ through $Q_3$ from here on.' },
  { kind: 'para', text: 'How do you shorten a ripple counter’s lap? Not by redesigning the chain — by supervising it. The binary ripple machine of the previous section already walks $0, 1, \\ldots, 9$ perfectly; left alone it would carry on into the teens. So let it run, and post a watcher for the first code the decade does not own: the moment the register shows $1010$ — the count 10, which is $8 + 2$, the eights bit and the twos bit standing at 1 together — a two-input NAND drives the **asynchronous direct clears** of all four flip-flops. Those are 6.1’s reset-dominant pins: when active they force $Q$ to 0 immediately, overriding the clock entirely and waiting for no pulse edge. This is the decode-and-clear pattern, the style of the classic 74LS90 decade family — and we build it openly here, with our own pin names and our own witness: similar to the pattern, not identical to any datasheet, and we say so plainly.' },
  { kind: 'derivation', title: 'The decode-and-clear decade', statement: 'Force the 4-bit binary ripple counter into a ten-state lap. Which code must the decode watch, and which two outputs suffice to watch it?', steps: [
    { label: 'The owned codes', explanation: 'the decade owns the ten BCD codes — the walk $0000$ through $1001$ — so the register must be returned to $0000$ at the tenth pulse, before the count 10 can arrive and dwell.' },
    { label: 'The watched code', explanation: 'the plain binary ripple chain has no exit at ten: its natural successor to $1001$ is $1010$ (ten $= 8 + 2$ in the 1-2-4-8 weighting, the eights bit and the twos bit both at 1). The decode therefore watches $1010$ — the first code the decade does not own.' },
    { label: 'Two literals suffice', explanation: 'scan the legal walk: $Q_3$ first rises at the count 8, and through both 8 and 9 the twos bit $Q_1$ stays 0. The pair $Q_3Q_1$ therefore reaches $1 \\cdot 1$ for the first time exactly at $1010$ — a two-input NAND on the eights and twos outputs is the entire decoder.' },
    { label: 'The asynchronous exit', explanation: 'the NAND output drives the direct-clear pins of all four flip-flops — 6.1’s asynchronous resets, dominant over the clock. No T law is consulted and no edge is waited for; the clear path simply outranks the counting path.' },
  ], result: 'Decode $Q_3Q_1$, clear all four: the walk $0, 1, \\ldots, 9$, then the transient $1010$ for one clear-delay, then $0000$ — ten legal states per lap, and one honest glitch on every one of them.' },
  { kind: 'formula', name: 'The decade decode', latex: "\\text{clear line} = (Q_3Q_1)' = Q_3' + Q_1'", note: 'The NAND’s output is the active-low clear: low exactly when $Q_3$ and $Q_1$ stand together at 1, which within the decade’s walk first happens at the transient $1010$. By De Morgan’s law the same line reads $Q_3\u0027 + Q_1\u0027$ — high and idle everywhere else on the lap.' },
  { kind: 'para', text: 'Now the pinned witness, pulse by pulse, with the defect in plain view. From $0000$ the decade walks $1, 2, 3, 4, 5, 6, 7, 8, 9$ — nine pulses, each exactly the binary ripple increment, the decode silent throughout, because $Q_3$ and $Q_1$ never yet stood at 1 together: at the count 8 only $Q_3$ is high, and at 9 the pair standing together is $Q_3$ with $Q_0$. The tenth pulse falls: $Q_0$ drops $1 \\to 0$, and that fall clocks $Q_1$, which rises $0 \\to 1$ — the settle first passes through $1000$, the ripple habit of the previous section — and then the register reads $1010$, a code BCD does not own. The NAND sees both inputs at 1, its output falls to 0, the direct clears fire, and after one clear-delay — the NAND’s propagation plus the clear path — the register snaps to $0000$. The engine’s census confirms the whole lap: the walk $0, 1, \\ldots, 9$, the transient 10, then 0 again, ten legal states per lap. And the honest defect is exactly that transient: for one clear-delay the output pins genuinely display $1010$, a nonsense digit, and they display it on every single lap — a scheduled glitch, not a startup accident. A decoder strapped to the outputs strobes line 10 for an instant each cycle; a display flashes a phantom; and a downstream counter clocks on it. The ripple family’s settling ledger gains its second entry: the transient it must *land on*, once per ten pulses, forever.' },
  { kind: 'figure', caption: 'The BCD ripple counter as a decode-and-clear panel. Four complementing flip-flops — the ones bit $Q_0$ clocked by the count pulse, each later stage clocked by its neighbour, negative-edge — walk $0000$ through $1001$ in the 1-2-4-8 weighting. The NAND on the eights bit $Q_3$ and the twos bit $Q_1$, the two outputs that first stand together at 1 exactly in the transient, drives the active-low clear line into the asynchronous direct-clear pins of all four flip-flops, dominant over the clock. The walk strip marks the transient: $1001$ (9) → $1010$ (10) held for one clear-delay → $0000$, once every lap.', svg: dld72BcdRippleSvg() },
  { kind: 'terms', items: [
    { term: 'BCD counter', def: 'a decade counter whose ten legal states are the BCD codes $0000$ through $1001$ — four bits weighted 1-2-4-8, one decimal digit per register; also called a decade counter.' },
    { term: 'Decode-and-clear truncation', def: 'shortening a ripple counter’s lap by decoding the first unwanted code and forcing the asynchronous direct clears — the exit is through the transient, not around it.' },
    { term: 'Transient state', def: 'a code a counter genuinely displays on its output pins although it is not part of the intended cycle — the BCD ripple decade holds $1010$ for one clear-delay on every lap.' },
    { term: 'Direct clear', def: 'the asynchronous, reset-dominant input of a flip-flop (6.1): when active it forces $Q$ to 0 immediately, whatever the clock and the excitation inputs read.' },
  ] },
  { kind: 'heading', text: 'The synchronous family — one clock, one census' },
  { kind: 'para', text: 'The synchronous family answers the ripple’s two defects at once by changing one wire. Every flip-flop hangs on the single count pulse CP, exactly as every machine of chapter 6 did: all state changes occur on the same edge, no interim code ever reaches the pins, and the settling law of the previous section collapses to one flip-flop delay plus the input network — 70 ns at our pinned figures, against the ripple’s 200 ns. Lesson 6.4 designed this machine and named its excitation; this section re-derives that heart in one sentence and then steers it. Adding 1 to a binary word complements a tail of 1s and the bit above the tail, and nothing else moves — so **bit $k$ must toggle exactly when every bit below it is 1**. The excitation is a product of the lower bits: a carry, computed in advance.' },
  { kind: 'derivation', title: 'The T law, re-derived as a carry lookahead', statement: 'All four T flip-flops share the one count pulse. What must each T input read, for the register to advance through the binary canon on every pulse?', steps: [
    { label: 'The increment rule', formula: '0111 + 1 = 1000', explanation: 'adding 1 complements the tail of low-order 1s and the first 0 above them; bits below the carry point roll over to 0, and the carry stops at the first 0 it meets.' },
    { label: 'The toggle condition', formula: 'T_k = \\prod_{j<k} Q_j', explanation: 'bit $k$ changes exactly when the carry reaches it — that is, when every lower bit is 1. The product of the lower Qs is the carry-lookahead form of that condition: a small AND tree in place of a ripple.' },
    { label: 'The census', explanation: 'the engine walked all sixteen transitions — $0000$ through $1111$ and the wrap $1111 \\to 0000$ — and the law held at every one: verified 16/16. The price census from 6.4 stands: two AND gates and six literals, with $T_1 = Q_0$ a bare wire.' },
  ], result: '$T_0 = 1$, $T_1 = Q_0$, $T_2 = Q_1Q_0$, $T_3 = Q_2Q_1Q_0$ — the T law, engine-verified on 16/16 transitions, all four flip-flops acting on the one shared edge.' },
  { kind: 'para', text: 'Now steer the same machine down. A decrement sends a *borrow* down the same tail logic: bit $k$ must toggle exactly when every lower bit is 0, because a tail of 0s rolls over to 1s while the bit above the tail falls. The two laws are mirror images, and a **mode input** $M$ chooses between them — count up when $M = 1$, count down when $M = 0$ — with an AND-OR pair before each of the three steered T inputs: the up product ANDed with $M$, the down product ANDed with $M\'$, the two ORed together. The census habit of 2.4 prices the wiring before we admire it: two AND gates and one OR gate per steered stage, plus a single inverter shared by the whole machine to make $M\'$. The timing does not budge: every T input is combinational, formed from the present state during the clock’s quiet phase, so the register still settles in the synchronous shape — one flip-flop delay plus one layer of gates.' },
  { kind: 'formula', name: 'The up-down T law', latex: "T_k = M \\cdot \\prod_{j<k} Q_j + M' \\cdot \\prod_{j<k} Q'_j", note: '$M = 1$ counts up — bit $k$ toggles when every lower bit is 1; $M = 0$ counts down — bit $k$ toggles when every lower bit is 0. Either way $T_0 = M \\cdot 1 + M\u0027 \\cdot 1 = 1$: the ones bit toggles every pulse, whichever direction the register runs.' },
  { kind: 'list', items: [
    'The ones stage, $T_0 = 1$ — no gate at all, a tie to logic 1: the ones bit toggles every pulse, up or down.',
    'The twos stage, $T_1 = MQ_0 + M\u0027Q_0\u0027$ — two 2-input ANDs and an OR: the register’s first carry, steered by the mode line.',
    'The fours stage, $T_2 = MQ_1Q_0 + M\u0027Q_1\u0027Q_0\u0027$ — the products widen to two literals each.',
    'The eights stage, $T_3 = MQ_2Q_1Q_0 + M\u0027Q_2\u0027Q_1\u0027Q_0\u0027$ — the widest cell, three literals per product, drawn in full in the figure.',
  ] },
  { kind: 'table', caption: 'The up-down census — one register, two directions, one mode line. The engine walked the full lap on both settings and the mixed witness in between; the law held on all of it.', head: ['Mode line', 'The toggle census', 'The census walk'], rows: [
    ['$M = 1$ — count up', 'bit $k$ toggles when every lower bit is 1: $T_3 = Q_2Q_1Q_0$, $T_2 = Q_1Q_0$, $T_1 = Q_0$, $T_0 = 1$', '$0 \\to 1 \\to 2 \\to \\cdots \\to 15 \\to 0$ — sixteen states, one lap, 16/16 verified'],
    ['$M = 0$ — count down', 'bit $k$ toggles when every lower bit is 0: $T_3 = Q_2\u0027Q_1\u0027Q_0\u0027$, $T_2 = Q_1\u0027Q_0\u0027$, $T_1 = Q_0\u0027$, $T_0 = 1$', '$15 \\to 14 \\to \\cdots \\to 0 \\to 15$ — the same canon, walked backwards'],
    ['$M$ switched between pulses — the mixed witness', 'the register holds its state while $M$ changes; only the T inputs re-form', 'from 0, count-up ×3 lands at 3 ($0011$), then count-down ×2 lands at 1 ($0001$)'],
  ] },
  { kind: 'para', text: 'Run the mixed witness on the wiring of the figure below. Start at $0000$ with $M = 1$: three pulses walk $0001$, $0010$, $0011$ — the count 3 — each pulse the same shared edge consulting the same products. Now drop $M$ to 0 *between* pulses: the register keeps its state, since nothing changes a flip-flop without a pulse, but every T input re-forms to the down-law — $T_1 = Q_0\'$ and its wider siblings — and the next two pulses walk $0010$, then $0001$: the count 1. The engine confirms the full censuses on both settings — up $0 \\to 15 \\to 0$, down $15 \\to 0 \\to 15$ — and the law held on every transition of both laps. That timing honesty is the family’s whole point: nothing ripples, no interim code is ever displayed, and a decoder reading the register, 5.3’s pattern again, sees only true counts. This is the machine a data path wants — and the one whose decade version now retires the transient of the previous section.' },
  { kind: 'figure', caption: 'The synchronous up-down counter. All four flip-flops hang on the one CP rail — the synchrony that buys the 70 ns settling law — and each T input is steered by an AND-OR pair: the up product $M \\cdot \\prod_{j<k} Q_j$ gated by $M$ (blue), the down product $M\u0027 \\cdot \\prod_{j<k} Q_j\u0027$ gated by $M\u0027$ (violet), one shared inverter making $M\u0027$. Stage 3, the widest cell, is drawn in full on the left. The walk strip runs the mixed witness: $M = 1$ three times from $0000$ to $0011$, then $M = 0$ twice to $0001$.', svg: dld72UpdownSvg() },
  { kind: 'heading', text: 'The BCD synchronous flagship — our D-quartet' },
  { kind: 'para', text: 'The ripple decade’s defect is a state it must visit every lap; the synchronous decade’s answer is to plan the exit before the state ever arrives. Build it with 6.4’s six-step discipline, honestly, and with D flip-flops — the natural choice when the excitation table is allowed to be simple: for a D flip-flop, next state is excitation, $Q^+ = D$, so the design question “what must each input read?” is literally the question “what must the next state be?”. The target is the mod-10 walk $0000 \\to 0001 \\to \\cdots \\to 1001 \\to 0000$. Ten specified transitions fix ten rows of each excitation map. The six unused codes $1010$ through $1111$ are **don’t-cares** — 3.4’s freedom, the gift that pays for the whole design — because the walk never consults them; each map may fill those six cells with whatever makes its cheapest groups. Read honestly, the maps yield our D-quartet:' },
  { kind: 'formula', name: 'The BCD synchronous D-quartet', latex: "D_0 = Q_0' \\qquad D_1 = Q_3'(Q_1 \\oplus Q_0) \\qquad D_2 = Q_2 \\oplus (Q_1Q_0) \\qquad D_3 = Q_3Q_0' + Q_2Q_1Q_0", note: 'Four D flip-flops, one shared clock, four excitation equations. $D_0$ is a single wire — the ones bit toggles every pulse, the ripple stage’s behaviour kept but scheduled by the common edge; the other three carry the decade’s real logic, two exclusive-ors and a sum among them.' },
  { kind: 'para', text: 'Before admiring the maps, take the quartet at its word and verify it on the walk — the engine did, on all ten transitions: $0000 \\to 0001 \\to \\cdots \\to 1001$, and the wrap $1001 \\to 0000$: 10/10. Two spot-checks show the machinery. At the count 7 ($0111$): $D_3 = Q_3Q_0\u0027 + Q_2Q_1Q_0 = 0 \\cdot 0 + 1 \\cdot 1 \\cdot 1 = 1$, while $D_2 = Q_2 \\oplus (Q_1Q_0) = 1 \\oplus 1 = 0$, $D_1 = 1 \\cdot (1 \\oplus 1) = 0$ and $D_0 = 0$ — so the next state is $1000$, the count 8. At the count 9 ($1001$): every product dies — $Q_3Q_0\u0027 = 1 \\cdot 0$, $Q_2Q_1Q_0 = 0$, and $Q_3\u0027 = 0$ kills $D_1$ — so the register wraps cleanly to $0000$. The table below logs the whole walk. The maps behind the equations deserve their honest reading, and $D_3$’s is the instructive one — Illustration 2 reads it cell by cell. In outline: $D_1$ is forced 1 on the minterms 1, 2, 5 and 6 with minterm 9 forced 0, and its two split pairs re-factor as $Q_3\u0027(Q_1 \\oplus Q_0)$; $D_2$ is forced 1 on 3, 4, 5 and 6 and re-factors as $Q_2 \\oplus (Q_1Q_0)$; $D_3$ is forced 1 on only two minterms, 7 and 8, with all six don’t-cares free to join the groups.' },
  { kind: 'table', caption: 'The 10/10 walk of the D-quartet — every specified transition with the excitation vector the equations produce at each state. The engine verified all ten; the wrap at 1001 is the last row.', head: ['Present state $Q_3Q_2Q_1Q_0$', 'Count', 'Excitation $D_3D_2D_1D_0$', 'Next state'], rows: [
    ['$0000$', '0', '$0001$', '$0001$'],
    ['$0001$', '1', '$0010$', '$0010$'],
    ['$0010$', '2', '$0011$', '$0011$'],
    ['$0011$', '3', '$0100$', '$0100$'],
    ['$0100$', '4', '$0101$', '$0101$'],
    ['$0101$', '5', '$0110$', '$0110$'],
    ['$0110$', '6', '$0111$', '$0111$'],
    ['$0111$', '7', '$1000$', '$1000$'],
    ['$1000$', '8', '$1001$', '$1001$'],
    ['$1001$', '9', '$0000$', '$0000$ — the wrap'],
  ] },
  { kind: 'example', title: 'Illustration 2. The D-quartet map reading on D3', steps: [
    'Take the ten specified transitions of the decade walk and ask only after the eights bit: $D_3$ must read 1 exactly when the *next* state has $Q_3 = 1$.',
    'So, scan the walk: from 7 the next state is 8 ($1000$) — the eights bit rises; from 8 the next state is 9 ($1001$) — it holds. Every other transition lands on a next state below ten, where $Q_3 = 0$. Hence $D_3$ is forced 1 on exactly the two present states 7 and 8 — the minterms $m_7$ and $m_8$ — and forced 0 on $m_0$ through $m_6$ and on $m_9$.',
    'Now, the six unused codes $1010$ through $1111$ never appear on the walk, so their next-state eights bits are unspecified: $m_{10}$ through $m_{15}$ enter the map as don’t-cares — 3.4’s freedom, spent six times over.',
    'Check the first group: the forced 1 at $m_8$ ($1000$) sits at row $Q_3Q_2 = 10$, column $Q_1Q_0 = 00$, and the don’t-cares $m_{10}$, $m_{12}$ and $m_{14}$ complete the quad of rows 10 and 11 with columns 00 and 10 — every cell $Q_3 = 1$ and $Q_0 = 0$ — so the quad reads $Q_3Q_0\u0027$.',
    'Now, the forced 1 at $m_7$ ($0111$) pairs with the don’t-care $m_{15}$ ($1111$): same column $Q_1Q_0 = 11$, rows 01 and 11, and the shared literals are $Q_2 = 1$ with $Q_1Q_0 = 11$ — so the pair reads $Q_2Q_1Q_0$.',
    'Hence $D_3 = Q_3Q_0\u0027 + Q_2Q_1Q_0$ — two products, five literals, both forced 1s covered. Check the wrap: at $m_9$ ($1001$) the first product reads $1 \\cdot 0 = 0$ and the second $0 \\cdot 0 \\cdot 1 = 0$, so $D_3 = 0$ and the register falls home to $0000$.',
  ], answer: '$D_3 = Q_3Q_0\u0027 + Q_2Q_1Q_0$: the forced 1s at $m_7$ and $m_8$ are covered by the don’t-care quad $\\{8, 10, 12, 14\\}$ reading $Q_3Q_0\u0027$ and the don’t-care pair $\\{7, 15\\}$ reading $Q_2Q_1Q_0$ — five literals for a two-minterm function, paid for entirely by the unused codes.' },
  { kind: 'para', text: 'A ten-state cycle in a sixteen-code register still owes an answer for the six codes it never visits — 6.4’s lockout duty, the part of the design the maps did silently. The don’t-care cells were filled by whatever made the cheapest groups; the audit asks what those choices actually built for the illegal codes. Run every unused code through the quartet. $1010$ (10) $\\to 1001$ (9); $1011$ (11) $\\to 0100$ (4); $1101$ (13) $\\to 0100$ (4); $1111$ (15) $\\to 1000$ (8) — four codes re-enter the decade in a single pulse. The last two take two: $1100$ (12) $\\to 1101$ (13) $\\to 0100$ (4), and $1110$ (14) $\\to 1101$ (13) $\\to 0100$ (4). All six re-enter within two pulses: the quartet **self-corrects**. Whatever the power-up finds — a glitch, a brown-out, a stray pulse — the register is back on the legal decade within two pulses, with no outside help. That is a property earned by the map choices, not a promise of the decade idea itself, and it is exactly the check 6.4 demands before a counter design may be called finished.' },
  { kind: 'table', caption: 'The unused-state audit of the D-quartet — all six illegal codes re-enter the 10-state cycle within two pulses. The design self-corrects; no lockout is possible.', head: ['Unused code', 'Register $Q_3Q_2Q_1Q_0$', 'After one pulse', 'Re-entry into the decade'], rows: [
    ['10', '$1010$', '$1001$ (9) — back on the walk', 'one step'],
    ['11', '$1011$', '$0100$ (4) — back on the walk', 'one step'],
    ['12', '$1100$', '$1101$ (13) — still off-cycle', 'two steps: $12 \\to 13 \\to 4$'],
    ['13', '$1101$', '$0100$ (4) — back on the walk', 'one step'],
    ['14', '$1110$', '$1101$ (13) — still off-cycle', 'two steps: $14 \\to 13 \\to 4$'],
    ['15', '$1111$', '$1000$ (8) — back on the walk', 'one step'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'Self-correction is the receipt for the don’t-cares', text: 'A don’t-care is not a free pass; it is a decision made without a witness. 3.4 handed the quartet six unspecified cells, and the map groupings quietly chose next states for them: the quad $\\{8, 10, 12, 14\\}$ and the pair $\\{7, 15\\}$ each committed the illegal codes they touched to specific successors. The audit is how you read that receipt — and here every line comes back clean, all six codes home within two pulses. Lesson 6.4’s lockout duty is exactly this check, and a design that fails it counts as broken even with its ten official transitions perfect: an excitation whose unused codes wander in a private cycle would strand the register off the decade forever. Put the two decades side by side and this lesson’s shape is complete: the ripple decade must visit its transient every lap, while the synchronous quartet repairs its accidents within two pulses — and both still lack the one thing a real machine wants, the power to start where you point it. The parallel-load path of the next section, the 74161 pattern with its ripple-carry output, is exactly that gift.' },
]
