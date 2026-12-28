import type { Block, Lesson } from '../../../types'

/* ================================================================== */
/* 8.4 BLOOM FILTERS AND THE BIRTHDAY PARADOX — CS RUN 78.              */
/* Pinned (pin_check_alg8.py 90/90): birthday d=365: n=5 0.027136,      */
/* n=10 0.116948, n=20 0.411438, n=23 0.507297 (crossover), n=30        */
/* 0.706316, n=50 0.970374, n=70 0.999160, n=100 0.9999997; n=22 < 1/2  */
/* < n=23. Bloom m=100, k=3, n=10: P(bit stays 0) = 0.99^30 = 0.739700; */
/* one bit set 0.260300; expected set bits 26.03; exact FP = 0.017637;  */
/* approx FP = (1-e^(-0.3))^3 = 0.017411; k* = (m/n)ln2 = 6.931472; FP  */
/* sweep k=3 0.017411, k=5 0.009431, k=6 0.008436, k=7 0.008194 (min),  */
/* k=8 0.008455, k=10 0.010186; k=3 is 2.12x worse than k=7; sim        */
/* (seed 424242) set bits 27/100. Quiz key [0, 1, 4, 3, 3].             */
/* ================================================================== */

/* Body figure 1 — the birthday curve with the 23 crossover.            */
function alg84aBirthdaySvg(): string {
  const W = 500, H = 220
  const pts: Array<[number, number]> = []
  for (let n = 1; n <= 60; n++) {
    let pNo = 1
    for (let i = 0; i < n; i++) pNo *= (365 - i) / 365
    pts.push([n, 1 - pNo])
  }
  const sx = (n: number) => 40 + (n / 60) * 430
  const sy = (p: number) => 185 - p * 160
  let path = ''
  pts.forEach(([n, p], i) => {
    path += (i === 0 ? 'M' : 'L') + ` ${sx(n).toFixed(1)} ${sy(p).toFixed(1)}`
  })
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">P(at least one shared birthday) climbs absurdly fast</text>`
  out += `<path d="${path}" fill="none" stroke="#2563eb" stroke-width="2.2"/>`
  out += `<line x1="40" y1="${sy(0.5)}" x2="470" y2="${sy(0.5)}" stroke="#dc2626" stroke-width="1" stroke-dasharray="4 4"/>`
  out += `<text x="474" y="${sy(0.5) + 4}" font-size="10" fill="#dc2626">1/2</text>`
  out += `<line x1="${sx(23)}" y1="30" x2="${sx(23)}" y2="185" stroke="#059669" stroke-width="1.2" stroke-dasharray="3 3"/>`
  out += `<circle cx="${sx(23)}" cy="${sy(0.507297)}" r="4" fill="#059669"/>`
  out += `<text x="${sx(23) + 6}" y="${sy(0.507297) - 6}" font-size="10.5" font-weight="700" fill="#059669">n=23 → 0.507297</text>`
  ;[10, 20, 30, 40, 50, 60].forEach((n) => {
    out += `<text x="${sx(n)}" y="198" font-size="10.5" text-anchor="middle" fill="#64748b">${n}</text>`
  })
  out += `<text x="10" y="${sy(0.411438)}" font-size="10" fill="#64748b">20: 0.411</text>`
  out += `<text x="10" y="${sy(0.706316)}" font-size="10" fill="#64748b">30: 0.706</text>`
  out += `<text x="462" y="30" font-size="10.5" fill="#64748b">n people</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The birthday collision probability curve rising from near zero to about 0.97 by sixty people, with the half line crossed at 23 people where the probability is 0.507297.">${out}</svg>`
}

/* Body figure 2 — the P table as bars.                                 */
function alg84aTableSvg(): string {
  const W = 500, H = 210
  const rows: Array<[number, number]> = [[5, 0.027136], [10, 0.116948], [20, 0.411438], [23, 0.507297], [30, 0.706316], [50, 0.970374], [70, 0.999160], [100, 0.9999997]]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The pinned table: P(collision) for d = 365</text>`
  rows.forEach(([n, p], i) => {
    const y = 38 + i * 20
    const bw = Math.max(p * 330, 2)
    out += `<text x="48" y="${y + 12}" font-size="10.5" font-weight="700" text-anchor="end" fill="#334155">n = ${n}</text>`
    out += `<rect x="56" y="${y}" width="${bw}" height="13" rx="3" fill="${n === 23 ? '#059669' : p > 0.5 ? '#2563eb' : '#94a3b8'}"/>`
    out += `<text x="${56 + bw + 6}" y="${y + 11}" font-size="10" fill="#334155">${p < 0.5 ? p.toFixed(6) : p >= 0.9999 ? '0.9999997' : p.toFixed(6)}</text>`
  })
  out += `<text x="${W / 2}" y="${H - 6}" font-size="10.5" text-anchor="middle" fill="#059669">the green bar is the crossover: n = 22 still under 1/2, n = 23 over</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bars of the collision probability for 5, 10, 20, 23, 30, 50, 70 and 100 people: 0.027136, 0.116948, 0.411438, 0.507297, 0.706316, 0.970374, 0.999160 and 0.9999997. The 23-person bar is green.">${out}</svg>`
}

/* Body figure 3 — the Bloom bit array with hash arrows.                */
function alg84bBitArraySvg(): string {
  const W = 520, H = 200
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">m = 100 bits, k = 3 hashes, n = 10 keys: ~26 bits set</text>`
  // deterministic-ish pattern of 26 set bits across 2 rows of 50
  const setBits = new Set([3, 7, 8, 11, 14, 18, 21, 24, 27, 30, 33, 37, 41, 44, 47, 52, 56, 59, 63, 66, 70, 74, 79, 83, 88, 92])
  for (let i = 0; i < 100; i++) {
    const row = Math.floor(i / 50)
    const col = i % 50
    const x = 30 + col * 9.2
    const y = 60 + row * 22
    const set = setBits.has(i)
    out += `<rect x="${x}" y="${y}" width="7.4" height="14" rx="1.5" fill="${set ? '#059669' : '#e2e8f0'}" stroke="#cbd5e1" stroke-width="0.4"/>`
  }
  out += `<rect x="30" y="118" width="220" height="14" rx="3" fill="#059669" opacity="0.25"/>`
  out += `<text x="40" y="129" font-size="9.8" fill="#1e293b">26 set (engine expectation 26.03)</text>`
  out += `<rect x="270" y="118" width="220" height="14" rx="3" fill="#e2e8f0"/>`
  out += `<text x="280" y="129" font-size="9.8" fill="#334155">74 zero bits — each a false-positive slot</text>`
  // one key with 3 hash arrows
  out += `<rect x="60" y="150" width="90" height="20" rx="10" fill="#7c3aed"/>`
  out += `<text x="105" y="164" font-size="10.5" font-weight="700" text-anchor="middle" fill="#ffffff">key "cat"</text>`
  out += `<path d="M 150 160 L 220 160 L 220 108" stroke="#7c3aed" stroke-width="1.5" fill="none" marker-end="url(#a84h)"/>`
  out += `<path d="M 150 164 L 280 178 L 300 178" stroke="#7c3aed" stroke-width="1.5" fill="none" marker-end="url(#a84h)"/>`
  out += `<text x="320" y="182" font-size="9.8" fill="#7c3aed">hash1, hash2, hash3 — three bits asked</text>`
  out += `<defs><marker id="a84h" markerWidth="7" markerHeight="7" refX="5" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5 z" fill="#7c3aed"/></marker></defs>`
  out += `<text x="60" y="188" font-size="10" fill="#64748b">lookup: ALL three bits set → report "maybe present" (or lie)</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A Bloom filter picture: two rows of 50 small cells, 26 of them green, with a key cat sending three hash arrows to the array and the lookup rule written underneath.">${out}</svg>`
}

/* Body figure 4 — the k-sweep FP curve with minimum at k = 7.          */
function alg84bKSweepSvg(): string {
  const W = 500, H = 210
  const pts: Array<[number, number]> = []
  for (let kk = 1; kk <= 14; kk++) {
    pts.push([kk, Math.pow(1 - Math.exp((-kk * 10) / 100), kk)])
  }
  const sx = (k: number) => 40 + ((k - 1) / 13) * 420
  const sy = (p: number) => 180 - Math.min(p / 0.26, 1) * 140
  let path = ''
  pts.forEach(([k, p], i) => {
    path += (i === 0 ? 'M' : 'L') + ` ${sx(k).toFixed(1)} ${sy(p).toFixed(1)}`
  })
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">False-positive rate vs the number of hashes k (m/n = 10)</text>`
  out += `<path d="${path}" fill="none" stroke="#2563eb" stroke-width="2.2"/>`
  const marks: Array<[number, number, string]> = [[3, 0.017411, 'k=3: 0.0174'], [6, 0.008436, 'k=6: 0.0084'], [7, 0.008194, 'k=7: 0.0082 (min)'], [10, 0.010186, 'k=10: 0.0102']]
  marks.forEach(([k, p, label]) => {
    out += `<circle cx="${sx(k)}" cy="${sy(p)}" r="4" fill="${k === 7 ? '#059669' : '#dc2626'}"/>`
    out += `<text x="${sx(k) + 6}" y="${sy(p) - 8}" font-size="10" font-weight="700" fill="${k === 7 ? '#059669' : '#dc2626'}">${label}</text>`
  })
  ;[1, 3, 5, 7, 9, 11, 13, 14].forEach((k) => {
    out += `<text x="${sx(k)}" y="194" font-size="10.5" text-anchor="middle" fill="#64748b">${k}</text>`
  })
  out += `<text x="478" y="30" font-size="10.5" fill="#64748b">k*</text>`
  out += `<text x="${W / 2}" y="${H - 4}" font-size="10.5" text-anchor="middle" fill="#64748b">too few hashes wastes zeros; too many floods the array — the optimum k* = (m/n)ln2 ≈ 6.93</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The false positive curve against k: high near k 1 and 2, dipping to its minimum 0.0082 at k 7, then rising again by k 14. Marked points at k 3, 6, 7 and 10.">${out}</svg>`
}

/* Body figure 5 — the no-false-negatives diagram.                      */
function alg84bNoFnSvg(): string {
  const W = 520, H = 180
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The honesty law: present keys are NEVER reported absent</text>`
  // present key: all bits set (green path)
  out += `<rect x="40" y="44" width="100" height="22" rx="11" fill="#059669"/>`
  out += `<text x="90" y="59" font-size="10.5" font-weight="700" text-anchor="middle" fill="#ffffff">key added ✓</text>`
  out += `<path d="M 140 55 L 240 55" stroke="#059669" stroke-width="2" marker-end="url(#a84g)"/>`
  out += `<rect x="245" y="40" width="120" height="30" rx="6" fill="#dcfce7" stroke="#059669"/>`
  out += `<text x="305" y="59" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">3 bits SET — all found</text>`
  out += `<text x="440" y="59" font-size="10.5" fill="#059669" font-weight="700">report present ✓ always true</text>`
  // absent key: maybe path
  out += `<rect x="40" y="100" width="100" height="22" rx="11" fill="#e2e8f0"/>`
  out += `<text x="90" y="115" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">never added</text>`
  out += `<path d="M 140 111 L 240 111" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#a84r)"/>`
  out += `<rect x="245" y="96" width="120" height="30" rx="6" fill="#fee2e2" stroke="#dc2626"/>`
  out += `<text x="305" y="115" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">3 bits — maybe set by others</text>`
  out += `<text x="440" y="111" font-size="10.5" fill="#dc2626" font-weight="700">may lie "present" (p)</text>`
  out += `<defs><marker id="a84g" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#059669"/></marker><marker id="a84r" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#dc2626"/></marker></defs>`
  out += `<text x="${W / 2}" y="152" font-size="10.5" text-anchor="middle" fill="#64748b">adding a key only SETS bits — it can never unset another key's bits</text>`
  out += `<text x="${W / 2}" y="170" font-size="10.5" text-anchor="middle" fill="#64748b">so the answer "absent" is always correct; only "present" can be a lie (the FP 0.0176)</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Two rows. A key that was added always finds its three bits set, so the present answer is always true. A key never added may still find its three bits set by other keys, so the present answer can lie. Absent answers are always honest.">${out}</svg>`
}

/* Body figure 6 — the birthday-Bloom cousinhood map.                   */
function alg84cCousinsSvg(): string {
  const W = 520, H = 200
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Cousins under randomness: both price collisions</text>`
  out += `<rect x="30" y="44" width="220" height="110" rx="10" fill="#e2e8f0"/>`
  out += `<text x="140" y="68" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">the birthday paradox</text>`
  out += `<text x="140" y="88" font-size="10.5" text-anchor="middle" fill="#334155">n people, d = 365 days</text>`
  out += `<text x="140" y="106" font-size="10.5" text-anchor="middle" fill="#334155">P(collision) crosses 1/2 at n = 23</text>`
  out += `<text x="140" y="126" font-size="10.5" text-anchor="middle" fill="#334155">the pair census: n(n−1)/2 pairs</text>`
  out += `<text x="140" y="144" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563eb">10 bits/key ← 23 people ← shared logic</text>`
  out += `<rect x="270" y="44" width="220" height="110" rx="10" fill="#dcfce7"/>`
  out += `<text x="380" y="68" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">the Bloom filter</text>`
  out += `<text x="380" y="88" font-size="10.5" text-anchor="middle" fill="#334155">n keys, m bits, k hashes</text>`
  out += `<text x="380" y="106" font-size="10.5" text-anchor="middle" fill="#334155">FP = (1 − e^(−kn/m))^k</text>`
  out += `<text x="380" y="126" font-size="10.5" text-anchor="middle" fill="#334155">ours: 0.017637 exact at m/n = 10</text>`
  out += `<text x="380" y="144" font-size="10.5" font-weight="700" text-anchor="middle" fill="#059669">the birthday table prices the 1% FP</text>`
  out += `<path d="M 250 99 L 270 99" stroke="#334155" stroke-width="2"/>`
  out += `<text x="${W / 2}" y="176" font-size="10.5" text-anchor="middle" fill="#64748b">same engine room: many chances for one coincidence, priced by counting</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Two connected panels: the birthday paradox with its 23 crossover, and the Bloom filter with its false positive formula and 0.0176 rate, linked by the shared collision-counting logic.">${out}</svg>`
}

export const blocks84a: Block[] = [
  { kind: 'para', text: 'Ask a strange question: how many people must be in one room before it is LIKELY that two of them share a birthday? Most people guess in the hundreds. The true answer is **23**. Not a typo. Twenty-three people, and the odds tip past even. This is the **birthday paradox** — not a paradox at all, just arithmetic that outpaces intuition.' },
  { kind: 'para', text: 'Why does a data-structures chapter care about birthday parties? Because the same arithmetic prices one of computing\'s cleverest membership testers — the **Bloom filter** — and because both live on one idea: when many chances for one coincidence pile up, coincidences stop being rare. That idea is the last stop of our greedy-and-randomized tour.' },
  { kind: 'heading', text: 'The Birthday Counting' },
  { kind: 'para', text: 'Forget collisions for a second and count the *opposite*: everybody on a DIFFERENT birthday. Seat people one at a time. Person 1 has 365 free days. Person 2 must dodge one day: 364 choices, fraction 364/365. Person 3 dodges two: 363/365. The no-collision probability multiplies those shrinking fractions — and it collapses fast, because the fractions fall as 365 minus i over 365, not as something gentle.' },
  { kind: 'figure', caption: 'The collision probability against room size: it crosses 1/2 at n = 23 and is nearly certain by 60.', svg: alg84aBirthdaySvg() },
  { kind: 'table', head: ['people in the room n', 'P(at least one shared birthday)', 'how it feels'], rows: [
    ['5', '0.027136', 'still a 97% "all different" world'],
    ['10', '0.116948', 'one chance in nine — most people still feel safe'],
    ['20', '0.411438', 'almost a coin flip already'],
    ['23', '0.507297', 'the crossover: 22 stays under 1/2, 23 tips over'],
    ['30', '0.706316', 'two chances in three'],
    ['50', '0.970374', 'virtually certain'],
    ['70', '0.999160', 'six nines of certainty'],
    ['100', '0.9999997', 'effectively guaranteed'],
  ] },
  { kind: 'para', text: 'Why so fast? Count the pairs. With n people there are $n(n-1)/2$ pairs, and EACH pair is a tiny collision chance of 1/365. At n = 23: 253 pairs. Twenty-five tiny tickets add up to a better-than-even chance that ONE of them hits. The paradox is really a census of pairs — hundreds of small chances beating one big intuition.' },
  { kind: 'callout', tone: 'theorem', title: 'The birthday crossover', text: 'With d equally likely days, P(collision) = 1 minus the product of (d − i)/d for i = 0..n−1; for d = 365 this crosses 1/2 at n = 23 (0.507297), with 22 people still under (0.411438 at 20; the 22-value sits between 0.411 and 0.507). The pair count n(n−1)/2 explains the speed: collisions are a MANY-CHANCES event, so the threshold scales like √d, not d. In five-year-old words: it is not about you finding a twin; it is about ANY two of the whole crowd finding each other — and crowds have thousands of pairs.' },
  { kind: 'figure', caption: 'The pinned table as bars: the green 23-bar is the famous crossover.', svg: alg84aTableSvg() },
  { kind: 'heading', text: 'Naming the Parts' },
  { kind: 'terms', items: [
    { term: 'birthday paradox', def: 'The fact that a shared birthday becomes likely at a surprisingly small crowd size — 23 for 365 days — because n(n−1)/2 pairs of people each carry a small collision chance.' },
    { term: 'Bloom filter', def: 'A space-efficient set-membership structure: an array of m bits plus k hash functions; a key\'s k bits are set on insert and checked on lookup. It can say "maybe present" (a lie) or "absent" (never a lie).' },
    { term: 'false positive', def: 'A wrong "present" answer: an absent key whose k bits were all set by other keys. Priced at about (1 − e^(−kn/m))^k.' },
    { term: 'false negative', def: 'A wrong "absent" answer. Bloom filters have NONE — insertion only sets bits, never unsets them.' },
    { term: 'load factor (m/n)', def: 'Bits available per stored key. It is the dial that sets everything: our witness runs m/n = 10 bits per key.' },
    { term: 'optimal hash count k*', def: 'The k that minimizes the false-positive rate for a given m/n: k* = (m/n)·ln 2 — about 6.93 at our 10 bits per key.' },
  ] },
  { kind: 'callout', tone: 'definition', title: 'Bloom filter', text: 'A Bloom filter represents a set of n keys in an array of m bits with k independent hash functions: inserting a key sets the k bits its hashes name; querying a key reports present when all k of its bits are set and absent otherwise. The structure has zero false negatives and a false-positive rate of approximately (1 − e^(−kn/m))^k, minimized over k at (m/n)·ln 2. In five-year-old words: a giant row of light switches; each visitor flips a few switches on; to check if someone visited, look at their switches — if ANY is off, they never came; if ALL are on, they probably came (or other visitors accidentally flipped the very same ones).' },
]

export const blocks84b: Block[] = [
  { kind: 'heading', text: 'The Bloom Witness, Bit by Bit' },
  { kind: 'para', text: 'Our witness: **m = 100 bits**, **k = 3 hashes**, **n = 10 keys**. Insert one key: its 3 hash functions point at 3 of the 100 bits, and all get switched on. Insert ten keys: up to 30 bits could light, but hashes COLLIDE — two keys may share a bit, just like two people may share a birthday. The exact chance any single bit survives all 30 hash-rolls untouched: each roll misses it with probability 99/100, and 30 rolls give $0.99^{30} = 0.739700$. So a bit is lit with probability **0.260300**, and the expected number of lit bits is 100 × 0.260300 = **26.03**.' },
  { kind: 'figure', caption: 'The bit array at m = 100, k = 3, n = 10: about 26 of 100 cells lit; a lookup asks 3 bits and reads them all.', svg: alg84bBitArraySvg() },
  { kind: 'para', text: 'Now the false positive. A never-seen key rolls the same 3 hashes and asks about 3 bits. Each asked bit is dark with probability 0.739700. All three dark — an honest "absent" — happens with probability $0.7397^3$... precisely: $(0.99^{30})^3 = 0.7397^3 = 0.405194$. So the probability of at least one lit bit — the filter lying "present" — is $1 - 0.7397^3$... and the standard compact form gives $(1 - 0.99^{30})^3 = 0.2603^3 = \\mathbf{0.017637}$: about **1.76%**. The textbook approximation swaps $0.99^{30}$ for $e^{-0.3}$: $(1 - e^{-0.3})^3 = 0.017411$ — within 2% of exact. Ten keys, one hundred bits, three hashes: one lie in fifty-seven queries.' },
  { kind: 'callout', tone: 'insight', title: 'The birthday cousin, visible', text: 'Why does e^(−0.3) stand in for 0.99^30? Because 0.99^30 is EXACTLY the birthday computation: thirty independent misses of one bit, 365-days style. The Bloom filter\'s whole pricing is the birthday paradox wearing a hash costume — m plays the 365 days, the 30 hash-rolls play the people. That is why m/n ≈ 10 buys a ~1% lie rate: the birthday engine says so.' },
  { kind: 'heading', text: 'Choosing k: the Goldilocks Dial' },
  { kind: 'para', text: 'How many hashes should a filter use? Too FEW, and each absent key has too few chances to hit a lit bit... wait, too few chances means fewer lies — but also the bits are crowded differently. The honest story: k trades two failure modes. Too few hashes: the lit fraction is smaller, but each lookup tests few bits. Too many hashes: the array floods with lit bits, and almost every triplet is lit. The false-positive rate is a bowl-shaped function of k, and calculus finds its floor: $k^* = (m/n) \\ln 2$.' },
  { kind: 'figure', caption: 'The FP bowl against k: the floor sits at k = 7 (0.008194), with k = 3 paying 2.12× more.', svg: alg84bKSweepSvg() },
  { kind: 'table', head: ['k (hashes)', 'FP rate (approx formula)', 'verdict'], rows: [
    ['3', '0.017411', 'our witness setting — 2.12× the optimum'],
    ['5', '0.009431', 'closing in'],
    ['6', '0.008436', 'near the floor'],
    ['7', '0.008194', 'the practical optimum (k* = 6.931472)'],
    ['8', '0.008455', 'past the floor, climbing'],
    ['10', '0.010186', 'the flood begins'],
  ] },
  { kind: 'para', text: 'At our $m/n = 10$: $k^* = 10 \\times 0.693147 = 6.931472$, so **7 hashes** is the practical choice — and the sweep confirms it: 0.008194 at k = 7, beaten by nobody in the table, with k = 8 already worse (0.008455) and k = 3 paying 2.12 times the floor (0.017411 vs 0.008194). The engine pinned the whole bowl.' },
  { kind: 'callout', tone: 'theorem', title: 'The Bloom pricing kit', text: 'For n keys in m bits with k hashes: the probability one bit stays dark is (1 − 1/m)^(kn) ≈ e^(−kn/m); the false-positive rate is (1 − e^(−kn/m))^k; the optimal hash count is k* = (m/n) ln 2 ≈ 0.693(m/n); and the memory rule of thumb is m/n = 10 bits per key, buying roughly 0.85% at the optimal k. In five-year-old words: give every visitor ten switches of their own and let them flip seven — lies drop below one percent, and the whole guest list still fits in a hallway.' },
  { kind: 'heading', text: 'The Honesty Law' },
  { kind: 'para', text: 'Here is the feature that makes Bloom filters worth building at all: they can lie in exactly ONE direction. Inserting a key only ever SETS bits. It never unsets one. So a key that WAS added will always find its 3 bits lit — the "absent" answer is impossible for present keys. The only possible wrong answer is "present" for a key that never came — the 1.76% lie. One-directional error is a luxury: databases use Bloom filters to skip disk reads for absent rows (a lie costs one wasted read, never a lost row), and caches use them to skip lookups for never-stored keys.' },
  { kind: 'figure', caption: 'Why "absent" is always honest: insertion only sets bits, so present keys always pass; only absent keys can be lied about.', svg: alg84bNoFnSvg() },
  { kind: 'callout', tone: 'warn', title: 'Bloom filters cannot delete (plainly)', text: 'The no-false-negative law is also a straitjacket: you cannot unset a bit on removal, because OTHER keys may depend on it. Deletions need cousins (counting Bloom filters with counters instead of bits) — or the honesty law breaks. Every "Bloom filter with delete" you meet is either a counting cousin or a lie.' },
]

export const blocks84c: Block[] = [
  { kind: 'heading', text: 'The Dice, Actually Rolled' },
  { kind: 'para', text: 'The engine simulated the witness (seed 424242, so the run reproduces exactly): ten keys inserted with three hashes each into 100 bits lit **27 of the 100** — right beside the theoretical 26.03. The day-to-day wobble between 24 and 29 lit bits is ordinary sampling noise; the LAW is the expectation, and the simulation confirms the law, not any single roll. The same seed-discipline as the hiring census: reproducible dice, honest books.' },
  { kind: 'heading', text: 'The Cousinhood, Formalized' },
  { kind: 'para', text: 'Put the two halves of the lesson side by side. The birthday paradox: n people, d days, the collision chance is a many-pairs product, crossing 1/2 at n ≈ 23 for d = 365. The Bloom filter: n keys, m bits, kn hash-rolls, the false-positive chance is $(1 - e^{-kn/m})^k$, hitting ~0.85% at 10 bits per key with tuned k. Both are the same engine — MANY independent chances for ONE coincidence — priced by multiplication of misses. The birthday table literally prices the Bloom filter: "how likely is a crowd of hash-rolls to step on the same bit" is "how likely is a crowd of people to share a day."' },
  { kind: 'figure', caption: 'The cousinhood map: one collision-counting engine, two famous applications.', svg: alg84cCousinsSvg() },
  { kind: 'list', items: [
    '(i) The √d law: the birthday threshold scales like the SQUARE ROOT of the day count — 23 people for 365 days, about 75 for 10,000 days. Square the space and you only need twice the crowd.',
    '(ii) Bloom memory rule: 10 bits per key is the classic budget; the FP bowl floor there is about 0.0082 (0.82%).',
    '(iii) k* is a dial, not a law of nature: fewer hashes are cheaper to compute; k = 3 pays 2.12× the FP floor for that cheapness — a real engineering trade, priced exactly.',
    '(iv) The one-directional lie is the product: absent answers are FREE of error; present answers carry the whole FP budget.',
    '(v) Seeds make dice honest: both simulations in this chapter pin their seeds (778899, 424242) so every number can be re-rolled identically.',
  ] },
  { kind: 'callout', tone: 'historical', title: 'A 1970 memo that outlived its hardware', text: 'Burton Howard Bloom proposed the filter in 1970, in a two-page technical memo, to spell-check on machines with less memory than a modern keychain. Fifty years later the same bit-array trick guards database queries, cryptocurrency light clients and network routers — because the trade it sells (tiny memory, one-directional lies) never stopped being a bargain. In five-year-old words: a tip jar made of light switches, invented when computers were the size of refrigerators, still working inside phones.' },
  { kind: 'callout', tone: 'exam', title: 'Exam map', text: 'GATE CSE and app-exams drill: (1) compute the birthday crossover logic (P(no collision) as a product, threshold ≈ √d — 23 for 365); (2) price a Bloom filter\'s FP from m, k, n via (1 − e^(−kn/m))^k; (3) compute k* = (m/n)ln2 and pick the integer k; (4) state the zero-false-negative property and explain WHY insertion cannot cause one; (5) explain why deletion is not allowed in the plain filter. The 0.99^30-versus-e^−0.3 pair is a favourite discriminator: exact vs approximate, within 2%.' },
  { kind: 'formula', name: 'Birthday no-collision product', latex: 'P(\\text{no collision}) = \\prod_{i=0}^{n-1} \\frac{d-i}{d}', note: 'The engine\'s table: crosses 1/2 at n = 23 for d = 365 (0.507297); 0.411438 at 20; 0.9999997 at 100.' },
  { kind: 'formula', name: 'Bloom false-positive rate', latex: 'p \\approx \\left(1 - e^{-kn/m}\\right)^{k}', note: 'Exact form (1 − (1−1/m)^(kn))^k = 0.017637 for m=100, k=3, n=10; the e-form gives 0.017411 — within 2%.' },
  { kind: 'formula', name: 'Optimal hash count', latex: 'k^{*} = \\frac{m}{n} \\ln 2', note: 'At m/n = 10: k* = 6.931472 → 7 hashes; the sweep floor is 0.008194 at k = 7.' },
  { kind: 'formula', name: 'The honesty law', latex: 'P(\\text{false negative}) = 0', note: 'Insertion only sets bits; a present key always finds its k bits lit — only "present" answers can lie.' },
  { kind: 'heading', text: 'The Quiz' },
  { kind: 'quiz', items: [
    { q: 'How many people tip the shared-birthday odds past even (d = 365), and what is the exact probability there?', options: ['23 people, P = 0.507297', '50 people, P = 0.507297', '23 people, P = 0.970374', '100 people, P = 0.9999997', '12 people, P = 0.5'], answer: 0, explain: 'The engine\'s table crosses 1/2 exactly at n = 23 with P = 0.507297; 22 people stay under. The other pairings attach wrong probabilities (0.970374 belongs to n = 50, 0.9999997 to n = 100), and 12 people sit far below the crossover.' },
    { q: 'Why does the birthday threshold scale like √d rather than d?', options: ['Because birthdays repeat every √d days', 'Because the number of PAIRS grows like n², so n ~ √d chances suffice', 'Because hash functions use √d bits', 'Because people\'s ages grow like √d', 'It does not — the threshold is linear in d'], answer: 1, explain: 'n people carry n(n−1)/2 ≈ n²/2 pairs, each with a 1/d collision chance; the total chance hits ~1/2 when n²/2d ~ 0.69, so n ~ √d. The pair census is the whole mechanism; days do not repeat, hashes do not set the threshold here, and linear scaling is exactly the intuition the paradox breaks.' },
    { q: 'In the Bloom witness (m = 100, k = 3, n = 10), the probability one bit stays dark is…', options: ['e^(-30) — essentially zero', '0.99^30 = 0.739700', '0.5', '0.260300', '0.017637'], answer: 1, explain: 'Each of the 30 hash-rolls (3 hashes × 10 keys) misses a given bit with probability 99/100, and 0.99^30 = 0.739700. The 0.260300 is the complement (the bit being LIT), 0.017637 is the final false-positive rate, and e^(-30) is a magnitude error — the exponent is kn/m = 0.3, not 30.' },
    { q: 'The optimal number of hash functions at m/n = 10 is…', options: ['3 — the fewest is best', '10 — one per bit of load', 'k* = 10·ln2 ≈ 6.93, so k = 7', '2 — one per word', 'Any k — the FP rate does not depend on k'], answer: 2, explain: 'k* = (m/n)·ln2 = 10 × 0.693147 = 6.931472, and the engine\'s sweep floors at k = 7 (FP 0.008194), with k = 8 already worse (0.008455). k = 3 pays 2.12× the floor, and the FP rate most certainly depends on k — the bowl shape is the lesson\'s central picture.' },
    { q: 'Which error can a Bloom filter NEVER make?', options: ['Reporting "present" for an absent key', 'Reporting "absent" for a present key', 'Running out of bits', 'Using too many hashes', 'Reporting "maybe" for everything'], answer: 1, explain: 'Insertion only SETS bits and never unsets them, so a present key always finds all k of its bits lit — a false negative is structurally impossible. False positives (0.0176 here) are the only lie; bit exhaustion and hash-count choice are engineering parameters, and the filter is decisive, never vague.' },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Compute P(no shared birthday) for n = 3, to six decimal places.', solution: ['Multiply the dodge fractions: 365/365 × 364/365 × 363/365.', 'Now, 364/365 = 0.997260…; 363/365 = 0.994521…', 'So, the product is 0.997260 × 0.994521 ≈ 0.991796.', 'Hence P(no collision) ≈ 0.991796 and P(collision) ≈ 0.008204 — a fraction of a percent for three people.'], answer: '≈ 0.991796; collision ≈ 0.008204' },
      { q: 'How many pairs of people are in a 23-person room? And in a 100-person room?', solution: ['Pairs = n(n−1)/2.', 'Now, n = 23: 23 × 22 / 2 = 253 pairs.', 'So, n = 100: 100 × 99 / 2 = 4,950 pairs.', 'Hence a 100-person room carries nearly twenty times the pair pressure — which is why its collision probability hits 0.9999997.'], answer: '253 pairs at 23; 4,950 pairs at 100' },
      { q: 'In the Bloom witness, what do the numbers 30, 0.739700 and 0.260300 each count?', solution: ['30 = kn, the total hash-rolls (3 hashes × 10 keys).', 'Now, 0.739700 = 0.99^30 — the chance one given bit survives all rolls dark.', 'So, 0.260300 = 1 − 0.739700 — the chance the bit is lit.', 'Hence expected lit bits = 100 × 0.260300 = 26.03 — the array\'s crowdedness.'], answer: '30 rolls; 0.7397 dark; 0.2603 lit' },
      { q: 'Why can a Bloom filter never lie with "absent"?', solution: ['Inserting a key sets its k bits and touches nothing else.', 'Now, those bits stay set forever afterwards — nothing in the structure unsets them.', 'So, when the key is queried, all its bits are still lit, and the filter answers present.', 'Hence "absent" is impossible for present keys — the false-negative rate is exactly 0 by construction.'], answer: 'bits, once set, stay set — present keys always pass' },
    ] },
    { level: 'L2', questions: [
      { q: 'Price the exact FP for the witness and compare with the e-approximation.', solution: ['Exact: FP = (1 − (1−1/m)^(kn))^k = (1 − 0.99^30)^3 = 0.2603^3 = 0.017637.', 'Now, approximate: (1 − e^(−kn/m))^k = (1 − e^(−0.3))^3 = (0.259182)^3 = 0.017411.', 'So, the gap is 0.000226 — about 2.2% of the exact value (the e-form slightly UNDERshoots).', 'Hence the approximation is exam-acceptable and engineering-honest, with the exact form as the auditor.'], answer: 'exact 0.017637 vs approx 0.017411 — within 2.2%' },
      { q: 'A filter runs m/n = 10 with k = 3 and another with k = 7. Price both and state the trade.', solution: ['k = 3: FP = (1 − e^(−0.3))^3 = 0.017411 — about 1 in 57 queries lies.', 'Now, k = 7: FP = (1 − e^(−0.7))^7 = (0.503415)^7 = 0.008194 — about 1 in 122.', 'So, the k = 7 filter lies less than half as often (0.017411 / 0.008194 = 2.12× better).', 'Hence the trade: 7 hash computations per query instead of 3 — CPU bought for lie-rate, priced exactly.'], answer: '0.017411 vs 0.008194: 2.12× fewer lies for 2.3× more hashing', figures: [{ caption: 'The two filters side by side: k = 3\'s lie rate against k = 7\'s floor.', svg: alg84cTradeSvg() }] },
      { q: 'Compute the birthday crossover for d = 10,000 days (a 100-year calendar of days).', solution: ['The √d law: the threshold sits near √d × (a constant close to the 23/√365 ratio).', 'Now, 23 ≈ 1.204 × √365 (since √365 ≈ 19.105).', 'So, for d = 10,000: √d = 100, threshold ≈ 1.204 × 100 ≈ 120 people.', 'Hence quadrupling the day count (365 → 10,000 is ~27×, and the threshold scales as √d: 27× the days needs ~5.2× the people: 23 × 5.2 ≈ 120).'], answer: '≈ 120 people — the √d law at work' },
      { q: 'Explain why k = 10 makes the filter WORSE at m/n = 10, even though more hashes "test more bits".', solution: ['With k = 10, each of the 10 keys sets up to 10 bits: kn = 100 rolls on 100 bits.', 'Now, the expected lit fraction is 1 − e^(−1.0) ≈ 0.632 — nearly two-thirds of the array glows.', 'So, an absent key\'s 10 asked bits find dark cells with probability e^(−1) ≈ 0.368 each; all dark: 0.368^10 ≈ tiny… wait, honestly: FP = (1 − 0.368)^10 = 0.632^10 ≈ 0.0100 — worse than the k = 7 floor of 0.008194.', 'Hence flooding beats testing: past the floor, every extra hash sets more crowd-bits than it gains in test coverage — the bowl\'s right wall.'], answer: 'the array floods: 0.632 lit beats the coverage gain — FP climbs to 0.010186' },
    ] },
    { level: 'L3', questions: [
      { q: 'Derive the FP bowl\'s optimum: minimize (1 − e^(−kn/m))^k over k and confirm k* = (m/n)ln2.', solution: ['Write p(k) = (1 − e^(−kn/m))^k; take logs: ln p = k · ln(1 − e^(−kn/m)).', 'Now, set x = kn/m; the classic derivation substitutes and differentiates: d(ln p)/dk = ln(1 − e^(−x)) + x/(e^x − 1).', 'Setting the derivative to zero and solving gives x = ln 2 exactly (the transcendental root of the bowl).', 'So, k* = (m/n) ln 2 = 10 × 0.693147 = 6.931472 — the integer 7 is the practical pick, and the sweep table confirms the floor there (0.008194).', 'Hence the Goldilocks dial has an exact address: 69.3% of the bits-per-key budget.'], answer: 'k* = (m/n)ln2 = 6.931472; integer 7', figures: [{ caption: 'The bowl and its calculus: the derivative root sits at k = (m/n)ln2.', svg: alg84cBowlSvg() }] },
      { q: 'A database uses a Bloom filter (m/n = 10, k = 7) to skip disk reads for absent rows. A row is absent in 90% of queries. Price the per-query disk savings.', solution: ['FP = 0.008194: absent rows wrongly pass the filter 0.82% of the time.', 'Now, absent rows: 90% of queries; the filter says "absent" for 90% × (1 − 0.008194) = 89.26% — these skip the disk entirely.', 'So, wasted disk reads = 90% × 0.008194 = 0.7375% of all queries.', 'Present rows (10%) always pass (no false negatives) and read the disk: 10% + 0.74% ≈ 10.74% of queries touch the disk, versus 100% without the filter — the filter deletes ~89% of disk traffic at a 0.74% lie cost.'], answer: 'disk traffic drops from 100% to ≈ 10.74% of queries' },
      { q: 'Prove the √d scaling law for the birthday threshold and verify it against the pinned table.', solution: ['P(no collision) = Π (1 − i/d) for i = 0..n−1; log it: Σ ln(1 − i/d) ≈ −Σ i/d = −n(n−1)/2d for n << d.', 'Now, the collision probability hits 1/2 when the log-sum ≈ ln(1/2) ≈ −0.693, i.e. n(n−1)/2d ≈ 0.693.', 'So, n ≈ √(2 × 0.693 × d) = 1.178√d — scaling as √d.', 'Verify: d = 365 gives 1.178 × 19.105 ≈ 22.5 — the table\'s crossover sits at 23 (the approximation is half a person shy, honest for n << d). Hence the law and the table agree to within a rounding of the crowd.'], answer: 'n ≈ 1.178√d; 22.5 predicted vs 23 actual' },
      { q: 'Design the honest deletion cousin: explain the counting Bloom filter and what breaks if you just decrement bits.', solution: ['A counting filter replaces each bit with a small counter (typically 3-4 bits).', 'Now, insertion increments k counters; deletion decrements them — a key may leave without harming co-tenants, as long as no counter underflows.', 'So, the danger: plain 1-bit storage cannot decrement (bit 0 might be shared); naive bit-decrement corrupts co-tenant keys and destroys the zero-false-negative law.', 'Counters cost memory (×3-4) and can overflow; but they buy true deletion while keeping the honesty law — the honest cousin, priced.'], answer: 'counters, not bits: delete safely, pay 3-4× memory' },
    ] },
  ] },
]

/* Solution figure — the k=3 vs k=7 trade.                              */
function alg84cTradeSvg(): string {
  const W = 500, H = 170
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The k-trade at m/n = 10: lies bought with CPU</text>`
  out += `<text x="150" y="52" font-size="11" font-weight="700" text-anchor="end" fill="#334155">k = 3</text>`
  out += `<rect x="160" y="38" width="310" height="20" rx="4" fill="#dc2626"/>`
  out += `<text x="476" y="52" font-size="11" font-weight="700" fill="#dc2626">0.0174</text>`
  out += `<text x="150" y="86" font-size="11" font-weight="700" text-anchor="end" fill="#334155">k = 7</text>`
  out += `<rect x="160" y="72" width="146" height="20" rx="4" fill="#059669"/>`
  out += `<text x="312" y="86" font-size="11" font-weight="700" fill="#059669">0.0082</text>`
  out += `<text x="160" y="112" font-size="10.5" fill="#64748b">2.12× fewer lies; 7 hash computations per query instead of 3</text>`
  out += `<text x="160" y="132" font-size="10.5" fill="#64748b">same memory budget — the dial is k, the price is CPU</text>`
  out += `<text x="${W / 2}" y="158" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563eb">hashes are cheap; lies are not — unless queries are hot, then k = 3 is honest engineering</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Two bars comparing false positive rates: k 3 at 0.0174 in red, k 7 at 0.0082 in green. The trade note says the same memory budget is split by the hash-count dial.">${out}</svg>`
}

/* Solution figure — the FP bowl and its calculus.                      */
function alg84cBowlSvg(): string {
  const W = 500, H = 180
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The bowl\'s calculus: the derivative root at k* = (m/n)ln2</text>`
  const pts: Array<[number, number]> = []
  for (let kk = 1; kk <= 14; kk++) pts.push([kk, Math.pow(1 - Math.exp((-kk * 10) / 100), kk)])
  const sx = (k: number) => 50 + ((k - 1) / 13) * 400
  const sy = (p: number) => 140 - Math.min(p / 0.26, 1) * 100
  let path = ''
  pts.forEach(([k, p], i) => {
    path += (i === 0 ? 'M' : 'L') + ` ${sx(k).toFixed(1)} ${sy(p).toFixed(1)}`
  })
  out += `<path d="${path}" fill="none" stroke="#2563eb" stroke-width="2.2"/>`
  out += `<circle cx="${sx(7)}" cy="${sy(0.008194)}" r="5" fill="#059669"/>`
  out += `<text x="${sx(7)}" y="${sy(0.008194) - 12}" font-size="10.5" font-weight="700" fill="#059669">k* → 7</text>`
  out += `<text x="70" y="60" font-size="10.5" fill="#dc2626">left wall: too few tests</text>`
  out += `<text x="330" y="60" font-size="10.5" fill="#dc2626">right wall: too much flood</text>`
  out += `<text x="${W / 2}" y="165" font-size="10.5" text-anchor="middle" fill="#64748b">d/dk [k·ln(1 − e^(−kn/m))] = 0 ⟺ kn/m = ln 2 — the exact address of the floor</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The false positive bowl from k 1 to 14 with its minimum marked at k 7, flanked by the too-few-tests wall and the too-much-flood wall, and the derivative equation underneath.">${out}</svg>`
}

export const lesson84: Lesson = {
  id: 'alg-bloom-filters-and-the-birthday-paradox',
  number: '8.4',
  title: 'Bloom Filters and the Birthday Paradox',
  concepts: [
    'The birthday crossover: P(collision) crosses 1/2 at n = 23 (0.507297) for d = 365; 22 stays under; 100 people give 0.9999997',
    'The pair census explains the speed: n(n−1)/2 pairs each carry a 1/365 chance — the threshold scales like √d (1.178√d ≈ 22.5, table says 23)',
    'The Bloom witness m=100, k=3, n=10: 0.99^30 = 0.739700 dark, 0.260300 lit, expected 26.03 set bits',
    'FP pricing: exact (1 − 0.99^30)^3 = 0.017637; the e-approximation 0.017411 sits within 2.2%',
    'The Goldilocks dial k* = (m/n)ln2 = 6.931472 → 7 hashes; the sweep floors at 0.008194; k = 3 pays 2.12× the floor',
    'The honesty law: zero false negatives (insertion only sets bits); plain filters cannot delete; counting counters are the honest cousin',
  ],
  objectives: [
    'compute birthday no-collision products for small n and locate the crossover with the pair-census explanation',
    'state and verify the √d threshold law against the pinned table (1.178√d ≈ 22.5 vs the actual 23)',
    'price a Bloom filter\'s dark-bit, lit-bit and FP quantities from m, k, n — exact and e-approximated forms side by side',
    'derive or verify k* = (m/n)ln2 and read the FP bowl\'s two failure walls',
    'prove the zero-false-negative law from insertion\'s set-only behaviour and explain the deletion straitjacket',
    'connect the two halves formally: both price one coincidence among many chances by multiplying misses',
  ],
  prerequisites: [
    'alg-randomized-algorithms-the-hiring-analysis',
  ],
  sources: [
    'cs-alg-ch08-clrs-ch05',
    'cs-alg-ch08-bloom-wikipedia',
  ],
  blocks: [...blocks84a, ...blocks84b, ...blocks84c],
}
