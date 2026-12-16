import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.1 ‘The Divide Idea and Its     */
/*  Checklist’ — part A: the two part-A SVG builders (DLD slate        */
/*  palette, ABSOLUTE COORDINATES — the getBBox local-frame law) +    */
/*  the first third of the lesson blocks (the opening, the three-step */
/*  census, the recurrence frame, and the mergesort archetype).        */
/* ------------------------------------------------------------------ */

/* Body figure — the three-step funnel: a problem of size n halving
   down the levels, the combine arrows returning the answers upward,
   the three census steps labelled at the first level. */
function alg31ThreeStepFunnelSvg(): string {
  const level = (y: number, label: string, nodes: number, color: string): string => {
    let art = ''
    for (let i = 0; i < nodes; i++) {
      const cx = 470 + (i - (nodes - 1) / 2) * (Math.max(150, 620 / nodes))
      art += `<rect x="${cx - 46}" y="${y}" width="92" height="40" rx="8" fill="#e2e8f0" stroke="${color}" stroke-width="1.4"/>`
      art += `<text x="${cx}" y="${y + 25}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${label}</text>`
    }
    return art
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 400" role="img" aria-label="The three-step divide-and-conquer funnel: a problem of size n divides into two problems of size n over 2, each of those divides again, down to unit problems; the conquer step solves the unit problems directly; the combine arrows return the answers upward level by level. The three census steps are labelled: divide, conquer, combine." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE THREE-STEP FUNNEL — the divide-and-conquer frame</text>
  <text x="120" y="96" font-size="12.5" font-weight="700" fill="#2563eb">① DIVIDE</text>
  <text x="120" y="113" font-size="11.5" fill="#64748b">split into smaller</text>
  <text x="120" y="128" font-size="11.5" fill="#64748b">instances of the</text>
  <text x="120" y="143" font-size="11.5" fill="#64748b">same problem</text>
  <text x="120" y="196" font-size="12.5" font-weight="700" fill="#059669">② CONQUER</text>
  <text x="120" y="213" font-size="11.5" fill="#64748b">solve recursively,</text>
  <text x="120" y="228" font-size="11.5" fill="#64748b">directly when small</text>
  <text x="120" y="296" font-size="12.5" font-weight="700" fill="#7c3aed">③ COMBINE</text>
  <text x="120" y="313" font-size="11.5" fill="#64748b">merge the answers</text>
  <text x="120" y="328" font-size="11.5" fill="#64748b">into the original's</text>
  ${level(70, 'n', 1, '#2563eb')}
  <line x1="470" y1="110" x2="424" y2="138" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="470" y1="110" x2="516" y2="138" stroke="#94a3b8" stroke-width="1.4"/>
  ${level(138, 'n/2', 2, '#2563eb')}
  <line x1="424" y1="178" x2="380" y2="206" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="424" y1="178" x2="468" y2="206" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="516" y1="178" x2="472" y2="206" stroke="#94a3b8" stroke-width="1.4"/>
  <line x1="516" y1="178" x2="560" y2="206" stroke="#94a3b8" stroke-width="1.4"/>
  ${level(206, 'n/4', 4, '#2563eb')}
  <text x="470" y="272" text-anchor="middle" font-size="11.5" fill="#64748b">⋮  the levels keep halving  ⋮</text>
  ${level(300, 'unit', 8, '#059669')}
  <path d="M 380 290 C 300 250 300 130 418 108" fill="none" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 4"/>
  <path d="M 418 108 L 406 104 L 412 116 Z" fill="#7c3aed"/>
  <text x="292" y="204" font-size="11.5" font-weight="700" fill="#7c3aed">the combine returns</text>
  <text x="655" y="196" font-size="11.5" fill="#64748b">the recurrence frame prices it:</text>
  <text x="655" y="214" font-size="12" font-weight="700" fill="#1e293b">T(n) = a·T(n/b) + f(n)</text>
  <text x="655" y="232" font-size="11.5" fill="#64748b">a subproblems of size n/b</text>
  <text x="655" y="247" font-size="11.5" fill="#64748b">the combine costs f(n)</text>
  <text x="655" y="262" font-size="11.5" fill="#64748b">the level count rides ⌊lg n⌋ + 1</text>
</svg>`
}

/* Body figure — the mergesort tree at n = 16: the four internal levels
   each summing 16, the sixteen unit leaves, the total 80 bracketed. */
function alg31MergesortTreeSvg(): string {
  const node = (x: number, y: number, w: number, label: string, color: string, fill: string): string =>
    `<rect x="${x - w / 2}" y="${y}" width="${w}" height="34" rx="6" fill="${fill}" stroke="${color}" stroke-width="1.3"/>` +
    `<text x="${x}" y="${y + 22}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${label}</text>`
  let leaves = ''
  for (let i = 0; i < 16; i++) {
    leaves += `<rect x="${140 + i * 42}" y="246" width="34" height="26" rx="4" fill="#e2e8f0" stroke="#059669" stroke-width="1.1"/>`
  }
  leaves += `<text x="470" y="290" text-anchor="middle" font-size="11.5" fill="#64748b">16 unit leaves — T(1) = 1 each — the base of the recursion</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 400" role="img" aria-label="The mergesort recursion tree at n equal 16: one node of size 16 at the top, two of size 8, four of size 4, eight of size 2, and sixteen unit leaves. Each internal level costs 16 in combine work (16, 2 times 8, 4 times 4, 8 times 2), so four internal levels cost 64, the leaves cost 16, and the total T of 16 is 80 — the exact arithmetic of n lg n plus n." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE MERGESORT TREE AT n = 16 — T(n) = 2T(n/2) + n, T(1) = 1</text>
  ${node(470, 48, 90, '16', '#2563eb', '#e2e8f0')}
  ${node(330, 116, 80, '8', '#2563eb', '#e2e8f0')}
  ${node(610, 116, 80, '8', '#2563eb', '#e2e8f0')}
  ${node(240, 184, 70, '4', '#2563eb', '#e2e8f0')}
  ${node(420, 184, 70, '4', '#2563eb', '#e2e8f0')}
  ${node(520, 184, 70, '4', '#2563eb', '#e2e8f0')}
  ${node(700, 184, 70, '4', '#2563eb', '#e2e8f0')}
  ${leaves}
  <line x1="470" y1="82" x2="330" y2="116" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="470" y1="82" x2="610" y2="116" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="330" y1="150" x2="240" y2="184" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="330" y1="150" x2="420" y2="184" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="610" y1="150" x2="520" y2="184" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="610" y1="150" x2="700" y2="184" stroke="#94a3b8" stroke-width="1.3"/>
  <text x="836" y="72" font-size="12" font-weight="700" fill="#2563eb">level 0: 16</text>
  <text x="836" y="134" font-size="12" font-weight="700" fill="#2563eb">level 1: 2 × 8 = 16</text>
  <text x="836" y="200" font-size="12" font-weight="700" fill="#2563eb">level 2: 4 × 4 = 16</text>
  <text x="836" y="252" font-size="12" font-weight="700" fill="#2563eb">level 3: 8 × 2 = 16</text>
  <text x="836" y="272" font-size="12" font-weight="700" fill="#059669">leaves: 16 × 1 = 16</text>
  <rect x="818" y="290" width="112" height="44" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="874" y="308" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">64 + 16 = 80</text>
  <text x="874" y="324" text-anchor="middle" font-size="11" fill="#64748b">= 16·lg 16 + 16</text>
  <text x="470" y="330" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">every internal level costs the same 16 — the combine work n is divided, never multiplied</text>
  <text x="470" y="350" text-anchor="middle" font-size="12" fill="#64748b">T(16) = 80 · and the quartet: T(2) = 4, T(4) = 12, T(8) = 32, T(16) = 80</text>
</svg>`
}

export const blocks31a: Block[] = [
  {
    kind: 'heading',
    text: 'From growth classes to the family that builds them',
  },
  {
    kind: 'para',
    text: 'Chapter 2 gave the calculus its finished form: a unit (one tick under the RAM census), a language ($O$ above, $\\Omega$ below, $\\Theta$ tight), and a census of the families a method can belong to. What that chapter deliberately did not ask is *where a method\'s family comes from* — why one method is born linearithmic while another is born quadratic, as if by inheritance. This chapter answers with the single most productive design idea in the discipline: **divide and conquer**. Split the problem into smaller copies of itself, solve those, and stitch the answers back together. Mergesort rides it; the balanced trees of the Data Structures book ride it; the fast multiplication of this chapter\'s census rides it. The idea is one sentence long, and its price is one recurrence long — and by the end of the chapter the recurrence will hold no mysteries.',
  },
  {
    kind: 'para',
    text: 'The frame deserves its census before its first example, because every divide-and-conquer method ever written walks the same three steps, and the steps are worth naming once and forever.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The three-step census (banked, CLRS ch.4)',
    text: '**Divide** the problem into a number of subproblems that are smaller instances of the *same* problem. **Conquer** the subproblems by solving them recursively — but solve them *directly*, without further splitting, once they are small enough. **Combine** the subproblem solutions into the solution of the original problem. The price of the frame is written as one recurrence: $T(n) = a \\cdot T(n/b) + f(n)$ — $a$ subproblems of size $n/b$ each, plus combine work $f(n)$ at the top — and the whole chapter is the craft of reading that recurrence honestly.',
  },
  {
    kind: 'figure',
    caption: 'The three-step funnel: the problem halves down the levels to unit problems, the conquer step solves the units directly, and the combine arrows return the answers upward — the recurrence frame T(n) = a·T(n/b) + f(n) prices the whole funnel.',
    svg: alg31ThreeStepFunnelSvg(),
  },
  {
    kind: 'para',
    text: 'One clause of the census deserves a second reading before the archetype, because it is where beginners slip: *solve them directly, once they are small enough*. The **base case** is not an afterthought to the recursion — it is half of its honesty. A recursion that never stops splitting is not an algorithm at all (it fails the finiteness tollgate of chapter 1); the base case is the floor the recursion stands on, and its price enters the bill through the leaf row of the tree. For mergesort the base is the single key — already sorted, priced $T(1) = 1$ — and every number this lesson prints rides that choice. Choose a lazier base (say, sort runs of eight keys directly) and the tree grows shallower but the leaves grow dearer: the audit changes shape, and only the closed form tells which change won.',
  },
  {
    kind: 'para',
    text: 'The three steps are also worth meeting as a *census of methods*, because the divide family is larger than sorting. Binary search — the next seat\'s minimal case — divides by discarding, conquers one half, combines in a glance. The balanced trees of the Data Structures book divide their height, one level per insertion. The fast matrix product of this chapter\'s census divides a product into products. Even the halving hunt of chapter 1 was divide and conquer in miniature — it simply had no recursion to show. What the census promises is transfer: once the frame is priced, every method that wears it is priced with it — one lesson of arithmetic, a whole shelf of methods.',
  },
  {
    kind: 'para',
    text: 'One clause of the census deserves a second reading before the archetype, because it is where beginners slip: *solve them directly, once they are small enough*. The **base case** is not an afterthought to the recursion — it is half of its honesty. A recursion that never stops splitting is not an algorithm at all (it fails the finiteness tollgate of chapter 1); the base case is the floor the recursion stands on, and its price enters the bill through the leaf row of the tree. For mergesort the base is the single key — already sorted, priced $T(1) = 1$ — and every number this lesson prints rides that choice. Choose a lazier base (say, sort runs of eight keys directly) and the tree grows shallower but the leaves grow dearer: the audit changes shape, and only the closed form tells which change won.',
  },
  {
    kind: 'para',
    text: 'The three steps are also worth meeting as a *census of methods*, because the divide family is larger than sorting. Binary search — the next seat\'s minimal case — divides by discarding, conquers one half, combines in a glance. The balanced trees of the Data Structures book divide their height, one level per insertion. The fast matrix product of this chapter\'s census divides a product into products. Even the halving hunt of chapter 1 was divide and conquer in miniature — it simply had no recursion to show. What the census promises is transfer: once the frame is priced, every method that wears it is priced with it — one lesson of arithmetic, a whole shelf of methods.',
  },
  {
    kind: 'heading',
    text: 'The archetype priced exactly: mergesort at n = 16',
  },
  {
    kind: 'para',
    text: 'Take the archetype the whole book has been circling since chapter 1: sort a register by splitting it in half. The three steps read: **divide** the register into two halves of $n/2$ keys; **conquer** by sorting each half recursively (a single key is sorted outright — the base case); **combine** by merging the two sorted halves with a linear walk that costs $n$ comparisons-worth of work. In the recurrence frame: $a = 2$ (two subproblems), $b = 2$ (each of size $n/2$), $f(n) = n$ (the merge) — so $T(n) = 2T(n/2) + n$.',
  },
  {
    kind: 'para',
    text: 'Before any theory, price the recurrence exactly — the engine did, and the arithmetic teaches. With the honest base $T(1) = 1$: $T(2) = 2 \\cdot 1 + 2 = 4$; $T(4) = 2 \\cdot 4 + 4 = 12$; $T(8) = 2 \\cdot 12 + 8 = 32$; and $T(16) = 2 \\cdot 32 + 16 = 80$. Four values, one pattern: each doubling of the register does *not* double the bill — $4 \\to 12 \\to 32 \\to 80$ grows by the ratio $3, 2.67, 2.5$ — sliding down toward the census\'s linearithmic voice of "a little over double" that chapter 2 pinned at 2.2 for large registers. The exact bill at sixteen keys is eighty ticks, and the next section explains *why* with a picture so honest it needs no algebra.',
  },
  {
    kind: 'figure',
    caption: 'The mergesort tree at n = 16: one node of size 16, two of size 8, four of size 4, eight of size 2, sixteen unit leaves — every internal level summing to exactly 16, the total 64 + 16 = 80 = 16·lg 16 + 16.',
    svg: alg31MergesortTreeSvg(),
  },
  {
    kind: 'para',
    text: 'The combine step deserves one concrete walk, because its linearity is the load-bearing wall of the whole audit. Merging two sorted runs is a **two-finger walk**: one finger on the first un-emitted key of each run; compare the two keys under the fingers; emit the smaller and advance that finger; repeat until one run empties, then emit the rest of the other run wholesale. Every key is emitted exactly once, and every emission costs one comparison — so merging runs of total length $m$ costs $m$ comparisons-worth of work, whatever the runs\' individual sizes. That "whatever" is the crucial clause: the merge does not care how the work is distributed between the runs, only that the total is $m$ — which is exactly why a tree row\'s cost depends only on the row\'s total size, the fact the audit will ride.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the merge is linear — and why that is everything',
    text: 'The two-finger walk pays one comparison per emission and emits each key once: $m$ comparisons for runs totalling $m$. Linearity is not a lucky detail of sorting; it is the *design decision* that makes mergesort\'s tree rows cost $n$ flat — and flat rows over a logarithmic depth are precisely the $n \\lg n$ shape. The next lesson\'s master method will name the general law: a combine at most linear, over a binary split, prices at $\\Theta(n \\lg n)$ — the workhorse row of the census. When later chapters build methods on this frame, they will be engineering their combines toward exactly this linearity.',
  },
  {
    kind: 'para',
    text: 'The combine step deserves one concrete walk, because its linearity is the load-bearing wall of the whole audit. Merging two sorted runs is a **two-finger walk**: one finger on the first un-emitted key of each run; compare the two keys under the fingers; emit the smaller and advance that finger; repeat until one run empties, then emit the rest of the other run wholesale. Every key is emitted exactly once, and every emission costs one comparison — so merging runs of total length $m$ costs $m$ comparisons-worth of work, whatever the runs\' individual sizes. That "whatever" is the crucial clause: the merge does not care how the work is distributed between the runs, only that the total is $m$ — which is exactly why a tree row\'s cost depends only on the row\'s total size, the fact the audit will ride.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the merge is linear — and why that is everything',
    text: 'The two-finger walk pays one comparison per emission and emits each key once: $m$ comparisons for runs totalling $m$. Linearity is not a lucky detail of sorting; it is the *design decision* that makes mergesort\'s tree rows cost $n$ flat — and flat rows over a logarithmic depth are precisely the $n \\lg n$ shape. The next lesson\'s master method will name the general law: a combine at most linear, over a binary split, prices at $\\Theta(n \\lg n)$ — the workhorse row of the census. When later chapters build methods on this frame, they will be engineering their combines toward exactly this linearity.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The three steps walked on a sixteen-key register',
    steps: [
      'Take the sorted witness\'s register $[47, 33, 91, 28, 55, 12]$ doubled to sixteen keys, and walk the frame at the top level only: **divide** into two runs of eight keys each.',
      'So, **conquer**: each half is a sorting problem of the same kind — the frame recurses, halving again to four, to two, to single keys, which are solved directly because one key is trivially sorted.',
      'Now, **combine**: each pair of sorted runs merges by a linear walk — two fingers, compare, emit — costing the sum of the run lengths; this is the $n$ in the recurrence, paid once per internal node.',
      'Check the audit at the bottom of the tree: sixteen single keys arrived, and every merge level touched all sixteen keys exactly once — four internal levels of work 16 each, plus the sixteen unit bases.',
      'Hence the walk closes at $T(16) = 80$: the tree\'s arithmetic, drawn in the figure, is the method\'s bill — and no stopwatch was consulted.',
    ],
  },
]
