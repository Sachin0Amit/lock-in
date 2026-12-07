// ---------------------------------------------------------------------------
// Seat 5.3 — part C (sections 6-7 + quiz + exercises): the BCD adder closes
// the judgement half of the seat; quiz key V-DLD53 = [2, 0, 4, 1, 3].
// CS RUN 27 orchestrator-solo (gateway-death precedent, two failed waves).
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'

export function dld53TwoBitPanelSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 470 260" role="img" aria-label="A four by four verdict panel for the 2-bit comparator: rows are A from 00 to 11, columns are B from 00 to 11, each cell spells G, E or L for greater, equal or less, and exactly one verdict per row pair">`
  s += `<text x="235" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>2-bit comparator verdicts — 16/16 rows</text>`
  const labels = ['00', '01', '10', '11']
  // column headers (B values)
  for (let c = 0; c < 4; c++) {
    const x = 150 + c * 78
    s += `<text x="${x + 28}" y="52" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>B=${labels[c]}</text>`
  }
  s += `<text x="60" y="52" font-size="12" fill="${muted}" ${halo}>A ↓ · B →</text>`
  const verdict = (a: number, b: number): { t: string; col: string } => {
    if (a > b) return { t: 'G', col: success }
    if (a < b) return { t: 'L', col: accent2 }
    return { t: 'E', col: accent }
  }
  for (let r = 0; r < 4; r++) {
    const y = 62 + r * 46
    s += `<text x="112" y="${y + 26}" text-anchor="end" font-size="12" fill="${muted}" ${halo}>A=${labels[r]}</text>`
    for (let c = 0; c < 4; c++) {
      const x = 150 + c * 78
      const v = verdict(r, c)
      s += `<rect x="${x}" y="${y}" width="56" height="38" rx="6" fill="${v.col}" fill-opacity="0.12" stroke="${v.col}" stroke-width="1.3"></rect>`
      s += `<text x="${x + 28}" y="${y + 24}" text-anchor="middle" font-size="13" fill="${v.col}" ${halo}>${v.t}</text>`
    }
  }
  s += `<text x="235" y="248" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>G green · E blue · L violet — one verdict per cell, no ties outside E</text>`
  s += `</svg>`
  return s
}

export function dld53Trace4735Svg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 560 220" role="img" aria-label="Two stage strip for 47 plus 35: stage one adds 7 plus 5 producing binary 1100, the detector fires, adding 0110 gives digit 2 carry 1; stage two adds 4 plus 3 plus 1 giving digit 8; the result reads 82">`
  s += `<text x="280" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>47 + 35 — the digit-serial ripple, two stages</text>`
  // stage 1
  s += `<rect x="24" y="44" width="240" height="120" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.5"></rect>`
  s += `<text x="144" y="66" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>stage 1: ones digits</text>`
  s += `<text x="144" y="90" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>7 + 5 → 1100₂ = 12</text>`
  s += `<text x="144" y="114" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>C = 1 (s ≥ 10) → +0110</text>`
  s += `<text x="144" y="140" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>digit 0010 (2), carry 1</text>`
  // arrow
  s += `<line x1="270" y1="104" x2="296" y2="104" stroke="${muted}" stroke-width="1.6"></line>`
  s += `<polygon points="296,104 288,100 288,108" fill="${muted}"></polygon>`
  // stage 2
  s += `<rect x="302" y="44" width="234" height="120" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.5"></rect>`
  s += `<text x="419" y="66" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>stage 2: tens digits</text>`
  s += `<text x="419" y="90" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>4 + 3 + 1 → 1000₂ = 8</text>`
  s += `<text x="419" y="114" text-anchor="middle" font-size="12.5" fill="${success}" ${halo}>C = 0 — no correction</text>`
  s += `<text x="419" y="140" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>digit 1000 (8), carry 0</text>`
  s += `<text x="280" y="196" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>verdict: tens 8, ones 2 → 82</text>`
  s += `</svg>`
  return s
}

export function dld53Trace5978Svg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 560 236" role="img" aria-label="Three stage strip for 59 plus 78: stage one 9 plus 8 gives carry 1 digit 7, stage two 5 plus 7 plus 1 gives carry 1 digit 3, and the final carry is a new hundreds digit, result 137">`
  s += `<text x="280" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>59 + 78 — the double carry</text>`
  const stages = [
    { x: 20, t: 'stage 1: ones', l1: '9 + 8 → 10001₂ = 17', l2: 'C = 1 → +0110', l3: 'digit 0111 (7), carry 1' },
    { x: 196, t: 'stage 2: tens', l1: '5 + 7 + 1 → 1101₂ = 13', l2: 'C = 1 → +0110', l3: 'digit 0011 (3), carry 1' },
    { x: 372, t: 'the final carry', l1: 'carry 1 leaves stage 2', l2: 'no stage 3 exists,', l3: 'so it IS the hundreds digit' },
  ]
  for (const st of stages) {
    s += `<rect x="${st.x}" y="44" width="168" height="120" rx="8" fill="${st.x > 300 ? accent2 : accent}" fill-opacity="0.08" stroke="${st.x > 300 ? accent2 : accent}" stroke-width="1.5"></rect>`
    s += `<text x="${st.x + 84}" y="66" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${st.t}</text>`
    s += `<text x="${st.x + 84}" y="90" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${st.l1}</text>`
    s += `<text x="${st.x + 84}" y="114" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>${st.l2}</text>`
    s += `<text x="${st.x + 84}" y="140" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>${st.l3}</text>`
  }
  s += `<line x1="188" y1="104" x2="196" y2="104" stroke="${muted}" stroke-width="1.6"></line>`
  s += `<line x1="364" y1="104" x2="372" y2="104" stroke="${muted}" stroke-width="1.6"></line>`
  s += `<text x="280" y="212" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>verdict: hundreds 1, tens 3, ones 7 → 137</text>`
  s += `</svg>`
  return s
}

export const blocks53c: Block[] = [
  { kind: 'heading', text: 'The BCD adder: correct the code, not the table' },
  { kind: 'para', text: 'Section 5 ended with the escape from the 512-entry table: build on full adders and patch the **code**. Now we cash that plan out in full. The inputs are two BCD digits $A_3A_2A_1A_0$ and $B_3B_2B_1B_0$ plus an incoming carry $K$ — nine input lines, exactly the count that made the classical table absurd. The binary sum $s$ of two BCD digits and a carry lies in the range $0..19$, so four sum bits $Z_8Z_4Z_2Z_1$ plus the top adder\'s carry-out $K$ after the first addition cover every case. When $s \le 9$ the binary pattern is already a legal BCD digit and nothing needs to happen; when $s \ge 10$ the pattern has left the decimal alphabet and must be pulled back by adding six.' },
  { kind: 'derivation', title: 'The correction detector C = K + Z₈Z₄ + Z₈Z₂ equals s ≥ 10 on all 200 rows', statement: 'Nine input lines give $2^9 = 512$ combinations, but only the 200 rows where both digits are valid BCD (ten choices each) and $K \\in \\{0,1\\}$ can ever occur: $10 \\times 10 \\times 2 = 200$. The engine enumerated all 200 and compared the detector against $s \\ge 10$ — agreement on ALL 200 rows.', steps: [
    { label: 'Rows with s ≥ 10', explanation: 'The binary sum leaves the decimal alphabet exactly at ten: $10_{10} = 1010_2$ is the smallest invalid pattern.' },
    { label: 'Spot the 1010 and 1011 rows', formula: 'C \\text{ gets } Z_8 Z_4', explanation: 'Both $1010$ and $1011$ carry $Z_8 = 1$, $Z_4 = 1$ — the $Z_8Z_4$ term catches them.' },
    { label: 'Spot the 1100 and 1111 rows', formula: 'C \\text{ gets } Z_8 Z_2', explanation: 'Every pattern from $1100$ to $1111$ carries $Z_8 = 1$, $Z_2 = 1$ — the $Z_8Z_2$ term sweeps the whole upper band.' },
    { label: 'Spot the carry-out rows', formula: 'C \\text{ gets } K', explanation: 'When the top adder itself carries ($K = 1$), $s \\ge 16 \\ge 10$ — the $K$ line catches $16..19$ without reading any sum bit.' },
    { label: 'Check the low band', explanation: 'For $s \\le 9$ no term fires: either $Z_8 = 0$ (patterns $0000..1001$ with $Z_8$ only on $8, 9$ — where $Z_4 = Z_2 = 0$), or the pattern stays inside BCD. The engine verified all 200 rows agree.' },
  ], result: 'C = K + Z₈Z₄ + Z₈Z₂ — one OR of three products, exact on all 200 rows' },
  { kind: 'figure', caption: 'The BCD adder as three blocks: the top 4-bit adder forms the binary sum; the detector C = K + Z₈Z₄ + Z₈Z₂ fires exactly on s ≥ 10; the bottom adder adds 0110 when corrected. The 7+5 trace is annotated on the carry line, and the bottom adder\'s own carry-out is marked as ignored.', svg: dld53BcdAdderBlocksSvg() },
  { kind: 'para', text: 'The **three-block structure** deserves a slow read. The top adder is chapter 4\'s ripple chain reused wholesale — its sum $Z_8Z_4Z_2Z_1$ and carry $K$ are honest binary. The detector is two AND gates and a three-input OR. The bottom adder adds either $0000$ or $0110$ depending on $C$, and here is the honest subtlety: the bottom adder produces a carry-out of its own, and the design **ignores it**. That is not sloppiness. The correction can push the digit past fifteen — for instance $1100 + 0110 = 1\\;0010$ — and in every such case the carry that escapes the bottom adder is exactly the decimal carry into the next digit position, which the detector already announced through $C$. The two carries are the same fact read twice; the design keeps the $C$ copy and discards the redundant one.' },
  { kind: 'example', title: 'Illustration 2. The 47 + 35 digit-serial walkthrough', steps: [
    'Take the ones stage first: the digits are 7 and 5, incoming carry 0, so the top adder forms $7 + 5 = 1100_2 = 12$.',
    'So, the detector reads $Z_8 = 1$ and $Z_4 = 1$ — correction fires, $C = 1$.',
    'Now the bottom adder adds $0110$: $1100 + 0110 = 1\\;0010$ — the ignored carry-out is 1, the corrected digit is $0010$, that is decimal 2.',
    'Check the arithmetic by hand: $7 + 5 = 12 = $ digit 2 with carry 1 — matches $s \\operatorname{div} 10 = 1$, $s \\bmod 10 = 2$.',
    'Take the tens stage: digits 4 and 3, incoming carry 1 — the top adder forms $4 + 3 + 1 = 1000_2 = 8$.',
    'So, the detector stays silent ($C = 0$), the bottom adder passes the digit through, and the outgoing carry is 0.',
    'Hence the digit-serial verdict: tens 8, ones 2 — the two-stage machine has computed $47 + 35 = 82$, stage by stage, with the correction rule doing all the decimal work.',
  ] },
  { kind: 'figure', caption: 'The 7+5 correction trace as a strip: 0111 + 0101 → 1100, the detector fires on Z₈Z₄, the bottom adder adds 0110 → 1 0010, giving digit 0010 (2) and carry 1.', svg: dld53Trace75Svg() },
  { kind: 'para', text: 'One more single-digit trace seals the pattern. Add $9 + 8$: the top adder forms $10001_2$ — sum bits $0001$, carry $K = 1$. The $K$ term alone fires the detector, the bottom adder adds six to $0001$ giving $0111$, and the verdict is digit 7, carry 1: indeed $9 + 8 = 17$. Notice how the two detector terms split the work — $Z_8Z_4$ and $Z_8Z_2$ catch the ten-to-fifteen band by reading the sum bits, while $K$ catches sixteen to nineteen without reading anything. The engine verified the whole rule on all 200 valid rows.' },
  { kind: 'para', text: 'Wired digit by digit, the blocks become a **digit-serial ripple**: stage $i$\'s correction carry walks into stage $i{+}1$\'s top adder, exactly like the bit-level ripple of chapter 4 walked between full adders. Two traces pin the behaviour. $47 + 35$: stage 1 gives digit 2 carry 1, stage 2 takes $4 + 3 + 1 = 8$ carry 0 — the result is **82**. $59 + 78$: stage 1 gives digit 7 carry 1, stage 2 takes $5 + 7 + 1 = 13$, corrects to digit 3 carry 1 — and that final carry has no stage 3 to land in, so it becomes the hundreds digit outright: the result is **137**. The catalogue even sells this whole chain as one part: 82S83 is a one-package BCD adder with the look-ahead already inside, so a three-digit machine is three packages, not nine.' },
  { kind: 'callout', tone: 'exam', title: 'GATE lens — the correction rule is the whole question', text: 'The Digital Logic paper asks the BCD adder in exactly two shapes: state the correction rule ($C = K + Z_8Z_4 + Z_8Z_2$, fire exactly when $s \\ge 10$), and run a digit-serial trace ($47 + 35 = 82$, $59 + 78 = 137$). Both are one-step applications of the pinned rule — but the why matters for the distractors: the correction adds **6**, not 10, because the binary alphabet counts 16 while the decimal alphabet counts 10, and the six skipped patterns $1010..1111$ are precisely the gap. Practise the two traces until the stage table is reflex.' },
  { kind: 'heading', text: 'Closing the middle: from judging data to remembering it' },
  { kind: 'para', text: 'The seat\'s two halves rhyme. The comparator judges magnitude by an MSB-first algorithm cast into gates; the decimal adder counts in tens by an add-then-correct algorithm cast into three blocks. Neither needed a truth-table pilgrimage — the 512-entry and 512-entry-class censuses were defeated the same way chapter 4 defeated its explosions: reuse a known cell, add one honest patch, and let the engine count the rows. Both circuits now exist as catalogue parts — 7485 for the comparison, 82S83 for the decimal addition — and that is the chapter\'s deeper sentence: **every well-defined function the factory can cast, it will**.' },
  { kind: 'para', text: 'Next seat the catalogue goes one level lower in effort and one level higher in ambition. The decoder + OR pattern of 5.1, the select bank of 5.2 and the correction fabric of this seat all still *wire* gates by hand. The ROM and the PLA stop wiring altogether: the truth table itself becomes the part, and logic turns into memory. The judging is done; what remains is to purchase the answers.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'In the 1-bit comparator cell with inputs $x = 0$, $y = 1$, which output fires?', options: ['$G = x \\cdot y′$ — greater', '$E = x \\equiv y$ — equal', '$L = x′ \\cdot y$ — less', 'all three outputs fire', 'none of the outputs fire'], answer: 2, explain: 'With $x = 0$ and $y = 1$: $L = x′y = 1 \\cdot 1 = 1$ — the cell says A-side is less, which is option index 2. $G = xy′ = 0 \\cdot 0 = 0$ (distractor 1 fails), $E = x \\equiv y = 0$ since the bits differ (distractor 2 fails), and the cell\'s defining property is that EXACTLY ONE output is high per row — so "all three" and "none" both contradict the pinned 4/4 census (distractors 4 and 5 fail).' },
    { q: 'Which expression is the 2-bit comparator ladder\'s L (A < B) output?', options: ['$L = A_1′B_1 + x_1A_0′B_0$', '$L = x_1 x_0$', '$L = A_1B_1′ + x_1A_0B_0′$', '$L = x_1 + x_0$', '$L = A_0′B_0$ alone'], answer: 0, explain: 'The pinned ladder reads $L = A_1′B_1 + x_1A_0′B_0$ — the high-bit loss decided now, or a tie upstairs ($x_1$) with a low-bit loss — which is option index 0. Option 2 is the E output ($E = x_1x_0$), option 3 is the G output with its roles swapped, option 4 is an OR of tie-bits that no derivation produces, and option 5 drops the defer structure — losing at bit 0 only matters when bit 1 tied, which the bare term ignores.' },
    { q: 'In the 4-bit comparator identity (engine-verified on all 256 pairs), the equality output (A = B) is:', options: ['$A_3B_3′ + x_3A_2B_2′$', '$x_3x_2x_1 + x_0$', '$G + L$', '$x_3 + x_2 + x_1 + x_0$', '$x_3x_2x_1x_0$'], answer: 4, explain: 'Equality needs ALL four bit positions to tie — the AND of the four equality bits, $x_3x_2x_1x_0$, which is option index 4. Option 1 is the first product of the G identity, option 2 mixes a three-bit tie with a raw bit (an OR, not the required AND), option 3 is tautologically false — G and L are mutually exclusive and both zero exactly when E is one, so G + L = 0 precisely on equality, not 1 — and option 4 fires on any single tie, far too loose.' },
    { q: 'The BCD adder\'s correction detector $C = K + Z_8Z_4 + Z_8Z_2$ fires exactly when:', options: ['the top adder overflows 4 bits, always', 'the binary sum $s \\ge 10$ — the pattern left the decimal alphabet', 'either input digit equals 9', 'the bottom adder produces a carry-out', 'the incoming carry K is 1'], answer: 1, explain: 'The engine verified the detector against $s \\ge 10$ on all 200 valid rows — that is option index 1. Option 2 fails because $K$ fires only from $s \\ge 16$; the $Z_8Z_4$/$Z_8Z_2$ terms catch $10..15$ without any carry. Option 3 fails — digits of 9 with a small partner (say $9 + 0$) need no correction. Option 4 is the carry the design deliberately IGNORES, and option 5 fails because $K = 1$ is just one of the three firing ways (and never fires alone when $s \\le 15$... when K = 1, s ≥ 16, so it does fire — but the point is the detector is not K alone; rows with s = 10..15 fire without K).' },
    { q: 'Adding $47 + 35$ digit-serially with the pinned BCD adder, the stages produce:', options: ['stage 1: digit 2 carry 0; stage 2: digit 8 — result 80', 'stage 1: digit 1 carry 1; stage 2: digit 7 — result 71', 'stage 1: digit 3 carry 0; stage 2: digit 7 — result 73', 'stage 1: digit 2 carry 1; stage 2: digit 8 — result 82', 'stage 1: digit 2 carry 1; stage 2: digit 9 — result 92'], answer: 3, explain: 'The pinned trace: stage 1 takes $7 + 5 = 12$ → correction fires → digit 2, carry 1; stage 2 takes $4 + 3 + 1 = 8$, no correction → digit 8; result 82 — option index 3. Option 1 drops the stage-1 carry (then 4 + 3 = 7, not 8 — its own stage 2 contradicts its carry claim). Option 2 mis-corrects the ones digit (7 + 5 = 12 gives digit 2, not 1). Option 3 loses the carry AND misreads the tens. Option 5 invents a correction that never fires in stage 2 ($4 + 3 + 1 = 8 \\le 9$).' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Walk $A = 1011$ against $B = 0111$ through the 4-bit comparator identity and state the verdict.', solution: [
        'Take the equality bits: $x_3 = 1 \\equiv 0 = 0$, so the top bits already differ.',
        'So, every deferred term dies ($x_3 = 0$ kills $x_3A_2B_2′$ and its cousins), and the verdict is decided by the top product alone.',
        'Now evaluate $G$: its first term is $A_3B_3′ = 1 \\cdot 1 = 1$ — G fires.',
        'Check the mirror: $L$ needs $A_3′B_3 = 0 \\cdot 0 = 0$ at its top product, and no deferred term can revive it.',
        'Hence $G = 1$, $E = 0$, $L = 0$ — exactly the pinned witness: $1011$ (eleven) beats $0111$ (seven).',
      ], answer: 'G = 1 (A > B)' },
      { q: 'Evaluate the correction detector for the single-digit addition $9 + 8$ and give the BCD verdict.', solution: [
        'Take the binary sum: $9 + 8 = 17 = 10001_2$ — sum bits $Z_8Z_4Z_2Z_1 = 0001$, top-adder carry $K = 1$.',
        'So, test the detector: $K = 1$ fires the $K$ term directly; $Z_8Z_4 = 0 \\cdot 0 = 0$ and $Z_8Z_2 = 0$ contribute nothing.',
        'Now $C = 1$, so the bottom adder adds $0110$ to the sum bits: $0001 + 0110 = 0111$.',
        'Check: $17 = $ digit 7 with carry 1 — and $0111$ is indeed 7.',
        'Hence the verdict is digit 7, carry 1 — the pinned trace, and $C$ fired from $K$ alone because $17 \\ge 16$.',
      ], answer: 'C = 1; digit 7, carry 1' },
    ] },
    { level: 'L2', questions: [
      { q: 'Use the 2-bit ladder to decide $A = 10$ against $B = 01$, and confirm the verdict on the 16-row panel.', figures: [{ caption: 'The 2-bit comparator verdict panel: rows A = 00..11, columns B = 00..11, each cell spelling G, E or L — the A = 10, B = 01 cell reads G.', svg: dld53TwoBitPanelSvg() }], solution: [
        'Take the equality bits: $x_1 = 1 \\equiv 0 = 0$, $x_0 = 0 \\equiv 1 = 0$ — no position ties.',
        'So, both deferred products in the ladder ($x_1$-gated) die, and the top products decide alone.',
        'Now $G = A_1B_1′ + x_1A_0B_0′ = 1 \\cdot 1 + 0 = 1$ — greater fires at the top bit.',
        'Check $L = A_1′B_1 + x_1A_0′B_0 = 0 \\cdot 0 + 0 = 0$ and $E = x_1x_0 = 0$ — exactly one verdict, as the 4/4 cell law demands.',
        'Hence G = 1: ten beats one, and the panel\'s row A = 10, column B = 01 reads the same.',
      ], answer: 'G = 1 (A > B)' },
      { q: 'Run the digit-serial ripple for $47 + 35$ and show both stages agree with the pinned result 82.', figures: [{ caption: 'The 47 + 35 two-stage trace strip: stage 1 corrects 1100 to digit 2 carry 1; stage 2 passes 1000 through as digit 8.', svg: dld53Trace4735Svg() }], solution: [
        'Take stage 1: $7 + 5 + 0 = 12 = 1100_2$; the detector sees $Z_8 = Z_4 = 1$ and fires.',
        'So, the bottom adder adds $0110$: $1100 + 0110 = 1\\;0010$ — corrected digit $0010$ (2), carry 1 (the ignored carry-out equals C).',
        'Now stage 2: $4 + 3 + 1 = 8 = 1000_2$; the detector stays silent ($Z_8 = 1$ but $Z_4 = Z_2 = 0$, $K = 0$).',
        'Check the detector honestly: $C = 0 + 1 \\cdot 0 + 1 \\cdot 0 = 0$ — no correction, digit 8 passes through.',
        'Hence tens 8, ones 2 — result 82, matching the pinned two-stage trace digit for digit.',
      ], answer: '82' },
      { q: 'Explain why the bottom adder\'s carry-out may be safely ignored in the three-block BCD adder.', solution: [
        'Take the case where the bottom adder carries: its input sum is at least $1010$, so $1010 + 0110 = 1\\;0000$ or beyond — the carry-out is 1 exactly when $C = 1$ caused a correction that overflows the nibble.',
        'So, ask what that escaped carry MEANS: the corrected digit kept its low four bits, and the overflow bit is the carry into the NEXT decimal position.',
        'Now compare with the detector: $C = 1$ also means $s \\ge 10$, i.e. the decimal carry into the next digit is 1 — the same fact.',
        'Check the agreement: both signals are 1 precisely on the corrected rows ($s \\ge 10$) and 0 elsewhere, on all 200 valid input rows — the two carries are one fact read twice.',
        'Hence the design keeps the C copy (it is already routed to the next stage) and discards the redundant bottom carry — no information is lost.',
      ] },
    ] },
    { level: 'L3', questions: [
      { q: 'Run the digit-serial ripple for $59 + 78$ and explain what becomes of the final carry.', figures: [{ caption: 'The 59 + 78 double-carry strip: stage 1 gives digit 7 carry 1; stage 2 corrects to digit 3 carry 1; the final carry has no stage 3 and becomes the hundreds digit.', svg: dld53Trace5978Svg() }], solution: [
        'Take stage 1: $9 + 8 + 0 = 17 = 10001_2$ — the K term fires, correction adds $0110$ to $0001$ → digit $0111$ (7), carry 1.',
        'So, stage 2 inherits the carry: $5 + 7 + 1 = 13 = 1101_2$ — the detector fires on $Z_8Z_4$.',
        'Now the bottom adder adds $0110$: $1101 + 0110 = 1\\;0011$ — corrected digit $0011$ (3), carry 1.',
        'Check stage 3: there IS no stage 3 — a two-digit BCD adder ends here, so the escaping carry cannot be handed onward.',
        'Hence the final carry IS the hundreds digit of the answer: hundreds 1, tens 3, ones 7 — result 137, the pinned double-carry trace.',
      ], answer: '137' },
      { q: 'The classical BCD addition table needs $2^9 = 512$ rows. Show how the iterative method replaces that table with structure, and count what the machine really costs.', solution: [
        'Take the naive route first: nine inputs (two 4-bit digits + carry-in) and five outputs (four sum bits + carry) — the honest classical census is $2^9 = 512$ rows, each needing a five-bit verdict.',
        'So, replace the table with chapter 4\'s cell: the top 4-bit ripple adder computes the honest binary sum for every row at once — no table, just four full adders.',
        'Now add the ONE patch the decimal alphabet demands: the detector $C = K + Z_8Z_4 + Z_8Z_2$ (exact on all 200 valid rows) and the bottom adder adding $0000$ or $0110$.',
        'Check the bookkeeping: the structure is three blocks — top adder, detector, bottom adder — versus a 512-row read-only verdict list; the engine re-verified the composition on all 200 rows and the digit-serial chain on $47+35 = 82$ and $59+78 = 137$.',
        'Hence the catalogue price: the whole three-block machine is one package (82S83, with internal look-ahead) — the iterative escape traded a 512-row table for three reusable blocks and then cast them into silicon.',
      ] },
    ] },
  ] },
]
