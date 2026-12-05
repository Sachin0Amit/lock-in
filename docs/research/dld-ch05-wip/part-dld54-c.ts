// ---------------------------------------------------------------------------
// Seat 5.4 — part C (sections 5-7 + quiz + exercises). CS RUN 26.
// Builders defined here (called by the exercises below and available seat-wide):
// dld54PlaFabricSvg, dld54ParityCheckerboardSvg.
// Builders called from part-b (hoisted at orchestrator concatenation):
// dld54WordCensusGridSvg, dld54Excess3StripSvg.
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'

export function dld54PlaFabricSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 560 344" role="img" aria-label="A PLA fabric: inputs A, B, C and their complements cross four product-term lines in the programmable AND plane with programmed links marked by times symbols; the OR plane taps A-prime B and A B-prime for G1 and B-prime C and B C-prime for G0; the four program-table rows stand to the right" font-family="ui-sans-serif, system-ui, sans-serif">`
  s += `<text x="280" y="22" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>The PLA fabric — four shared product terms, two outputs</text>`
  const ins: Array<[string, number, string]> = [['A', 64, ink], ['A′', 82, muted], ['B', 100, ink], ['B′', 118, muted], ['C', 136, ink], ['C′', 154, muted]]
  for (const [t, x, c] of ins) {
    s += `<text x="${x}" y="44" text-anchor="middle" font-size="12.5" fill="${c}" ${halo}>${t}</text>`
    s += `<line x1="${x}" y1="50" x2="${x}" y2="270" stroke="${muted}" stroke-width="1.2"></line>`
  }
  s += `<rect x="44" y="86" width="204" height="216" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"></rect>`
  s += `<text x="146" y="296" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>programmable AND plane</text>`
  const ys = [120, 156, 192, 228]
  const ptCol = [accent, accent, accent2, accent2]
  for (let i = 0; i < 4; i++) {
    s += `<line x1="44" y1="${ys[i]}" x2="246" y2="${ys[i]}" stroke="${ptCol[i]}" stroke-width="1.5"></line>`
    s += `<rect x="246" y="${ys[i] - 10}" width="28" height="20" rx="4" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.3"></rect>`
  }
  const marks: Array<[number, number]> = [[82, 120], [100, 120], [64, 156], [118, 156], [118, 192], [136, 192], [100, 228], [154, 228]]
  for (const [x, y] of marks) {
    s += `<text x="${x}" y="${y + 4}" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>×</text>`
  }
  s += `<line x1="274" y1="120" x2="352" y2="122" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="274" y1="156" x2="352" y2="146" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="274" y1="192" x2="352" y2="212" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<line x1="274" y1="228" x2="352" y2="236" stroke="${muted}" stroke-width="1.3"></line>`
  s += `<text x="313" y="113" text-anchor="middle" font-size="12.5" fill="${accent}" ${halo}>A′B</text>`
  s += `<text x="313" y="143" text-anchor="middle" font-size="12.5" fill="${accent}" ${halo}>AB′</text>`
  s += `<text x="313" y="194" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>B′C</text>`
  s += `<text x="313" y="224" text-anchor="middle" font-size="12.5" fill="${accent2}" ${halo}>BC′</text>`
  s += `<rect x="344" y="98" width="76" height="162" rx="8" fill="${success}" fill-opacity="0.10" stroke="${success}" stroke-width="1.5"></rect>`
  s += `<rect x="352" y="106" width="60" height="54" rx="6" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"></rect>`
  s += `<text x="382" y="137" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>OR</text>`
  s += `<line x1="412" y1="133" x2="436" y2="133" stroke="${accent}" stroke-width="1.6"></line>`
  s += `<text x="440" y="137" font-size="13" fill="${accent}" ${halo}>G₁</text>`
  s += `<rect x="352" y="196" width="60" height="54" rx="6" fill="${success}" fill-opacity="0.12" stroke="${success}" stroke-width="1.5"></rect>`
  s += `<text x="382" y="227" text-anchor="middle" font-size="11.5" fill="${ink}" ${halo}>OR</text>`
  s += `<line x1="412" y1="223" x2="436" y2="223" stroke="${accent2}" stroke-width="1.6"></line>`
  s += `<text x="440" y="227" font-size="13" fill="${accent2}" ${halo}>G₀</text>`
  s += `<text x="382" y="276" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>programmable OR plane</text>`
  s += `<text x="480" y="96" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>A B C</text>`
  s += `<text x="530" y="96" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>out</text>`
  const rows: Array<[string, number, string]> = [['01−', 124, ink], ['10−', 160, ink], ['−01', 196, ink], ['−10', 232, ink]]
  for (const [t, y, c] of rows) {
    s += `<text x="480" y="${y}" text-anchor="middle" font-size="12.5" fill="${c}" ${halo}>${t}</text>`
    s += `<text x="530" y="${y}" text-anchor="middle" font-size="12.5" fill="${accent}" ${halo}>T/T</text>`
  }
  s += `<text x="44" y="312" font-size="11.5" fill="${muted}" ${halo}>sim: G₁ = A′B + AB′ · G₀ = B′C + BC′ — pinned on all 8 addresses</text>`
  s += `<text x="44" y="328" font-size="11.5" fill="${muted}" ${halo}>82S100 census: 16 inputs × 48 product terms × 8 outputs</text>`
  s += `</svg>`
  return s
}

export function dld54ParityCheckerboardSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 480 400" role="img" aria-label="Two three-variable maps of the parity bit: P has ones on the isolated checkerboard cells m1 m2 m4 m7 and P-prime on m0 m3 m5 m6; no two ones share an edge in either map, so neither output can be grouped" font-family="ui-sans-serif, system-ui, sans-serif">`
  s += `<text x="240" y="22" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>The parity checkerboard — four isolated ones, no grouping</text>`
  const colX = [107, 181, 255, 329]
  const colNames = ['00', '01', '11', '10']
  s += `<text x="52" y="50" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>b₂↓</text>`
  for (let i = 0; i < 4; i++) {
    s += `<text x="${colX[i]}" y="50" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${colNames[i]}</text>`
  }
  const drawPanel = (y0: number, vals: string[], mids: string[], hot: boolean[]) => {
    for (let r = 0; r < 2; r++) {
      const ry = y0 + r * 56
      for (let c = 0; c < 4; c++) {
        const idx = r * 4 + c
        const cx = 70 + c * 74
        const base = hot[idx] ? accent : muted
        s += `<rect x="${cx}" y="${ry}" width="74" height="52" rx="6" fill="${base}" fill-opacity="${hot[idx] ? 0.18 : 0.10}" stroke="${base}" stroke-width="${hot[idx] ? 1.5 : 1.1}"></rect>`
        s += `<text x="${cx + 8}" y="${ry + 15}" font-size="11" fill="${muted}" ${halo}>${mids[idx]}</text>`
        s += `<text x="${cx + 37}" y="${ry + 33}" text-anchor="middle" font-size="14" font-weight="${hot[idx] ? 600 : 400}" fill="${hot[idx] ? accent : muted}" ${halo}>${vals[idx]}</text>`
      }
    }
  }
  // P panel: ones on m1, m2, m4, m7
  s += `<text x="52" y="92" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>0</text>`
  s += `<text x="52" y="144" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>1</text>`
  drawPanel(62, ['0', '1', '0', '1', '1', '0', '1', '0'], ['m0', 'm1', 'm3', 'm2', 'm4', 'm5', 'm7', 'm6'], [false, true, false, true, true, false, true, false])
  s += `<text x="240" y="192" text-anchor="middle" font-size="12" fill="${accent}" ${halo}>P = Σm(1, 2, 4, 7) — each one stands alone: 4 terms</text>`
  // P-prime panel: ones on m0, m3, m5, m6
  s += `<text x="52" y="244" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>0</text>`
  s += `<text x="52" y="296" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>1</text>`
  drawPanel(214, ['1', '0', '1', '0', '0', '1', '0', '1'], ['m0', 'm1', 'm3', 'm2', 'm4', 'm5', 'm7', 'm6'], [true, false, true, false, false, true, false, true])
  s += `<text x="240" y="344" text-anchor="middle" font-size="12" fill="${accent2}" ${halo}>P′ = Σm(0, 3, 5, 6) — the mirror: 4 terms again</text>`
  s += `<text x="240" y="370" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>any two ones differ in two variables — no shared edge</text>`
  s += `<text x="240" y="388" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>the T/C choice is a tie: P and P′ each cost four terms</text>`
  s += `</svg>`
  return s
}

export const blocks54c: Block[] = [
  { kind: 'heading', text: 'ROM types: the permanence ladder' },
  { kind: 'para', text: 'A programmed ROM begs an obvious set of questions: who does the programming, when, and can it ever be undone? The industry answers on a ladder of permanence, and the bottom rung is **mask-programmed ROM**: the customer submits the truth table, the vendor cuts a custom mask that produces the required paths during fabrication, and the part arrives already carrying its census. The mask carries a charge, so mask programming is economical only for large quantities of the same configuration — the fee amortises across a production run, not a one-off prototype.' },
  { kind: 'para', text: 'The next rung is the **PROM**, bought for small quantities. It ships with every bit in a uniform initial state and every link intact; the user programs it once, in the lab, with a PROM programmer that applies current pulses through the output terminals — a blown link defines one stored state, an intact link the other, and a wrongly programmed part is discarded, not corrected. Above it sits the **EPROM**: ultraviolet light discharges the gates that store the bits, the fabric returns to its initial state, and the part can be reprogrammed — whole chip at a time. The top rung is the electrically erasable **EAROM/EEPROM** class, restructured with electrical signals alone.' },
  { kind: 'terms', items: [
    { term: 'Mask programming', def: 'factory-time programming — the vendor fabricates a custom mask from the truth table the customer submits; economical only at large quantities of the same configuration.' },
    { term: 'Fusible link', def: 'the PROM\'s programming element — an intact link is one stored state, a link blown open by a current pulse is the other; irreversible, so a wrong pattern means a discarded part.' },
    { term: 'Electrically erasable ROM', def: 'the EAROM/EEPROM class — erasable and rewritable by electrical signals rather than ultraviolet light; the ladder\'s most flexible rung.' },
  ] },
  { kind: 'table', caption: 'The permanence ladder: the same truth table ships on every rung — only the commitment changes. On every rung, programming is a hardware procedure.', head: ['Rung', 'Programmed by', 'How', 'Can it change?'], rows: [
    ['Mask-programmed ROM', 'the manufacturer, at fabrication', 'a custom mask cuts the paths', 'never — the pattern is silicon'],
    ['PROM', 'the user, once, in the lab', 'current pulses fuse links open', 'never — a broken link is final'],
    ['EPROM', 'the user, reprogrammable', 'ultraviolet light resets the fabric', 'yes — whole chip at a time'],
    ['Electrically erasable', 'the user, in the field', 'electrical signals erase and rewrite', 'yes — no lamp required'],
  ] },
  { kind: 'para', text: 'Notice what does NOT change as you climb: the truth table is identical on every rung — the flagship census and the converter strip would behave byte-for-byte the same on any of them. The rung is an economics decision, not a logic decision: prototype on the erasable rungs, then freeze the design and mask-program it at volume. The function did not change; the permanence of its storage did — the two-costumes refrain, now applied to purchasing.' },
  { kind: 'callout', tone: 'warn', title: 'Caution — programming is a hardware word', text: 'Every rung programs by physical process: a mask cut in fabrication, current pulses fusing links, ultraviolet radiation discharging storage gates. No instruction stream ever rewrites the fabric — the word "programming" is doing overtime, and the exam likes to catch readers who assume a ROM is reprogrammed by running code on it. On the irreversible rungs there is no undo button, only a bin for discarded parts.' },
  { kind: 'heading', text: 'The PLA: paying only for the product terms you use' },
  { kind: 'para', text: 'The converter section closed with an honest complaint: a ROM decodes every address into its own row, purchasing the complete minterm fabric of chapter 2 whether or not the stored functions share anything. Chapter 3\'s map method taught the economy the ROM ignores — functions worth implementing together usually SHARE product terms. When your functions factor into a handful of shared products, buying the full $2^n$-row decode is paying full price for a discount fabric. The **programmable logic array**, PLA, cashes that lesson out in silicon.' },
  { kind: 'para', text: 'A PLA is similar to a ROM in concept, but it does not provide full decoding and does not generate all the minterms. The fixed decoder is replaced by a **programmable AND plane** — a bank of $k$ AND gates, each programmed to generate one chosen product term of the inputs and their complements. The terms feed a **programmable OR plane**, where each output\'s OR gate taps whichever terms its function needs, and an optional output-inversion stage lets any output be used true or complemented. Like a ROM, a PLA may be mask-programmable or field-programmable: the permanence ladder applies to PLAs exactly as to ROMs.' },
  { kind: 'terms', items: [
    { term: 'Programmable AND plane', def: 'the PLA\'s bank of k AND gates, each programmed to produce one chosen product term of the inputs and their complements — it replaces the ROM\'s full minterm decoder.' },
    { term: 'Sum term', def: 'a PLA output — the OR gate programmed to tap whichever product terms its function needs; the number of sum terms equals the number of outputs.' },
    { term: 'Program table', def: 'the PLA\'s complete design artifact — one row per product term, inputs marked 1, 0 or − (no opinion), outputs marked T (used true) or C (used complemented).' },
  ] },
  { kind: 'figure', caption: 'The flagship PLA fabric: inputs A, B, C and their complements cross four product-term lines in the AND plane — each × is a programmed link, eight marks building four two-literal terms — and the OR plane taps A′B and AB′ for G₁, B′C and BC′ for G₀. The four program-table rows stand beside the fabric.', svg: dld54PlaFabricSvg() },
  { kind: 'para', text: 'Our flagship pair comes straight out of the $8 \\times 4$ ROM\'s census. Take the address bits as the PLA\'s inputs — $A = b_2$, $B = b_1$, $C = b_0$ — and look at the two middle output columns. $G_1 = A′B + AB′$, true exactly on minterms 2, 3, 4, 5 — the addresses where the top two bits disagree — and $G_0 = B′C + BC′$, true on minterms 1, 2, 5, 6 — where the bottom two disagree. The pair uses FOUR distinct product terms, $A′B$, $AB′$, $B′C$, $BC′$, all four shared: $G_1$ taps the first two, $G_0$ the last two. A ROM decodes all eight minterms to carry these two functions; the PLA builds only the four the pair uses.' },
  { kind: 'example', title: 'Illustration 2. The (G1, G0) PLA program-table derivation', steps: [
    'Take $G_1 = A′B + AB′$ and translate each term into input marks: $A′B$ wants $A = 0$, $B = 1$, no opinion on $C$ — the row $01-$; $AB′$ wants $A = 1$, $B = 0$, $C$ free — the row $10-$.',
    'So, do the same for $G_0 = B′C + BC′$: $B′C$ gives row $-01$ and $BC′$ gives row $-10$. Four distinct product terms, each a two-literal cut across the 3-bit address.',
    'Now mark the outputs: neither $G_1$ nor $G_0$ needs its complement, so both columns read T — the T/C choice is $T/T$, plain AND-OR with no programmed inversion.',
    'Check the sharing: $G_1$ taps rows $01-$ and $10-$; $G_0$ taps $-01$ and $-10$ — two terms per output, four for the pair, none duplicated.',
    'Check the behaviour: the AND-OR simulation of these four rows reproduces $(G_1, G_0)$ at every one of the 8 addresses — the same columns the $8 \\times 4$ ROM stores, earned with four terms instead of a full minterm decode.',
    'Hence the program table is the entire design artifact: four rows — $01-$, $10-$, $-01$, $-10$ — with outputs $T/T$, handed to the vendor or a programmer, never a gate schematic.',
  ], answer: 'Four program rows — 01−, 10−, −01, −10 with outputs T/T — reproduce (G1, G0) on all 8 addresses.' },
  { kind: 'table', caption: 'The flagship program table: inputs marked 1, 0 or −; outputs marked T or C. Both outputs read T — AND-OR, no inversion. Four rows, four terms, every term serving exactly one output of the pair.', head: ['Product term', 'A', 'B', 'C', 'Taps', 'G₁', 'G₀'], rows: [
    ['A′B', '0', '1', '−', 'G₁', 'T', 'T'],
    ['AB′', '1', '0', '−', 'G₁', 'T', 'T'],
    ['B′C', '−', '0', '1', 'G₀', 'T', 'T'],
    ['BC′', '−', '1', '0', 'G₀', 'T', 'T'],
  ] },
  { kind: 'para', text: 'Now the honest case, where the flagship flatters and the fabric tells the truth. Take the parity bit $P$ from the same census: $P = \\Sigma m(1, 2, 4, 7)$, the odd-weight addresses. Its map is the checkerboard chapter 4.5\'s census already convicted — every 1 isolated, no two sharing an edge, no grouping any map can perform. In PLA currency the verdict has a price: $P$ needs 4 product terms and $P′$ the other 4 — a full three-literal term per isolated one, nothing shared with the pair\'s terms. And because $P$ costs exactly what $P′$ costs, choosing the complemented output buys nothing: the T/C verdict is a tie. Sharing, not some general virtue, is what saves fabric.' },
  { kind: 'figure', caption: 'The two parity checkerboards: P puts ones on m1, m2, m4, m7 and P′ on m0, m3, m5, m6 — every one isolated on its own map, each demanding its own full three-literal term. Four terms for P, four for P′: the T/C choice is a tie.', svg: dld54ParityCheckerboardSvg() },
  { kind: 'callout', tone: 'insight', title: 'The discount is a sharing discount', text: 'The flagship\'s economics reduce to one census: $G_1$ and $G_0$ together need only four product terms because each is a clean two-literal exclusive-OR of adjacent address bits, while the parity bit needs four terms alone because its map is a checkerboard. Same inputs, same fabric, wildly different bills. Do not ask "is a PLA better than a ROM?" — ask "how many product terms do these functions share?" The answer, not the device name, decides the purchase.' },
  { kind: 'para', text: 'The program-table ritual deserves its own sentence: inputs marked 1, 0 or −, outputs marked T or C — a table, not a schematic. The PLA designer never draws the AND-OR network; the table IS the design, exactly as a ROM customer\'s truth table IS that design. And the scale is industrial: the catalogue\'s typical PLA, TTL type 82S100, carries 16 inputs, 48 product terms and 8 outputs. Our three-input pair is a demonstration model against that census, but the currency is identical: 48 terms is the budget on which the sharing discount gets paid.' },
  { kind: 'callout', tone: 'exam', title: 'GATE lens — PLA questions are census questions', text: 'The paper asks the PLA in three recurring shapes: count the product terms (pool them before answering), read a program table (row $-01$ means B′C, row $10-$ means AB′), and decide ROM versus PLA (sharing decides). Two pinned reflexes: the flagship pair needs exactly four terms — rows $01-$, $10-$, $-01$, $-10$, outputs $T/T$, agreement on all 8 addresses — and parity gets no discount, because $P$ and $P′$ each cost four unshared terms. The 82S100 census, 16 × 48 × 8, is the standard size to quote.' },
  { kind: 'heading', text: 'Closing the chapter: the whole cast, priced as packages' },
  { kind: 'para', text: 'Step back and read chapter 5 as a catalogue. Chapter 4 built every function from hand-drawn gate nets; this chapter priced the same behaviours as packages: the 74138 decoder, the 74148 priority encoder, the 74157-class multiplexer, the 7485 comparator, the 74283 adder, the 82S83 BCD adder — and the two programmable fabrics, ROM and PLA, that hold whole truth tables or whole product-term economies in one part. Each package is a design procedure performed once at the factory and sold as terminal behaviour: you no longer derive the priority discipline, you buy it.' },
  { kind: 'list', items: [
    'Decode and OR — the decoder generates minterms, the OR gate collects them: the 5.1 pattern the 74138 industrialises.',
    'Select and route — the multiplexer steers data by the residual method: the 5.2 pattern in a 74157-class package.',
    'Compare, cascade, correct — the 7485 comparator and the 82S83 BCD adder: the 5.3 patterns as chained parts.',
    'Program the fabric — ROM holds the whole census, PLA holds only the shared product terms: this lesson, in 82S100-class parts.',
  ] },
  { kind: 'para', text: 'One block of the arithmetic row remains, and the next lesson takes it: the four-bit adder from the inside — the ripple carry chain chapter 4.2 hand-built, now priced for delay, and the carry look-ahead machinery that computes carries in parallel. After that the road leaves combinational logic entirely: chapter 6 adds the clock and the state, and this chapter\'s packages become the next-state and output logic inside finite-state machines. Computer organization builds on this shelf directly — an ALU is comparator, adder and look-ahead fabric on one operand bus — and the GATE exam prices this census arithmetic every year.' },
  { kind: 'para', text: 'So close on the chapter\'s one-sentence moral. Combinational design began as a craft of drawing gates — six steps, K-maps, minimised covers — and it ends as a choice among catalogue currencies: decode-and-OR, select-and-route, compare-and-cascade, add-and-correct, and program-the-fabric. The truth table you can purchase was the ROM\'s promise; the PLA is that promise sold at a sharing discount, with the honesty to charge parity full price. Master each package\'s terminal law and the census arithmetic, and the craft of chapters 1 through 4 becomes what it was training you to be: a buyer who knows what the silicon is worth.' },
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'What exactly does a PLA\'s programmable AND plane replace, relative to a ROM?',
      options: [
        'Nothing — the AND plane stores the words while the OR plane supplies the addresses',
        'The output inverters — the AND plane programs T versus C for each output',
        'The ROM\'s fixed decoder: instead of generating all $2^n$ minterms, a bank of k AND gates builds only the product terms the functions actually use',
        'The address lines — a PLA needs no input variables at all',
        'The OR plane, which is why a PLA contains no OR gates',
      ],
      answer: 2,
      explain: 'A PLA does NOT provide full decoding: the AND plane builds k chosen product terms, replacing the ROM\'s $2^n$-row decoder (the flagship pair runs on 4 terms, not 8 rows). Option 0 inverts the roles — the OR plane taps sums, it stores and addresses nothing; option 1 confuses planes with the optional T/C stage at the outputs; option 3 is wrong because PLA inputs ARE variables (82S100 takes 16); option 4 denies the essential second plane — each output is a sum term.',
    },
    {
      q: 'A design must be programmed once by the user in the lab, with current pulses fusing selected links, and must never be altered afterwards. Which rung of the permanence ladder fits?',
      options: [
        'Mask-programmed ROM — the factory burns the links for you',
        'EPROM — ultraviolet light resets it for reprogramming',
        'Electrically erasable ROM (EAROM/EEPROM class) — erase and rewrite in the field',
        'Static RAM — rewritten on every clock edge',
        'PROM — shipped with all links intact, programmed once by the user, irreversible afterwards',
      ],
      answer: 4,
      explain: 'The PROM matches every clause: uniform initial state, user programming with current pulses, permanent thereafter — a wrong pattern means a discarded part. Option 0 fails on timing: mask programming happens at fabrication, before the user touches the part; options 1 and 2 fail on the alterability clause — both are defined by erasability, which the question forbids; option 3 is not on the read-only ladder at all — RAM is not a vehicle for a fixed combinational table.',
    },
    {
      q: 'In the flagship program table, which product term does the input row $-01$ (A free, B = 0, C = 1) describe, and which output taps it?',
      options: [
        '$AB′$, tapped by $G_1$',
        '$B′C$, tapped by $G_0$',
        '$BC′$, tapped by $G_0$',
        '$A′B$, tapped by $G_1$',
        'No term — a − mark means the row is left unprogrammed',
      ],
      answer: 1,
      explain: 'Read the marks literally: B = 0 contributes $B′$, C = 1 contributes $C$, and the − mark means A carries no fixed value — giving $B′C$, one of the two terms $G_0 = B′C + BC′$ taps. Option 0 is row $10-$; option 2 is row $-10$; option 3 is row $01-$; and option 4 misreads the ritual — the − mark says the variable is NOT in the product term (no opinion), not that the row is empty.',
    },
    {
      q: 'Why does the parity bit $P$ of the flagship census receive no PLA discount?',
      options: [
        'Because $P$ shares all four of its terms with $G_1$ and $G_0$',
        'Because $P$ needs only one wide product term',
        'Because a PLA cannot implement exclusive-OR functions at all',
        'Because the map of $P$ is a checkerboard: each 1 is isolated, so $P$ costs four unshared terms and $P′$ the other four — nothing to reuse',
        'Because $P′$ costs only two terms, so choosing the C output would halve the bill',
      ],
      answer: 3,
      explain: 'Pinned: $P$ and $P′$ each need 4 unshared product terms, none reusable — the checkerboard gives every isolated 1 its own three-literal term. Option 0 contradicts the pinned verdict; option 1 is impossible where no cover can span two ones; option 2 is false — $G_1$ and $G_0$ ARE exclusive-OR functions built term by term; option 4 miscounts — $P′$ costs four exactly like $P$, hence the tie.',
    },
    {
      q: 'The catalogue PLA, TTL type 82S100, is sized…',
      options: [
        '16 inputs, 48 product terms, 8 outputs',
        '8 inputs, 16 product terms, 4 outputs',
        '48 inputs, 16 product terms, 8 outputs',
        '16 inputs, 8 product terms, 48 outputs',
        '32 inputs, 48 product terms, 16 outputs',
      ],
      answer: 0,
      explain: 'The pinned census is 16 inputs × 48 product terms × 8 outputs, and the roles matter: the 16 inputs and their complements cross the AND plane, the 48 product terms are the programmable budget, the 8 outputs are the sum terms. The other options permute the trio — swapping inputs with terms changes what the fabric can decode, swapping terms with outputs changes how much sharing it can sell.',
    },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: 'Read the flagship program table for the term $AB′$: state its input row in the $A$ $B$ $C$ ritual, name the output that taps it, and give the full minterm list of $G_1$.',
        solution: [
          'Take the term $AB′$: it fires when $A = 1$ and $B = 0$, with no opinion on $C$ — its program-table row is $10-$, in the inputs 1/0/− ritual.',
          'So, check the tap: $G_1 = A′B + AB′$, so the OR plane wires $AB′$ into $G_1$\'s sum term.',
          'Now the coverage: $A′B$ is true on $010$, $011$ (minterms 2, 3) and $AB′$ on $100$, $101$ (minterms 4, 5) — together $G_1 = \\Sigma m(2, 3, 4, 5)$, exactly the pinned minterm set: the addresses where the top two bits disagree.',
          'Hence: row $10-$, tapped by $G_1$, with $G_1 = \\Sigma m(2, 3, 4, 5)$ — one of four two-literal terms doing the work of a full minterm decode.',
        ],
        answer: 'Row 10−, tapped by G1; G1 = Σm(2,3,4,5).',
        figures: [
          { caption: 'The flagship fabric — each × in the AND plane is one programmed link: eight marks build four two-literal terms, and the OR plane taps two per output.', svg: dld54PlaFabricSvg() },
        ],
      },
      {
        q: 'Arrange the four ROM rungs — mask-programmed, PROM, EPROM, electrically erasable — in order of increasing field flexibility, and state for each whether programming is a hardware or a software procedure.',
        solution: [
          'Take the bottom rung first: the mask-programmed ROM is fixed during fabrication — the user never programs it at all.',
          'So, the PROM comes next: the user programs it once, in the lab, with current pulses — but never alters it again.',
          'Now the EPROM erases under ultraviolet light (whole chip at a time), and the top rung, the electrically erasable class (EAROM/EEPROM), erases and rewrites with electrical signals alone — the most flexible of the four.',
          'Hence the order is mask-programmed → PROM → EPROM → electrically erasable, and on every rung the programming is a HARDWARE procedure — masks, pulses, light — never a software instruction stream.',
        ],
        answer: 'Mask-programmed < PROM < EPROM < electrically erasable; hardware procedure on every rung.',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'Verify the flagship PLA pair by simulation at addresses $101$ and $011$: compute $(G_1, G_0)$ from the four program rows and compare each result with the word the $8 \\times 4$ ROM stores at that address.',
        solution: [
          'Take the four terms with $A = b_2$, $B = b_1$, $C = b_0$: $G_1 = A′B + AB′$ and $G_0 = B′C + BC′$.',
          'So, at address $101$ ($A=1$, $B=0$, $C=1$): $A′B = 0$, $AB′ = 1$ → $G_1 = 1$; $B′C = 1$, $BC′ = 0$ → $G_0 = 1$. The pair reads $(1, 1)$ — and the census word stored at $101$ is $1110$, middle bits $1$, $1$. Agreement.',
          'Now the second address $011$ ($A=0$, $B=1$, $C=1$): $A′B = 1$ → $G_1 = 1$; $B′C = 0$, $BC′ = 0$ → $G_0 = 0$ — and the stored word at $011$ is $0100$, middle bits $1$, $0$. Agreement again.',
          'Hence the AND-OR fabric reproduces $(G_1, G_0)$ at both witnesses, exactly as the engine pinned: agreement on 8 of 8 addresses, earned with four shared product terms.',
        ],
        answer: 'At 101: (G1, G0) = (1, 1), census word 1110 ✓. At 011: (1, 0), census word 0100 ✓.',
        figures: [
          { caption: 'The ROM census the PLA must match: the two middle columns G1 and G0 are the pair\'s targets — the engine found agreement on all 8 words.', svg: dld54WordCensusGridSvg() },
        ],
      },
      {
        q: 'The converter ROM of the previous section stores the BCD → excess-3 table. Read its stored words at addresses $0100$ and $1001$, and explain why a PLA purchase would buy nothing for this converter.',
        solution: [
          'Take the strip rule: stored word = digit + 3, with the address carrying the digit\'s BCD pattern.',
          'So, address $0100$ is digit 4 and stores $0111$ — four plus three is seven; and address $1001$ is digit 9 and stores $1100$ — nine plus three is twelve, the largest word on the strip, still inside four bits.',
          'Now the PLA question: a PLA pays off when functions share product terms, but these ten words arrive as a flat specification — digit plus three, row after row — with no family of shared terms to pool.',
          'Hence the honest purchase is the ROM: ten useful words of a sixteen-row address space, no sharing to exploit — the PLA\'s discount needs shared product terms, and this table offers none.',
        ],
        answer: '0100 → 0111; 1001 → 1100; a PLA buys nothing here — the ten words share no product terms to pool.',
        figures: [
          { caption: 'The converter strip: ten flat codewords, digit + 3, from 0011 to 1100 — a specification handed down row by row, not a pair of factored equations.', svg: dld54Excess3StripSvg() },
        ],
      },
      {
        q: 'Count the fabric: a ROM realising the flagship pair $(G_1, G_0)$ decodes its full address space, while a PLA builds only shared product terms. State the ROM\'s decode size for 3 inputs, the PLA\'s term count for the pair, and all four program rows.',
        solution: [
          'Take the ROM side: 3 address lines decode $2^3 = 8$ minterm rows — the full decode is purchased whether or not the functions share anything.',
          'So, the PLA side: the pair needs exactly four distinct product terms — $A′B$, $AB′$, $B′C$, $BC′$ — sharing all four between the two outputs; the rows are $01-$, $10-$, $-01$, $-10$, both output columns marked T.',
          'Now check the behaviour claim: the engine simulated the four-row AND-OR fabric at every address and reproduced $(G_1, G_0)$ on all 8 rows — four terms doing the work the ROM spreads over a full decode.',
          'Hence the ledger: 8 decoded minterm rows versus 4 shared product terms — the sharing discount the PLA exists to sell, paid in the product-term currency chapter 3\'s maps taught you to count.',
        ],
        answer: 'ROM: 2³ = 8 decoded rows. PLA: 4 shared terms, rows 01− / 10− / −01 / −10, outputs T/T; agreement on 8/8 addresses.',
        figures: [
          { caption: 'The four-row fabric beside its four program rows: the AND plane\'s eight programmed links against the ROM\'s eight decoded minterm rows.', svg: dld54PlaFabricSvg() },
        ],
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'From the map alone, show that $P$ needs exactly four product terms and $P′$ exactly four, and conclude the T/C verdict for the parity output.',
        solution: [
          'Take the map of $P$ over $A$, $B$, $C$: the ones sit on minterms $1$, $2$, $4$, $7$ — the patterns $001$, $010$, $100$, $111$, so $P = \\Sigma m(1, 2, 4, 7)$.',
          'So, test every pair of ones: each pair differs in two variables ($001$ vs $010$, $001$ vs $100$, $001$ vs $111$, and the rest) — no two ones share a map edge, wrapped or not.',
          'Now the grouping verdict: with no adjacency there are no pairs, quads or octets — each one needs its own full three-literal product term, four terms in all; and $P′ = \\Sigma m(0, 3, 5, 6)$ is the mirror checkerboard, costing four terms exactly the same way, none shared with the pair\'s terms.',
          'Hence the T/C verdict is a tie: choosing the complemented output $P′$ buys no saving, because $P$ and $P′$ each cost four unshared product terms — the checkerboard that no map can group is the PLA\'s no-discount customer.',
        ],
        answer: 'P: 4 terms (each one isolated). P′: 4 terms (the mirror checkerboard). T/C choice: a tie.',
        figures: [
          { caption: 'The two checkerboards: every 1 in P and in P′ sits alone on its map — four terms each, and the complemented output saves nothing.', svg: dld54ParityCheckerboardSvg() },
        ],
      },
      {
        q: 'Two purchases can hold the flagship census $(G_2, G_1, G_0, P)$: the $8 \\times 4$ ROM or a PLA. Compare what each fabric pays for the pair $(G_1, G_0)$ alone, then say where the parity bit $P$ falls in each purchase.',
        solution: [
          'Take the ROM purchase: 8 words of 4 bits — 32 stored cells selected by 3 address lines — and the pair\'s columns ride inside words that also carry $G_2$ and $P$.',
          'So, the ROM\'s price for the pair is the whole fabric: full 8-row decode, two columns out of stored words, sharing or not.',
          'Now the PLA purchase: four shared product terms with program rows $01-$, $10-$, $-01$, $-10$ reproduce $(G_1, G_0)$ on all 8 addresses — the pair bought at the sharing discount; and $P$ falls differently too — one more stored column in the ROM, but four unshared product terms in the PLA, with $P′$ costing four more still.',
          'Hence the catalogue rule: the ROM wins when the word is wide and irregular — pay 32 cells and decode everything; the PLA wins when functions share product terms — pay four terms for the pair. The 82S100 census of 16 inputs, 48 terms and 8 outputs shows how far that discount scales.',
        ],
        answer: 'ROM: 32 cells, full decode, P is one more column. PLA: 4 shared terms for the pair; P adds 4 unshared terms — no discount.',
        figures: [
          { caption: 'The 32-cell fabric: eight words of four bits, selected by three address lines — the ROM price for holding the whole census, pair and parity included.', svg: dld54WordCensusGridSvg() },
        ],
      },
    ] },
  ] },
]
