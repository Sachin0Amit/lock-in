// ---------------------------------------------------------------------------
// Seat 5.4 — part A (sections 1-2): the factory conclusion; ROM anatomy.
// CS RUN 27 orchestrator-solo (gateway-death precedent, two failed waves).
// ---------------------------------------------------------------------------
import type { Block } from '../../../src/data/library/types'

export function dld54RomBlockSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 560 300" role="img" aria-label="The ROM block diagram: n address lines enter a decoder that raises one of 2-to-the-n word lines; the selected row drives an OR plane of m output bits; the grid of programmed links stores the words">`
  s += `<text x="280" y="24" text-anchor="middle" font-size="13" fill="${ink}" ${halo}>ROM — the truth table as a package</text>`
  // address lines
  s += `<rect x="24" y="60" width="120" height="150" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.5"></rect>`
  s += `<text x="84" y="84" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>n address lines</text>`
  s += `<text x="84" y="106" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>A₀ … A₍n-1₎</text>`
  s += `<text x="84" y="136" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>selects one</text>`
  s += `<text x="84" y="154" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>of 2ⁿ words</text>`
  // decoder
  s += `<rect x="176" y="60" width="110" height="150" rx="8" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.5"></rect>`
  s += `<text x="231" y="128" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>n → 2ⁿ</text>`
  s += `<text x="231" y="148" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>decoder</text>`
  s += `<text x="231" y="176" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>(5.1\'s one-hot law)</text>`
  // word grid
  s += `<rect x="318" y="46" width="120" height="188" rx="8" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.6"></rect>`
  s += `<text x="378" y="70" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>word grid</text>`
  const rows = [46, 78, 110, 142]
  for (const y of rows) {
    for (let c = 0; c < 4; c++) {
      const x = 334 + c * 24
      s += `<rect x="${x}" y="${y}" width="18" height="22" rx="3" fill="${c % 2 === 0 ? accent2 : accent}" fill-opacity="0.14" stroke="${accent2}" stroke-width="1.0"></rect>`
    }
  }
  s += `<text x="378" y="226" text-anchor="middle" font-size="11.5" fill="${muted}" ${halo}>links programmed 0/1</text>`
  // outputs
  s += `<line x1="296" y1="90" x2="318" y2="90" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<line x1="296" y1="180" x2="318" y2="180" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<line x1="438" y1="90" x2="470" y2="90" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<line x1="438" y1="180" x2="470" y2="180" stroke="${muted}" stroke-width="1.4"></line>`
  s += `<rect x="470" y="60" width="70" height="150" rx="8" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="1.5"></rect>`
  s += `<text x="505" y="128" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>m output</text>`
  s += `<text x="505" y="148" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>bits (OR</text>`
  s += `<text x="505" y="166" text-anchor="middle" font-size="12.5" fill="${ink}" ${halo}>plane)</text>`
  s += `<text x="280" y="266" text-anchor="middle" font-size="12" fill="${muted}" ${halo}>address in → one word line high → the stored pattern appears on the m outputs</text>`
  s += `</svg>`
  return s
}

export const blocks54a: Block[] = [
  { kind: 'heading', text: 'Stop wiring gates: program the wires' },
  { kind: 'para', text: 'Seat 5.1 ended with a decoder feeding one collector gate — minterms on tap, and the function chosen by which taps you wire. Seat 5.2 put the collector inside the package (the mux). This seat takes the pattern to its factory conclusion: **stop wiring gates altogether, and program the wires instead**. The decoder is cast in silicon once; the OR connections are left unconnected and fusable; the buyer decides the function by choosing which links survive. Two devices carry the idea. The **ROM** — read-only memory — programs the full minterm fabric: every $2^n$ word present, each output bit an honest OR of the minterm lines you link. The **PLA** — programmable logic array — goes further and programs the AND plane too, so functions that share product terms pay once for the sharing.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — logic as memory', text: 'A truth table and a memory are the same object wearing two costumes: a table of $2^n$ rows with $m$ answer bits per row, addressed by the input pattern. A ROM is that object cast into a package — "a truth table you can purchase". Read the same fabric two honest ways: as a **combinational truth-table engine** (address = inputs, outputs = the function value) or as a **storage unit** (address = location, outputs = stored word). The chapter\'s sentence is that neither reading is more true; the implementation did not change the function, and the function did not care which costume you bought it in.' },
  { kind: 'para', text: 'Where does this sit in the arc of the book? Chapter 3 taught us to find the cheapest cover of a function; chapter 4 spent those covers on hand-built gate networks; chapter 5 has been casting well-defined functions into catalogue parts. The ROM is the catalogue\'s most radical offer: it does not ask "what is the cheapest gate net for this function" — it asks "is there one package that simply holds the answer". For a small function the gate net wins; for a wide multi-output function, or a function that must be **changed** without rewiring, the memory reading wins. Engineering here is less about minimising literals and more about matching the fabric to the table.' },
  { kind: 'terms', items: [
    { term: 'ROM (read-only memory)', def: 'A one-package combinational device: $n$ address lines, $2^n$ internally decoded word lines, $m$ output bits formed by programmed OR connections — the whole truth table in silicon.' },
    { term: 'Word', def: 'One row of the stored table — the $m$ bits that appear on the outputs when one address is presented.' },
    { term: 'Address', def: 'The $n$-bit input pattern that selects exactly one word line (5.1\'s one-hot law at work inside the package).' },
    { term: 'Programmed link', def: 'The fusible (or mask-fixed) connection point between a word line and an output-bit OR gate: linked = that minterm joins that output\'s sum.' },
  ] },
  { kind: 'heading', text: 'ROM anatomy: the decoder, the grid, the OR plane' },
  { kind: 'para', text: 'Open the package. Inside, three stages sit in series. First, the **address decoder**: $n$ input lines decoded to $2^n$ word lines, exactly the one-hot law of seat 5.1 — for every address, precisely one word line is high. Second, the **word grid**: the $2^n$ word lines cross the fabric, and at each crossing sits a programmed link; a link present means "this word line feeds this column", absent means "no connection". Third, the **OR plane**: each of the $m$ output bits is one wide OR gate collecting the columns its links join. Present an address, one word line goes high, and the stored pattern for that row appears on the outputs. Nothing in the device remembers in the sequential sense — chapter 6 will add that — the "memory" here is purely the **permanence of the programming**: the table survives power-off because the links are physical.' },
  { kind: 'figure', caption: 'The ROM block diagram: n address lines enter the n → 2ⁿ decoder (5.1\'s one-hot law); the decoder raises one word line; the word grid\'s programmed links decide which columns of that row feed the m output OR gates. Address in — one stored word out.', svg: dld54RomBlockSvg() },
  { kind: 'para', text: 'Two vocabularies, one fabric — and each vocabulary asks its own sizing question. The truth-table reader asks: "how many input variables can I decode?" The memory reader asks: "how many locations of how many bits can I store?" Both answers come from the same arithmetic. An $n$-address, $m$-bit ROM decodes $2^n$ words and stores $2^n \\times m$ bits total. Count the bits first and the organisation follows: a part advertised as 2048 bits could be organised $512 \\times 4$ — nine address lines ($2^9 = 512$), four output bits per word — or $256 \\times 8$, or $128 \\times 16$. The organisation is a choice the manufacturer prints on the package; the bit total is the fabric\'s size.' },
  { kind: 'table', caption: 'The sizing trio — the pinned worked counts (engine-verified in pins-dld5.txt, section M)', head: ['Package claim', 'Address lines needed', 'Words × word width', 'Total bits'], rows: [
    ['$32 \\times 8$ ROM', '$5$ ($2^5 = 32$)', '$32$ words × 8 bits', '$32 \\times 8 = 256$ bits'],
    ['2048-bit part, $512 \\times 4$', '$9$ ($2^9 = 512$)', '$512$ words × 4 bits', '$512 \\times 4 = 2048$ bits'],
    ['8 address lines, 4-bit words', '$8$', '$256$ words × 4 bits', '$256 \\times 4 = 1024$ bits'],
  ] },
  { kind: 'example', title: 'Worked sizing — reading a package label', steps: [
    'Take the label "$32 \\times 8$ ROM": the first number is words, the second is bits per word.',
    'So, address lines satisfy $2^n = 32$, which reads off the powers table as $n = 5$ — five input pins decode the thirty-two word lines.',
    'Now the storage: $32$ words of $8$ bits each hold $32 \\times 8 = 256$ bits of fabric.',
    'Check the inverse reading: a 2048-bit fabric organised $512 \\times 4$ needs $2^9 = 512$, so nine address lines and four outputs — the same 2048 bits could instead be sold as $256 \\times 8$ (eight address lines, eight outputs).',
    'Hence the habit: **words drive address pins, word width drives output pins, and their product drives the fabric** — three numbers, one package.',
  ] },
  { kind: 'para', text: 'One honest warning before the flagship. The decoder inside a $2^n$-word ROM is a full $n \\to 2^n$ one-hot fabric — seat 5.1\'s expander tree, cast permanently in silicon. That completeness is the ROM\'s power (ANY function of $n$ variables fits, no minimisation required) and its waste (a function with three product terms still pays for all $2^n$ decoded rows). The PLA in the second half of this lesson exists precisely to sell back that waste. Keep the trade in mind as we walk the flagship table next: the ROM is the **full-minterm fabric**, and it is honest about it.' },
]
