// ---------------------------------------------------------------------------
// Seat 5.1 — part C (sections 5-7 + quiz + exercises). CS RUN 25 orchestrator-solo.
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'

export function dld51PriorityEncSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 470 260" role="img" aria-label="A 4-to-2 priority encoder with valid bit V: inputs D0 to D3 feed OR gates producing x1 equals D2 plus D3, x0 equals D3 plus D1 and not D2, and V equals the OR of all inputs">`
  // four input lines
  const names = ['D0', 'D1', 'D2', 'D3']
  for (let i = 0; i < 4; i++) {
    const y = 50 + i * 52
    const hot = i === 2
    s += `<line x1="10" y1="${y}" x2="60" y2="${y}" stroke="${hot ? accent2 : muted}" stroke-width="1.7"></line>`
    s += `<text x="12" y="${y - 8}" font-size="12.5" fill="${hot ? accent2 : ink}" ${halo}>${names[i]}</text>`
    s += `<circle cx="60" cy="${y}" r="3.2" fill="${hot ? accent2 : muted}"></circle>`
  }
  s += `<text x="66" y="240" font-size="11" fill="${muted}" ${halo}>witness: D2 and D0 high → output 10 (D2 wins)</text>`
  // x1 = D2 + D3 (OR gate at y=128)
  s += `<rect x="150" y="112" width="110" height="34" rx="6" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.5"></rect>`
  s += `<text x="205" y="133" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>x₁ = D2 + D3</text>`
  s += `<line x1="60" y1="154" x2="150" y2="134" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="60" y1="206" x2="150" y2="124" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="260" y1="129" x2="320" y2="129" stroke="${success}" stroke-width="1.5"></line>`
  s += `<text x="326" y="133" font-size="12.5" fill="${success}" ${halo}>x₁</text>`
  // x0 = D3 + D1·D2' (AND then OR, y=190)
  s += `<rect x="110" y="176" width="70" height="28" rx="6" fill="${accent2}" fill-opacity="0.10" stroke="${accent2}" stroke-width="1.4"></rect>`
  s += `<text x="145" y="194" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>D1·D2′</text>`
  s += `<line x1="60" y1="102" x2="110" y2="186" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="60" y1="206" x2="110" y2="196" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<rect x="210" y="172" width="106" height="34" rx="6" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.5"></rect>`
  s += `<text x="263" y="193" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>x₀ = D3 + (D1·D2′)</text>`
  s += `<line x1="180" y1="190" x2="210" y2="190" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="60" y1="206" x2="210" y2="182" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="316" y1="189" x2="368" y2="189" stroke="${success}" stroke-width="1.5"></line>`
  s += `<text x="374" y="193" font-size="12.5" fill="${success}" ${halo}>x₀</text>`
  // V gate
  s += `<rect x="150" y="28" width="110" height="30" rx="6" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"></rect>`
  s += `<text x="205" y="47" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>V = D0+D1+D2+D3</text>`
  for (let i = 0; i < 4; i++) {
    const y = 50 + i * 52
    s += `<line x1="60" y1="${y}" x2="150" y2="${i === 0 ? 43 : 50}" stroke="${muted}" stroke-width="1.0" stroke-dasharray="3 3"></line>`
  }
  s += `<line x1="260" y1="43" x2="320" y2="43" stroke="${accent}" stroke-width="1.5"></line>`
  s += `<text x="326" y="47" font-size="12.5" fill="${accent}" ${halo}>V</text>`
  s += `</svg>`
  return s
}

export function dld51DemuxEquivalenceSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 480 240" role="img" aria-label="Left: a 1-to-4 demultiplexer routing data D to one of four outputs selected by s1 s0. Right: the same behaviour drawn as a decoder whose enable input carries D. An equals sign sits between the panels.">`
  // left panel: demux
  s += `<rect x="30" y="60" width="120" height="120" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="90" y="50" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>1-to-4 demux</text>`
  s += `<line x1="8" y1="120" x2="30" y2="120" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<text x="10" y="112" font-size="12.5" fill="${accent2}" ${halo}>D</text>`
  s += `<text x="76" y="118" font-size="11" fill="${muted}" ${halo}>data</text>`
  for (let i = 0; i < 4; i++) {
    const y = 76 + i * 30
    s += `<line x1="150" y1="${y}" x2="190" y2="${y}" stroke="${muted}" stroke-width="1.4"></line>`
    s += `<text x="196" y="${y + 4}" font-size="12" fill="${ink}" ${halo}>Y${i} = D·m${i}</text>`
    s += `<circle cx="150" cy="${y}" r="3" fill="${i === 2 ? accent2 : muted}"></circle>`
  }
  s += `<line x1="8" y1="200" x2="30" y2="200" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<text x="10" y="192" font-size="11" fill="${ink}" ${halo}>s₁ s₀</text>`
  // equals
  s += `<text x="238" y="128" text-anchor="middle" font-size="26" fill="${ink}" ${halo}>=</text>`
  // right panel: decoder with enable
  s += `<rect x="300" y="60" width="120" height="120" rx="8" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.6"></rect>`
  s += `<text x="360" y="50" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>2-to-4 decoder</text>`
  s += `<line x1="278" y1="120" x2="300" y2="120" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<text x="282" y="112" font-size="12.5" fill="${accent2}" ${halo}>E ≡ D</text>`
  s += `<text x="346" y="118" font-size="11" fill="${muted}" ${halo}>enable</text>`
  for (let i = 0; i < 4; i++) {
    const y = 76 + i * 30
    s += `<line x1="420" y1="${y}" x2="452" y2="${y}" stroke="${muted}" stroke-width="1.4"></line>`
    s += `<text x="424" y="${y - 6}" font-size="11.5" fill="${ink}" ${halo}>D${i}</text>`
  }
  s += `<line x1="278" y1="200" x2="300" y2="200" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<text x="280" y="192" font-size="11" fill="${ink}" ${halo}>s₁ s₀</text>`
  s += `<text x="240" y="228" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>Yᵢ = D·mᵢ(s₁,s₀) on all 8 rows — engine-pinned</text>`
  s += `</svg>`
  return s
}

export function dld51PriorityTableSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 470 420" role="img" aria-label="The 16-row priority encoder decision strip: for each input pattern the outputs x1 x0 V show the highest set bit index and the valid bit">`
  s += `<text x="235" y="26" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>4-to-2 priority encoder — all 16 rows</text>`
  // header
  const heads = ['D3', 'D2', 'D1', 'D0', '|', 'x₁', 'x₀', 'V']
  const hx = [70, 110, 150, 190, 222, 268, 308, 348]
  for (let c = 0; c < 8; c++) {
    s += `<text x="${hx[c]}" y="52" text-anchor="middle" font-size="12" fill="${c === 4 ? muted : ink}" ${halo}>${heads[c]}</text>`
  }
  s += `<line x1="30" y1="60" x2="380" y2="60" stroke="${muted}" stroke-width="1.2"></line>`
  // 16 rows: D3 D2 D1 D0 from 0000 to 1111
  for (let n = 0; n < 16; n++) {
    const y = 78 + n * 20
    const D3 = (n >> 3) & 1, D2 = (n >> 2) & 1, D1 = (n >> 1) & 1, D0 = n & 1
    let x1, x0, v
    if (n === 0) { x1 = 0; x0 = 0; v = 0 }
    else {
      const hi = D3 ? 3 : D2 ? 2 : D1 ? 1 : 0
      x1 = (D2 | D3) ? 1 : 0
      x0 = (D3 | (D1 & (1 - D2))) ? 1 : 0
      v = 1
      if (hi === n - n) { /* noop for lint */ }
    }
    const bits = [D3, D2, D1, D0]
    const anyHigh = n > 0
    const outs = [x1, x0, v]
    for (let c = 0; c < 4; c++) {
      const col = bits[c] === 1 && anyHigh ? accent2 : muted
      s += `<text x="${hx[c]}" y="${y}" text-anchor="middle" font-size="11.5" fill="${col}" ${halo}>${bits[c]}</text>`
    }
    s += `<text x="${hx[4]}" y="${y}" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>|</text>`
    for (let c = 0; c < 3; c++) {
      const col = anyHigh && outs[c] === 1 ? accent : muted
      s += `<text x="${hx[5 + c]}" y="${y}" text-anchor="middle" font-size="11.5" fill="${col}" ${halo}>${outs[c]}</text>`
    }
  }
  s += `<line x1="30" y1="392" x2="380" y2="392" stroke="${muted}" stroke-width="1.2"></line>`
  s += `<text x="30" y="410" font-size="11" fill="${muted}" ${halo}>x₁ = D2+D3 · x₀ = D3+D1·D2′ · V = D0+D1+D2+D3 — engine-verified 16/16</text>`
  s += `</svg>`
  return s
}

export const blocks51c: Block[] = [
  { kind: 'heading', text: 'Encoders: the inverse device' },
  { kind: 'para', text: 'Run the decoder backwards and you get an **encoder**: $2^n$ input lines (or fewer) carrying a one-hot pattern, and $n$ output lines spelling the index of the high input in binary. The textbook example is the octal-to-binary encoder — eight inputs $D_0..D_7$, three outputs $x, y, z$ — and its gate pattern is pure OR: $x = D_4 + D_5 + D_6 + D_7$, $y = D_2 + D_3 + D_6 + D_7$, $z = D_1 + D_3 + D_5 + D_7$. Each output bit is 1 exactly when the input index has that bit set, so each OR gate collects the input lines whose index contains it. Notice $D_0$ wires to nothing: input $D_0$ means index 0, and the all-zeros output already says 0.' },
  { kind: 'para', text: 'The simple encoder carries two honest defects, and both matter more than they look. First, the all-zeros ambiguity: when NO input is high the output is $000$, exactly what $D_0$ alone produces — so the output cannot distinguish "input zero" from "no input at all". Second, the one-hot assumption: the circuit has meaning only when exactly one input is high; with two inputs high at once (say $D_2$ and $D_5$), the OR equations just OR the bits together and the output $101$ is not the encoding of anything anyone asked for. Eight inputs mean $2^8 = 256$ possible input patterns, and only eight of them are meaningful — 248 don\'t-cares, a far worse ratio than the BCD decoder\'s six.' },
  { kind: 'para', text: 'The **priority encoder** repairs both defects at once. It accepts the messy reality that several inputs may be high and encodes the HIGHEST-PRIORITY one — the highest-indexed high input — and it adds a valid bit $V$ that is 1 exactly when any input is high, killing the all-zeros ambiguity. Our 4-to-2 version, engine-verified on all 16 input rows: $x_1 = D_2 + D_3$ (the high output bit fires for indices 2 and 3), $x_0 = D_3 + D_1 \\cdot D_2′$ (the low bit fires on index 3, or on index 1 when $D_2$ is silent — because $D_2$ would out-prioritize $D_1$), and $V = D_0 + D_1 + D_2 + D_3$. Witness row: $D_2$ and $D_0$ high together → output $10$, index 2 — $D_2$ wins, $D_0$ is swallowed, and the OR equations deliver exactly that.' },
  { kind: 'figure', caption: 'The 4-to-2 priority encoder with valid bit: x₁ = D2+D3, x₀ = D3 + D1·D2′, V = D0+D1+D2+D3. The annotated witness shows D2 beating D0. Engine-verified on all 16 input rows.', svg: dld51PriorityEncSvg() },
  { kind: 'heading', text: 'Deriving the priority equations, not just stating them' },
  { kind: 'para', text: 'The equations above deserve their derivation, because the derivation is where priority actually lives. Start with the semantics, stated as a definition rather than a table: the priority encoder reports the INDEX of the highest high input — and it must say so on every one of the 16 input patterns, because unlike the simple encoder\'s 248 meaningless rows, the multi-hot rows here are not don\'t-cares. They are the entire point: $D_2$ and $D_0$ high together MEANS index 2, by definition. The valid bit is the easy output: $V = D_0 + D_1 + D_2 + D_3$, 1 exactly when any input is high, killing the all-zeros ambiguity in one OR gate. The index bits take the priority discipline, and the low bit $x_0$ is where the machinery hides.' },
  { kind: 'derivation', title: 'From the priority law to x₀ = D₃ + D₁·D₂′', statement: 'The low output bit must be 1 exactly when the highest high input has index 1 or 3 — the odd indices of {0, 1, 2, 3}. Build that condition honestly.', steps: [
    { label: 'Case 3 — the top of the order', formula: 'D₃ → x₀ = 1', explanation: 'If D₃ is high, the highest index is 3, which is odd, so x₀ fires. No guard is needed: 3 outranks every other input, so no other line can change the verdict.' },
    { label: 'Case 1 — the guarded case', formula: 'D₁ · D₂′ · D₃′ → x₀ = 1', explanation: 'If D₁ is high, the answer is 1 ONLY while nothing stronger is present: D₃ must be silent (else the index is 3) and D₂ must be silent (else index 2 outranks index 1). Two guard literals ride along.' },
    { label: 'Absorb the redundant guard', formula: 'D₃ + D₁·D₂′·D₃′ = D₃ + D₁·D₂′', explanation: 'When D₃ is high, the term D₁·D₂′ may also be high — and x₀ SHOULD be high, because index 3 is odd. The D₃′ guard is absorbed by the identity A + A′B = A + B from chapter 2, leaving two product terms.' },
    { label: 'Locate the priority mechanism', formula: 'D₂ high ⇒ D₂′ = 0 ⇒ D₁ swallowed', explanation: 'The single literal D₂′ is where priority physically lives: when D₂ is high it strangles D₁\'s contribution, so a simultaneous D₂ and D₁ read as index 2, never as a spurious 3.' },
  ], result: 'x₀ = D₃ + D₁·D₂′ — the priority discipline in two product terms, engine-verified on all 16 input rows.' },
  { kind: 'para', text: 'The high bit now falls out of the same reading: $x_1 = D_2 + D_3$, because $x_1$ is 1 exactly when the highest index is 2 or 3 — and since those are the TOP two indices, nothing can outrank them and no guard is ever needed. Priority guards only exist BELOW the strongest claim; the top of the order rides free. Note honestly what we did and did not derive: at width 4 the guards are one literal deep. At width 8 (the 74148\'s shape) each output bit needs the OR of its own indices PLUS guard terms from every stronger group — the masking compounds one level per bit pair. We leave the 8-to-3 equations to the catalogue, but you now know their shape: the same swallow, repeated upward.' },
  { kind: 'para', text: 'This derivation is also the GATE-exam reading of every priority question you will meet: to find the output, find the HIGHEST high index and read it in binary; V fires unless all inputs are low; and if the question asks which literal makes priority work, the answer is the guard factor — here $D_2′$ — that strangles the weaker claim. Practise on the 16-row strip in the exercises until that reading is a reflex.' },
  { kind: 'para', text: 'The catalogued form is bigger: IC type 74148 is an 8-to-3 priority encoder, the same logic one width up, with the priority and valid-bit machinery built in. Where does a priority encoder earn its living? Anywhere devices compete for one listener: interrupt controllers (eight devices, one CPU, the highest-priority device wins), bus arbitration, and the "which position is the highest set bit" instruction that integer units expose. The device is the honest answer to a question the simple encoder cannot even ask.' },
  { kind: 'heading', text: 'The demultiplexer: a decoder wearing its enable' },
  { kind: 'para', text: 'One more catalogue shape completes the family. A **demultiplexer** is a data router: it takes ONE data line $D$ and steers it to one of $2^n$ output lines, chosen by an $n$-bit select. The 1-to-4 demux\'s output law is $Y_i = D \\cdot m_i(s_1, s_0)$ — output $Y_i$ carries the data when the selects spell $i$, and reads 0 on every other line. The engine pinned this product form on all 8 rows of $(D, s_1, s_0)$.' },
  { kind: 'para', text: 'Now look at that law twice. A decoder outputs $m_i(s_1, s_0)$ — the pure one-hot select. The demux outputs $D \\cdot m_i(s_1, s_0)$ — the one-hot select ANDed with a data line. So a demultiplexer is EXACTLY a decoder whose enable input carries the data: enable high means "decode for real", enable low silences every output. The equivalence is exact, engine-verified, and it is the industrial reason decoder packages carry an enable (or strobe) input at all: the same silicon plays both roles. Enables also chain — several decoders (or muxes, next lesson) with their enables daisy-steered grow a small catalogue part into a big one, which is precisely how a 4×16 decoder was built from two 3×8 parts in the reference census.' },
  { kind: 'figure', caption: 'The demux = decoder + enable equivalence. Left: the 1-to-4 demux routing data D. Right: the same behaviour as a 2-to-4 decoder whose enable carries D. Yᵢ = D·mᵢ(s₁,s₀) pinned on all 8 rows.', svg: dld51DemuxEquivalenceSvg() },
  { kind: 'callout', tone: 'exam', title: 'GATE lens — where this lesson scores', text: 'The Digital Logic paper asks this lesson in three recurring shapes: count-the-ones questions (how many outputs does a decoder/encoder with n lines have — $2^n$ down, $n$ up), priority-encoder truth rows (given two or three inputs high, which index does the output spell — always the HIGHEST; and $V$ fires), and the realization census (a decoder + one OR gate implements $\\Sigma m(...)\\;$ — which taps are wired). All three are one-step arithmetic from the one-hot law: the decoder generates minterms, the encoder inverts it, the priority encoder adds judgement, the demux adds a data rider. Practise the pinned equations until the OR shapes are reflexes: $x_1 = D_2 + D_3$, $x_0 = D_3 + D_1 D_2′$, $V = \\Sigma D$.' },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A 3-to-8 decoder receives input $xyz = 110$. Which output line is high, and what is the state of the other seven?',
      options: [
        'D3 high; the others low, because three inputs always light D3',
        'D6 high; the others low — exactly one output per input row (one-hot), here minterm xyz',
        'D6 high; D3 and D7 also partially high because inputs share gates',
        'All outputs whose minterm contains a 1 are high — three outputs total',
        'D2 high; the decoder inverts its inputs before decoding',
      ],
      answer: 1,
      explain: 'The one-hot law: exactly one output is high per input row, and it is $D_m$ for $m$ the input value — $110_2 = 6$, so $D_6 = xyz$ fires and the other seven read 0 (engine census 8/8). D3 is wrong because $m$ is read as a binary number, not a count of ones; "partially high" contradicts mutual exclusivity (each gate needs ALL its literals true); three outputs high confuses the decoder with the OR realization; and plain catalogued decoders do not invert inputs — the 74138 inverts OUTPUTS, a different thing.',
    },
    {
      q: 'Wire a 3-to-8 decoder\'s outputs $D_1, D_2, D_4, D_7$ into one OR gate. What function of $x, y, z$ comes out?',
      options: [
        'Odd parity $x \\oplus y \\oplus z$ — those four minterms are exactly the odd-weight patterns',
        'The OR function $x + y + z$, since OR gates add',
        'The majority function, because four of eight taps are wired',
        'Even parity, since the unwired taps carry the zeros',
        'The equality function $x \\equiv y \\equiv z$',
      ],
      answer: 0,
      explain: 'Minterms 1 (001), 2 (010), 4 (100), 7 (111) are precisely the patterns with an odd number of ones, and OR over a function\'s minterms realizes the function (engine-verified on all 8 rows) — so the output is $x \\oplus y \\oplus z$. Plain OR of variables would need the taps of minterms 3,5,6,7 instead; majority of three is $\\Sigma m(3,5,6,7)$ — the complement set; even parity is minterms 0,3,5,6 — not the wired set; equality of three bits is only minterm 0 and 7.',
    },
    {
      q: 'In the BCD-to-decimal decoder, which output reduces to just TWO literals, and why is that legal?',
      options: [
        'D0, because zero needs no logic',
        'D5, because five is the middle digit',
        'None: BCD forbids any output below four literals',
        'D8 and D9 — wz′ and wz — because the invalid patterns next to them are don\'t-cares the covers may absorb',
        'All ten, because don\'t-cares apply to every output equally',
      ],
      answer: 3,
      explain: 'The engine-derived covers give $D_8 = wz′$ (covers 8, 10, 12, 14 — only 8 is valid) and $D_9 = wz$ (covers 9, 11, 13, 15 — only 9 is valid): two literals each, legal because every absorbed cell is invalid. D0 and D1 stay at four literals — no invalid cell is adjacent to them; five is not special; BCD says nothing about literal counts; and the don\'t-cares help only outputs whose covers can reach them.',
    },
    {
      q: 'A 4-to-2 priority encoder sees $D_1$ and $D_2$ high simultaneously (nothing else). What are $x_1 x_0$ and $V$?',
      options: [
        '$x_1x_0 = 11$, $V = 1$ — the inputs are OR-ed into a sum',
        '$x_1x_0 = 01$, $V = 1$ — the lower index wins',
        '$x_1x_0 = 10$, $V = 1$ — the highest-priority (highest-index) input wins, so index 2',
        '$x_1x_0 = 00$, $V = 0$ — two inputs at once is an error the encoder reports',
        '$x_1x_0 = 10$, $V = 0$ — priority output but the valid bit only fires for single inputs',
      ],
      answer: 2,
      explain: 'The pinned equations give $x_1 = D_2 + D_3 = 1$ and $x_0 = D_3 + D_1 D_2′ = 0 + 1 \\cdot 0 = 0$ — the $D_2′$ term deliberately swallows $D_1$ when $D_2$ is high — so the output is 10, index 2, the highest-priority high input; $V = D_0+D_1+D_2+D_3 = 1$ (engine-verified on all 16 rows). OR-ing both indices into 11 confuses encoder with adder; lower-index-wins inverts the priority law; the double-input case is precisely what priority encoders are FOR, so no error and $V$ is high.',
    },
    {
      q: 'A 1-to-4 demultiplexer has data $D = 1$ and selects $s_1s_0 = 11$. What are its four outputs $Y_3Y_2Y_1Y_0$?',
      options: [
        '1111 — the data is broadcast to every output',
        '0001 — the data always lands on Y0',
        '0000 — the demux is disabled without an explicit enable line',
        '1100 — the selects split the data across the top half',
        '1000 — Y3 carries the data, the rest read 0: $Y_i = D \\cdot m_i(s_1,s_0)$',
      ],
      answer: 4,
      explain: 'The demux law $Y_i = D \\cdot m_i(s_1, s_0)$ (engine-pinned on all 8 rows) routes $D$ to exactly the selected line: selects 11 name index 3, so $Y_3 = 1 \\cdot 1 = 1$ and $Y_2 = Y_1 = Y_0 = 1 \\cdot 0 = 0$ — output word 1000. Broadcasting confuses demux with a buffer fan-out; the selects, not a fixed line, choose the destination; the enable IS the data here (that is the decoder equivalence), so nothing is disabled; and selects never split data — they choose one gate.',
    },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'A decoder has 6 input lines. How many output lines can it drive at most, and how many of those are high at any instant?',
        solution: [
          'Take the one-hot law: $n$ inputs drive up to $2^n$ outputs.',
          'So, $2^6 = 64$ output lines.',
          'Now apply mutual exclusivity: exactly ONE output is high for any input row.',
          'Hence 64 lines, exactly one high — the decoder generates the 64 minterms of its six inputs.',
        ],
        answer: '64 outputs, exactly 1 high at any instant.',
      },
      {
        q: 'An octal-to-binary encoder has $D_5$ high (all other inputs low). What are the outputs $x, y, z$?',
        solution: [
          'Take the pinned equations: $x = D_4+D_5+D_6+D_7$, $y = D_2+D_3+D_6+D_7$, $z = D_1+D_3+D_5+D_7$.',
          'Now substitute $D_5 = 1$, everything else 0: $x = 1$, $y = 0$, $z = 1$.',
          'Check: 5 in binary is $101$ — the outputs spell the index.',
          'Hence $xyz = 101$.',
        ],
        answer: 'x=1, y=0, z=1 (101 = five).',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Build the even-parity function of $x, y, z$ (output 1 when the number of ones is even, i.e. $\\Sigma m(0, 3, 5, 6)$) with a 3-to-8 decoder and ONE OR gate. List the wired taps and verify row $xyz = 011$.',
        solution: [
          'Take the minterm list of even parity: $\\Sigma m(0, 3, 5, 6)$ — the patterns 000, 011, 101, 110.',
          'So, wire decoder outputs $D_0, D_3, D_5, D_6$ into one OR gate; leave $D_1, D_2, D_4, D_7$ unconnected (this is the complement set of Illustration 3\'s odd-parity build — a satisfying symmetry).',
          'Now verify row $xyz = 011$: the decoder is one-hot on $D_3$ (index $011_2 = 3$), and $D_3$ IS wired.',
          'Check: the OR gate reads $0+1+0+0 = 1$; the algebra agrees — two ones, even.',
          'Hence the build realizes even parity; the engine verified the odd build on 8/8 rows and this is its exact mirror.',
        ],
        answer: 'Wired taps D0, D3, D5, D6; row 011 → D3 high → output 1. Correct.',
        figures: [
          { caption: 'The 16-row decision strip of the 4-to-2 priority encoder — read row by row, the output always spells the highest set bit, and V guards the all-zero row.', svg: dld51PriorityTableSvg() },
        ],
      },
      {
        q: 'Using the pinned priority-encoder equations, evaluate $x_1, x_0, V$ for input $D_3 D_2 D_1 D_0 = 0101$ (so $D_2 = 1$ and $D_0 = 1$), and explain in one sentence why the answer is index 2 and not index 0.',
        solution: [
          'Take the equations: $x_1 = D_2 + D_3 = 1 + 0 = 1$.',
          'So, $x_0 = D_3 + D_1 \\cdot D_2′ = 0 + 0 \\cdot 0 = 0$ — the factor $D_2′$ is 0 because $D_2$ is high, so $D_1$\'s contribution is strangled.',
          'Now $V = D_0 + D_1 + D_2 + D_3 = 1 + 0 + 1 + 0 = 1$.',
          'Check against the witness row of the figure: inputs with $D_2$ and $D_0$ high read $x_1x_0 = 10$, $V = 1$.',
          'Hence output 10 with $V = 1$: index 2 wins because priority means the HIGHEST high index — $D_0$ is simply not consulted when a higher-priority line is high.',
        ],
        answer: 'x₁=1, x₀=0, V=1 — index 2 (D0 swallowed by priority).',
        figures: [
          { caption: 'The 4-to-2 priority encoder drawn as gates: the D1·D2′ product term inside x₀ is the swallowing mechanism that makes priority work.', svg: dld51PriorityEncSvg() },
        ],
      },
      {
        q: 'The simple octal-to-binary encoder of this lesson receives SEVEN inputs high at once: $D_0$ through $D_6$ all 1, $D_7 = 0$. Evaluate its outputs $x, y, z$ from the pinned equations, state what the output claims, and say what a priority encoder of the same width would report instead.',
        solution: [
          'Take the pinned equations and substitute: $x = D_4+D_5+D_6+D_7 = 1$, $y = D_2+D_3+D_6+D_7 = 1$, $z = D_1+D_3+D_5+D_7 = 1$ — every OR gate has at least one high input.',
          'So, the simple encoder outputs $xyz = 111$ — it CLAIMS input $D_7$, which is the one line that is LOW. The output is not merely ambiguous; it is a confident lie.',
          'Now the priority reading: with $D_0$ through $D_6$ high, the highest high index is 6, so a priority encoder reports $110$ with $V = 1$ — the strongest claim, correctly identified.',
          'Check the mechanism: in the simple encoder nothing strangles anything — the ORs just add bits; in the priority encoder the guard factors (the $D_2′$-style literals, one level per bit) swallow every weaker line below the winner.',
          'Hence the honest engineering sentence: the one-hot assumption is not a formality — violating it does not degrade the simple encoder gracefully, it fabricates a claim about an input that never fired. Priority encoders exist because real buses are messy.',
        ],
        answer: 'Simple encoder: 111 (claims D7, which is LOW — a lie). Priority encoder: 110 with V = 1 (index 6, the highest).',
        figures: [
          { caption: 'The 4-to-2 priority encoder\'s guard structure — the D2′-style factor that swallows weaker claims is exactly what the simple encoder\'s bare ORs lack.', svg: dld51PriorityEncSvg() },
        ],
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'A machine needs a 6-to-64 decoder but only 4-to-16 decoder packages exist (each with an active-high enable). Sketch the composition and state how many packages it needs.',
        solution: [
          'Take the enable-as-data law from the demux section: a decoder with its enable treated as one more input address bit GROWS the address space.',
          'So, use one 4-to-16 decoder for the low 4 address bits — but you need 64 = 4 × 16 outputs, which is a 2-level tree: decode the TOP 2 bits with a small decoder (or the 4 packages\' enables driven pairwise)…',
          'Now do the count honestly: level 1 decodes the top 2 bits into 4 one-hot lines; each line enables one of FOUR 4-to-16 packages that decode the low 4 bits. Total packages: 4 (level 2) + 1 small decoder (level 1, or one more 4-to-16 using only its first 4 outputs) = 5 packages.',
          'Check the output census: 4 packages × 16 outputs = 64 outputs, and at most one package is enabled at a time — so at most one output high. One-hot preserved.',
          'Hence 4-to-16 packages with enables compose into a 6-to-64: the enable line is the expansion seam, exactly as the demux equivalence promised.',
        ],
        answer: '5 packages (one 2-bit decode level + four enabled 4-to-16s); one-hot preserved.',
        figures: [
          { caption: 'Demux equals decoder-plus-enable: the same law that lets enabled decoder packages compose into wider decoders.', svg: dld51DemuxEquivalenceSvg() },
        ],
      },
      {
        q: 'The unminimized BCD-to-decimal decoder uses 4-literal products for all ten outputs; the minimized one uses the pinned covers (down to $wz′$/$wz$ for $D_8$/$D_9$). A malfunction drives input $1101$ (value 13). Which outputs fire under EACH implementation, and what does that tell the person debugging?',
        solution: [
          'Take the minimized covers first and test $1101$ against each: $wz$ ($D_9$) covers $1101$ → $D_9$ fires; also $wz′$? $z′$ fails (z=1). $xyz$ ($D_7$)? $w=1$ but the cover $xyz$ needs $w′$-free… test directly: $xyz$ on $1101$ → x=1,y=0 fails. So exactly ONE minimized output fires: $D_9$.',
          'So, the minimized machine READS the invalid input as the digit 9 — silently wrong, perfectly confident.',
          'Now the unminimized machine: every cover carries all four literals, e.g. $D_9 = wxyz$-form $w x′ y z$; on $1101$, $x = 1$ kills it. No cover matches an invalid pattern.',
          'Check: all ten outputs silent — a diagnosable "no valid digit" state.',
          'Hence the trade, stated once more: minimum literals buys cheaper gates and silently misreads malfunctions; fail-silent covers cost four literals everywhere but turn corruption into a visible symptom. The catalogue sells the minimized version; the honest engineer knows the promise it lives on.',
        ],
        answer: 'Minimized: D9 fires (silent wrong digit). Unminimized: all silent (diagnosable).',
      },
    ] },
  ] },
]
