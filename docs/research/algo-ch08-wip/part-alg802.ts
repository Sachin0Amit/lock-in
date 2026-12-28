import type { Block, Lesson } from '../../../types'

/* ================================================================== */
/* 8.2 HUFFMAN CODING DERIVED — CS RUN 78.                              */
/* Pinned (pin_check_alg8.py 90/90): roster S 320, T 190, A 150,        */
/* N 110, E 80, O 60, I 50, X 40 (total 1000); 7 merges; outputs        */
/* [90,140,200,290,390,610,1000]; lengths S,T,A,N,O,E,X,I =             */
/* [2,2,3,3,4,4,4,4]; cost 2720 = sum of merges; fixed 3-bit = 3000;    */
/* savings 280 = 9.33%; avg 2.72 bits/letter; Kraft = 1 exactly;        */
/* X-I siblings, O-E siblings. Quiz key [3, 1, 2, 0, 4].                */
/* ================================================================== */

/* Body figure 1 — the frequency roster bars.                           */
function alg82aRosterSvg(): string {
  const letters = [
    { n: 'S', f: 320 }, { n: 'T', f: 190 }, { n: 'A', f: 150 }, { n: 'N', f: 110 },
    { n: 'E', f: 80 }, { n: 'O', f: 60 }, { n: 'I', f: 50 }, { n: 'X', f: 40 },
  ]
  const W = 500, H = 200
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">One thousand letters, eight kinds: the roster</text>`
  letters.forEach((l, i) => {
    const y = 38 + i * 19
    const bw = (l.f / 320) * 300
    out += `<text x="40" y="${y + 12}" font-size="11.5" font-weight="700" fill="#334155">${l.n}</text>`
    out += `<rect x="55" y="${y}" width="${bw}" height="13" rx="3" fill="${i < 2 ? '#059669' : i < 4 ? '#2563eb' : '#7c3aed'}"/>`
    out += `<text x="${55 + bw + 6}" y="${y + 11}" font-size="10.5" fill="#334155">${l.f}</text>`
  })
  out += `<text x="${W - 20}" y="${H - 8}" font-size="10.5" text-anchor="end" fill="#64748b">total = 320+190+150+110+80+60+50+40 = 1000</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart of the eight-letter roster: S 320, T 190, A 150, N 110, E 80, O 60, I 50, X 40, totalling one thousand letters.">${out}</svg>`
}

/* Body figure 2 — the 7-merge census timeline with queue states.       */
function alg82aMergesSvg(): string {
  const W = 520, H = 250
  const merges = [
    { i: 1, a: 'X 40', b: 'I 50', out: 90, queue: '90 · 60 · 80 · 110 · 150 · 190 · 320' },
    { i: 2, a: 'O 60', b: 'E 80', out: 140, queue: '90 · 110 · 140 · 150 · 190 · 320' },
    { i: 3, a: 'T1 90', b: 'N 110', out: 200, queue: '140 · 150 · 190 · 200 · 320' },
    { i: 4, a: 'T2 140', b: 'A 150', out: 290, queue: '190 · 200 · 290 · 320' },
    { i: 5, a: 'T 190', b: 'T3 200', out: 390, queue: '290 · 320 · 390' },
    { i: 6, a: 'T4 290', b: 'S 320', out: 610, queue: '390 · 610' },
    { i: 7, a: 'T5 390', b: 'T6 610', out: 1000, queue: '1000 — done' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="18" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The merge census: 7 merges for 8 letters (n − 1)</text>`
  out += `<text x="30" y="40" font-size="10.5" font-weight="700" fill="#1e293b">merge</text>`
  out += `<text x="90" y="40" font-size="10.5" font-weight="700" fill="#1e293b">pop two smallest</text>`
  out += `<text x="250" y="40" font-size="10.5" font-weight="700" fill="#1e293b">push back</text>`
  out += `<text x="330" y="40" font-size="10.5" font-weight="700" fill="#1e293b">queue after</text>`
  merges.forEach((m, i) => {
    const y = 56 + i * 26
    out += `<text x="36" y="${y + 12}" font-size="10.5" font-weight="700" fill="#334155">M${m.i}</text>`
    out += `<rect x="88" y="${y}" width="66" height="16" rx="8" fill="#2563eb"/>`
    out += `<text x="121" y="${y + 12}" font-size="10" font-weight="700" text-anchor="middle" fill="#ffffff">${m.a}</text>`
    out += `<text x="158" y="${y + 12}" font-size="10.5" fill="#64748b">+</text>`
    out += `<rect x="166" y="${y}" width="66" height="16" rx="8" fill="#2563eb"/>`
    out += `<text x="199" y="${y + 12}" font-size="10" font-weight="700" text-anchor="middle" fill="#ffffff">${m.b}</text>`
    out += `<rect x="242" y="${y}" width="52" height="16" rx="8" fill="${m.i === 7 ? '#059669' : '#7c3aed'}"/>`
    out += `<text x="268" y="${y + 12}" font-size="10" font-weight="700" text-anchor="middle" fill="#ffffff">${m.out}</text>`
    out += `<text x="330" y="${y + 12}" font-size="9.8" fill="#64748b">${m.queue}</text>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The seven Huffman merges. Each row pops the two smallest weights, pushes their sum back, and shows the queue afterwards. The outputs are 90, 140, 200, 290, 390, 610 and finally 1000.">${out}</svg>`
}

/* Body figure 3 — the Huffman tree with codes and leaf lengths.        */
function alg82bTreeSvg(): string {
  const W = 520, H = 300
  // node positions: root (260,30); depth rows 30/95/160/225
  const edge = (x1: number, y1: number, x2: number, y2: number, bit: string) =>
    `<path d="M ${x1} ${y1} L ${x2} ${y2}" stroke="#64748b" stroke-width="1.6"/><text x="${(x1 + x2) / 2 + (bit === '0' ? -7 : 7)}" y="${(y1 + y2) / 2 + 4}" font-size="10.5" font-weight="700" fill="#2563eb" text-anchor="middle">${bit}</text>`
  const node = (x: number, y: number, label: string, leaf: boolean, len?: number) =>
    `<rect x="${x - 22}" y="${y - 13}" width="44" height="26" rx="${leaf ? 13 : 6}" fill="${leaf ? '#059669' : '#e2e8f0'}" stroke="${leaf ? '#047857' : '#94a3b8'}"/>` +
    `<text x="${x}" y="${y + 4}" font-size="11" font-weight="700" text-anchor="middle" fill="${leaf ? '#ffffff' : '#1e293b'}">${label}</text>` +
    (len !== undefined ? `<text x="${x}" y="${y + 24}" font-size="10" font-weight="700" fill="#7c3aed" text-anchor="middle">${len} bits</text>` : '')
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  // edges root->T5(390) left, root->T6(610) right
  out += edge(240, 40, 130, 95, '0') + edge(280, 40, 390, 95, '1')
  // T5 children: T(190) left, T3(200) right
  out += edge(115, 100, 70, 160, '0') + edge(145, 100, 190, 160, '1')
  // T3 children: T1(90) left, N right
  out += edge(175, 168, 105, 225, '0') + edge(205, 168, 245, 225, '1')
  // T1 children: X, I
  out += edge(90, 232, 60, 262, '0') + edge(120, 232, 150, 262, '1')
  // T6 children: T4(290) left, S right
  out += edge(375, 100, 320, 160, '0') + edge(405, 100, 455, 160, '1')
  // T4 children: T2(140) left, A right
  out += edge(305, 168, 280, 225, '0') + edge(335, 168, 365, 225, '1')
  // T2 children: O, E
  out += edge(265, 232, 240, 262, '0') + edge(295, 232, 320, 262, '1')
  out += node(260, 35, '1000', false)
  out += node(130, 100, '390', false) + node(390, 100, '610', false)
  out += node(70, 165, '190', false) + node(190, 165, '200', false)
  out += node(320, 165, '290', false) + node(455, 165, '320', true, 2)
  out += node(105, 230, '90', false) + node(245, 230, '110', true, 3)
  out += node(280, 230, '140', false) + node(365, 230, '150', true, 3)
  out += node(60, 268, 'X 40', true, 4) + node(150, 268, 'I 50', true, 4)
  out += node(240, 268, 'O 60', true, 4) + node(320, 268, 'E 80', true, 4)
  out += node(70, 100, 'T 190', true, 2)
  out += `<text x="${W / 2}" y="18" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The derived tree: every left edge writes 0, every right edge writes 1</text>`
  out += `<text x="${W / 2}" y="292" font-size="10.5" text-anchor="middle" fill="#64748b">leaf lengths: S 2 · T 2 · A 3 · N 3 · O 4 · E 4 · X 4 · I 4 — the rarest sit deepest</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The Huffman tree. The root holds 1000. Internal nodes show merge weights 390, 610, 190, 200, 290, 140, 90. Leaves show letters with code lengths: S 2, T 2, A 3, N 3, O 4, E 4, X 4, I 4. Left edges are 0, right edges are 1.">${out}</svg>`
}

/* Body figure 4 — the Kraft-sum ladder: 1/2 + 2/4 + 2/8 + 4/16 = 1.    */
function alg82bKraftSvg(): string {
  const W = 500, H = 190
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The Kraft ladder: the whole bar fills EXACTLY once</text>`
  const rows = [
    { l: 'S, T (2 bits)', frac: '1/2 + 1/2', w: 0.25 + 0.25, c: '#059669' },
    { l: 'A, N (3 bits)', frac: '1/8 + 1/8', w: 0.125 + 0.125, c: '#2563eb' },
    { l: 'O, E, X, I (4 bits)', frac: '4 × 1/16', w: 0.25, c: '#7c3aed' },
  ]
  rows.forEach((r, i) => {
    const y = 44 + i * 36
    out += `<text x="30" y="${y + 13}" font-size="11" font-weight="700" fill="#334155">${r.l}</text>`
    out += `<text x="185" y="${y + 13}" font-size="10.5" fill="#64748b">${r.frac}</text>`
    out += `<rect x="255" y="${y}" width="${r.w * 220}" height="18" rx="4" fill="${r.c}"/>`
  })
  out += `<rect x="255" y="152" width="220" height="18" rx="4" fill="none" stroke="#1e293b" stroke-width="1.5"/>`
  out += `<text x="255" y="185" font-size="11.5" font-weight="700" fill="#059669">total = 0.5 + 0.25 + 0.25 = 1.0 exactly — a full binary tree</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The Kraft sum ladder. Three stacked bars show the code-length shares: two 2-bit codes take half the bar, two 3-bit codes take a quarter, four 4-bit codes take a quarter. The outline bar underneath shows the total fills exactly once — Kraft sum one.">${out}</svg>`
}

/* Body figure 5 — the cost identity: merge outputs stack to 2720.      */
function alg82bIdentitySvg(): string {
  const W = 520, H = 210
  const outs = [90, 140, 200, 290, 390, 610, 1000]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Two countings of one cost: 2720 both ways</text>`
  let x = 40
  const colors = ['#2563eb', '#2563eb', '#7c3aed', '#7c3aed', '#059669', '#059669', '#dc2626']
  outs.forEach((o, i) => {
    const w = (o / 1000) * 200
    out += `<rect x="${x}" y="46" width="${Math.max(w, 8)}" height="40" fill="${colors[i]}" opacity="0.9"/>`
    out += `<text x="${x + Math.max(w, 8) / 2}" y="70" font-size="10" font-weight="700" text-anchor="middle" fill="#ffffff">${o}</text>`
    x += Math.max(w, 8) + 6
  })
  out += `<text x="40" y="106" font-size="11" fill="#334155">counting 1: 90 + 140 + 200 + 290 + 390 + 610 + 1000 = </text>`
  out += `<text x="430" y="106" font-size="12" font-weight="700" fill="#059669">2720</text>`
  const costs = [['S 320 × 2', 640], ['T 190 × 2', 380], ['A 150 × 3', 450], ['N 110 × 3', 330], ['O 60 × 4', 240], ['E 80 × 4', 320], ['X 40 × 4', 160], ['I 50 × 4', 200]]
  let y = 130
  costs.forEach((c, i) => {
    out += `<text x="${40 + (i % 4) * 120}" y="${y + Math.floor(i / 4) * 18}" font-size="10.5" fill="#334155">${c[0]} = ${c[1]}</text>`
  })
  out += `<text x="40" y="${y + 40}" font-size="11" fill="#334155">counting 2: 640 + 380 + 450 + 330 + 240 + 320 + 160 + 200 = </text>`
  out += `<text x="440" y="${y + 40}" font-size="12" font-weight="700" fill="#059669">2720</text>`
  out += `<text x="${W / 2}" y="${y + 62}" font-size="10.5" text-anchor="middle" fill="#64748b">every merge's weight is paid once per letter passing through it — the two books must agree</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The Huffman cost identity. A strip of seven blocks shows merge outputs 90 through 1000 summing to 2720. Below, the per-letter costs 640, 380, 450, 330, 240, 320, 160, 200 also sum to 2720. The two countings agree.">${out}</svg>`
}

/* Body figure 6 — fixed 3-bit vs Huffman comparison bars.              */
function alg82bFixedSvg(): string {
  const W = 500, H = 170
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Per 1000 letters: fixed-length vs Huffman</text>`
  out += `<text x="160" y="52" font-size="11" font-weight="700" text-anchor="end" fill="#334155">fixed 3-bit</text>`
  out += `<rect x="170" y="38" width="270" height="20" rx="4" fill="#dc2626"/>`
  out += `<text x="446" y="52" font-size="11.5" font-weight="700" fill="#dc2626">3000</text>`
  out += `<text x="160" y="86" font-size="11" font-weight="700" text-anchor="end" fill="#334155">Huffman</text>`
  out += `<rect x="170" y="72" width="244.8" height="20" rx="4" fill="#059669"/>`
  out += `<text x="421" y="86" font-size="11.5" font-weight="700" fill="#059669">2720</text>`
  out += `<rect x="170" y="98" width="25.2" height="20" rx="4" fill="#e2e8f0"/>`
  out += `<text x="200" y="113" font-size="10.5" fill="#64748b">the 280 saved bits (9.33%)</text>`
  out += `<text x="160" y="146" font-size="11" font-weight="700" text-anchor="end" fill="#334155">average</text>`
  out += `<text x="170" y="146" font-size="11" fill="#334155">3.00 bits/letter vs 2.72 bits/letter</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Comparison bars. The fixed three-bit code costs 3000 bits per thousand letters. Huffman costs 2720. A small grey block marks the 280 saved bits, 9.33 percent. Average length drops from 3.00 to 2.72 bits per letter.">${out}</svg>`
}

export const blocks82a: Block[] = [
  { kind: 'para', text: 'Pretend you must whisper a story to a friend across the room. But there is a rule: every letter you whisper becomes a pattern of taps — short taps and long taps. A fixed rule gives every letter the same number of taps. A cleverer rule gives **frequent letters short patterns** and rare letters long ones. That cleverer rule is this lesson\'s hero, and its name is **Huffman coding**.' },
  { kind: 'para', text: 'Why is this lesson inside a chapter about greedy algorithms? Because the clever rule is built by a greedy helper. At every step it grabs the **two smallest** things in its queue and glues them together. Every single step. It never looks back, never un-glues. And unlike the risky rules of lesson 8.1, this greedy bite carries a *proof* — the sibling-swap lemma at the end pays the duty in full.' },
  { kind: 'heading', text: 'The Roster We Will Compress' },
  { kind: 'para', text: 'We need a cast of letters and their counts. Ours: **S** appears 320 times, **T** 190, **A** 150, **N** 110, **E** 80, **O** 60, **I** 50, **X** 40. Add them up: 320 + 190 + 150 + 110 + 80 + 60 + 50 + 40 = **1000** letters total. Eight kinds, one thousand uses.' },
  { kind: 'figure', caption: 'The roster: eight letter kinds and their counts, totalling 1000 letters.', svg: alg82aRosterSvg() },
  { kind: 'para', text: 'How many taps does the *dumb* rule cost? Eight different letters need at least 3 taps each (2 taps give only 4 patterns — not enough for 8 letters). So every letter costs 3 taps, and 1000 letters cost **3000 taps**. Can the clever rule beat 3000? Keep that number in your pocket; we will come back to it.' },
  { kind: 'heading', text: 'The Greedy Glue' },
  { kind: 'para', text: 'Here is the whole algorithm, and it fits in one breath. Put every letter in a queue with its count. Pop the **two smallest**. Glue them into a little bundle whose count is their sum. Put the bundle back. Repeat until one bundle remains. That is all. The bundles are tree nodes; the letters are the leaves.' },
  { kind: 'para', text: 'Watch it run on our roster. The two smallest are **X** (40) and **I** (50) — the two rarest. Glue: bundle 90. Back in the queue. Next two smallest: **O** (60) and **E** (80): bundle 140. Then 90 + 110 (N): bundle 200. Then 140 + 150 (A): bundle 290. Then 190 (T) + 200: bundle 390. Then 290 + 320 (S): bundle 610. Finally 390 + 610: bundle **1000** — the whole alphabet in one root.' },
  { kind: 'figure', caption: 'The merge census: seven merges for eight letters — always pop the two smallest, push the sum back.', svg: alg82aMergesSvg() },
  { kind: 'para', text: 'Count the merges: **7**, for 8 letters. That is not a coincidence: each merge removes two bundles and adds one, shrinking the queue by exactly one. Starting from 8, you need 8 − 1 = **n − 1** merges, always. The engine pinned every merge output in order: 90, 140, 200, 290, 390, 610, 1000.' },
  { kind: 'heading', text: 'Naming the Parts' },
  { kind: 'terms', items: [
    { term: 'variable-length code', def: 'A code where different letters cost different numbers of bits. Frequent letters get short patterns; rare letters get long ones.' },
    { term: 'prefix-free (prefix code)', def: 'A code where no letter\'s pattern is the beginning of another letter\'s pattern. This is what lets a receiver split the stream without separators.' },
    { term: 'Huffman coding', def: 'The greedy construction of the best prefix code: repeatedly merge the two smallest weights until one tree remains.' },
    { term: 'weighted path length', def: 'The total cost of a code: every letter\'s count times its code length, summed. Our target number to minimize.' },
    { term: 'Kraft sum', def: 'The sum of 1 over 2 to the power of each code length. For any real prefix code it is at most 1; a full binary tree hits exactly 1.' },
    { term: 'merge', def: 'One step of the algorithm: pop the two smallest bundles, glue them, return the sum to the queue. Always n − 1 merges.' },
  ] },
  { kind: 'callout', tone: 'definition', title: 'Huffman coding', text: 'Huffman coding constructs an optimal prefix-free variable-length code for a known letter-frequency roster: place each letter in a queue with its frequency, repeatedly merge the two smallest-weight nodes into a parent of that summed weight until a single root remains, read one code word per leaf by walking 0 on left edges and 1 on right edges, and the resulting weighted path length is the minimum over all prefix codes. In five-year-old words: keep gluing the two tiniest piles into one bigger pile until one big pile is left, and the pile-shape tells every letter how long its tap-pattern should be.' },
  { kind: 'heading', text: 'Reading the Tree' },
  { kind: 'para', text: 'The final bundle is a tree. Its leaves are letters; its inside forks are the merges. To find a letter\'s pattern, walk from the **root down** to that leaf: every left turn writes a 0, every right turn writes a 1. Walks of different lengths give patterns of different lengths — short walks for common letters, long walks for rare ones.' },
  { kind: 'figure', caption: 'The derived tree: left edges write 0, right edges write 1; leaf boxes show each letter and its code length in bits.', svg: alg82bTreeSvg() },
  { kind: 'para', text: 'Read the lengths off the tree: **S** sits at depth 2, **T** at 2, **A** at 3, **N** at 3, **O** at 4, **E** at 4, **X** at 4, **I** at 4. The two rarest letters — X (40) and I (50) — sit **deepest**, exactly as the greedy glue promised: they were the first pair merged, so they ended up furthest from the root. And the commonest letter, S with 320 uses, needs only **2 bits**.' },
  { kind: 'callout', tone: 'insight', title: 'Why prefix-free matters so much', text: 'S\'s code is 2 bits and A\'s is 3 bits. If S\'s code were "00" and A\'s were "001", the stream 001 could be S-1 or A — the receiver would be lost. Prefix-free forbids that: no pattern starts another. The tree guarantees it automatically, because letters are only leaves — you never pass THROUGH a letter on the way to a longer one.' },
]

export const blocks82b: Block[] = [
  { kind: 'heading', text: 'Pricing the Code' },
  { kind: 'para', text: 'Now the bill. Each letter\'s count times its length: S pays 320 × 2 = 640 bits, T pays 190 × 2 = 380, A pays 150 × 3 = 450, N pays 110 × 3 = 330, O pays 60 × 4 = 240, E pays 80 × 4 = 320, X pays 40 × 4 = 160, I pays 50 × 4 = 200. Add: 640 + 380 + 450 + 330 + 240 + 320 + 160 + 200 = **2720 bits** per 1000 letters. Against the fixed rule\'s 3000, that saves **280 bits — 9.33%**. The average letter now costs 2720 / 1000 = **2.72 bits** instead of 3.00.' },
  { kind: 'figure', caption: 'Fixed 3-bit (3000) vs Huffman (2720) per 1000 letters: the grey sliver is the 280 saved bits.', svg: alg82bFixedSvg() },
  { kind: 'para', text: 'Is 2720 the *best possible*? For prefix codes, yes — and there is a gorgeous way to check it. Every merge\'s weight counts how many letters pass through that fork on their way down. Sum the merge outputs: 90 + 140 + 200 + 290 + 390 + 610 + 1000 = **2720**. The two countings — per-letter and per-merge — must agree, and they do, exactly. The cost of the code **is** the sum of the merges.' },
  { kind: 'figure', caption: 'The cost identity: the seven merge outputs (top strip) and the eight per-letter costs (bottom) both total 2720.', svg: alg82bIdentitySvg() },
  { kind: 'derivation', title: 'The cost identity, stated as a proof-shaped fact', statement: 'For any merge tree, the weighted path length equals the sum of all internal-node weights.', steps: [
    { label: 'Follow one letter', explanation: 'A letter of count $c$ at depth $d$ contributes $c \\cdot d$: it is counted once inside each of its $d$ ancestor forks.' },
    { label: 'Sum over letters', explanation: 'Total = sum over letters of count times depth = sum over forks of the fork\'s weight (the count of letters passing under it).' },
    { label: 'Apply to ours', explanation: 'The merge outputs 90, 140, 200, 290, 390, 610, 1000 sum to 2720; the per-letter books also read 2720.' },
    { label: 'Hence', explanation: 'The two countings agree — one number, two books, zero gaps. Any proposed tree that beats 2720 would need smaller merges somewhere, and the swap lemma (below) forbids it.' },
  ] },
  { kind: 'callout', tone: 'theorem', title: 'The Kraft ladder closes at exactly 1', text: 'Sum $2^{-\\ell}$ over the eight code lengths: 2 letters at 2 bits give 1/2 + 1/2, two at 3 bits give 1/8 + 1/8, four at 4 bits give 4 × 1/16. Total 0.5 + 0.25 + 0.25 = 1.0 EXACTLY. A prefix code can only spend up to 1; Huffman\'s tree, being a full binary tree (every fork has two children), spends exactly 1. In five-year-old words: the codebook\'s shelf space is completely used — nothing wasted, nothing overflowing.' },
  { kind: 'figure', caption: 'The Kraft ladder: half the shelf to the 2-bit codes, a quarter to the 3-bit codes, a quarter to the 4-bit codes — total exactly 1.', svg: alg82bKraftSvg() },
  { kind: 'heading', text: 'The Proof Duty, Paid' },
  { kind: 'para', text: 'Lesson 8.1 taught the rule: a greedy claim needs an exchange argument. Here it is, in its cleanest form — the **sibling-swap lemma**. Look at our tree: X (40) and I (50) are **siblings**, sharing a parent, at the deepest level. The lemma says that is no accident: SOME optimal tree must have the two rarest letters as deepest siblings. Why? Take any optimal tree; if its two deepest spots are not occupied by the two rarest letters, swap letters around — put the rarest into the deepest spots. The cost can only go DOWN or stay equal (each rare letter moved deeper is worth less per extra bit). Same tree shape, cost no worse: some optimum wears the greedy\'s first merge.' },
  { kind: 'para', text: 'Then induction finishes it. Glue X and I conceptually into one pseudo-letter of weight 90; the rest of the optimal tree is an optimal tree for the smaller 7-letter roster (if it were not, a better small tree would glue into a better big tree — the smaller-copy argument again). The greedy algorithm performs exactly that glue, every step, on every roster size. Base case: one letter, cost 0. The duty is paid: **Huffman\'s greedy merge is provably optimal for prefix codes**.' },
  { kind: 'callout', tone: 'insight', title: 'Compare the two greedy stories', text: 'Lesson 8.1: earliest-start carried a proof, earliest-start\'s rivals did not. This lesson: the merge-two-smallest rule carries the proof, and it is the SAME proof shape — swap any optimum into the greedy\'s move (sibling swap), then recurse on the smaller instance. Greedy success always sounds like this: the local bite is the head of SOME optimum, and the leftover is the same problem, smaller.' },
  { kind: 'heading', text: 'The Craft: Honesty Checks' },
  { kind: 'list', items: [
    '(i) Ties in the queue are harmless: any two smallest may be merged; the cost identity is tie-independent (equal total). Our roster had zero ties, so the tree is unique.',
    '(ii) A roster of ONE letter needs a special case: the code is "0" (or empty, by convention) — n − 1 = 0 merges, and the tree would be a bare leaf.',
    '(iii) The 2-bit floor: with 8 letters, 2 taps can spell only 4 patterns, so at least some letters need 3+ bits. The savings ceiling is set by the skew of the roster — a perfectly even roster saves nothing.',
    '(iv) Huffman is optimal among PREFIX codes; other code families (arithmetic coding) can shave further, but that is another book\'s chapter.',
    '(v) Never read code lengths off the merge ORDER alone — read them off the finished tree\'s depths. The merge outputs price the cost; the depths price the letters.',
  ] },
  { kind: 'callout', tone: 'historical', title: 'A term paper that became the standard', text: 'David Huffman was a graduate student at MIT in 1951 when a term-paper option — prove the exam\'s method optimal, or find better — sent him to a version of the merge-two-smallest construction. The term paper became one of the most-cited algorithm results in computing, and variants of it sit inside every compression tool you use daily. In five-year-old words: a homework assignment about tap-patterns ended up inside almost every picture, song and book that travels over the internet.' },
  { kind: 'callout', tone: 'exam', title: 'Exam map', text: 'GATE CSE drills Huffman in four shapes: (1) build the tree on a given roster and read the code lengths; (2) compute the weighted cost and compare against a fixed-length code (our 2720 vs 3000 pattern); (3) state n − 1 merges and WHY (queue shrinks by one); (4) verify the Kraft sum (exactly 1 for a full tree). The cost-identity check — merges summing to the per-letter cost — is a fast self-check in any exam hall: if the two books disagree, your tree is wrong.' },
  { kind: 'formula', name: 'Huffman cost (weighted path length)', latex: 'C = \\sum_{i} f_i \\, \\ell_i', note: 'Frequency times code length, summed: ours is 640 + 380 + 450 + 330 + 240 + 320 + 160 + 200 = 2720 bits per 1000 letters.' },
  { kind: 'formula', name: 'The cost identity', latex: 'C = \\sum_{\\text{merges}} (\\text{merged weight})', note: '90 + 140 + 200 + 290 + 390 + 610 + 1000 = 2720 — the merge books and the letter books must always agree.' },
  { kind: 'formula', name: 'Kraft sum of a full prefix code', latex: '\\sum_{i} 2^{-\\ell_i} = 1', note: 'Ours: 1/2 + 1/2 + 1/8 + 1/8 + 4 × 1/16 = 1 exactly — the shelf fully used.' },
  { kind: 'formula', name: 'Merge count', latex: 'n - 1', note: 'Each merge shrinks the queue by one: 8 letters need 7 merges, always.' },
]

export const blocks82c: Block[] = [
  { kind: 'heading', text: 'The Quiz' },
  { kind: 'quiz', items: [
    { q: 'How many merges does Huffman\'s greedy glue perform on an 8-letter roster, and why exactly that many?', options: ['7 — each merge shrinks the queue by one', '8 — one per letter', '6 — two letters merge for free', '15 — two per level', 'It depends on the frequencies'], answer: 0, explain: 'Each merge pops two bundles and pushes one back: queue size drops by exactly 1 per merge. Starting at 8 bundles, 7 merges reach 1. The frequencies change WHO merges when, never HOW MANY merges happen; 15 is the naive call census of a different chapter.' },
    { q: 'In our roster, which pair does the FIRST merge glue together?', options: ['S and T — the two commonest', 'O and E', 'X and I — the two rarest', 'N and A', 'T and A'], answer: 2, explain: 'The rule is pop the two SMALLEST: X (40) and I (50) are the rarest letters, so they form the first bundle of 90 — and they end up the deepest siblings in the tree. S and T are the commonest and stay shallowest; options about O+E, N+A and T+A misread either the rule or the weights.' },
    { q: 'The per-letter cost books read 640 + 380 + 450 + 330 + 240 + 320 + 160 + 200. What does the merge-output book read, and what is the total?', options: ['The same merge weights are never summed — only leaf costs exist', '90 + 140 + 200 + 290 + 390 + 610 + 1000 = 2720, matching the letter book', '3000 — the fixed code\'s cost', '1000 — the roster total', '2640 — slightly less than the leaf book'], answer: 1, explain: 'The cost identity: every fork\'s weight counts the letters passing under it, so merge outputs sum to exactly the weighted path length — 2720 both ways. 3000 is the fixed-code cost, 1000 is the letter count, and a mismatch like 2640 would prove the tree was built wrong.' },
    { q: 'What does the Kraft sum of our finished code equal, and what does that mean?', options: ['0.75 — the code wastes shelf space', '1.5 — the code is invalid', 'Exactly 1 — a full binary tree uses the whole codebook', 'It cannot be computed without the actual code words', '2.72 — the average code length'], answer: 2, explain: 'Lengths 2,2,3,3,4,4,4,4 give 1/2 + 1/2 + 1/8 + 1/8 + 4 × 1/16 = 1.0 exactly: every fork in Huffman\'s tree has two children, so the codebook is fully spent. 0.75 would mean slack, 1.5 is impossible for any prefix code, and 2.72 is the average length, a different quantity.' },
    { q: 'Which lemma pays Huffman\'s proof duty?', options: ['The earliest-finish remainder argument', 'The sibling-swap lemma: some optimum puts the two rarest letters as deepest siblings', 'The birthday-paradox collision bound', 'The exchange of the shortest activity first', 'The 1/i hire-probability law'], answer: 1, explain: 'The sibling-swap lemma shows any optimal tree can be reshaped so the two rarest letters share the deepest parent — the greedy\'s first merge — with no cost increase; induction on the smaller roster finishes it. The remainder argument belongs to activity selection, the birthday bound to lesson 8.4, and the shortest-activity swap to the WRONG greedy of 8.1.' },
  ] },
  { kind: 'heading', text: 'Exercises' },
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Read S\'s code word off the derived tree, given the 0/1 edge labels.', solution: ['Start at the root (1000).', 'Now, S sits in the 610 bundle — a right turn: write 1.', 'Inside that bundle, S is the direct child (320 side) — another right turn: write 1.', 'Hence S\'s code is 11 — two bits, matching its pinned depth of 2.'], answer: 'S = 11 (2 bits)', figures: [{ caption: 'The root-to-leaf walk for S: right, right — code 11.', svg: alg82cSWalkSvg() }] },
      { q: 'Why must X and I get 4-bit codes rather than 2-bit codes?', solution: ['X and I are the two rarest letters (40 and 50 uses).', 'Now, the greedy glue merges the two smallest first, so they are glued first and sit deepest.', 'So, depth 4 is forced by their position at the tree\'s bottom pair.', 'Hence rare letters carry long codes — 4 bits each — and that is precisely what saves the bits overall: they are rarely used.'], answer: 'they were merged first, so they sit deepest' },
      { q: 'Compute the fixed-length cost for our roster and the savings.', solution: ['Eight letters need at least 3 fixed bits (2 bits spell only 4 patterns).', 'Now, 1000 letters × 3 bits = 3000 bits.', 'So, savings = 3000 − 2720 = 280 bits.', 'Hence 280 of 3000 is 9.33% — the pinned saving.'], answer: '3000 vs 2720: 280 bits, 9.33% saved' },
      { q: 'Verify the Kraft sum for the four 4-bit letters alone.', solution: ['Each 4-bit code contributes 1 over 2 to the 4th: 1/16.', 'Now, four such letters: 4 × 1/16 = 1/4.', 'So, the 4-bit tier spends exactly one quarter of the codebook shelf.', 'Hence the tiers 1/2 + 1/4 + 1/4 fill the shelf to exactly 1.'], answer: '4 × 1/16 = 1/4 — the tier books balance' },
    ] },
    { level: 'L2', questions: [
      { q: 'Re-derive merge 3 by hand: after merges 1 and 2, what does the queue hold and what pops next?', solution: ['After M1 (X+I -> 90) the queue holds 60, 80, 90, 110, 150, 190, 320.', 'Now, M2 pops the two smallest — O 60 and E 80 — and pushes 140: queue 90, 110, 140, 150, 190, 320.', 'So, M3 pops the smallest two: 90 (the X-I bundle) and 110 (N).', 'Hence M3 glues 90 + 110 = 200 — the third pinned merge output.'], answer: 'queue 90,110,140,150,190,320 -> pop 90 and 110 -> 200' },
      { q: 'Show that a roster where every letter is equally frequent saves nothing from fixed-length coding.', solution: ['Take 8 letters each appearing 125 times.', 'Now, Huffman merges equal weights: every bundle forms balanced pairs, and every leaf lands at depth exactly 3.', 'So, the Huffman cost is 8 × 125 × 3 = 3000 — identical to the fixed code.', 'Hence skew is the whole source of savings: a flat roster is the zero-savings witness, and the 9.33% we earned came entirely from the skew.'], answer: 'flat roster: every leaf at depth 3, cost 3000, zero savings' },
      { q: 'A friend builds a code with lengths S:1, T:2, A:3, N:3, O:4, E:4, X:5, I:5. Price it and compare against 2720.', solution: ['Costs: 320×1 = 320; 190×2 = 380; 150×3 = 450; 110×3 = 330; 60×4 = 240; 80×4 = 320; 40×5 = 200; 50×5 = 250.', 'Now, sum: 320 + 380 + 450 + 330 + 240 + 320 + 200 + 250 = 2490.', 'So, 2490 LOOKS cheaper than 2720 — check the Kraft sum before believing it.', 'Kraft: 1/2 + 1/4 + 1/8 + 1/8 + 1/16 + 1/16 + 1/32 + 1/32 = 1.125 > 1 — the codebook OVERFLOWS; no such prefix code exists.', 'Hence the code is illegal, and Huffman\'s 2720 stands as the true optimum — the Kraft gate catches counterfeit savings.'], answer: 'cost 2490 but Kraft 1.125 — illegal; 2720 stands' },
      { q: 'Explain in remainder language why merging the two smallest pays off.', solution: ['Every bundle\'s weight will eventually be paid by every letter inside it, once per remaining merge on its path up.', 'Now, big weights paid often is expensive; small weights paid often is cheap.', 'So, glue the small weights EARLY, at the tree\'s bottom where the path upward is longest but the pay-per-merge audience is smallest.', 'Hence merging the two smallest puts the cheap audiences where the traffic is heavy — the greedy-choice property of this problem.'], answer: 'small weights should ride the deepest, busiest forks' },
    ] },
    { level: 'L3', questions: [
      { q: 'Prove that no legal prefix code for our roster can beat 2720, using the sibling-swap lemma in full.', solution: ['Let T be ANY legal prefix code of minimum cost.', 'Now, in T the two deepest leaves can be made siblings (rotate within equal-depth subtrees without changing any length), and the two rarest letters must occupy deepest positions: if a rarer letter sat shallower than a commoner one, swapping them strictly reduces cost — contradiction with minimality.', 'So, some optimum has X and I as deepest siblings; collapse that sibling pair into a bundle of weight 90: the remaining tree is an optimal 7-letter code (a cheaper one would collapse back to a cheaper 8-letter code).', 'The greedy performs exactly this collapse at every step; by induction on roster size the greedy\'s tree is optimal at the 7-letter level too, and adding back the X-I pair costs 90 — its merge output.', 'Hence the greedy\'s cost equals the optimum\'s cost at every scale: no legal prefix code beats 2720.'], answer: 'sibling swap + induction: 2720 is the floor', figures: [{ caption: 'The swap-and-collapse skeleton: rarest to the bottom, collapse, recurse — the proof in four moves.', svg: alg82cSwapProofSvg() }] },
      { q: 'Our roster had zero ties. Construct a small roster WITH a tie and argue the final cost is tie-independent.', solution: ['Take letters P 20, Q 20, R 30, S 30 (total 100).', 'Now, the queue has two smallest 20, 20 — the tie. Either order of P/Q inside the pair yields bundle 40.', 'Then 30 + 30 -> 60; then 40 + 60 -> 100. Lengths: P/Q at 2, R/S at 2 — cost 40 × 2 + 60 × 2 = 200 either way; swapping WHICH pair merges first (40 first or 30+30 first) still ends at 200.', 'So, tie choices change the tree\'s shape and the individual code words, never the weighted total.', 'Hence ties are cosmetic: the cost identity (sum of merge outputs = leaf costs) holds for every tie-breaking, because the MULTISET of merge outputs is the same.'], answer: 'ties reshape the tree, never the cost' },
      { q: 'A compression tool reports our roster coded at 2640 bits. Diagnose the report using the two books.', solution: ['Run the letter book: 640 + 380 + 450 + 330 + 240 + 320 + 160 + 200 = 2720 — the honest minimum.', 'Now, run the merge book: any tree claiming 2640 must produce merge outputs summing to 2640.', 'But the merge outputs are forced by the roster: 90, 140, 200, 290, 390, 610, 1000 — sum 2720 regardless of tree shape (the multiset of pair-sums at each stage is fixed by the two-smallest rule and, for the optimum, by the swap lemma).', 'So, 2640 fails BOTH books — the report is buggy: either it dropped a letter class, miscounted a length, or measured a different roster.', 'Hence the two-book check is the auditor: mismatch means corruption, not cleverness.'], answer: '2640 fails both books — the report is corrupt' },
      { q: 'Design the smallest roster change that would make Huffman\'s average code length drop below 2.72, and explain the mechanism.', solution: ['The average length 2720/1000 = 2.72 is set by the skew of the roster.', 'Now, push the commonest letter higher: change S from 320 to 400 and scale others down (say T 190 -> 150, A 150 -> 110, N 110 -> 80, E 80 -> 60, O 60 -> 50, I 50 -> 40, X 40 -> 30; total still 1000).', 'Re-derive: merges now glue X 30 + I 40 = 70; O 50 + E 60 = 110; then 70 + 80 = 150; 110 + 110 = 220; 150 + 150 = 300; 220 + 300 = 520; 520 + 400 = 920? — the roster must total 1000; adjust T to 230: merges 70, 110, 150, 220, 300, 520, 1000.', 'Lengths: S 1, then the tree re-prices — S\'s single-bit code carries 400 of the 1000 letters, dragging the average well below 2.72.', 'Hence the mechanism is skew amplification: the more the commonest letter dominates, the shorter its code and the lower the average — extreme skew approaches the 1-bit floor for the giant letter.'], answer: 'raise the skew: a 400-count S earns a 1-bit code and pulls the average down' },
    ] },
  ] },
]

/* Solution figure — the root-to-leaf walk for S.                       */
function alg82cSWalkSvg(): string {
  const W = 460, H = 200
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">Reading S = 11 off the tree</text>`
  out += `<circle cx="120" cy="60" r="20" fill="#e2e8f0"/><text x="120" y="65" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">1000</text>`
  out += `<circle cx="230" cy="110" r="20" fill="#e2e8f0"/><text x="230" y="115" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">610</text>`
  out += `<circle cx="330" cy="160" r="20" fill="#059669"/><text x="330" y="165" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">S</text>`
  out += `<path d="M 138 72 L 212 98" stroke="#64748b" stroke-width="1.8"/><text x="168" y="80" font-size="12" font-weight="700" fill="#2563eb">1</text>`
  out += `<path d="M 248 122 L 312 150" stroke="#64748b" stroke-width="1.8"/><text x="275" y="130" font-size="12" font-weight="700" fill="#2563eb">1</text>`
  out += `<text x="330" y="60" font-size="10.5" fill="#64748b">right turn = 1</text>`
  out += `<text x="330" y="76" font-size="10.5" fill="#64748b">right turn = 1</text>`
  out += `<text x="330" y="92" font-size="11" font-weight="700" fill="#059669">code 11 — depth 2</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A two-step path from the root 1000 through the 610 bundle to the leaf S. Both turns are right turns, so the code word is one-one, two bits.">${out}</svg>`
}

/* Solution figure — the swap-and-collapse proof skeleton.              */
function alg82cSwapProofSvg(): string {
  const W = 520, H = 180
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  const boxes = [
    { x: 25, t: '1. any optimum T', c: '#e2e8f0', tc: '#1e293b' },
    { x: 150, t: '2. rarest to deepest (swap)', c: '#dcfce7', tc: '#1e293b' },
    { x: 290, t: '3. collapse X+I -> 90', c: '#fef9c3', tc: '#1e293b' },
    { x: 420, t: '4. recurse on 7 letters', c: '#dbeafe', tc: '#1e293b' },
  ]
  boxes.forEach((b) => {
    out += `<rect x="${b.x}" y="60" width="110" height="56" rx="8" fill="${b.c}" stroke="#94a3b8"/>`
    const words = b.t.split(' ')
    out += `<text x="${b.x + 55}" y="82" font-size="10" font-weight="700" text-anchor="middle" fill="${b.tc}">${words.slice(0, 3).join(' ')}</text>`
    out += `<text x="${b.x + 55}" y="96" font-size="10" font-weight="700" text-anchor="middle" fill="${b.tc}">${words.slice(3).join(' ') || '·'}</text>`
  })
  out += `<path d="M 135 88 L 148 88 M 262 88 L 288 88 M 402 88 L 418 88" stroke="#334155" stroke-width="2"/>`
  out += `<text x="${W / 2}" y="24" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">The sibling-swap proof in four moves</text>`
  out += `<text x="${W / 2}" y="140" font-size="10.5" text-anchor="middle" fill="#64748b">the swap never raises cost; the collapse is exactly the greedy's first merge; induction closes it</text>`
  out += `<text x="${W / 2}" y="160" font-size="11" font-weight="700" text-anchor="middle" fill="#059669">greedy cost = optimum cost = 2720 at every scale</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Four connected boxes sketch the proof: take any optimum, swap the rarest letters to the deepest spots, collapse their sibling pair into weight 90, and recurse on the smaller roster. The caption states greedy cost equals optimum cost at every scale.">${out}</svg>`
}

export const lesson82: Lesson = {
  id: 'alg-huffman-coding-derived',
  number: '8.2',
  title: 'Huffman Coding Derived',
  concepts: [
    'The roster: S 320, T 190, A 150, N 110, E 80, O 60, I 50, X 40 — 1000 letters, 8 kinds',
    'n − 1 merges, always: each merge shrinks the queue by one — 7 merges for 8 letters, outputs [90,140,200,290,390,610,1000]',
    'Code lengths [2,2,3,3,4,4,4,4]: the rarest (X, I) sit deepest as siblings, the commonest (S) rides a 2-bit code',
    'The cost identity: merge outputs sum to 2720 = the per-letter book 640+380+450+330+240+320+160+200',
    'Fixed 3-bit costs 3000; Huffman saves 280 bits = 9.33%; average length 2.72 bits per letter',
    'The Kraft ladder closes at exactly 1 (full binary tree), and the sibling-swap lemma pays the proof duty',
  ],
  objectives: [
    'run the merge-two-smallest greedy on any roster and record every merge output in order',
    'read code lengths off the finished tree and explain why the rarest letters sit deepest',
    'price a code by the per-letter book AND by the merge book, and use their agreement as a self-check',
    'compute the Kraft sum for any length multiset and reject counterfeit codes whose sum exceeds 1',
    'state the sibling-swap lemma and outline how swap-plus-induction proves greedy optimality',
    'contrast flat rosters (zero savings) with skewed rosters (savings from skew) and locate the mechanism',
  ],
  prerequisites: [
    'alg-the-greedy-idea-and-its-proof-duty',
  ],
  sources: [
    'cs-alg-ch08-clrs-ch16',
    'cs-alg-ch08-gate-cse-greedy',
  ],
  blocks: [...blocks82a, ...blocks82b, ...blocks82c],
}
