
// ==================== seat 73 — part-dld73-a.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.3 — part A (spec sections 1-2 + the bridge into the array): the
// memory unit at logic level; operational versus storage registers; words
// and the honest name RAM; the two-control-two-register interface census;
// THE BINARY CELL with the engine's 8-row census on (S, I, Q); the 4x3
// array map as the bridge into part B. CS RUN 30 swarm. Carries the two
// part-A SVG builders:
//   dld73CellSvg — the RAM cell panel: the SR latch + select + read/write
//     gates wired, the 8-row census table beside it (section 2);
//   dld73ArraySvg — the 4x3 array map: the 2x4 decoder, the 4 word-select
//     lines, the 3 bit-line pairs, the 12 cells with the written words
//     101/011/110/100 shown (the bridge that closes this part).
// Parts b/c import nothing from here; they only CALL these builders.
// Illustration numbering note: this part opens with Illustration 1 (the
// cell census); downstream parts continue from Illustration 2.
// ---------------------------------------------------------------------------

export function dld73CellSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const grid = '#94a3b8'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 690 390" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The binary cell of a RAM, drawn as a circuit on the left with its 8-row census table on the right. The input bit I, in blue, enters at the lower left and both feeds the set gate directly and rises through one inverter to become I-prime feeding the reset gate; both write gates also take the one violet select line S. The set gate drives the SR latch's set pin, the reset gate drives its reset pin, and the latch's Q goes through a green read gate, also opened by S, to the output. The census table lists all eight combinations of S, I and present Q: when S is 0 the latch holds Q and the output gate is closed at 0; when S is 1 the input I is written and the output gate passes the present Q. A legend gives the colour coding and the crossing convention.">`
  s += `<text x="345" y="24" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>the binary cell — one latch, one select line, two gate jobs</text>`
  // ---- the circuit (left panel) ----
  // the I lane (blue): the write bit, straight into the set gate's input pin
  s += `<text x="36" y="135" text-anchor="middle" font-size="12.5" font-weight="600" fill="${accent}" ${halo}>I</text>`
  s += `<line x1="44" y1="131" x2="194" y2="131" stroke="${accent}" stroke-width="1.8"></line>`
  s += `<circle cx="58" cy="131" r="3" fill="${accent}"></circle>`
  // the inverter branch: I rises to the inverter, then the I-prime lane runs to the reset gate
  s += `<line x1="58" y1="131" x2="58" y2="57" stroke="${accent}" stroke-width="1.8"></line>`
  s += `<line x1="58" y1="57" x2="64" y2="57" stroke="${accent}" stroke-width="1.8"></line>`
  s += `<path d="M 64 43 L 86 57 L 64 71 Z" fill="${accent}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<circle cx="89.5" cy="57" r="3.5" fill="none" stroke="${ink}" stroke-width="1.6"></circle>`
  s += `<line x1="93" y1="57" x2="194" y2="57" stroke="${accent}" stroke-width="1.8"></line>`
  s += `<text x="140" y="50" text-anchor="middle" font-size="11.5" fill="${accent}" ${halo}>I′</text>`
  // the ONE select line S (violet): one main, one vertical, two write taps + the feed to the read gate
  s += `<text x="82" y="90" text-anchor="middle" font-size="12.5" font-weight="600" fill="${accent2}" ${halo}>S</text>`
  s += `<line x1="90" y1="95" x2="150" y2="95" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<line x1="150" y1="71" x2="150" y2="210" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<line x1="150" y1="71" x2="194" y2="71" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<line x1="150" y1="117" x2="194" y2="117" stroke="${accent2}" stroke-width="1.8"></line>`
  s += `<circle cx="150" cy="95" r="3" fill="${accent2}"></circle>`
  s += `<circle cx="150" cy="117" r="3" fill="${accent2}"></circle>`
  // the feed: S runs under the latch and up into the read gate (one plain crossing of the I lane on the way)
  s += `<path d="M 150 210 H 364 V 127 H 376" fill="none" stroke="${accent2}" stroke-width="1.8"></path>`
  // the reset gate (top AND): pins I-prime and S
  s += `<path d="M 196 50 L 218 50 A 14 14 0 0 1 218 78 L 196 78 Z" fill="${accent}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<text x="214" y="44" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>rst = S · I′</text>`
  // the set gate (bottom AND): pins S and I
  s += `<path d="M 196 110 L 218 110 A 14 14 0 0 1 218 138 L 196 138 Z" fill="${accent}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<text x="214" y="152" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>set = S · I</text>`
  // the gate outputs into the latch
  s += `<path d="M 232 64 H 258 V 128 H 268" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<path d="M 232 124 H 244 V 156 H 268" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  // the SR latch (the storage)
  s += `<rect x="268" y="96" width="84" height="82" rx="6" fill="${accent}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.8"></rect>`
  s += `<text x="310" y="142" text-anchor="middle" font-size="12" font-weight="600" fill="${ink}" ${halo}>SR latch</text>`
  s += `<text x="276" y="132" font-size="9" fill="${muted}" ${halo}>r</text>`
  s += `<text x="276" y="160" font-size="9" fill="${muted}" ${halo}>s</text>`
  // the read path (green): Q through the output gate to out
  s += `<line x1="352" y1="113" x2="376" y2="113" stroke="${success}" stroke-width="1.8"></line>`
  s += `<text x="364" y="107" text-anchor="middle" font-size="11.5" font-weight="600" fill="${success}" ${halo}>Q</text>`
  s += `<path d="M 376 106 L 398 106 A 14 14 0 0 1 398 134 L 376 134 Z" fill="${success}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<text x="416" y="97" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>read: out = S · Q</text>`
  s += `<line x1="412" y1="120" x2="449" y2="120" stroke="${success}" stroke-width="1.8"></line>`
  s += `<path d="M 456 120 L 447 115.5 L 447 124.5 Z" fill="${success}"></path>`
  s += `<text x="432" y="111" text-anchor="middle" font-size="11.5" font-weight="600" fill="${success}" ${halo}>out</text>`
  // ---- the 8-row census table (right panel) ----
  s += `<text x="574" y="58" text-anchor="middle" font-size="12" font-weight="600" fill="${ink}" ${halo}>the 8-row census on (S, I, Q)</text>`
  s += `<rect x="470" y="200" width="208" height="104" fill="${accent}" fill-opacity="0.05"></rect>`
  s += `<rect x="470" y="70" width="208" height="234" fill="none" stroke="${ink}" stroke-width="1.4"></rect>`
  for (const y of [122, 148, 174, 200, 226, 252, 278]) {
    s += `<line x1="470" y1="${y}" x2="678" y2="${y}" stroke="${grid}" stroke-width="0.8"></line>`
  }
  for (const x of [504, 538, 578, 634]) {
    s += `<line x1="${x}" y1="70" x2="${x}" y2="304" stroke="${grid}" stroke-width="0.8"></line>`
  }
  s += `<line x1="470" y1="96" x2="678" y2="96" stroke="${ink}" stroke-width="1.6"></line>`
  const head: [string, number][] = [['S', 487], ['I', 521], ['Q', 558], ['next Q', 606], ['out', 656]]
  for (const [t, x] of head) {
    s += `<text x="${x}" y="87" text-anchor="middle" font-size="10.5" font-weight="600" fill="${ink}" ${halo}>${t}</text>`
  }
  const Scol = [0, 0, 0, 0, 1, 1, 1, 1]
  const Icol = [0, 0, 1, 1, 0, 0, 1, 1]
  const Qcol = [0, 1, 0, 1, 0, 1, 0, 1]
  const nxt = ['Q', 'Q', 'Q', 'Q', '0', '0', '1', '1']
  const outc = [0, 0, 0, 0, 0, 1, 0, 1]
  for (let r = 0; r < 8; r++) {
    const y = 113 + 26 * r
    const sel = r > 3
    s += `<text x="487" y="${y}" text-anchor="middle" font-size="12" font-weight="${sel ? 600 : 400}" fill="${ink}" ${halo}>${Scol[r]}</text>`
    s += `<text x="521" y="${y}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${Icol[r]}</text>`
    s += `<text x="558" y="${y}" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>${Qcol[r]}</text>`
    s += `<text x="606" y="${y}" text-anchor="middle" font-size="12" font-style="${sel ? 'normal' : 'italic'}" fill="${sel ? ink : muted}" ${halo}>${nxt[r]}</text>`
    s += `<text x="656" y="${y}" text-anchor="middle" font-size="12" fill="${sel ? ink : muted}" ${halo}>${outc[r]}</text>`
  }
  s += `<text x="574" y="322" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>S = 0 — hold Q · gate closed (out 0)</text>`
  s += `<text x="574" y="340" text-anchor="middle" font-size="9.5" fill="${muted}" ${halo}>S = 1 — write I · gate passes Q</text>`
  // ---- legend ----
  s += `<line x1="40" y1="352" x2="56" y2="352" stroke="${accent}" stroke-width="2.4"></line>`
  s += `<text x="62" y="356" font-size="10" fill="${ink}" ${halo}>the I path — what a write delivers</text>`
  s += `<line x1="250" y1="352" x2="266" y2="352" stroke="${success}" stroke-width="2.4"></line>`
  s += `<text x="272" y="356" font-size="10" fill="${ink}" ${halo}>the read path — Q out through the gate</text>`
  s += `<line x1="40" y1="370" x2="56" y2="370" stroke="${accent2}" stroke-width="2.4"></line>`
  s += `<text x="62" y="374" font-size="10" fill="${ink}" ${halo}>S — the one select line, shared by read and write</text>`
  s += `<line x1="320" y1="370" x2="336" y2="370" stroke="${ink}" stroke-width="2.4"></line>`
  s += `<text x="342" y="374" font-size="10" fill="${ink}" ${halo}>the SR latch and its drives</text>`
  s += `<text x="566" y="374" text-anchor="middle" font-size="9.5" font-style="italic" fill="${muted}" ${halo}>plain crossing = no connection</text>`
  s += `</svg>`
  return s
}

export function dld73ArraySvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  let s = ''
  s += `<svg viewBox="0 0 690 470" font-family="ui-sans-serif, system-ui, sans-serif" role="img" aria-label="The 4 by 3 memory array map. On the left a 2 by 4 decoder receives the two address bits A1 and A0, which arrive from the memory address register, and lights exactly one of four violet word-select lines labelled x0 through x3 with addresses 00, 01, 10 and 11. Each word-select line serves a row of three binary cells; the twelve cells hold the written words: address 00 stores 101, 01 stores 011, 10 stores 110 and 11 stores 100. Three blue bit-input lines, I2, I1 and I0, descend from the top into their columns carrying the write word; three green output lines, out2, out1 and out0, gather the addressed word's bits and exit at the bottom. Word lines and bit lines cross plainly with no connection; dots mark where cells tap the lines. A legend gives the colour coding.">`
  s += `<text x="345" y="22" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>the 4 × 3 memory array — 4 words of 3 bits, twelve binary cells</text>`
  s += `<text x="60" y="46" font-size="9.5" font-style="italic" fill="${muted}" ${halo}>the address bits arrive from the MAR</text>`
  // the decoder
  s += `<rect x="90" y="76" width="95" height="256" fill="${accent2}" fill-opacity="0.05" stroke="${ink}" stroke-width="1.8"></rect>`
  s += `<text x="137" y="200" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${halo}>2 × 4</text>`
  s += `<text x="137" y="217" text-anchor="middle" font-size="12" fill="${ink}" ${halo}>decoder</text>`
  s += `<text x="68" y="184" text-anchor="end" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>A1</text>`
  s += `<line x1="76" y1="180" x2="90" y2="180" stroke="${ink}" stroke-width="1.8"></line>`
  s += `<text x="68" y="224" text-anchor="end" font-size="11.5" font-weight="600" fill="${ink}" ${halo}>A0</text>`
  s += `<line x1="76" y1="220" x2="90" y2="220" stroke="${ink}" stroke-width="1.8"></line>`
  s += `<text x="137" y="348" text-anchor="middle" font-size="9.5" font-style="italic" fill="${muted}" ${halo}>two address bits light one word line</text>`
  // the three bit-line pairs: input (blue, descending) and output (green, exiting below)
  const xIn = [248, 386, 524]
  const xOut = [344, 482, 620]
  const inLbl = ['I2', 'I1', 'I0']
  const outLbl = ['out2', 'out1', 'out0']
  for (let j = 0; j < 3; j++) {
    s += `<line x1="${xIn[j]}" y1="64" x2="${xIn[j]}" y2="358" stroke="${accent}" stroke-width="1.8"></line>`
    s += `<path d="M ${xIn[j] - 3.5} 64 L ${xIn[j] + 3.5} 64 L ${xIn[j]} 72 Z" fill="${accent}"></path>`
    s += `<text x="${xIn[j]}" y="58" text-anchor="middle" font-size="11" font-weight="600" fill="${accent}" ${halo}>${inLbl[j]}</text>`
    s += `<line x1="${xOut[j]}" y1="118" x2="${xOut[j]}" y2="400" stroke="${success}" stroke-width="1.8"></line>`
    s += `<path d="M ${xOut[j] - 3.5} 400 L ${xOut[j] + 3.5} 400 L ${xOut[j]} 408 Z" fill="${success}"></path>`
    s += `<text x="${xOut[j]}" y="420" text-anchor="middle" font-size="11" font-weight="600" fill="${success}" ${halo}>${outLbl[j]}</text>`
  }
  // the four word rows: select rail + three cells, each cell tapped by its select, input and output lines
  const colL = [262, 400, 538]
  const words = [[1, 0, 1], [0, 1, 1], [1, 1, 0], [1, 0, 0]]
  const addrs = ['00', '01', '10', '11']
  for (let i = 0; i < 4; i++) {
    const railY = 84 + 80 * i
    const top = 96 + 80 * i
    const yc = 118 + 80 * i
    s += `<text x="210" y="${railY - 5}" text-anchor="middle" font-size="9" fill="${muted}" ${halo}>x${i} · ${addrs[i]}</text>`
    s += `<line x1="185" y1="${railY}" x2="584" y2="${railY}" stroke="${accent2}" stroke-width="1.8"></line>`
    for (let j = 0; j < 3; j++) {
      const l = colL[j]
      const r = l + 68
      const cx = l + 34
      s += `<line x1="${cx}" y1="${railY}" x2="${cx}" y2="${top}" stroke="${accent2}" stroke-width="1.8"></line>`
      s += `<circle cx="${cx}" cy="${railY}" r="3" fill="${accent2}"></circle>`
      s += `<rect x="${l}" y="${top}" width="68" height="44" fill="${accent}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.4"></rect>`
      s += `<text x="${cx}" y="${yc + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="${ink}" ${halo}>${words[i][j]}</text>`
      s += `<line x1="${xIn[j]}" y1="${yc}" x2="${l}" y2="${yc}" stroke="${accent}" stroke-width="1.8"></line>`
      s += `<circle cx="${xIn[j]}" cy="${yc}" r="3" fill="${accent}"></circle>`
      s += `<line x1="${r}" y1="${yc}" x2="${xOut[j]}" y2="${yc}" stroke="${success}" stroke-width="1.8"></line>`
      s += `<circle cx="${xOut[j]}" cy="${yc}" r="3" fill="${success}"></circle>`
    }
  }
  // the stored words, listed at the right
  s += `<text x="648" y="96" text-anchor="middle" font-size="9" fill="${muted}" ${halo}>the stored word</text>`
  for (let i = 0; i < 4; i++) {
    s += `<text x="648" y="${122 + 80 * i}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${ink}" ${halo}>${words[i].join('')}</text>`
  }
  // legend
  s += `<line x1="40" y1="436" x2="56" y2="436" stroke="${accent2}" stroke-width="2.4"></line>`
  s += `<text x="62" y="440" font-size="10" fill="${ink}" ${halo}>the word-select lines — one per word, lit one at a time</text>`
  s += `<line x1="340" y1="436" x2="356" y2="436" stroke="${accent}" stroke-width="2.4"></line>`
  s += `<text x="362" y="440" font-size="10" fill="${ink}" ${halo}>bit input lines — the write word from the MBR</text>`
  s += `<line x1="40" y1="454" x2="56" y2="454" stroke="${success}" stroke-width="2.4"></line>`
  s += `<text x="62" y="458" font-size="10" fill="${ink}" ${halo}>bit output lines — the read word back to the MBR</text>`
  s += `<text x="310" y="458" font-size="9.5" font-style="italic" fill="${muted}" ${halo}>plain crossing = no connection · dot = a cell tap</text>`
  s += `</svg>`
  return s
}

export const blocks73a: Block[] = [
  { kind: 'heading', text: '7.3 The Memory Unit at Logic Level' },
  { kind: 'para', text: "Lessons 7.1 and 7.2 built registers and counters out of the chapter 6 atom. Both leaned on the same deliberate definition: a register is a group of $n$ flip-flops together with the combinational gates that effect its transition. Look closely at the ending of that sentence. The gates do something. So every machine so far has been an **operational register** — flip-flops plus processing gates. In five-year-old words: a toy box that also sorts your toys while it holds them. The gates were the policy. The parallel-load register computes whose word to swallow. The shift register computes each stage's next bit from its neighbour. The counter computes the next code of its sequence. This lesson banks a device with a deliberately duller policy. A **storage register** is a bank of flip-flops that only holds — no processing gates act on the word while it sits. Think of a shelf that just holds your books, day after day. A **memory unit** is a collection of storage registers together with the circuits that move information in and out of the collection. Section 1.6 promised exactly these banks when it forecast storage registers built of binary cells. The promissory note has waited six lessons. It is now payable in bulk. Notice where the interesting engineering has gone. The holding itself is trivial — a storage register is the least interesting register in the book. All the design effort lives in the movement. Can a machine with thousands of holding cells let you put a word into one named cell, and get the same word back — quickly, in any order, essentially forever? Yes. That is the whole trick, and this lesson shows you every wire of it." },
  { kind: 'para', text: "Now meet the unit of transfer for the whole lesson: the **word**. In five-year-old words: a word is one whole parcel of bits that travels together, like all the crayons of one colour riding in one box. A word is the group of bits that moves into or out of memory as one indivisible parcel. It is the same $n$ that sized the registers of lesson 7.1 — now acting as the memory's width. When we say a memory is $4 \\times 3$, we mean it stores 4 words of 3 bits each. Twelve bits in all — but they travel in threes. The flagship array at the end of this part stores exactly such words. Width is a design decision, and it shows up everywhere. A 3-bit word suits a small teaching machine. A byte-wide memory moves 8 bits per visit. A processor's instruction format, its datapath and its memory width all grow from one number. So ask two census questions about any memory unit — and ask them in a fixed order. How many words? And how wide? The first question sets the address machinery. A unit storing $m$ words needs a way to name all $m$ of them. The naming machinery is the decoder craft of section 5.3. The second sets the bit lines — one per bit position — that carry each visit's parcel in and out. Keep the two questions separate in your head. The expansion craft later in this lesson multiplies them independently. Widen the word, and you have changed the memory one way. Lengthen the address list, and you have changed it another way." },
  { kind: 'para', text: "The name **RAM** deserves an honest paragraph before anything is wired, because the field spends it carelessly. RAM stands for random-access memory. The honest reading of the phrase concerns ORDER, not chance. In five-year-old words: you may hop to any page of the picture book you like — page 1, page 9, page 4 — and every page opens just as fast as the others. A random-access memory is one in which any word can be reached as quickly as any other, in any order the caller pleases. Address 11 first, then 00, then 10 — and nothing in the memory objects. The contrasting kind is **sequential access**: words arrive only in the order the medium dictates, as on a tape. Note what the name says nothing at all about: reading versus writing. That is why this book prefers the plainer phrase read-write memory whenever precision matters. Both halves of that distinction are already ours from chapter 5. The ROM of section 5.4 was memory in the fixed sense — a pattern entered once, readable forever, logically a permanent truth table, logic AS memory. The PLA of the same section was its programmable cousin. A read-write memory is the third and most general kind. Its stored pattern is not permanent but a guest — held in cells and replaceable on command. Only this kind can serve as a machine's working store. So when the GATE examination says RAM, read *read-write, any order*. When a datasheet says it, check which half of the behaviour the part actually exposes." },
  { kind: 'heading', text: 'The interface census: two controls, two registers' },
  { kind: 'para', text: "Seen from outside, every memory unit shows the same face. The 4-word flagship of this lesson and the largest memory in a server both present the same census. It has exactly four entries: two control signals and two registers. The two controls are READ and WRITE — the commands that say what kind of visit this is. The two registers are the address and the data. The **memory address register**, or **MAR**, holds the NUMBER of the word being visited — the name of a storage row, never its contents. In five-year-old words: the MAR is the label on the shelf you want to visit. The **memory buffer register**, or **MBR**, is the doorway word. On a write it holds the guest word about to be stored. On a read it catches the word brought out. A write visit walks the census in one specific order. Put the word's number in the MAR. Put the new word in the MBR. Raise WRITE. The unit copies the MBR's contents into the addressed word. A read visit walks it differently. Put the number in the MAR. Raise READ. The addressed word appears in the MBR — the same register, now an exit instead of an entrance. Note what the memory unit does not have. No arithmetic. No shifting. No counting. No sequence. All the cleverness lives outside the unit; its whole contract is custody and retrieval on command. Lesson 7.4 will give this contract a name in the register-transfer language. And every layer of the memory hierarchy in Computer Organization and Architecture reuses the same four-entry shape." },
  { kind: 'terms', items: [
    { term: 'Memory unit', def: "a collection of storage registers plus the circuits that move information in and out. The registers only hold; the surrounding circuits name one word at a time and route its bits in or out. In five-year-old words: a big shelf of labelled boxes, plus the helper who fetches and delivers." },
    { term: 'Word', def: "the group of bits that moves into or out of memory as one indivisible parcel — one parcel per visit. A $4 \\times 3$ unit stores 4 words of 3 bits." },
    { term: 'RAM', def: "random-access memory — honestly, read-write memory. Any word is reachable in any order at equal speed, and the stored pattern can be replaced on command. It is the working store, unlike the fixed pattern of section 5.4's ROM." },
    { term: 'Binary cell', def: "the one-bit storage element of the array: an SR latch plus a select gate and a write path. One select line S, one input I, one output." },
    { term: 'MAR', def: "memory address register — holds the number of the word being visited. The address bits it presents to the unit select exactly one stored word." },
    { term: 'MBR', def: "memory buffer register — the doorway word. It holds the incoming word during a write and catches the addressed word during a read." },
  ] },
  { kind: 'heading', text: 'The binary cell' },
  { kind: 'para', text: "Build the atom from parts we already trust. Section 6.1's **SR latch** is the storage. It is a pair of cross-coupled gates with a set input that drives Q to 1 and a reset input that drives it to 0 — and when both drives sit low, it holds. That holding behaviour made the latch the seed of every flip-flop since. The **binary cell** reuses that census unchanged and wraps three pieces of gating around it, and the figure shows them wired. Follow the wires one at a time. The input bit I arrives on one line. A write gate — an AND gate taking I together with the select S — produces the latch's set drive, set $= S \\cdot I$. A second AND takes I inverted through one inverter and produces the reset drive, rst $= S \\cdot I'$. So a selected cell offered I = 1 sets, and a selected cell offered I = 0 resets. And an output gate — a third AND, taking the latch's Q together with the same S — passes the stored bit out only when the cell is chosen: out $= S \\cdot Q$. That is the whole cell. One latch, one inverter, three ANDs, and exactly one control line. Twelve such cells build the flagship array of this lesson. Hundreds of millions build a memory chip. The cell never gets more interesting than this — and that is exactly why it scales." },
  { kind: 'figure', caption: "The binary cell, wired. The input bit I (blue) drives a set gate and — through one inverter — a reset gate. Both are opened by the one select line S (violet). The SR latch of section 6.1 holds the bit. A read gate passes Q to out (green) only when S = 1. The 8-row census on (S, I, Q) sits beside the circuit. Rows 1–4, with S = 0, hold Q and close the output gate. Rows 5–8, with S = 1, write I and pass the present Q. The one plain crossing — the S feed running under the I line to reach the read gate — is no connection.", svg: dld73CellSvg() },
  { kind: 'para', text: "Before trusting the cell, count with it. The engine's census lists every combination of the three named signals — the select S, the input I, and the present bit Q. That is $2 \\times 2 \\times 2 = 8$ rows, and each row records two verdicts: what the latch will hold next, and what the output gate emits. The first four rows are the unselected regime, S = 0. The write gates are closed — set and rst both sit at 0 whatever I offers. So the latch does the only thing an SR latch does with both inputs low: it holds Q. And the output gate is closed too: out $= S \\cdot Q = 0$, whatever the stored bit. Read those four rows as a pair of promises. An unselected cell IGNORES its input line completely. And it REPORTS nothing. The last four rows are the selected regime, S = 1. Now the write gates are open and the input takes command. The latch's next state is exactly I — a selected cell offered I = 1 sets, one offered I = 0 resets — while the output gate passes the present bit, out $= Q$. Two features of the second regime deserve a slow read. First, the write is unconditional. I is stored whether or not it matches the old bit. The old bit leaves without a by-your-leave — that is why a write is called destructive. Second, the output gate passes the PRESENT Q — the bit being replaced. A selected cell reports what it held even while it accepts the new value. Both regimes compress into two one-line laws: next state $= S' \\cdot Q + S \\cdot I$ and out $= S \\cdot Q$. The walk below checks all eight rows against them." },
  { kind: 'example', title: 'Illustration 1. The binary-cell census, row by row', steps: [
    "Take the unselected cell first: S = 0, in the darkest corner, with Q = 0 stored and I = 0 offered. So the write gates compute set $= S \\cdot I = 0$ and rst $= S \\cdot I' = 0$ — both drives sit low. The SR latch does the only thing it can with both inputs low: it holds. The next state is 0. And the output gate computes out $= S \\cdot Q = 0$.",
    "Now sweep the remaining S = 0 rows in one stride — the (I, Q) pairs (0, 1), (1, 0) and (1, 1). Check each against the same two products. Set and rst stay at 0 in all three, so the latch holds its bit: next states 1, 0 and 1. And out stays 0 in all three — the closed gate does not care what Q holds. While S = 0, the input line is a spectator.",
    "So cross into the selected regime: S = 1 with I = 0 and Q = 0. Now set $= 1 \\cdot 0 = 0$ but rst $= 1 \\cdot 0' = 1$ — the reset drive fires. The latch drives to 0, so the next state is 0. The output gate opens and passes the present bit: out $= 1 \\cdot 0 = 0$.",
    "Now S = 1 with I = 0 and Q = 1. The same reset drive fires, so the stored 1 is overwritten — the next state falls to 0. But the gate passes the PRESENT bit: out $= 1 \\cdot 1 = 1$. The cell reports the very bit it is in the act of replacing.",
    "Hence the last two rows, S = 1 with I = 1. The set drive fires (set $= 1 \\cdot 1 = 1$). The next state is 1 whether Q was 0 or 1. And out echoes the present Q — 0 in one row, 1 in the other. Check the whole table against the two laws, next $= S' \\cdot Q + S \\cdot I$ and out $= S \\cdot Q$. Every one of the eight rows obeys both.",
  ], answer: "Eight rows, two regimes: with S = 0 the cell holds Q and gates its output to 0; with S = 1 it writes I and passes the present Q — one select line doing both jobs." },
  { kind: 'para', text: "The census's structural lesson deserves its own paragraph: read and write share the ONE select line. The cell has no separate read-select and write-select wires. A single S opens the write gates and the output gate together, in the same visit, whenever the word that owns this cell is chosen. Why would a designer want that? Pause on the wiring economy. In the array the select lines run one per WORD: a single line fans out to every cell of one stored word, and the number of such lines equals the number of words the unit stores. Running two control schemes per word — one line to select a word for reading, another for writing — would double that fan-out on every stored word. Twice the routing. Twice the drivers. And no new behaviour to show for it, because the census shows the two jobs never conflict. A read is only *let the output gate report Q*. A write is only *let the input command the latch*. Both are safe to do at once. Where, then, do the unit-level READ and WRITE controls of the interface census live? At the unit's edge, not the cell's. They decide WHEN bits may move; the address machinery decides WHICH word is selected. The read and write cycles later in this lesson make that division exact. The same shared selection serves both kinds of visit, and only the timing and the direction of the bit lines differ." },
  { kind: 'callout', tone: 'insight', title: 'One select line, two jobs', text: "The cell has no separate read-select and write-select wires — and none are missed. One line S opens the write gates AND the output gate in the same visit. The census shows the two jobs coexisting without conflict: the write path drives the latch while the output gate merely observes the present Q. In five-year-old words: one little key opens both the door and the window of the same playhouse — you never need two keys for one room. Scale the economy. The 4-word flagship runs 4 word-select lines where a two-line scheme would need 8. A real store banks the same saving by its word count. The unit-level READ and WRITE still exist — at the memory's edge, timing the visits — never at the cell." },
  { kind: 'para', text: "One cell stores one bit of one word. Bank them, and the memory unit appears. The figure below shows the bank we carry through the rest of the lesson: a $4 \\times 3$ array — 4 words of 3 bits, twelve binary cells — with the words 101, 011, 110 and 100 already written into addresses 00, 01, 10 and 11. Three structures organise the bank, and each is machinery we have met before. On the left, a 2-line-to-4-line decoder — the same craft as section 5.3's decoders — takes the two address bits from the MAR. It lights exactly one of the four word-select lines. The addressed word's three cells all see S = 1. Every other word's cells see S = 0 and hold in silence. Running through the grid is one pair of bit lines per bit position. A blue input line carries the MBR's word down, column by column, on a write. A green output line gathers the addressed word's bits out on a read. Every cell of a column sees that column's bit lines. Only the selected row acts on them. That one-hot discipline is the whole trick of random access. Any word. Any order. One lit line at a time. It is why the interface census stays so small. The next section follows one visit end to end: the address law, the write walk, and the permuted read-back that proves nothing was lost." },
  { kind: 'figure', caption: "The $4 \\times 3$ flagship array. A 2-line-to-4-line decoder takes the two address bits A1 and A0 from the MAR. It lights exactly one of the four violet word-select lines (x0 for address 00 through x3 for 11); each line serves one row of three binary cells. The three blue bit-input lines carry the write word from the MBR down into their columns. The three green output lines gather the addressed word's bits back to the MBR on a read. Stored words shown: address 00 holds 101, 01 holds 011, 10 holds 110 and 11 holds 100. Plain crossings of word lines and bit lines are no connection; dots mark the cell taps.", svg: dld73ArraySvg() },
]

// ==================== seat 73 — part-dld73-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.3 — PART b (the middle third: 'The memory array',
// 'Read and write cycles', 'The expansion flagship').
// Builders assigned to this part: dld73ReadwriteSvg (the read/write cycle
// timing chart) and dld73ExpansionSvg (the 8-chip 16K×8 floorplan).
// ---------------------------------------------------------------------------

/**
 * The read/write cycle timing chart — the 50 ns cell witness drawn twice.
 * READ: address setup 20 ns, then the 30 ns select + read pulse; the output
 * gate is closed (0) until the select rises, the addressed word is valid
 * during the pulse, and the cell band never moves (non-destructive read).
 * WRITE: data-in stable through setup and pulse; the old word dies at the
 * pulse edge (the red dot) — the destructive write.
 */
export function dld73ReadwriteSvg(): string {
  return `<svg viewBox="0 0 780 550" role="img" aria-label="Timing chart of the two 50 ns memory cycles: 20 ns of address setup followed by a 30 ns pulse. The read cycle returns the addressed word without touching the stored bit; the write cycle replaces the stored word at the pulse edge." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="140" y="44" font-size="13.5" font-weight="600" fill="#1e293b">READ CYCLE — the non-destructive read</text>
  <rect x="140" y="56" width="240" height="176" fill="#2563eb" fill-opacity="0.10"/>
  <rect x="380" y="56" width="360" height="176" fill="#7c3aed" fill-opacity="0.10"/>
  <text x="260" y="72" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">address setup — 20 ns</text>
  <text x="560" y="72" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">select + read pulse — 30 ns</text>
  <path d="M118 112 H140 V92 H756" fill="none" stroke="#1e293b" stroke-width="2"/>
  <text x="132" y="106" text-anchor="end" font-size="12" fill="#1e293b">Address</text>
  <path d="M118 162 H380 V142 H740 V162 H756" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="132" y="154" text-anchor="end" font-size="12" fill="#1e293b">Select S</text>
  <circle cx="380" cy="142" r="3" fill="#2563eb"/>
  <path d="M118 192 H380" fill="none" stroke="#1e293b" stroke-width="2"/>
  <path d="M740 192 H756" fill="none" stroke="#1e293b" stroke-width="2"/>
  <rect x="380" y="172" width="360" height="20" fill="#059669" fill-opacity="0.18" stroke="#059669" stroke-opacity="0.45" stroke-width="1"/>
  <text x="560" y="186" text-anchor="middle" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">the addressed word — valid</text>
  <text x="259" y="185" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">0 — gate closed</text>
  <text x="132" y="184" text-anchor="end" font-size="12" fill="#1e293b">Data out</text>
  <rect x="140" y="210" width="616" height="20" fill="#059669" fill-opacity="0.10"/>
  <text x="448" y="224" text-anchor="middle" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">the stored word — the latch keeps its bit</text>
  <text x="132" y="224" text-anchor="end" font-size="12" fill="#1e293b">Cell Q</text>
  <path d="M118 246 H756" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M140 246 V252 M380 246 V252 M740 246 V252" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <text x="140" y="266" text-anchor="middle" font-size="12" fill="#64748b">0 ns</text>
  <text x="380" y="266" text-anchor="middle" font-size="12" fill="#64748b">20 ns</text>
  <text x="740" y="266" text-anchor="middle" font-size="12" fill="#64748b">50 ns</text>
  <text x="140" y="306" font-size="13.5" font-weight="600" fill="#1e293b">WRITE CYCLE — the destructive write</text>
  <rect x="140" y="318" width="240" height="176" fill="#2563eb" fill-opacity="0.10"/>
  <rect x="380" y="318" width="360" height="176" fill="#7c3aed" fill-opacity="0.10"/>
  <text x="260" y="334" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">address setup — 20 ns</text>
  <text x="560" y="334" text-anchor="middle" font-size="12" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">select + write pulse — 30 ns</text>
  <path d="M118 376 H140 V356 H756" fill="none" stroke="#1e293b" stroke-width="2"/>
  <text x="132" y="370" text-anchor="end" font-size="12" fill="#1e293b">Address</text>
  <path d="M118 426 H380 V406 H740 V426 H756" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="132" y="418" text-anchor="end" font-size="12" fill="#1e293b">Select S</text>
  <circle cx="380" cy="406" r="3" fill="#2563eb"/>
  <rect x="140" y="436" width="600" height="20" fill="#d97706" fill-opacity="0.15" stroke="#d97706" stroke-opacity="0.45" stroke-width="1"/>
  <text x="440" y="450" text-anchor="middle" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">the new word — stable through setup and pulse</text>
  <text x="132" y="450" text-anchor="end" font-size="12" fill="#1e293b">Data in</text>
  <rect x="140" y="466" width="240" height="20" fill="#dc2626" fill-opacity="0.12" stroke="#dc2626" stroke-opacity="0.45" stroke-width="1"/>
  <rect x="380" y="466" width="376" height="20" fill="#059669" fill-opacity="0.18" stroke="#059669" stroke-opacity="0.45" stroke-width="1"/>
  <text x="260" y="480" text-anchor="middle" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">old word</text>
  <text x="568" y="480" text-anchor="middle" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">the new word — old destroyed</text>
  <text x="132" y="480" text-anchor="end" font-size="12" fill="#1e293b">Cell Q</text>
  <circle cx="380" cy="476" r="3.5" fill="#dc2626"/>
  <path d="M118 506 H756" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M140 506 V512 M380 506 V512 M740 506 V512" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  <text x="140" y="526" text-anchor="middle" font-size="12" fill="#64748b">0 ns</text>
  <text x="380" y="526" text-anchor="middle" font-size="12" fill="#64748b">20 ns</text>
  <text x="740" y="526" text-anchor="middle" font-size="12" fill="#64748b">50 ns</text>
</svg>`
}

/**
 * The expansion ladder — the 8-chip 16K×8 floorplan. Four banks (rows) of two
 * 4K×4 chips; the 2-to-4 decoder on the high pair A13 A12 drives the chip
 * selects CS0–CS3; the 12 chip-internal bits A11…A0 run common to all eight
 * chips; each bank pairs its two chips into one 8-bit data path.
 */
export function dld73ExpansionSvg(): string {
  const railX = 716
  let banks = ''
  for (let i = 0; i < 4; i++) {
    const y0 = 118 + i * 88
    const mid = y0 + 35
    banks += `
  <rect x="180" y="${y0}" width="510" height="70" fill="none" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
  <text x="184" y="${y0 - 6}" font-size="11" fill="#64748b">bank ${i} — CS${i}</text>
  <rect x="192" y="${y0 + 15}" width="234" height="40" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1"/>
  <rect x="444" y="${y0 + 15}" width="234" height="40" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1"/>
  <text x="309" y="${y0 + 31}" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">4K×4</text>
  <text x="309" y="${y0 + 47}" text-anchor="middle" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">data D7–D4</text>
  <text x="561" y="${y0 + 31}" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">4K×4</text>
  <text x="561" y="${y0 + 47}" text-anchor="middle" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">data D3–D0</text>
  <path d="M160 ${mid} H172" fill="none" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="170,${mid - 4} 170,${mid + 4} 180,${mid}" fill="#7c3aed"/>
  <text x="150" y="${mid + 16}" text-anchor="end" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">CS${i}</text>
  <path d="M${railX} ${mid} H699" fill="none" stroke="#2563eb" stroke-width="1.5"/>
  <polygon points="698,${mid - 4} 698,${mid + 4} 690,${mid}" fill="#2563eb"/>
  <circle cx="${railX}" cy="${mid}" r="2.5" fill="#2563eb"/>`
  }
  return `<svg viewBox="0 0 780 500" role="img" aria-label="Floorplan of the 16K by 8 memory built from eight 4K by 4 chips: a 2-to-4 decoder on the two high address bits drives four chip selects, one per bank of two chips, while the twelve low address bits run common to all chips." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="390" y="22" text-anchor="middle" font-size="13.5" font-weight="600" fill="#1e293b">The 16K×8 floorplan — eight 4K×4 chips under the 14 = 12 + 2 address split</text>
  <rect x="190" y="38" width="130" height="32" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed" stroke-width="1"/>
  <rect x="320" y="38" width="380" height="32" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1"/>
  <text x="255" y="58" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">A13 A12</text>
  <text x="510" y="58" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">A11 … A0</text>
  <text x="262" y="92" font-size="12" fill="#7c3aed">row select</text>
  <text x="505" y="90" text-anchor="middle" font-size="12" fill="#2563eb">chip-internal — common to all 8 chips</text>
  <path d="M255 70 V96 H100 V124" fill="none" stroke="#7c3aed" stroke-width="1.5"/>
  <polygon points="95,122 105,122 100,130" fill="#7c3aed"/>
  <path d="M680 70 V84 H716" fill="none" stroke="#2563eb" stroke-width="1.5"/>
  <path d="M716 84 V417" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="772" y="270" text-anchor="end" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">A11 … A0</text>
  <rect x="40" y="130" width="120" height="308" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="100" y="300" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">2-to-4</text>
  <text x="100" y="318" text-anchor="middle" font-size="12.5" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">decoder</text>${banks}
  <text x="390" y="470" text-anchor="middle" font-size="12" fill="#1e293b">each bank pairs two 4K×4 chips into one 8-bit data path — D7–D4 + D3–D0</text>
  <text x="390" y="488" text-anchor="middle" font-size="12" fill="#059669">both ledgers agree: 8 × (4,096 × 4) = 16,384 × 8 = 131,072 bits</text>
</svg>`
}

// ---------------------------------------------------------------------------
// Blocks — the middle third of seat 7.3.
// ---------------------------------------------------------------------------

export const blocks73b: Block[] = [
  { kind: 'heading', text: 'The memory array: the word-count law' },

  { kind: 'para', text: 'A single binary cell — the latch-and-select machine of the previous section — stores exactly one bit. No machine wants exactly one bit. The **memory array** is the answer to that mismatch, and it stacks three ideas. First, cells are grouped into words: $n$ cells sharing one select line, so that one selection moves $n$ bits at once. The word is the unit of transfer, exactly as the interface census at the start of this lesson fixed it. Second, the words are stacked into rows, $2^k$ of them, each row wired to one output of a decoder. Third, the $k$ address bits held in the memory address register are decoded into exactly one raised word-select line. The address names a row, and the row opens its cells. Seen from above, the array is a grid: word-select lines running in one direction, bit lines crossing them in the other, and one binary cell at every crossing.' },

  { kind: 'para', text: 'The first law of the array is the **address law**: $k$ address bits select $2^k$ words. The law is exact and unforgiving — ten address bits give $2^{10} = 1{,}024$ words, and never one word more. It is the reason memory sizes march in powers of two. The census below is worth learning by heart, because both the expansion flagship later in this lesson and the examination room trade on it constantly. Notice the rhythm of the columns. Multiplying the word count by four adds exactly two address bits, since $2^{k+2} = 4 \\cdot 2^k$. That is why the pinned quartet 10, 12, 14, 16 walks 1K, 4K, 16K, 64K in even steps. One more honesty: a memory whose word count is not a power of two must still buy the whole power of two above it. The spare addresses sit unused, or they demand extra decoding.' },

  { kind: 'table', caption: 'The address law census: $k$ address bits select $2^k$ words',
    head: ['Address bits $k$', 'Words $2^k$', 'The common name'],
    rows: [
      ['10', '1,024', 'the 1K memory'],
      ['12', '4,096', 'the 4K memory'],
      ['14', '16,384', 'the 16K memory'],
      ['16', '65,536', 'the 64K memory'],
    ] },

  { kind: 'formula', name: 'The memory address law', latex: '2^k \\;\\text{words from}\\; k\\;\\text{address bits}', note: 'The census quartet: 10 bits give 1,024 words (1K), 12 give 4,096 (4K), 14 give 16,384 (16K), 16 give 65,536 (64K).' },

  { kind: 'para', text: 'The second law prices the decoding. A $k$-to-$2^k$ decoder is $2^k$ AND gates of $k$ inputs each, so it costs $2^k \\cdot k$ gate-input literals — the same literal accounting we ran on the decoders of ch.5. A 2-to-4 decoder costs 8 literals. A 3-to-8 costs 24. A 4-to-16 costs 64. Each word therefore costs $k$ literals of decoding, and $k$ creeps upward as the array grows. Doubling the word count more than doubles the decoding bill. That is the quiet trade inside every large memory. The cells are cheap, regular and repeat row after row. The decoder is the one block whose cost grows faster than the storage it serves. Our flagship keeps the bill small enough to see in full: one 2-to-4 decoder, 8 literals, feeding four word-select lines.' },

  { kind: 'para', text: 'Here is the whole machine of this lesson, compressed into one small flagship: a 4×3 RAM, four words of three bits each. Two address bits enter an internal 2-to-4 decoder — 8 literals, by the law just stated — and four word-select lines leave it, one per word. Three bit-line pairs cross all four select lines, one pair per bit position of the word. At each of the $4 \\times 3 = 12$ crossings sits one binary cell from the previous section. Can you guess how a visit goes? To write a word: present the address in the memory address register, present the three input bits on the bit lines, and pulse. The decoder raises exactly one select, and only that row of cells opens its gates. To read: present the address and open the read gates instead. The walk below writes four words and then proves — by reading them back in a deliberately scrambled order — that not one bit was lost.' },

  { kind: 'example', title: 'Illustration 1. The 4×3 write-then-read walk, address by address',
    steps: [
      'Take the fresh array: four words at addresses 00, 01, 10 and 11, each three cells wide. Twelve cells, one 2-to-4 decoder, four word-select lines, three bit-line pairs, every cell cleared.',
      'So write the first word: hold the MAR at 00, present the input word 101 on the three bit lines, and pulse. The decoder raises word-select 0. The three cells of address 00 latch 1, 0, 1.',
      'Now repeat for the rest: address 01 receives 011, address 10 receives 110, and address 11 receives 100. Each write pulse touches exactly one row. The other three rows sit at $S = 0$ and hold, by the cell census.',
      'Check the store by reading in a permuted order — 11 first, then 01, then 00, then 10. The array returns 100, then 011, then 101, then 110. Every address still holds exactly what was written into it.',
      'Hence the moral: the read order is arbitrary and nothing is lost. A shift register — the 7.1 machines — is sequence-addressed, and reading is wired to a direction. An array is place-addressed. Any address may be visited in any order, any number of times.',
    ],
    answer: 'Addresses 00, 01, 10, 11 hold 101, 011, 110, 100; the permuted read-back order 11, 01, 00, 10 returns 100, 011, 101, 110.' },

  { kind: 'heading', text: 'Read and write cycles' },

  { kind: 'para', text: 'An array knows where. A cycle says when. A memory access is not an instant. It is a small scheduled event, and the schedule has one iron rule: the address must be stable before the pulse. Why so careful? The decoder is real gates with real delays — the settling honesty we have carried since ch.5. If the pulse arrives while the decoder is still deciding, the cycle can act on a half-selected array, or on the wrong row outright. Our pinned cell witness prices the discipline: a 50 ns memory cycle divides as 20 ns of address setup followed by a 30 ns pulse. During the 20 ns, the address register holds still and the $k$ decoder gates settle onto one raised select line. During the 30 ns pulse, the selected cell does its work — and nothing else in the array moves. The figure below draws the same 50 ns twice, once for each kind of cycle.' },

  { kind: 'para', text: 'Walk the read cycle trace by trace. The new address is applied at $t = 0$ and held. The select rises only after the setup has done its work. And the output behaves exactly as the 8-row cell census promised. While $S = 0$, the output gate is closed and the data line reads 0 — the flat stretch in the trace. From the moment the select rises, the gate passes $Q$, and the addressed word is valid on the output for the rest of the cycle. Then comes the quiet miracle of the static cell: nothing happened to the bit. The read revealed the stored word the way light reveals a printed page. The ink is still on the paper afterward. The latch keeps its bit through any number of read cycles. That is precisely what **non-destructive** means. And it is why the 4×3 walk could visit its four words in an arbitrary order without wearing any of them out.' },

  { kind: 'para', text: 'The write cycle changes the gate and reverses the consequence. Again the address is set up and the select rises, but now the write gate is the one that opens, and the input word is driven into the selected cells. The input word must have been stable on the bit lines through the whole setup — exactly as the data-in trace shows. The census row says it plainly: $S = 1$ writes $I$ into the latch. The consequence is the opposite of the read. The write is destructive. The old word is not saved, not parked, not copied anywhere. The pulse simply overwrites it, and what was stored there before is gone for good. A machine that still needs the old value must read first and write second. Or it must park the old word in a spare register — the parallel-load move of 7.1 — before overwriting it.' },

  { kind: 'figure', caption: 'The 50 ns memory cycle drawn twice — 20 ns of address setup while the decoder settles onto one select line, then the 30 ns pulse. Read cycle: the output gate is closed (0) until the select rises. Then the addressed word is valid, and the cell band never moves — a non-destructive read. Write cycle: the data-in word must be stable through setup and pulse, and the old word dies at the pulse edge (the red dot) — a destructive write.', svg: dld73ReadwriteSvg() },

  { kind: 'callout', tone: 'insight', title: 'The static-cell discipline: no refresh at this level', text: 'The cell of this chapter is an SR latch — the 6.1 machine. A latch holds its bit for as long as power is applied. Nothing leaks. Nothing decays. So nothing needs a refresh cycle. That is the **static-cell discipline**, and it lets the logic designer treat memory as a box that keeps its words unattended. In five-year-old words: a chalkboard keeps its drawing all day — nobody has to trace over it — as long as nobody rubs it out. The dynamic cell — one transistor guarding a tiny capacitor — is leaner per bit but leaks its charge. A DRAM system must periodically read and rewrite every row just to keep it alive. That refresh machinery is a system-level concern, not a logic-level one. In this chapter the cell is static, the read is non-destructive, and the 50 ns cycle above is the entire story of keeping a word.' },

  { kind: 'para', text: 'It is worth naming which register does what during these 50 ns, because the cycle is where the interface census earns its keep. The memory address register drives the address lines for the entire cycle. That is what setup means: the address register is not touched until the cycle closes. The memory buffer register plays the opposite role on the two cycles. On a read, the addressed word lands in the buffer when the output gate opens. On a write, the buffer is where the outgoing word waits while the setup runs. The read/write control line decides which gate the pulse will open. Nothing else in the interface moves. One address, one data word, one control bit, one pulse — the smallest complete transaction a machine can make, and the one every later chapter quietly assumes.' },

  { kind: 'heading', text: 'The expansion flagship: 16K×8 from 4K×4' },

  { kind: 'para', text: 'Memories are bought, not wished: a catalog sells 4K×4 chips, and the task asks for a 16K×8 memory — four times the words and twice the width. The gap falls into two independent directions, and learning to see them separately is the entire skill. The word size — the bit direction — is widened by **pairing**. Two chips share one address and one select and sit side by side on the data path. One serves the high data bits D7–D4 and the other the low bits D3–D0, each contributing its 4 bits to every accessed word. The word count — the address direction — is deepened by **banking**. Several groups of chips each hold one slice of the address space, and the high address bits choose which group answers. The two directions compose freely. That is why the same examination problem returns year after year wearing different numbers.' },

  { kind: 'para', text: 'Now the arithmetic, straight down the two directions. Along the word-count direction: $16{,}384$ target words over $4{,}096$ words per chip gives 4 banks. Along the bit direction: 8 target bits over 4 bits per chip gives 2 chips per bank. The chip count is the product, $4 \\times 2 = 8$ chips. The address must then be split, and the census already dictates how. A 16K memory needs $k = 14$ address bits. Each 4K chip consumes 12 of them internally. So $14 - 12 = 2$ bits — the high pair $A_{13}A_{12}$ — are left over. Two leftover bits are exactly what a 2-to-4 decoder wants. Its four outputs become the four chip selects CS0 through CS3, one per bank, while the 12 chip-internal bits $A_{11} \\ldots A_0$ run common to all eight chips. An address whose high pair reads $A_{13}A_{12} = 10$ therefore says: bank 2 answers, and every other bank holds its silence.' },

  { kind: 'formula', name: 'The expansion chip law', latex: '\\text{chips} = \\dfrac{\\text{target words}}{\\text{chip words}} \\times \\dfrac{\\text{target bits}}{\\text{chip bits}}', note: 'The pinned instance: 16K×8 from 4K×4 gives 4 × 2 = 8 chips, under the 14 = 12 + 2 address split.' },

  { kind: 'example', title: 'Illustration 2. The 16K×8 expansion computed on both ledgers',
    steps: [
      'Take the target from the census: a 16K×8 memory means $2^{14} = 16{,}384$ words of 8 bits. So the machine carries 14 address bits.',
      'So count the chips along both directions. Word count: $16{,}384 / 4{,}096 = 4$ banks. Word size: $8 / 4 = 2$ chips per bank. The product: $4 \\times 2 = 8$ chips of 4K×4.',
      'Now split the address: each chip needs 12 bits internally, and $14 - 12 = 2$. So the high pair $A_{13}A_{12}$ drives a 2-to-4 decoder whose outputs are the chip selects CS0–CS3.',
      'Check the demand side of the bit ledger: $16{,}384 \\times 8 = 131{,}072$ bits wanted.',
      'Check the supply side: $8 \\times (4{,}096 \\times 4) = 8 \\times 16{,}384 = 131{,}072$ bits supplied. Hence both ledgers agree to the bit, and the expansion is exact.',
    ],
    answer: 'Eight 4K×4 chips under a 14 = 12 + 2 address split deliver 16,384 × 8 = 131,072 bits — the same total on both ledgers.' },

  { kind: 'table', caption: 'The expansion ledger — the demand and the supply agree',
    head: ['Ledger', 'The arithmetic', 'Bits'],
    rows: [
      ['the demand — the memory wanted', '16,384 × 8', '131,072'],
      ['the supply — the chips used', '8 × (4,096 × 4)', '131,072'],
    ] },

  { kind: 'figure', caption: 'The 16K×8 floorplan: eight 4K×4 chips as four banks of two. The 14-bit address splits as 12 chip-internal bits (the common bus feeding every chip) plus the high pair A13 A12. The 2-to-4 decoder turns that pair into the chip selects CS0–CS3. Each bank pairs its two chips into one 8-bit data path — D7–D4 and D3–D0 — and both bit ledgers total 131,072.', svg: dld73ExpansionSvg() },

  { kind: 'callout', tone: 'exam', title: 'The expansion arithmetic is a repeat mark', text: 'The GATE Digital Logic section returns to memory expansion with fresh numbers and the identical skeleton. The pattern comes in three lines. Chips = (target words ÷ chip words) × (target bits ÷ chip bits). The address split = total address bits − chip-internal bits, with the leftover high bits driving the bank decoder. Then close by checking the bit ledger on both sides — wanted bits must equal supplied bits. Our pinned instance: 8 chips, the split $14 = 12 + 2$, and 131,072 bits on both ledgers. Learn the skeleton once, and every dressing of it falls.' },

  { kind: 'para', text: 'The honest cost of the expansion is not in the chip count — eight is eight — but in the wiring the count hides. The first cost is the extra decoder: the 2-to-4 gate on the high pair, 8 literals by the law of this section, plus four select lines that a one-chip memory would never have needed. The second cost is the common-data-path discipline. The data pins of every bank tie to the same 8-bit path, so at most one bank may drive it at a time. The select itself enforces the discipline, because the $S = 0$ row of the cell census closes the output gate of every unselected chip. In real parts this silence is the work of **tri-state output buffers** — a third output state that is neither 0 nor 1 but mute. Two chips driving one line at once is the classic failure of careless expansion. The third cost is fan-out: one address register now drives twelve address pins on each of eight chips, and the loads add up. None of this changes the arithmetic. All of it changes the carefulness.' },

  { kind: 'para', text: 'What the expansion flagship finally shows is that the memory unit scales without changing its nature. The banked 16K×8 machine still presents the same face the interface census drew at the top of this lesson: an address in the register, a word across the buffer, a read/write control, and a disciplined pulse. Deepen the address, and the register grows a bit. Widen the word, and the data path grows a lane. The transaction itself never changes. That stable shape is why everything downstream — the register-transfer language of 7.4, the caches and hierarchies of computer organization — is free to treat memory as one honest box. Give it an address. Wait the right number of nanoseconds. One word moves.' },
]

// ==================== seat 73 — part-dld73-c.ts ====================

// ---------------------------------------------------------------------------
// Seat 7.3 — part C (sections 6-7 + quiz + exercises): the core memory
// honesty — the 4 × 4 ferrite plane and the coincident-current law — and the
// close of the memory unit: one interface, every later level. CS RUN 30.
// ---------------------------------------------------------------------------

// The 4 × 4 core plane: sixteen ferrite cores (rings) strung on 4 X-lines and
// 4 Y-lines, the sense line — the third wire — threading the plane on the
// diagonal. The driven pair X1 / Y2 carries I/2 each (blue, with current
// arrows); the crossed core alone sees I = I/2 + I/2 and flips (red ring),
// while the six half-selected cores (amber) feel I/2 alone and hold.
export function dld73CorePlaneSvg(): string {
  const ink = '#1e293b', muted = '#64748b', acc = '#2563eb', ac2 = '#7c3aed',
    war = '#d97706', dgr = '#dc2626', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const txt = (x: number, y: number, s: string, size: number, c: string, anchor = 'start', weight = '400') =>
    `<text x="${f(x)}" y="${f(y)}" ${font} font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${anchor}" ${halo}>${s}</text>`
  const line = (x1: number, y1: number, x2: number, y2: number, c: string, w: number, dash?: string) =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}></line>`
  const ring = (x: number, y: number, r: number, fill: string, fo: number, stroke: string, sw: number) =>
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" fill-opacity="${fo}" stroke="${stroke}" stroke-width="${sw}"></circle>`

  const xs = [180, 280, 380, 480]  // the 4 Y-lines run vertically at these x
  const ys = [140, 200, 260, 320]  // the 4 X-lines run horizontally at these y
  const CX = 1, CY = 2             // the driven pair: X1 (row) and Y2 (column)

  let s = ''
  s += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 416" role="img" aria-label="A four by four magnetic core plane: sixteen ferrite cores drawn as rings, strung on four horizontal X-lines and four vertical Y-lines, with a dashed diagonal sense line threading the plane. The address 0110 selects X1 and Y2; both driven lines carry I over 2 each, shown with current arrows. The crossed core where X1 and Y2 meet sees I equals I over 2 plus I over 2 and flips, drawn with a red ring; the six half-selected cores on the driven lines are amber and never flip; the remaining nine cores are untouched. A legend at the right gives the census: 1 crossed, 6 half-selected, 9 untouched, totalling 16 cores." ${font}>`
  s += txt(390, 34, 'a 4 × 4 core plane — sixteen cores on 4 X-lines + 4 Y-lines', 13, ink, 'middle', '600')
  s += txt(390, 52, 'the address 0110 drives X1 and Y2 — each driven line carries I/2', 10.5, muted, 'middle')
  // ---- the Y-line labels, then the vertical lines ----
  for (let i = 0; i < 4; i++)
    s += txt(xs[i], 98, 'Y' + i, 11, i === CY ? acc : muted, 'middle', i === CY ? '700' : '600')
  for (let i = 0; i < 4; i++)
    s += line(xs[i], 108, xs[i], 344, i === CY ? acc : grid, i === CY ? 2.0 : 1.2)
  // ---- the X-line labels, then the horizontal lines ----
  for (let i = 0; i < 4; i++)
    s += txt(146, ys[i] + 4, 'X' + i, 11, i === CX ? acc : muted, 'end', i === CX ? '700' : '600')
  for (let i = 0; i < 4; i++)
    s += line(156, ys[i], 508, ys[i], i === CX ? acc : grid, i === CX ? 2.0 : 1.2)
  // ---- the sense line: the third wire, dashed, on the diagonal ----
  s += line(150, 336, 512, 124, ac2, 1.4, '5 4')
  s += txt(146, 354, 'sense — the third wire, threading the plane', 10.5, ac2, 'start', '600')
  // ---- the sixteen cores ----
  for (const x of xs) for (const y of ys) {
    if (x === xs[CY] && y === ys[CX]) {
      s += ring(x, y, 8, dgr, 0.18, dgr, 2.4)                       // the crossed core
    } else if (x === xs[CY] || y === ys[CX]) {
      s += ring(x, y, 6.5, war, 0.16, ink, 1.6)                      // half-selected
    } else {
      s += ring(x, y, 6.5, acc, 0.05, muted, 1.2)                    // untouched
    }
  }
  // ---- the current arrows on the driven pair ----
  s += `<polygon points="242,200 232,196.5 232,203.5" fill="${acc}"></polygon>`
  s += txt(232, 190, 'I/2', 10.5, acc, 'middle', '700')
  s += `<polygon points="380,176 376.5,166 383.5,166" fill="${acc}"></polygon>`
  s += txt(367, 168, 'I/2', 10.5, acc, 'end', '700')
  // ---- the crossed-core annotation, inside the plane ----
  s += line(416, 222, 398, 211, dgr, 1.1)
  s += txt(434, 232, 'I = I/2 + I/2', 11.5, dgr, 'middle', '700')
  // ---- the census legend at the right ----
  s += ring(534, 116, 6, dgr, 0.18, dgr, 2.2)
  s += txt(548, 120, 'crossed core — 1 of the 16', 11, ink, 'start', '600')
  s += txt(548, 135, 'sees I = I/2 + I/2 — flips', 11, dgr, 'start', '600')
  s += ring(534, 186, 6, war, 0.16, ink, 1.6)
  s += txt(548, 190, 'half-selected — 6 of the 16', 11, ink, 'start', '600')
  s += txt(548, 205, 'see I/2 alone — never flip', 11, war, 'start', '600')
  s += ring(534, 256, 6, acc, 0.05, muted, 1.2)
  s += txt(548, 260, 'untouched — 9 of the 16', 11, ink, 'start', '600')
  s += txt(548, 275, 'feel no current — hold', 11, muted, 'start', '600')
  // ---- the honesty strip ----
  s += txt(390, 380, 'the three-wire census: X and Y drive the selection — the sense line listens for the flip', 11, ink, 'middle', '600')
  s += txt(390, 400, 'the read is destructive: the flip that answers also erases — so a rewrite cycle follows', 10.5, muted, 'middle')
  return s + '</svg>'
}

// The hierarchy strip: the interface cores taught on the left — MAR in
// (holding 0110), MBR across (holding 101), Read/Write′ commanding — and the
// later levels on the right, every one answering the same three-line
// handshake: registers, cache (the static cell), DRAM (the destructive read
// rewritten each pass — the core's ghost), the backing store of virtual
// memory.
export function dld73HierarchySvg(): string {
  const ink = '#1e293b', muted = '#64748b', acc = '#2563eb', ac2 = '#7c3aed',
    suc = '#059669', war = '#d97706', grid = '#94a3b8'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const txt = (x: number, y: number, s: string, size: number, c: string, anchor = 'start', weight = '400') =>
    `<text x="${f(x)}" y="${f(y)}" ${font} font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${anchor}" ${halo}>${s}</text>`
  const line = (x1: number, y1: number, x2: number, y2: number, c: string, w: number, dash?: string) =>
    `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}></line>`

  let s = ''
  s += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 452" role="img" aria-label="The memory hierarchy as one interface at every level. On the left, the interface cores taught: the MAR holding the address 0110, the MBR holding the data word 101, and the Read Write-prime control; arrows labelled address, data and control run from these registers to a vertical spine serving every level. On the right, four stacked levels: registers, the 7.1 banks, fastest and fewest; cache, SRAM, the static cell with its non-destructive read; main memory, DRAM, whose destructive read is rewritten each pass; and the backing store of virtual memory, vast and slow. Every level carries the same small chip: address, data, control." ${font}>`
  s += txt(390, 32, 'the memory hierarchy — one interface at every level', 13, ink, 'middle', '600')
  // ---- the left panel: the census of section 1 ----
  s += `<rect x="48" y="64" width="214" height="232" rx="10" fill="${ac2}" fill-opacity="0.06" stroke="${ink}" stroke-width="1.4"></rect>`
  s += txt(155, 86, 'the interface cores taught', 12.5, ink, 'middle', '600')
  s += `<rect x="64" y="100" width="182" height="40" rx="6" fill="${acc}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.3"></rect>`
  s += txt(78, 124, 'MAR', 12, ink, 'start', '600')
  const marBits = ['0', '1', '1', '0']
  for (let i = 0; i < 4; i++) {
    s += `<rect x="${f(118 + i * 17)}" y="109" width="17" height="22" fill="${acc}" fill-opacity="0.10" stroke="${ink}" stroke-width="1"></rect>`
    s += txt(126.5 + i * 17, 124, marBits[i], 11.5, ink, 'middle', '600')
  }
  s += `<rect x="64" y="152" width="182" height="40" rx="6" fill="${acc}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.3"></rect>`
  s += txt(78, 176, 'MBR', 12, ink, 'start', '600')
  const mbrBits = ['1', '0', '1']
  for (let i = 0; i < 3; i++) {
    s += `<rect x="${f(118 + i * 17)}" y="161" width="17" height="22" fill="${acc}" fill-opacity="0.10" stroke="${ink}" stroke-width="1"></rect>`
    s += txt(126.5 + i * 17, 176, mbrBits[i], 11.5, ink, 'middle', '600')
  }
  s += `<rect x="64" y="204" width="182" height="40" rx="6" fill="${acc}" fill-opacity="0.08" stroke="${ink}" stroke-width="1.3"></rect>`
  s += txt(155, 229, 'Read / Write′', 12, ink, 'middle', '600')
  s += txt(155, 268, 'the two-register census of section 1', 10.5, muted, 'middle')
  // ---- the three interface arrows into the spine ----
  s += line(266, 120, 292, 120, acc, 1.6)
  s += `<polygon points="296,120 288,116.5 288,123.5" fill="${acc}"></polygon>`
  s += txt(268, 112, 'address', 9.5, acc, 'middle', '600')
  s += line(266, 172, 292, 172, acc, 1.6)
  s += `<polygon points="296,172 288,168.5 288,175.5" fill="${acc}"></polygon>`
  s += `<polygon points="262,172 270,168.5 270,175.5" fill="${acc}"></polygon>`
  s += txt(268, 164, 'data', 9.5, acc, 'middle', '600')
  s += line(266, 224, 292, 224, acc, 1.6)
  s += `<polygon points="296,224 288,220.5 288,227.5" fill="${acc}"></polygon>`
  s += txt(268, 216, 'control', 9.5, acc, 'middle', '600')
  // ---- the spine serving every level ----
  s += line(300, 82, 300, 358, ink, 1.8)
  s += `<polygon points="300,72 295,82 305,82" fill="${ink}"></polygon>`
  s += `<polygon points="300,368 295,358 305,358" fill="${ink}"></polygon>`
  // ---- the four levels ----
  const bands: { y: number; fill: string; fo: number; title: string; note: string }[] = [
    { y: 56, fill: acc, fo: 0.08, title: 'Registers — the 7.1 banks', note: 'fastest and fewest — the working words' },
    { y: 144, fill: suc, fo: 0.10, title: 'Cache — SRAM', note: 'the static cell — non-destructive read' },
    { y: 232, fill: war, fo: 0.10, title: 'Main memory — DRAM', note: 'destructive read, rewritten each pass' },
    { y: 320, fill: ac2, fo: 0.08, title: 'Backing store — virtual memory', note: 'vast and slow — pages of words (COA)' },
  ]
  for (const b of bands) {
    s += `<rect x="322" y="${f(b.y)}" width="420" height="64" rx="8" fill="${b.fill}" fill-opacity="${b.fo}" stroke="${ink}" stroke-width="1.2"></rect>`
    s += txt(338, b.y + 26, b.title, 12.5, ink, 'start', '600')
    s += txt(338, b.y + 46, b.note, 10.5, muted, 'start')
    s += `<rect x="592" y="${f(b.y + 20)}" width="142" height="24" rx="12" fill="${ink}" fill-opacity="0.05" stroke="${muted}" stroke-width="1.2"></rect>`
    s += txt(663, b.y + 36, 'address · data · control', 10, muted, 'middle')
    const mid = b.y + 32
    s += line(302, mid, 314, mid, ink, 1.6)
    s += `<polygon points="${f(318)},${f(mid)} 310,${f(mid - 3.5)} 310,${f(mid + 3.5)}" fill="${ink}"></polygon>`
  }
  // ---- the honesty strip ----
  s += line(48, 402, 742, 402, grid, 1.0, '2 3')
  s += txt(390, 422, 'every level answers the same census — MAR in, MBR across, Read/Write′ commanding', 11, ink, 'middle', '600')
  s += txt(390, 440, 'the cache is this lesson’s static cell; DRAM’s sense-and-rewrite is the core’s ghost — COA builds the rest', 10.5, muted, 'middle')
  return s + '</svg>'
}

export const blocks73c: Block[] = [
  // ======================================================================
  // SECTION 6 — the core memory honesty (historical seat)
  // ======================================================================
  { kind: 'heading', text: 'The core memory honesty — ferrite doughnuts and the coincident current' },
  { kind: 'para', text: "Every machine before the mid-1960s kept its bits in something you could hold between two fingers: the **magnetic core**. It is a little doughnut of pressed ferrite, threaded by hand with wire. In five-year-old words: each bead on the necklace remembers one thing all by itself — yes or no — and never lets go until you ask it to. Its storage law is honest almost to the point of comedy: one core, one bit. No sharing. No cleverness. A **core plane** is a square of them. The pinned plane is 4 × 4 — sixteen cores strung on 4 X-lines and 4 Y-lines — and a real machine stacked such planes by the thousand to hold its words. When an old programmer says core dump, that is the fossil: the word for the little doughnut became the word for the memory itself. Section 2's semiconductor cell would one day eat this whole technology. First, though, the cores have two laws to teach — selection by coincidence, and the destructive read. Both of them outlive the ferrite." },
  { kind: 'para', text: "The selection problem is the one 5.3's decoder solves with gates — pick one of many — and the cores solve it with physics instead. Giving every core its own select wire would be wiring madness on a sixteen-core plane, and bankruptcy on a 16,384-word machine. So the plane shares its wires. To select a core you drive exactly one X-line and exactly one Y-line. Each carries only half the flip current, $I/2$. Every core on the driven X-line feels $I/2$. Every core on the driven Y-line feels $I/2$. And the ferrite is chosen so that a **half-select** never flips a core — the disturbance stays below threshold. But at the crossing the two halves add. The crossed core alone sees $I = I/2 + I/2$, the full current, and it flips. The trick has a name: **coincident-current selection** — selection by coincidence, not by decoding. And the address law still holds: two bits pick the X-line, two pick the Y-line, four address bits select one core among $2^4 = 16$." },
  { kind: 'callout', tone: 'theorem', title: 'The coincident-current law', text: "Drive one X-line at $I/2$ and one Y-line at $I/2$: only the crossed core sees the sum $I = I/2 + I/2$ and flips. The six other cores on the driven lines see a half-select and hold. In five-year-old words: two roads each send a gentle nudge, and only the house where both nudges meet gets a knock strong enough to change its sign — every other house on either road feels a gentle nudge and keeps its sign. It is 5.3's decoder census transposed into metal: selecting one of sixteen by gates costs the 4-to-16 decoder's 64 gate-input literals, while the plane pays 8 drive lines — two lines per row and column instead of a literal per output. Same $2^k$ law, four address bits, sixteen places — run on magnetism." },
  { kind: 'table', caption: 'The current census of a 4 × 4 plane with X1 and Y2 driven at I/2 each',
    head: ['Cores', 'Current seen', 'Verdict'],
    rows: [
      ['the crossed core — 1 of the 16', '$I = I/2 + I/2$ — the full flip current', 'flips: the selection'],
      ['the half-selected — 6 of the 16 (3 on X1, 3 on Y2)', '$I/2$ alone — below threshold', 'never flips'],
      ['the untouched — 9 of the 16', 'no current at all', 'holds'],
    ] },
  { kind: 'para', text: "The plane therefore carries three kinds of wire — the census the era named the **three-wire plane**. The X drive lines and the Y drive lines do the selecting. The **sense line** is a third wire threaded through the cores to listen. Writing is the coincidence law, aimed. To write a 1 into the crossed core, drive its X-line and Y-line in the one direction, and the core settles magnetised that way. To write a 0, drive both currents the other way round. The six half-selected cores grumble — they wriggle partway and fall back. But the threshold census holds, and every one of them keeps its bit. Address in, currents out, one core of sixteen changed: that is already the RAM handshake of section 1, wearing copper." },
  { kind: 'para', text: "Reading is where the core is honest about its price. You cannot ask a core what it holds without changing it. The read drives the crossing so that the addressed core is pushed to the 0 state. If it held a 1, the flip's changing flux induces a voltage pulse on the sense line — the bit's one word of testimony. If it already held 0, the core barely moves and the sense line stays quiet. Either way the core now reads 0. The act of asking erases the answer — that is the **destructive read**. So every core read is two operations. First interrogate. Then a **rewrite cycle**: drive the plane again to put the sensed bit back before the next address is served. Contrast section 4's semiconductor read cycle, where the latch keeps its bit straight through the read and no rewrite is owed. That difference — a read with no tax attached — is one of the honest reasons the newer cell eventually won every design where speed was measured." },
  { kind: 'callout', tone: 'historical', title: 'Why the doughnut was worth stringing — and what it cost', text: "Core planes were threaded by hand, wire by wire, by workers with microscopes and steady hands. The plane's price grew with its wire count and its labour — never with any factory's learning curve. The physics, though, was superb. Cores held their bits through power cuts, laughed at cosmic glitches, and kept the coincident-current law for two decades of machines. When 5.5's package census finally priced the printed cell below the strung one, the ferrite did not vanish because it was bad memory. It vanished because it was expensive memory. The interface it taught, on the other hand, was priceless — and it never left." },
  { kind: 'para', text: "Why did the whole technology die, if the physics was this elegant? Density and cost — 5.5's package census returns with a verdict. A core was an object: strung, tested, and stacked by hand, one wire at a time. The semiconductor cell of section 2 — one latch plus its select gates, with read and write sharing the one select line — is printed by photolithography, a million at a time, on the same die as its neighbours. Its package-census line reads cheaper per bit with every generation of the factory. Once the printed cell could hold a bit as reliably as the strung doughnut, the economics ended the argument. Same interface. Fewer hands. A cost per bit that falls instead of rising. That is the whole obituary — the cores lost on the ledger, not on the law." },
  { kind: 'para', text: "But the obituary misses the deepest bequest, and it deserves its own honest paragraph. Cores did not merely store bits. They taught the machine how to talk to storage — and the language they taught is the one this lesson has been speaking throughout. The X/Y drive pair is the address, decoded by geometry. The sense line is the data-out path. The direction of the drive currents is the read/write control. The rewrite cycle is the ancestor of every restore-after-read discipline a machine owes its memory. When semiconductor cells replaced the ferrite, nothing about that conversation changed: MAR in, MBR across, read/write commanding — the two-register, one-control census of section 1. Every RAM sold since is a core plane's soul in silicon clothing: same handshake, different doughnut." },
  { kind: 'terms', items: [
    { term: 'Magnetic core', def: 'a doughnut of pressed ferrite storing one bit as its direction of magnetisation. One core, one bit. A 4 × 4 plane is sixteen of them on 4 X-lines and 4 Y-lines.' },
    { term: 'Coincident-current selection', def: 'driving one X-line and one Y-line, each at $I/2$. Only the crossed core sees $I = I/2 + I/2$ and flips — the half-select never does.' },
    { term: 'Half-select', def: 'the $I/2$ disturbance felt by the six cores on the two driven lines but off the crossing. It is below the flip threshold, so each of them holds its bit.' },
    { term: 'Sense line', def: 'the third wire of the plane, threaded through the cores. A core flipping from 1 to 0 induces a voltage pulse on it — the data-out path.' },
    { term: 'Destructive read', def: 'the core read that pushes the addressed core to 0 to make it talk. The bit is erased by the asking, so a rewrite cycle must follow.' },
    { term: 'Rewrite cycle', def: 'the drive pass immediately after a core read. It writes the sensed bit back into the core it was taken from, before the next address is served.' },
  ] },
  { kind: 'example', title: 'Illustration 3. the coincident-current selection on the core plane',
    figures: [{ caption: "The 4 × 4 core plane: sixteen ferrite cores on 4 X-lines and 4 Y-lines, the sense line threading the plane on the diagonal. The driven pair X1 and Y2 carries $I/2$ each, shown with current arrows. The crossed core sees $I = I/2 + I/2$ and flips (red); the six half-selected cores (amber) see $I/2$ alone and hold; the remaining nine are untouched.", svg: dld73CorePlaneSvg() }],
    steps: [
      "Take the plane as pinned: sixteen cores on 4 X-lines and 4 Y-lines, and the address $0110$ loaded into the MAR — section 1's address register, holding where.",
      "So, split the address: the high pair $01$ picks the X-line — $X_1$ — and the low pair $10$ picks the Y-line — $Y_2$. Four address bits, one crossing among $2^4 = 16$ cores: the section-3 word law again, running on magnetism instead of gates.",
      "Now, drive both lines at $I/2$ each. Every core on $X_1$ and every core on $Y_2$ is touched — that is $4 + 4 - 1 = 7$ cores, the crossing shared — and 6 of the 7 are half-selected.",
      "Check the census: the six half-selected cores each see $I/2$ alone — below threshold, they hold. The crossed core at $X_1 \\times Y_2$ sees $I = I/2 + I/2$ — the full current — and flips. The remaining $16 - 7 = 9$ cores see nothing at all.",
      "Hence the selection: exactly one core of the sixteen changed state, and no decoder bought a single gate. Two address bits chose the row, two chose the column, and the physics did the AND.",
    ],
    answer: "Drive $X_1$ and $Y_2$ at $I/2$ each; the crossed core alone sees $I = I/2 + I/2$ and flips — 6 half-selected cores hold, 9 are untouched: one of sixteen selected." },
  // ======================================================================
  // SECTION 7 — the close
  // ======================================================================
  { kind: 'heading', text: 'The close — the machine’s forgettery' },
  { kind: 'para', text: "Every register this chapter has built forgets. One pulse, and the old word is gone unless something loads it again. The memory unit is the machine's answer to that mortality: its forgettery — the organ whose whole job is to refuse forgetting. It holds $2^k$ words against the pulse, at addresses, ready to be asked. Section 1 framed it as a collection of storage registers plus the circuits that move information in and out. The sections since delivered the parts, one by one. The cell with its 8-row census. The array with the $2^k$ law (1K words = 10 address bits, 4K = 12, 16K = 14, 64K = 16). The 50 ns cycle with its 20 ns address setup and 30 ns pulse. The 8-chip expansion with its 14 = 12 + 2 split. And now the cores, which turn out to have known the shape all along. What cores knew was the interface. That is the part that never died." },
  { kind: 'para', text: "And the interface outlives even this chapter, because every later level of the hierarchy speaks it. The cache is this lesson's own static cell, banked small and close — non-destructive read and all. Main memory in a modern machine is DRAM — a capacitor per bit instead of a latch. Its readout is destructive: the sense amplifier drains the capacitor to ask it, then writes the answer back. That is the core's rewrite cycle reborn — the ghost of the doughnut inside every machine sold today. Above them sit the registers of 7.1. Below, virtual memory's page pool on the backing store — Computer Organization and Architecture builds that whole storey. Four levels, four speeds, four prices per bit — and one handshake at every level: address in, data across, control commanding. The hierarchy is not four inventions. It is one interface, wearing four costumes of speed and size." },
  { kind: 'para', text: "The road out of this lesson runs in three directions. Forward inside the chapter, 7.4 gives this hardware its language — register transfer, the notation that says when the MAR loads and when the MBR reads: the machine-language of design, driving exactly these signals. Chapter 9 closes a loop this book opened in 5.4. Memory as logic returns when the FPGA's look-up tables put a tiny memory inside every logic cell — the ROM-as-PLA idea shrunk to a cell. And Computer Organization and Architecture builds the register-transfer machine itself around this unit. For the examination, hold one repeat mark above the rest: expansion arithmetic — chips, address splits, total bits. The two-ledger check ($16{,}384 \\times 8 = 131{,}072 = 8 \\times (4{,}096 \\times 4)$), the split census ($14 = 12 + 2$) and the $2^k$ law return every year. The exercises below rehearse them once more, because what returns every year deserves one more pass before the quiz." },
  // ======================================================================
  // QUIZ — V-DLD73 pinned key [0, 2, 4, 3, 1]
  // ======================================================================
  { kind: 'heading', text: 'Check yourself' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A 4 × 4 core plane has one X-line and one Y-line driven, each at $I/2$. Which cores see the full flip current $I$?',
      options: [
        'Only the one core at the crossing — it sees $I = I/2 + I/2$; the six other cores on the driven lines see a half-select and hold.',
        'All sixteen cores — the current spreads through the ferrite of the whole plane.',
        'All four cores on the driven X-line — the X drive alone decides the flip.',
        'None — the two $I/2$ currents cancel at the crossing.',
        'Whichever cores sit nearest the drivers at the plane’s edge.',
      ],
      answer: 0,
      explain: 'Correct — the coincident-current law. Each driven line carries $I/2$, a half-select that never flips a core on its own. Only where the driven X-line and the driven Y-line cross do the two halves add to $I = I/2 + I/2$, the full flip current — and only that core changes. Option 1 invents spreading: each core is its own magnetic island. The ferrite of one doughnut does not conduct its magnetisation to its neighbours — which is exactly what makes sharing the lines possible. Option 2 forgets the Y-line: an X-line alone delivers $I/2$ to its four cores. Under threshold — all four hold. Option 3 misreads the drive: the two halves are aimed to cooperate at the crossing. That is the point of the law. Currents opposed would deliver nothing to the crossing, flipping no core anywhere. Option 4 adds a geography the physics lacks: the flip depends on how much current threads a core, not on distance from a driver. Edge and centre cores stand equal before the law.',
    },
    {
      q: 'How many 4K × 4 chips does it take to build a 16K × 8 memory, and how is the count computed?',
      options: [
        '4 — one chip per 4K of words; the word size comes free.',
        '2 — two chips side by side supply the 8-bit word.',
        '8 — $(16K/4K) \\times (8/4) = 4 \\times 2$: four rows of chips in the word-count direction, two chips wide in the bit direction.',
        '16 — the 16 of the unit’s own name 16K, taken as the chip count directly.',
        '131,072 — the total bit count is itself the chip count.',
      ],
      answer: 2,
      explain: "Correct — expansion runs in the two independent directions at once: word count and word size. The target holds $16K/4K = 4$ times as many words as one chip, so four chip rows. Its words are $8/4 = 2$ times as wide, so two chips per row. $4 \\times 2 = 8$ chips — and both bit ledgers agree, $16{,}384 \\times 8 = 131{,}072 = 8 \\times (4{,}096 \\times 4)$. Option 0 forgets the bit direction: a 4K × 4 chip serves 4-bit words, and the 8-bit target needs two of them standing together on every address. Option 1 forgets the word-count direction: two chips side by side deliver only 4K words of 8 bits — one quarter of the address space. Option 3 takes the unit's name for the bill: the 16 in 16K counts thousands of words — 16,384 of them — not chips. The chip count comes from the two ratios, not from the label. Option 4 confuses units: 131,072 is the total bits on either ledger — the check you run on the answer, not the answer itself. The chip count is 8.",
    },
    {
      q: 'A core is read by driving its X-line and Y-line so the crossed core is pushed to the 0 state. What must the control do next, and why?',
      options: [
        'Nothing — the sense pulse leaves the core holding the bit it just reported.',
        'Drive the sense line again to confirm the reading.',
        'Reverse both drive currents to undo the flip — reads must be their own inverse.',
        'Leave the plane idle for one cycle so the ferrite cools.',
        'Run a rewrite cycle immediately — the read erased the bit, so the sensed value must be driven back into the core before anything else asks it.',
      ],
      answer: 4,
      explain: 'Correct — the core read is destructive. The only way to ask a core what it holds is to push it to 0 and listen for the sense pulse a stored 1 makes on its way out. Whichever answer the core gives, it now holds 0, so the control owes the plane a rewrite pass that puts the sensed bit back. Option 0 describes the semiconductor static cell of section 4, whose latch keeps its bit straight through the read — the honest advantage that later won the cache. Option 1 mis-wires the sense line: it is a listener, an induced pulse, not a drive path — pulsing it again stores nothing. Option 2 is half right for the wrong reason: reversing both currents is exactly how you write a 1 back. But the rewrite must be driven by the sensed answer, not be a mechanical undo — a core that answered 0 must be left at 0, not flipped to 1. Option 3 invents a thermal law: the delay the rewrite costs is a scheduling debt, not a cooling period. The ferrite does not get warm from being asked.',
    },
    {
      q: 'In the 16K × 8 memory built from 4K × 4 chips, the 14 address bits split how, and what drives the split?',
      options: [
        '7 + 7 — half the bits to rows, half to columns, as in a square array.',
        '8 + 6 — the byte addresses come first, the chip select last.',
        '14 + 0 — every chip decodes the full address internally.',
        '12 chip-internal + 2 row-select: the low 12 pick the word inside each 4K chip, and the high pair drives a 2-to-4 decoder that gates the chip selects.',
        '10 + 4 — the 1K census says 10 bits, and the rest select chips.',
      ],
      answer: 3,
      explain: "Correct — each 4K chip needs $2^{12} = 4{,}096$ word addresses, so the low 12 bits go inside every chip. The whole 16K unit needs $2^{14} = 16{,}384$ words, and the difference, $14 - 12 = 2$, is the row-select pair: the high two bits feed a 2-to-4 decoder — priced at 8 gate-input literals in 5.3's census — whose four outputs gate the chip selects of the four chip rows. Option 0 builds a square nobody ordered: the split is set by the chip's internal census against the unit's, not by symmetry. Option 1 invents byte addressing on a unit whose words are already 8 bits — no extra address bits are owed to bytes. Option 2 ignores capacity arithmetic: a chip that decoded all 14 bits would still hold only 4K words. The extra addresses would point at nothing. Option 4 grabs the wrong census row: 10 bits address 1K words. This chip needs 12, and it is 12 that survives inside the chip.",
    },
    {
      q: 'When semiconductor cells displaced magnetic cores, what survived into every RAM since?',
      options: [
        'Nothing — the RAM interface was redesigned from zero for the new cells.',
        'The interface shape — address in, data out, read/write control between — the MAR/MBR census that cores taught, which cache, DRAM and virtual memory all still speak.',
        'The ferrite itself — early semiconductor memories coated their cells in magnetic material.',
        'The destructive read — semiconductor cells also erase on asking, which is why they replaced cores.',
        'Only the phrase “core dump” — a fossil word with no engineering content behind it.',
      ],
      answer: 1,
      explain: "Correct — the technology died and the language lived. Cores established the handshake: an address that picks one of $2^k$ places, a data path in and out, a control line choosing read from write, and registers (MAR, MBR) holding each side of the exchange. The semiconductor cell simply slotted into the same socket. That is why 7.4's transfer language can drive a memory without asking what is inside it. Option 0 is backwards: the interface was the one thing that did not change — the cell was swapped, not the conversation. Option 2 is folklore: semiconductor cells store latch states or charge, not magnetisation — no ferrite crossed over. Option 3 inverts the history: the static cell's non-destructive read is precisely the tax it stopped paying. A read with no rewrite owed is a faster cycle — a reason it won, not a reason it lost. Option 4 under-claims the fossil: the phrase does survive, but as evidence. The engineering shape it names is still in every machine, which is exactly why the old word still fits.",
    },
  ] },
  // ======================================================================
  // EXERCISES — L1/L2/L3 with worked chains and solution figures
  // ======================================================================
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      {
        q: "A 4 × 4 core plane holds sixteen cores on 4 X-lines and 4 Y-lines. The MAR is loaded with the address $0110$: the high pair $01$ picks the X-line, and the low pair $10$ picks the Y-line. Walk the selection. Which lines are driven? What does every touched core see? And why does exactly one core flip?",
        figures: [{ caption: "The 4 × 4 plane under the address $0110$: the driven pair — $X_1$ across and $Y_2$ down — carries $I/2$ each. The crossed core sees $I = I/2 + I/2$ and flips (red); the six half-selected cores (amber) feel $I/2$ alone and hold; nine are untouched; the sense line threads the plane on the diagonal.", svg: dld73CorePlaneSvg() }],
        solution: [
          "Take the census first: sixteen cores, 4 X-lines, 4 Y-lines — and the address $0110$ splits cleanly, $01 \\to X_1$ and $10 \\to Y_2$.",
          "So, the drivers run exactly one line of each kind at $I/2$. Every core on $X_1$ and every core on $Y_2$ is touched — $4 + 4 - 1 = 7$ cores, the crossing shared.",
          "Now, sort the seven. Six of them — three on $X_1$ off the crossing, three on $Y_2$ off the crossing — each see $I/2$ alone, a half-select. And the half-select never flips a core.",
          "Check the seventh: the crossed core at $X_1 \\times Y_2$ sees the two halves add, $I = I/2 + I/2$ — full current — and it flips. The remaining $16 - 7 = 9$ cores see no current at all.",
          "Hence exactly one core of sixteen changed state, and no decoder bought a gate. Two address bits chose the row, two the column — the $2^4 = 16$ law of section 3, run on magnetism.",
        ],
        answer: "Drive $X_1$ and $Y_2$ at $I/2$ each; six cores are half-selected and hold, nine are untouched, and the crossed core alone sees $I = I/2 + I/2$ and flips — one of sixteen selected.",
      },
      {
        q: "Name the three wires of a core plane and each one's job. Then narrate reading a core that holds a 1. What does the control drive? What does the sense line report? And why must a rewrite cycle follow before the next address?",
        solution: [
          "Take the three-wire census: the X drive lines and the Y drive lines select by coincidence — each carries $I/2$, and only the crossing sees $I$. The sense line is the third wire, threaded through the cores, listening for flux changes.",
          "So, to read the chosen core, the control drives its X-line and Y-line so that the crossed core is pushed toward the 0 state — the interrogation direction.",
          "Now, the testimony: if the core held a 1, the flip sweeps flux through the sense line and induces a voltage pulse — the bit's one word of testimony. If it already held 0, the core barely moves and the sense line stays quiet.",
          "Check the damage: either way the core now holds 0 — the asking erased the answer. Contrast the section-4 static cell, whose latch keeps its bit straight through the read.",
          "Hence the rewrite: the control must immediately drive the plane again to write the sensed bit back. Read plus rewrite is the core's honest cycle price, paid in full before the next address is served.",
        ],
        answer: "X and Y drive the selection, the sense line listens; a stored 1 answers as a sense pulse on its forced way to 0 — and the rewrite cycle restores it.",
      },
    ] },
    { level: 'L2', questions: [
      {
        q: "Section 3's flagship array stored four 3-bit words — $101$, $011$, $110$, $100$ — at addresses 00, 01, 10, 11. Recast it in cores. How many 4 × 4 planes does it need? How many cores in total? And what happens in every plane when address 11 is read?",
        figures: [{ caption: "One plane of the stack — a 4 × 4 core plane holds one bit position of every word, so the 3-bit flagship needs three of them, $3 \\times 16 = 48$ cores in all. Reading address 11 drives the same crossing in every plane, and each plane's sense line reports its one bit of the word.", svg: dld73CorePlaneSvg() }],
        solution: [
          "Take the plane's unit of organisation: one plane stores one bit position of every word. A plane is a bit-slice of the memory, not a word-store.",
          "So, 3-bit words need three planes stacked, each the pinned 4 × 4 plane of sixteen cores: $3 \\times 16 = 48$ cores in all.",
          "Now, read address 11: the high pair $11$ picks the fourth X-line and the low pair $11$ picks the fourth Y-line — the same crossing in every plane, both driven lines carrying $I/2$.",
          "Check the interrogation: each plane's crossed core is pushed to 0. The plane whose core held a 1 reports a sense pulse, and the two whose cores held 0 stay quiet — the word $100$ spells itself one plane at a time, matching the semiconductor flagship's read-back exactly ($11 \\to 100$).",
          "Hence the closing formality: the rewrite pass drives the sensed word back into all three planes, and the stack is ready for the next address. Any order of asking, no loss, exactly as the array promised.",
        ],
        answer: "Three planes, $3 \\times 16 = 48$ cores; address 11 drives the fourth-line crossing in every plane; the read returns $100$ — then the rewrite restores it.",
      },
      {
        q: "Build a 16K × 8 memory from 4K × 4 chips. Count the chips with the two-direction argument. Verify the total bits on both ledgers. Then state the address split — including which decoder the high pair feeds and what that decoder costs.",
        solution: [
          "Take the two directions. Word count: the target holds $16K/4K = 4$ times as many words as one chip, so four chip rows. Word size: the target's words are $8/4 = 2$ times as wide, so two chips per row.",
          "So, the count: $4 \\times 2 = 8$ chips, arranged four rows deep in the address direction and two chips wide in the bit direction.",
          "Now, the two ledgers: the target side, $16{,}384 \\times 8 = 131{,}072$ bits; the parts side, $8 \\times (4{,}096 \\times 4) = 8 \\times 16{,}384 = 131{,}072$ bits. The ledgers agree, as they must.",
          "Check the split: one 4K chip needs $2^{12} = 4{,}096$ word addresses, so 12 bits stay chip-internal. The unit's 16K needs $2^{14} = 16{,}384$, so $14 = 12 + 2$ — the high pair goes to a 2-to-4 decoder, priced at 8 gate-input literals by 5.3's census, whose four outputs gate the chip selects of the four rows.",
          "Hence the honest cost beyond the chips themselves: one extra decoder, and the discipline that both chips of a row answer the same address together — the common data path that stitches the bit direction.",
        ],
        answer: "$4 \\times 2 = 8$ chips; $16{,}384 \\times 8 = 131{,}072 = 8 \\times (4{,}096 \\times 4)$ bits on both ledgers; $14 = 12 + 2$, the high pair driving a 2-to-4 decoder (8 literals) over the four chip-select rows.",
      },
    ] },
    { level: 'L3', questions: [
      {
        q: "The close claims the whole hierarchy is one interface at many speeds. State the census every level speaks. Then place this lesson's two echoes inside it: the static cell's non-destructive read, and the destructive read that needs a rewrite.",
        figures: [{ caption: "The hierarchy strip: on the left the census cores taught — MAR in (holding 0110), MBR across (holding 101), Read/Write′ commanding. On the right the levels — the 7.1 registers, the cache (SRAM, this lesson's static cell), main memory (DRAM, the destructive read rewritten each pass), and the backing store of virtual memory — every level answering the same three-line handshake.", svg: dld73HierarchySvg() }],
        solution: [
          "Take the census of section 1: the memory address register holds where, the memory buffer register holds what, and the read/write control line holds which way. Two registers and one command — the shape cores taught and silicon kept.",
          "So, run it up the ladder: the register bank of 7.1, the cache, main memory, the backing store. Each accepts an address, returns or takes data, and obeys a control line. The handshake never changes, only the speed, the size and the price per bit.",
          "Now, place the echoes: the cache is SRAM — this lesson's own cell, one latch plus its select gate, read non-destructively. Main memory is DRAM — one capacitor per bit, read out by a sense amplifier that must then write the answer back. That is the core's rewrite cycle reborn in silicon.",
          "Check the honesty of the claim: the levels differ in physics — latches, capacitors, magnetised platters — yet no level had to change the conversation to do so. An MAR load is an MAR load, whether it fetches a cache line or a page.",
          "Hence the design dividend: any level can be swapped, deepened or added without touching the language. 7.4's transfer notation drives them all with one grammar, and Computer Organization and Architecture builds the rest of the machine on top.",
        ],
        answer: "The census — MAR (where), MBR (what), Read/Write′ (which way) — is spoken at every level; the cache is the static cell's non-destructive read, DRAM is the destructive read with a sense-and-rewrite: the core's ghost.",
      },
      {
        q: "The examination's repeat mark on this lesson is expansion arithmetic. State the three standing questions and their one-line methods. Run all three on the pinned 16K × 8 flagship. Then take one step beyond: the same 4K × 4 chips building a 64K × 8 unit.",
        solution: [
          "Take the three standing questions. How many chips? Divide the two directions and multiply. How does the address split? Chip-internal bits against row-select bits, read off the $2^k$ census. What does the unit hold? One multiplication, checked on both ledgers.",
          "So, the pinned flagship: chips $= (16K/4K) \\times (8/4) = 4 \\times 2 = 8$; split $14 = 12 + 2$, the low 12 inside every 4K chip and the high pair on the 2-to-4 decoder; bits $= 16{,}384 \\times 8 = 131{,}072 = 8 \\times (4{,}096 \\times 4)$.",
          "Now, the 64K × 8 step: rows $= 64K/4K = 16$, columns still $8/4 = 2$, so $16 \\times 2 = 32$ chips. And the address census grows — 64K words needs 16 address bits against the chip's 12, so the split becomes $16 = 12 + 4$.",
          "Check the new decoder and the new ledger: the high nibble drives a 4-to-16 decoder, which 5.3's literal law prices at 64 gate-input literals. And the bits still agree on both sides — $65{,}536 \\times 8 = 524{,}288 = 32 \\times (4{,}096 \\times 4)$.",
          "Hence the method's worth as a repeat mark: the three questions never change — ratios, census difference, one multiplication. So 16K or 64K is the same drill wearing a bigger $2^k$ row.",
        ],
        answer: "Chips: $8$, split: $14 = 12 + 2$, bits: $131{,}072$; one step out — $32$ chips, $16 = 12 + 4$ with a 4-to-16 decoder (64 literals), and $65{,}536 \\times 8 = 524{,}288$ bits, both ledgers agreeing.",
      },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 7.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson73: Lesson = {
  id: 'dld-memory-unit-logic-level',
  number: '7.3',
  title: 'The Memory Unit at Logic Level',
  concepts: ['operational versus storage registers; the memory unit as banked storage', 'RAM honestly named read-write memory; the ROM distinction', 'the binary cell: the 8-row census on select, input and state', 'the address law 2^k and the decoder literal law 2^k times k', 'the 4x3 RAM flagship: write then read back in any order', 'the expansion flagship: 16Kx8 from 4Kx4 chips (8 chips, 14 = 12 + 2)', 'the coincident-current law of the magnetic-core honesty'],
  objectives: ['say the two-control, two-register interface — MAR, MBR, read, write', 'build the binary-cell census and see the shared-select economy', 'count the address bits and decoder literals for the pinned word counts', 'walk the 4x3 write-then-read witness address by address', 'compute the 16Kx8 expansion on both bit ledgers', 'tell the core plane story — its destructive read and its rewrite cycle'],
  prerequisites: ['dld-rom-pla-logic-as-memory', 'dld-decoders-encoders', 'dld-register-family-shift-registers'],
  sources: ['cs-dld-mano-ch7', 'cs-dld-nptel-seq'],
  blocks: [...blocks73a, ...blocks73b, ...blocks73c],
}
