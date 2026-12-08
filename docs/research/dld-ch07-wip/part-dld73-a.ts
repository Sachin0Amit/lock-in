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
import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: "Lessons 7.1 and 7.2 built registers and counters out of the chapter 6 atom, and both leaned on the same deliberate definition: a register is a group of $n$ flip-flops together with the combinational gates that effect its transition. That trailing clause made every machine so far an OPERATIONAL register — flip-flops plus processing gates — and the gates were the policy: the parallel-load register computes whose word to swallow, the shift register computes each stage's next bit from its neighbour, the counter computes the next code of its sequence. This lesson banks a device with a deliberately duller policy. A storage register is a bank of flip-flops that only holds — no processing gates act on the word while it sits — and a memory unit is a collection of storage registers together with the circuits that move information in and out of the collection. Section 1.6 promised exactly these banks when it forecast storage registers built of binary cells; the promissory note has waited six lessons and is now payable in bulk. Notice where the interesting engineering has gone. The holding itself is trivial — a storage register is the least interesting register in the book — and all the design effort lives in the MOVEMENT: how a machine with thousands of holding cells lets you put a word into one named cell and get the same word back, quickly, in any order, essentially forever." },
  { kind: 'para', text: "The unit of transfer throughout this lesson is the word. A word is the group of bits that moves into or out of memory as one indivisible parcel — the same $n$ that sized the registers of lesson 7.1, now acting as the memory's width. When we say a memory is $4 \\times 3$, we mean it stores 4 words of 3 bits each: twelve bits in all, but they travel in threes, and the flagship array at the end of this part stores exactly such words. Width is a design decision with consequences everywhere: a 3-bit word suits a small teaching machine, a byte-wide memory moves 8 bits per visit, and a processor's instruction format, its datapath and its memory width all grow from one number. Two census questions therefore define any memory unit, and they should be asked in a fixed order: how many words, and how wide? The first question sets the address machinery — a unit storing $m$ words needs a way to name all $m$ of them, and the naming machinery is the decoder craft of section 5.3. The second sets the bit lines, one per bit position, that carry each visit's parcel in and out. Keep the two questions separate in your head, because the expansion craft later in this lesson multiplies them independently: widen the word and you have changed the memory in a different direction than lengthening the address list." },
  { kind: 'para', text: "The name RAM deserves an honest paragraph before anything is wired, because the field spends it carelessly. RAM stands for random-access memory, and the honest reading of the phrase concerns ORDER, not chance: a random-access memory is one in which any word can be reached as quickly as any other, in any order the caller pleases — address 11 first, then 00, then 10, and nothing in the memory objects. The contrasting kind is sequential access, where words arrive only in the order the medium dictates, as on a tape. The name says nothing at all about reading versus writing, which is why this book prefers the plainer phrase read-write memory whenever precision matters. Both halves of that distinction are already ours from chapter 5. The ROM of section 5.4 was memory in the fixed sense — a pattern entered once, readable forever, logically a permanent truth table, logic AS memory — and the PLA of the same section was its programmable cousin. A read-write memory is the third and most general kind: the stored pattern is not permanent but a guest, held in cells and replaceable on command, and only this kind can serve as a machine's working store. So when the GATE examination says RAM, read *read-write, any order*; when a datasheet says it, check which half of the behaviour the part actually exposes." },
  { kind: 'heading', text: 'The interface census: two controls, two registers' },
  { kind: 'para', text: "Seen from outside, every memory unit — from the 4-word flagship of this lesson to the largest memory in a server — presents the same census, and it has exactly four entries: two control signals and two registers. The two controls are READ and WRITE, the commands that say what kind of visit this is. The two registers are the address and the data. The memory address register, MAR, holds the NUMBER of the word being visited — the name of a storage row, never its contents. The memory buffer register, MBR, is the doorway word: on a write it holds the guest word about to be stored, and on a read it catches the word brought out. A write visit walks the census in one specific order: put the word's number in the MAR, put the new word in the MBR, raise WRITE, and the unit copies the MBR's contents into the addressed word. A read visit walks it differently: put the number in the MAR, raise READ, and the addressed word appears in the MBR — the same register, now an exit instead of an entrance. Note what the memory unit does not have: no arithmetic, no shifting, no counting, no sequence. All the cleverness lives outside the unit; its whole contract is custody and retrieval on command. Lesson 7.4 will give this contract a name in the register-transfer language, and every layer of the memory hierarchy in Computer Organization and Architecture reuses the same four-entry shape." },
  { kind: 'terms', items: [
    { term: 'Memory unit', def: "a collection of storage registers plus the circuits that move information in and out — the registers only hold; the surrounding circuits name one word at a time and route its bits in or out." },
    { term: 'Word', def: "the group of bits that moves into or out of memory as one indivisible parcel; a $4 \\times 3$ unit stores 4 words of 3 bits." },
    { term: 'RAM', def: "random-access memory — honestly, read-write memory: any word reachable in any order at equal speed, with the stored pattern replaceable on command; the working store, unlike the fixed pattern of section 5.4's ROM." },
    { term: 'Binary cell', def: "the one-bit storage element of the array: an SR latch plus a select gate and a write path — one select line S, one input I, one output." },
    { term: 'MAR', def: "memory address register — holds the number of the word being visited; the address bits it presents to the unit select exactly one stored word." },
    { term: 'MBR', def: "memory buffer register — the doorway word: it holds the incoming word during a write and catches the addressed word during a read." },
  ] },
  { kind: 'heading', text: 'The binary cell' },
  { kind: 'para', text: "Build the atom from parts we already trust. Section 6.1's SR latch is the storage: a pair of cross-coupled gates with a set input that drives Q to 1, a reset input that drives it to 0, and — when both drives sit low — the holding behaviour that made the latch the seed of every flip-flop since. The binary cell reuses that census unchanged and wraps three pieces of gating around it, and the figure shows them wired. The input bit I arrives on one line. A write gate — an AND gate taking I together with the select S — produces the latch's set drive, set $= S \\cdot I$; a second AND, taking I inverted through one inverter, produces the reset drive, rst $= S \\cdot I'$; so a selected cell offered I = 1 sets, and a selected cell offered I = 0 resets. And an output gate — a third AND, taking the latch's Q together with the same S — passes the stored bit out only when the cell is chosen: out $= S \\cdot Q$. That is the whole cell: one latch, one inverter, three ANDs, and exactly one control line. Twelve such cells build the flagship array of this lesson, and hundreds of millions build a memory chip; the cell never gets more interesting than this, and that is exactly why it scales." },
  { kind: 'figure', caption: "The binary cell, wired. The input bit I (blue) drives a set gate and — through one inverter — a reset gate, both opened by the one select line S (violet); the SR latch of section 6.1 holds the bit; a read gate passes Q to out (green) only when S = 1. The 8-row census on (S, I, Q) sits beside the circuit: rows 1–4, with S = 0, hold Q and close the output gate; rows 5–8, with S = 1, write I and pass the present Q. The one plain crossing — the S feed running under the I line to reach the read gate — is no connection.", svg: dld73CellSvg() },
  { kind: 'para', text: "Before trusting the cell, count with it. The engine's census enumerates every combination of the three named signals — the select S, the input I, and the present bit Q — which is $2 \\times 2 \\times 2 = 8$ rows, and each row records two verdicts: what the latch will hold next, and what the output gate emits. The first four rows are the unselected regime, S = 0. The write gates are closed — set and rst both sit at 0 whatever I offers — so the latch does the only thing an SR latch does with both inputs low: it holds Q. And the output gate is closed too: out $= S \\cdot Q = 0$ regardless of the stored bit. Read those four rows as a pair of promises: an unselected cell IGNORES its input line completely, and it REPORTS nothing. The last four rows are the selected regime, S = 1. Now the write gates are open and the input takes command: the latch's next state is exactly I — a selected cell offered I = 1 sets, one offered I = 0 resets — while the output gate passes the present bit, out $= Q$. Two features of the second regime deserve a slow read. The write is unconditional: I is stored whether or not it matches the old bit, which is why a write is called destructive — the old bit leaves without a by-your-leave. And the output gate passes the PRESENT Q, the bit being replaced, so a selected cell reports what it held even while it accepts the new value. Both regimes compress into two one-line laws — next state $= S' \\cdot Q + S \\cdot I$ and out $= S \\cdot Q$ — and the walk below checks all eight rows against them." },
  { kind: 'example', title: 'Illustration 1. The binary-cell census, row by row', steps: [
    "Take the unselected cell first: S = 0, in the darkest corner, with Q = 0 stored and I = 0 offered. So the write gates compute set $= S \\cdot I = 0$ and rst $= S \\cdot I' = 0$ — both drives low — and the SR latch does the only thing it can with both inputs low: it holds, so the next state is 0; and the output gate computes out $= S \\cdot Q = 0$.",
    "Now sweep the remaining S = 0 rows in one stride — the (I, Q) pairs (0, 1), (1, 0) and (1, 1). Check each against the same two products: set and rst stay at 0 in all three, so the latch holds its bit, giving next states 1, 0 and 1; and out stays 0 in all three, because the closed gate does not care what Q holds. While S = 0, the input line is a spectator.",
    "So cross into the selected regime: S = 1 with I = 0 and Q = 0. Now set $= 1 \\cdot 0 = 0$ but rst $= 1 \\cdot 0' = 1$ — the reset drive fires — and the latch drives to 0, so the next state is 0; the output gate opens and passes the present bit, out $= 1 \\cdot 0 = 0$.",
    "Now S = 1 with I = 0 and Q = 1: the same reset drive fires, so the stored 1 is overwritten — the next state falls to 0 — but the gate passes the PRESENT bit: out $= 1 \\cdot 1 = 1$. The cell reports the very bit it is in the act of replacing.",
    "Hence the last two rows, S = 1 with I = 1: the set drive fires (set $= 1 \\cdot 1 = 1$), the next state is 1 whether Q was 0 or 1, and out echoes the present Q — 0 in one row, 1 in the other. Check the whole table against the two laws, next $= S' \\cdot Q + S \\cdot I$ and out $= S \\cdot Q$: every one of the eight rows obeys both.",
  ], answer: "Eight rows, two regimes: with S = 0 the cell holds Q and gates its output to 0; with S = 1 it writes I and passes the present Q — one select line doing both jobs." },
  { kind: 'para', text: "The census's structural lesson deserves its own paragraph: read and write share the ONE select line. The cell has no separate read-select and write-select wires — a single S opens the write gates and the output gate together, in the same visit, whenever the word that owns this cell is chosen. That is a wiring economy, and it is worth pausing on why a designer wants it. In the array the select lines run one per WORD: a single line fans out to every cell of one stored word, and the number of such lines equals the number of words the unit stores. Running two control schemes per word — one line to select a word for reading, another for writing — would double that fan-out on every stored word: twice the routing, twice the drivers, and no new behaviour to show for it, because the census shows the two jobs never conflict. A read is only *let the output gate report Q*; a write is only *let the input command the latch*; both are safe to do at once. Where, then, do the unit-level READ and WRITE controls of the interface census live? At the unit's edge, not the cell's — they decide WHEN bits may move, while the address machinery decides WHICH word is selected. The read and write cycles later in this lesson make that division exact: the same shared selection serves both kinds of visit, and only the timing and the direction of the bit lines differ." },
  { kind: 'callout', tone: 'insight', title: 'One select line, two jobs', text: "The cell has no separate read-select and write-select wires — and none are missed. One line S opens the write gates AND the output gate in the same visit; the census shows the two jobs coexisting without conflict, because the write path drives the latch while the output gate merely observes the present Q. Scale the economy: the 4-word flagship runs 4 word-select lines where a two-line scheme would need 8, and a real store banks the same saving by its word count. The unit-level READ and WRITE still exist — at the memory's edge, timing the visits — never at the cell." },
  { kind: 'para', text: "One cell stores one bit of one word; bank them and the memory unit appears. The figure below shows the bank we carry through the rest of the lesson: a $4 \\times 3$ array — 4 words of 3 bits, twelve binary cells — with the words 101, 011, 110 and 100 already written into addresses 00, 01, 10 and 11. Three structures organise the bank, and each is machinery we have met before. On the left, a 2-line-to-4-line decoder — the same craft as section 5.3's decoders — takes the two address bits from the MAR and lights exactly one of the four word-select lines: the addressed word's three cells all see S = 1, and every other word's cells see S = 0 and hold in silence. Running through the grid, one pair of bit lines per bit position: a blue input line down which the MBR's word descends, column by column, on a write, and a green output line along which the addressed word's bits are gathered out on a read. Every cell of a column sees that column's bit lines; only the selected row acts on them. That one-hot discipline is the whole trick of random access — any word, any order, one lit line at a time — and it is why the interface census stays so small. The next section follows one visit end to end: the address law, the write walk, and the permuted read-back that proves nothing was lost." },
  { kind: 'figure', caption: "The $4 \\times 3$ flagship array. A 2-line-to-4-line decoder takes the two address bits A1 and A0 from the MAR and lights exactly one of the four violet word-select lines (x0 for address 00 through x3 for 11); each line serves one row of three binary cells. The three blue bit-input lines carry the write word from the MBR down into their columns; the three green output lines gather the addressed word's bits back to the MBR on a read. Stored words shown: address 00 holds 101, 01 holds 011, 10 holds 110 and 11 holds 100. Plain crossings of word lines and bit lines are no connection; dots mark the cell taps.", svg: dld73ArraySvg() },
]
