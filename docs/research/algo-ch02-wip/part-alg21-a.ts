import type { Block } from '../../../src/data/library/types'

/* Body figure — the RAM machine strip: the three instruction families as
   labelled bands over a one-at-a-time execution lane, the constant-cost
   tick riding every instruction. */
function alg21RamCensusSvg(): string {
  const band = (y: number, name: string, items: string, fill: string, stroke: string): string =>
    `<rect x="20" y="${y}" width="470" height="44" rx="8" fill="${fill}"/>
<rect x="20" y="${y}" width="470" height="44" rx="8" fill="none" stroke="${stroke}" stroke-width="1.5"/>
<text x="34" y="${y + 26}" font-size="12.5" font-weight="700" fill="#1e293b">${name}</text>
<text x="150" y="${y + 26}" font-size="12" fill="#334155">${items}</text>`
  return `<svg viewBox="0 0 760 300" role="img" aria-label="The RAM model as three instruction bands over a one-instruction-at-a-time lane: arithmetic (add, subtract, multiply, divide, remainder, floor, ceiling), data movement (load, store, copy), and control (branch, call, return); each instruction costs one constant-time tick; the honesty caveats named below — caches, unequal instruction prices, compiler rewrites." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="380" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">THE RAM MACHINE — one instruction at a time, each a constant-cost tick</text>
  ${band(46, 'ARITHMETIC', 'add · subtract · multiply · divide · remainder · floor · ceiling', '#e2e8f0', '#2563eb')}
  ${band(100, 'DATA MOVEMENT', 'load · store · copy — any register, any address', '#e2e8f0', '#059669')}
  ${band(154, 'CONTROL', 'conditional branch · unconditional branch · call · return', '#e2e8f0', '#7c3aed')}
  <rect x="510" y="46" width="120" height="152" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
  <text x="570" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">the clock</text>
  <line x1="530" y1="92" x2="610" y2="92" stroke="#d97706" stroke-width="2"/>
  <text x="570" y="110" text-anchor="middle" font-size="11.5" fill="#64748b">every instruction</text>
  <text x="570" y="126" text-anchor="middle" font-size="11.5" fill="#64748b">costs the same</text>
  <text x="570" y="142" text-anchor="middle" font-size="11.5" fill="#64748b">constant time</text>
  <text x="570" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">the tick</text>
  <text x="380" y="238" text-anchor="middle" font-size="12" fill="#64748b">the honesty band — caches are hierarchical, division really costs more than addition,</text>
  <text x="380" y="256" text-anchor="middle" font-size="12" fill="#64748b">and compilers rewrite your code: the model is an abstraction priced for prediction</text>
</svg>`
}

/* Body figure — the three-case ladder: worst / our witness / best as three
   rows of counted comparison cells for insertion sort on n = 6. */
function alg21ThreeCaseLadderSvg(): string {
  const cells = (n: number, fill: string, stroke: string): string => {
    let s = ''
    for (let i = 0; i < n; i++) {
      s += `<rect x="${130 + i * 26}" y="0" width="22" height="22" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`
    }
    return s
  }
  const row = (y: number, label: string, sub: string, n: number, fill: string, stroke: string, tail: string): string =>
    `<g transform="translate(0,${y})">
    ${cells(n, fill, stroke)}
    <text x="16" y="15" font-size="12.5" font-weight="700" fill="#1e293b">${label}</text>
    <text x="16" y="30" font-size="11" fill="#64748b">${sub}</text>
    <text x="${130 + n * 26 + 14}" y="15" font-size="12" fill="#334155">${tail}</text>
  </g>`
  return `<svg viewBox="0 0 760 320" role="img" aria-label="The three-case ladder for insertion sort on six keys: the worst case (reversed input) costs fifteen comparisons and fifteen moves; the banked chapter-one witness array 47 33 91 28 55 12 sits between at twelve comparisons and ten moves; the best case (already sorted) costs five comparisons and zero moves." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="380" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">THE THREE-CASE LADDER — insertion sort priced on n = 6</text>
  <text x="380" y="46" text-anchor="middle" font-size="12" fill="#64748b">each cell is one comparison: the inner-loop sum n(n-1)/2 = 15 derived below</text>
  <g transform="translate(0,64)">
    ${row(0, 'WORST', 'reversed input', 15, '#e2e8f0', '#dc2626', '15 comparisons · 15 moves')}
    ${row(44, 'OURS', 'the banked witness', 12, '#e2e8f0', '#2563eb', '12 comparisons · 10 moves')}
    ${row(88, 'BEST', 'already sorted', 5, '#e2e8f0', '#059669', '5 comparisons · 0 moves')}
  </g>
  <text x="380" y="234" text-anchor="middle" font-size="12" fill="#64748b">the key loop runs n - 1 = 5 times; the worst case walks every key to the front:</text>
  <text x="380" y="252" text-anchor="middle" font-size="12" fill="#64748b">2 + 3 + 4 + 5 + 6 = 20 shifts of position but 1 + 2 + 3 + 4 + 5 = 15 comparisons</text>
  <text x="380" y="270" text-anchor="middle" font-size="12" fill="#64748b">— each key at position j compares against the sorted run until it fails or falls off,</text>
  <text x="380" y="288" text-anchor="middle" font-size="12" fill="#64748b">so the worst case prices the inner sum at j - 1 per key for j = 2 through n</text>
</svg>`
}

export const blocks21a: Block[] = [
  {
    kind: 'heading',
    text: 'The unit of the calculus: what is one step?',
  },
  {
    kind: 'para',
    text: 'Chapter 1 ended with a promise and a number. The promise: the hand counts we priced there — sixteen looks against five, two laptops racing at $10^9$ and $10^8$ steps per second, an insertion walk closing at twelve comparisons and ten shifts — would grow into a calculus. The number: at $n = 1{,}000{,}000$ the quadratic method costs a trillion steps and the $n \\lg n$ method costs 19,931,569, a factor of 50,171.7 between them. This chapter is the calculus that makes such sentences precise. But a calculus needs a unit before it needs a theorem, and the unit of ours is deceptively plain: **one step**. Before any growth class can be honestly claimed, we must agree what the machine charges for, and what it politely ignores.',
  },
  {
    kind: 'para',
    text: 'The agreement has a name: the **random-access machine**, or RAM model. It is not a photograph of your laptop. It is a contract — an abstraction chosen because it predicts behaviour well while staying simple enough to reason about. The contract has three clauses, and every clause is an honesty decision.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The RAM census (the three-clause contract)',
    text: 'First: the machine executes **one instruction at a time** — no concurrency, no parallel lanes, no work smuggled into a single "instruction". Second: **every instruction takes a constant amount of time** — the same tick for a load as for a division. Third: the honest instruction set covers exactly three families: **arithmetic** (add, subtract, multiply, divide, remainder, floor, ceiling), **data movement** (load, store, copy between any register and any memory address), and **control** (conditional and unconditional branch, subroutine call and return). Running time, under this contract, is simply the **number of primitive operations executed** — we count instructions, never seconds.',
  },
  {
    kind: 'figure',
    caption: 'The RAM machine as three instruction bands over a one-at-a-time lane. The tick to the right is the contract\'s second clause: every instruction, whatever its family, costs the same constant time.',
    svg: alg21RamCensusSvg(),
  },
  {
    kind: 'heading',
    text: 'The honesty band: what the model refuses to see',
  },
  {
    kind: 'para',
    text: 'Each clause of the contract is false of real silicon, and the analysis community knows it. A division on a real processor costs more cycles than an addition. Memory is hierarchical — the word in a register arrives in a nanosecond, the word pulled from DRAM may arrive a hundred times later, and the cache between them changes the price of the "same" load depending on what you touched a moment ago. Compilers reorder, fuse and delete your instructions; the code you wrote is not the code that runs. None of this is hidden. The model is kept because, for the algorithms this book prices, the counts it produces **track the real machines** closely enough to rank methods correctly — and ranking methods correctly is the entire point. When two candidate algorithms differ by a factor of fifty thousand, the difference survives every cache and compiler on earth. The contract is an instrument calibrated for that job.',
  },
  {
    kind: 'para',
    text: 'There is a second, quieter honesty decision inside the phrase "input size". The notion of size depends on the problem being priced: two arrays being multiplied are measured by their dimensions, a polynomial by its degree, a graph by its vertices and edges. The analysis discipline names the size measure before it counts anything, because a running-time claim without a size measure is not a claim at all.',
  },
  {
    kind: 'figure',
    caption: 'The three-case ladder on the six-key witness: the reversed worst case at 15 · 15, our banked witness between at 12 · 10, the already-sorted best case at 5 · 0 — each cell one comparison, the inner-loop sum derived beneath.',
    svg: alg21ThreeCaseLadderSvg(),
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Worst, average, best — and why the usual contract is the worst case',
    text: 'For a fixed size $n$, an algorithm\'s running time varies with the input itself: an already-sorted array and a reversed array are both "size six", and insertion sort prices them very differently. The **best case** is the floor under the friendliest input; the **average case** prices an expectation over some assumed distribution of inputs; the **worst case** bounds the running time from above for *any* input of size $n$. The worst case is the usual contract because it asks for no beliefs about where inputs come from, and because for many algorithms the worst case occurs often in practice. When chapter 4 prices the sorting census, every class quoted there is a worst-case class unless the text says otherwise.',
  },
]
