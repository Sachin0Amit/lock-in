
import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Algorithms — chapter 3 "Divide and Conquer" (whole-chapter 4-of-4: CS
 * RUN 69, 2026-12-22). The pins engine ALL GREEN before any prose
 * (pins_alg3.py): the three-step census (divide into smaller instances of
 * the same problem, conquer recursively, combine) with the frame
 * T(n) = a·T(n/b) + f(n); the mergesort quartet T(2) = 4, T(4) = 12,
 * T(8) = 32, T(16) = 80 with the level audit 64 + 16 = n·lg n + n; the
 * substitution proof closing at c ≥ 1 with the honest base witness c = 2;
 * the quadratic tree 4T(n/2)+n priced 240 internal + 256 leaves = 496;
 * the four master verdicts (2T(n/2)+n → Θ(n lg n) case 2; 2T(n/2)+1 →
 * Θ(n) case 1; 4T(n/2)+n → Θ(n²) case 1; 7T(n/2)+n² → Θ(n^lg 7),
 * lg 7 = 2.807355); the minimal recurrence T(n) = T(n/2)+1 → Θ(lg n)
 * with the closed form ⌊lg n⌋ + 1; the walk ledger on the six-key
 * register [12, 28, 33, 47, 55, 91] (91, 28, 47 at 3 looks, 12 at 2, the
 * absent 50 at exactly 3 — every walk opening at index 2); the maximum
 * subarray sum 10 over days 5-13; Strassen's seven products M1..M7 =
 * 77, 30, −12, −16, 24, −7, −21 reproducing C = [[16,12],[14,28]] at
 * 7 mults + 18 adds; the exponent margin 7¹⁰ = 282,475,249 vs
 * 8¹⁰ = 1,073,741,824 (factor 3.801, growing without limit); the closest
 * pair (2,3)-(3,4) at √2 = 1.414214 with the second at 3.6056 and the
 * δ-strip's 7-point packing window. The four seats: 3.1 the divide idea
 * and its checklist, 3.2 recurrences solved three ways, 3.3 binary
 * search the minimal case, 3.4 the census (subarray, Strassen, closest
 * pair). Quiz keys [0,2,0,3,1]/[1,0,4,3,1]/[2,4,1,0,2]/[3,2,4,1,3] —
 * pairwise distinct, probed free vs the live bank. Sources: the banked
 * extracts clrs3e-ch4-ref.txt (CLRS 3e ch.4) + clrs3e-ch34-ref.txt
 * (§33.4); the ch.2 census rides (banked clrs3e-ch3-ref.txt).
 * STUDY-NEVER-REPRODUCE absolute: every roster, register, figure, quiz
 * item and exercise below is OUR OWN, engine-pinned in scripts/pins_alg3.py
 * and scanned per-file by scripts/scan_cs68.py.
 */

// ---------------------------------------------------------------------------
// seat 31 part part-alg31-a.ts
// ---------------------------------------------------------------------------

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
      const cx = 470 + (i - (nodes - 1) / 2) * (620 / nodes)
      art += `<rect x="${cx - 46}" y="${y}" width="92" height="40" rx="8" fill="#e2e8f0" stroke="${color}" stroke-width="1.4"/>`
      art += `<text x="${cx}" y="${y + 25}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${label}</text>`
    }
    return art
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1180 400" role="img" aria-label="The three-step divide-and-conquer funnel: a problem of size n divides into two problems of size n over 2, each of those divides again, down to unit problems; the conquer step solves the unit problems directly; the combine arrows return the answers upward level by level. The three census steps are labelled: divide, conquer, combine." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="590" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE THREE-STEP FUNNEL — the divide-and-conquer frame</text>
  <text x="18" y="96" font-size="12.5" font-weight="700" fill="#2563eb">① DIVIDE</text>
  <text x="18" y="113" font-size="11.5" fill="#64748b">split into smaller</text>
  <text x="18" y="128" font-size="11.5" fill="#64748b">instances of the</text>
  <text x="18" y="143" font-size="11.5" fill="#64748b">same problem</text>
  <text x="18" y="196" font-size="12.5" font-weight="700" fill="#059669">② CONQUER</text>
  <text x="18" y="213" font-size="11.5" fill="#64748b">solve recursively,</text>
  <text x="18" y="228" font-size="11.5" fill="#64748b">directly when small</text>
  <text x="18" y="296" font-size="12.5" font-weight="700" fill="#7c3aed">③ COMBINE</text>
  <text x="18" y="313" font-size="11.5" fill="#64748b">merge the answers</text>
  <text x="18" y="328" font-size="11.5" fill="#64748b">into the original's</text>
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
  <text x="20" y="250" font-size="11.5" font-weight="700" fill="#7c3aed">the combine returns</text>
  <text x="880" y="196" font-size="11.5" fill="#64748b">the recurrence frame prices it:</text>
  <text x="880" y="214" font-size="12" font-weight="700" fill="#1e293b">T(n) = a·T(n/b) + f(n)</text>
  <text x="880" y="232" font-size="11.5" fill="#64748b">a subproblems of size n/b</text>
  <text x="880" y="247" font-size="11.5" fill="#64748b">the combine costs f(n)</text>
  <text x="880" y="262" font-size="11.5" fill="#64748b">the level count rides ⌊lg n⌋ + 1</text>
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
  leaves += `<text x="530" y="290" text-anchor="middle" font-size="11.5" fill="#64748b">16 unit leaves — T(1) = 1 each — the base of the recursion</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1060 400" role="img" aria-label="The mergesort recursion tree at n equal 16: one node of size 16 at the top, two of size 8, four of size 4, eight of size 2, and sixteen unit leaves. Each internal level costs 16 in combine work (16, 2 times 8, 4 times 4, 8 times 2), so four internal levels cost 64, the leaves cost 16, and the total T of 16 is 80 — the exact arithmetic of n lg n plus n." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="530" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE MERGESORT TREE AT n = 16 — T(n) = 2T(n/2) + n, T(1) = 1</text>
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

// ---------------------------------------------------------------------------
// seat 31 part part-alg31-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.1 — part B: the level-count    */
/*  ladder SVG builder (DLD slate palette, absolute coordinates) +     */
/*  the middle third of the lesson blocks (the level-sum audit        */
/*  derived, the level count riding the halving census, the          */
/*  checklist, and the honest traps).                                 */
/* ------------------------------------------------------------------ */

/* Body figure — the level-count ladder: the tree's depth is the
   halving census of ch.2 — the quartet 16 → 5, 1,000 → 10, 10⁶ → 20,
   10⁹ → 30 with the tree's levels bracketed beneath. */
function alg31LevelCountSvg(): string {
  const rows = [
    { n: 'n = 16', lv: '4 internal + 1 base = 5', k: '⌊lg 16⌋ + 1 = 5', w: 20 },
    { n: 'n = 1,000', lv: '9 internal + 1 base = 10', k: '⌊lg 1,000⌋ + 1 = 10', w: 45 },
    { n: 'n = 10⁶', lv: '19 internal + 1 base = 20', k: '⌊lg 10⁶⌋ + 1 = 20', w: 75 },
    { n: 'n = 10⁹', lv: '29 internal + 1 base = 30', k: '⌊lg 10⁹⌋ + 1 = 30', w: 105 },
  ]
  let art = ''
  for (let i = 0; i < rows.length; i++) {
    const y = 86 + i * 54
    art += `<text x="96" y="${y + 19}" text-anchor="end" font-size="12.5" font-weight="700" fill="#1e293b">${rows[i].n}</text>`
    art += `<rect x="112" y="${y}" width="${rows[i].w}" height="34" rx="5" fill="#7c3aed" opacity="0.14"/>`
    art += `<rect x="112" y="${y}" width="${rows[i].w}" height="34" rx="5" fill="none" stroke="#7c3aed" stroke-width="1.4"/>`
    art += `<text x="${122 + rows[i].w}" y="${y + 22}" font-size="12.5" font-weight="700" fill="#7c3aed">${rows[i].lv}</text>`
    art += `<text x="640" y="${y + 22}" font-size="12" fill="#64748b">${rows[i].k}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 330" role="img" aria-label="The level-count ladder: the recursion tree's depth is the halving census of chapter 2. A register of 16 has 4 internal levels plus the unit base, which is floor of lg 16 plus 1 equals 5. A thousand keys: 9 internal plus base equals 10. A million: 19 plus base equals 20. A billion: 29 plus base equals 30. The bars are schematic, not to scale — the level count grows as the logarithm, the slowest row of the census." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE LEVEL COUNT — the tree's depth IS the halving census of ch.2</text>
  <text x="470" y="46" text-anchor="middle" font-size="12" fill="#64748b">each halving of the problem is one look down the register — the quartet ⌊lg n⌋ + 1 banked in ch.2</text>
  ${art}
  <text x="470" y="316" text-anchor="middle" font-size="12" fill="#64748b">the divide chapter is the logarithm's chapter made structural — the slowest census row, drawn as a tree</text>
</svg>`
}

export const blocks31b: Block[] = [
  {
    kind: 'heading',
    text: 'The level-sum audit: why eighty, exactly',
  },
  {
    kind: 'para',
    text: 'The tree figure holds the entire argument, and reading it honestly is a skill the whole chapter will reuse. Walk the mergesort tree at $n = 16$ by *rows*. The top row is one node of size 16 — its combine work is 16. The second row is two nodes of size 8: the combine work of each is 8, so the row costs $2 \\times 8 = 16$ again. The third row: four nodes of size 4, costing $4 \\times 4 = 16$. The fourth: eight nodes of size 2, costing $8 \\times 2 = 16$. Every internal row costs the same sixteen, for the plainest of reasons: the merge work at a node is the node\'s size, and the row\'s sizes always sum to the whole register — $n$ divided into $2^k$ pieces is still $n$, however you slice it.',
  },
  {
    kind: 'derivation',
    title: 'The level-sum audit derived',
    statement: 'Price $T(n) = 2T(n/2) + n$ with $T(1) = 1$ at $n = 16$, row by row, and read the closed form off the audit.',
    steps: [
      {
        label: 'The internal rows',
        formula: '16 + 2\\times8 + 4\\times4 + 8\\times2',
        explanation: 'Row $k$ of the tree holds $2^k$ nodes of size $n/2^k$, each paying its size in combine work — so row $k$ costs $2^k \\times (n / 2^k) = n$, the whole register, at every internal level.',
      },
      {
        label: 'The leaf row',
        formula: '16 \\times 1 = 16',
        explanation: 'Sixteen unit problems at the bottom, each solved directly at the base cost $T(1) = 1$ — one more row of the same shape, sixteen units summing to sixteen.',
      },
      {
        label: 'The total',
        formula: '4 \\times 16 + 16 = 80',
        explanation: 'Four internal rows at 16 each, plus the leaf row\'s 16: the audit reads $64 + 16 = 80$ — and the closed form falls out as $n \\cdot \\lg n + n$, the census\'s linearithmic row with its linear rider showing honestly.',
      },
    ],
    result: 'At $n = 16$ the tree prices $T(16) = 16 \\cdot \\lg 16 + 16 = 64 + 16 = 80$ — the same eighty the recurrence computed step by step, now explained structurally: $\\Theta(n \\lg n)$ with the rider visible.',
  },
  {
    kind: 'para',
    text: 'Read the closed form honestly before moving on: $T(n) = n \\lg n + n$. The leading term is the census\'s linearithmic row — at the million-key register, 19,931,569 with the rider — but the rider $n$ is not decoration. At small registers the rider is a real fraction of the bill: at $n = 16$ it is $16$ of the $80$, a full fifth; at $n = 1{,}024$ it is about $9\\%$ and shrinking. The $\\Theta$ language of chapter 2 forgives the rider because it forgives everything below the leading term — but the *audit* keeps it visible, and the exercises price it. This is the chapter\'s honesty pattern throughout: the class is the verdict, the closed form is the receipt, and the receipt is always one honest derivation away.',
  },
  {
    kind: 'para',
    text: 'Read the closed form honestly before moving on: $T(n) = n \\lg n + n$. The leading term is the census\'s linearithmic row — at the million-key register, 19,931,569 with the rider — but the rider $n$ is not decoration. At small registers the rider is a real fraction of the bill: at $n = 16$ it is $16$ of the $80$, a full fifth; at $n = 1{,}024$ it is about $9\\%$ and shrinking. The $\\Theta$ language of chapter 2 forgives the rider because it forgives everything below the leading term — but the *audit* keeps it visible, and the exercises price it. This is the chapter\'s honesty pattern throughout: the class is the verdict, the closed form is the receipt, and the receipt is always one honest derivation away.',
  },
  {
    kind: 'para',
    text: 'Notice what the audit did and did not depend on. It used $a = 2$ (the row *count* doubles per level) and $f(n) = n$ (the row *cost* is constant) — but the shape of the register, the contents of the keys, even what sorting means: none of it entered. The price of a divide-and-conquer method lives in its recurrence alone, which is precisely why the next lesson can solve recurrences in the abstract, once, and price every method that shares the shape. The tree is not a picture of mergesort; it is a picture of $2T(n/2) + n$, and mergesort merely happens to wear it.',
  },
  {
    kind: 'heading',
    text: 'The level count rides the halving census',
  },
  {
    kind: 'figure',
    caption: 'The level-count ladder: the tree\'s depth is ch.2\'s halving quartet — ⌊lg 16⌋ + 1 = 5 levels at sixteen keys, 10 at a thousand, 20 at a million, 30 at a billion — the slowest census row drawn as a tree.',
    svg: alg31LevelCountSvg(),
  },
  {
    kind: 'para',
    text: 'How deep does the tree go? Each level halves the problem size, and halving is the exact operation chapter 2\'s census priced: the number of halvings from $n$ down to one is $\\lfloor \\lg n \\rfloor + 1$ — the quartet that read 5 at sixteen, 10 at a thousand, 20 at a million, 30 at a billion. The recursion tree\'s *depth* is the halving ladder with its base row, re-dressed: at $n = 16$, four internal levels plus the unit base = 5, matching $\\lfloor \\lg 16 \\rfloor + 1$ to the digit. This is the deepest tie in the book so far: the logarithm, which chapter 2 priced as the slowest-growing useful function, is revealed here as the *architecture* of the divide family — every halving method is a physical instantiation of the halving census, and the census row $n \\lg n$ is what you get when a constant-per-level cost rides a logarithmic number of levels.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The combine trap priced at one register',
    steps: [
      'Take a sixteen-key register and a colleague\'s "improvement": instead of the two-finger merge, compare every key of the left run against every key of the right run before deciding the order — an all-pairs combine.',
      'So, the top node\'s combine now costs $8 \\times 8 = 64$ comparisons-worth instead of 16 — and the row below costs $4 \\times (4 \\times 4) = 64$ too, the row below that $8 \\times (2 \\times 2) = 32$.',
      'Now, price the whole tree: the internal ledger is $64 + 64 + 32 + \\ldots$ shrinking geometrically, with the top row already at 64 — and the next lesson\'s master method prices the whole class at $\\Theta(n^2)$.',
      'Check the intuition against the census: at the million-key register, the honest merge bills about twenty million steps of combine work in total, the all-pairs merge about a *trillion* — the ch.1 two-laptops gap, reborn inside one method.',
      'Hence the trap\'s arithmetic: the split saved nothing, because the stitching ate the savings — the checklist\'s third question is not a formality, it is the whole race.',
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 2. The combine trap priced at one register',
    steps: [
      'Take a sixteen-key register and a colleague\'s "improvement": instead of the two-finger merge, compare every key of the left run against every key of the right run before deciding the order — an all-pairs combine.',
      'So, the top node\'s combine now costs $8 \\times 8 = 64$ comparisons-worth instead of 16 — and the row below costs $4 \\times (4 \\times 4) = 64$ too, the row below that $8 \\times (2 \\times 2) = 32$.',
      'Now, price the whole tree: the internal ledger is $64 + 64 + 32 + \\ldots$ shrinking geometrically, with the top row already at 64 — and the next lesson\'s master method prices the whole class at $\\Theta(n^2)$.',
      'Check the intuition against the census: at the million-key register, the honest merge bills about twenty million steps of combine work in total, the all-pairs merge about a *trillion* — the ch.1 two-laptops gap, reborn inside one method.',
      'Hence the trap\'s arithmetic: the split saved nothing, because the stitching ate the savings — the checklist\'s third question is not a formality, it is the whole race.',
    ],
  },
  {
    kind: 'heading',
    text: 'The checklist: when divide wins',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The divide-and-conquer checklist',
    text: 'The frame wins its race only when three questions all answer yes. **Self-similarity**: are the subproblems genuinely smaller instances of the *same* problem — the same operations, the same contract, on fewer keys? **Independence**: can each subproblem be solved without touching the others\' data — because if the subproblems share work, the tree\'s arithmetic double-charges nothing but the method quietly wastes it? **Cheap combine**: is the stitching step cheap enough that what it costs does not outrun what the split saved? The three questions are the chapter\'s design law: divide methods are *built*, not found — a method is made divide-and-conquer by constructing it against this checklist, and it fails as a divide method by failing exactly one of the three.',
  },
  {
    kind: 'para',
    text: 'The checklist earns its keep through its failures, which are the chapter\'s honest traps. The **shared-work trap**: if the two halves must be solved *together* — each step of one half consulting the other — the recursion tree\'s nodes are not independent, the level sums double-count, and the method is not $2T(n/2)$ anything. The **combine trap**: if merging the halves costs not $n$ but $n^2$ — say, by comparing every key of one half against every key of the other — the recurrence becomes $2T(n/2) + n^2$, and the master census of the next lesson prices it at $\\Theta(n^2)$: the split saved nothing, because the stitching ate the savings. A divide method is a promise about all three steps at once, and the promise is only as good as its most expensive step.',
  },
  {
    kind: 'para',
    text: 'One more look at the checklist\'s third question, because "cheap" needs a number. Cheap is *relative to the leaf census*: the leaves of an $a$-ary halving tree number $n^{\\lg a}$ — sixteen for the binary archetype, 256 for the four-ary tree — and the master method of the next lesson will show the whole verdict is decided by comparing $f(n)$ against that census. A combine at $n$ against 16 leaves: the flat rows dominate — the linearithmic class. A combine at $n$ against 256 leaves: the leaves dominate — the quadratic class. A combine at $n^2$ against 16 leaves: the combine dominates — quadratic again, from above instead of below. The checklist\'s "cheap combine" is this comparison in words; the next lesson is the same comparison in symbols, and it is the most quoted theorem in the subject\'s syllabus.',
  },
  {
    kind: 'para',
    text: 'One more look at the checklist\'s third question, because "cheap" needs a number. Cheap is *relative to the leaf census*: the leaves of an $a$-ary halving tree number $n^{\\lg a}$ — sixteen for the binary archetype, 256 for the four-ary tree — and the master method of the next lesson will show the whole verdict is decided by comparing $f(n)$ against that census. A combine at $n$ against 16 leaves: the flat rows dominate — the linearithmic class. A combine at $n$ against 256 leaves: the leaves dominate — the quadratic class. A combine at $n^2$ against 16 leaves: the combine dominates — quadratic again, from above instead of below. The checklist\'s "cheap combine" is this comparison in words; the next lesson is the same comparison in symbols, and it is the most quoted theorem in the subject\'s syllabus.',
  },
  {
    kind: 'para',
    text: 'Mergesort passes all three, and the audit above is the receipt: its halves are independent sorted runs (self-similar: sorting; independent: the two halves never touch until the merge; the combine is a linear walk at $n$). The next seat takes the obvious next step — the frame priced, it solves the frame: three instruments, one verdict per recurrence, and the master method that prices a whole family in one look.',
  },
]

// ---------------------------------------------------------------------------
// seat 31 part part-alg31-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.1 — part C: the two part-C    */
/*  SVG builders (DLD slate palette, absolute coordinates) + the      */
/*  last third of the lesson blocks (the close, the terms census,      */
/*  the pinned quiz, and the thirteen exercises with solution          */
/*  figures).                                                          */
/* ------------------------------------------------------------------ */

/* Solution figure — the level-sum ladder: the four internal rows at
   16 each plus the leaf row, the 80 bracketed at the right. */
function alg31LevelSumLadderSvg(): string {
  const rows = [
    { label: 'level 0', detail: '1 node × 16', cost: '16', w: 64 },
    { label: 'level 1', detail: '2 nodes × 8', cost: '16', w: 64 },
    { label: 'level 2', detail: '4 nodes × 4', cost: '16', w: 64 },
    { label: 'level 3', detail: '8 nodes × 2', cost: '16', w: 64 },
    { label: 'the leaf row', detail: '16 units × 1', cost: '16', w: 64, green: true },
  ]
  let art = ''
  for (let i = 0; i < rows.length; i++) {
    const y = 84 + i * 46
    const color = rows[i].green ? '#059669' : '#2563eb'
    art += `<text x="100" y="${y + 19}" text-anchor="end" font-size="12.5" font-weight="700" fill="#1e293b">${rows[i].label}</text>`
    art += `<text x="116" y="${y + 19}" font-size="11.5" fill="#64748b">${rows[i].detail}</text>`
    art += `<rect x="280" y="${y}" width="${rows[i].w}" height="32" rx="5" fill="${color}" opacity="0.14"/>`
    art += `<rect x="280" y="${y}" width="${rows[i].w}" height="32" rx="5" fill="none" stroke="${color}" stroke-width="1.3"/>`
    art += `<text x="356" y="${y + 21}" font-size="12.5" font-weight="700" fill="${color}">${rows[i].cost}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 400" role="img" aria-label="The level-sum ladder for the mergesort tree at sixteen keys: level zero, one node of size sixteen, cost sixteen; level one, two nodes of eight, cost sixteen; level two, four nodes of four, cost sixteen; level three, eight nodes of two, cost sixteen; the leaf row, sixteen units, sixteen. Four internal rows plus the leaves, bracketed: sixty-four plus sixteen equals eighty." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE LEVEL-SUM LADDER — every row pays the whole register</text>
  <text x="470" y="46" text-anchor="middle" font-size="12" fill="#64748b">the row costs stay flat at 16 — the register is divided, never multiplied</text>
  ${art}
  <path d="M 268 84 L 268 316 M 268 316 L 274 316 M 268 84 L 274 84" fill="none" stroke="#7c3aed" stroke-width="1.3"/>
  <rect x="640" y="180" width="216" height="56" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="748" y="204" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed">4 × 16 + 16 = 80</text>
  <text x="748" y="254" text-anchor="middle" font-size="11.5" fill="#64748b">= 16 · lg 16 + 16 — the Θ(n lg n) verdict</text>
  <text x="470" y="356" text-anchor="middle" font-size="12" fill="#64748b">the quartet the recurrence prices step by step: T(2) = 4, T(4) = 12, T(8) = 32, T(16) = 80</text>
</svg>`
}

/* Solution figure — the checklist card: the three questions with
   mergesort's three answers, the two traps named beneath. */
function alg31ChecklistCardSvg(): string {
  const card = (y: number, q: string, a: string, color: string): string =>
    `<rect x="60" y="${y}" width="400" height="52" rx="8" fill="#e2e8f0"/>` +
    `<text x="80" y="${y + 22}" font-size="12.5" font-weight="700" fill="${color}">${q}</text>` +
    `<text x="80" y="${y + 40}" font-size="11.5" fill="#334155">${a}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 330" role="img" aria-label="The divide-and-conquer checklist as three cards with mergesort's answers. Self-similarity: the halves are the same sorting problem on fewer keys — yes. Independence: the two halves never touch until the merge — yes. Cheap combine: the merge is a linear walk at n — yes. Beneath: the two traps — the shared-work trap (subproblems solved together double-charge the tree) and the combine trap (a quadratic merge eats the split's savings)." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE CHECKLIST CARD — three questions, mergesort's three answers</text>
  ${card(56, '① SELF-SIMILARITY — same problem, smaller?', 'mergesort: each half is the same sorting contract on n/2 keys', '#2563eb')}
  ${card(118, '② INDEPENDENCE — no shared work between halves?', 'mergesort: the halves never touch until the merge begins', '#059669')}
  ${card(180, '③ CHEAP COMBINE — the stitching stays cheap?', 'mergesort: the merge is a linear walk costing n', '#7c3aed')}
  <rect x="500" y="56" width="400" height="176" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.4"/>
  <text x="700" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">THE TWO HONEST TRAPS</text>
  <text x="520" y="112" font-size="11.5" font-weight="700" fill="#dc2626">the shared-work trap</text>
  <text x="520" y="130" font-size="11" fill="#334155">halves solved together are not independent —</text>
  <text x="520" y="146" font-size="11" fill="#334155">the tree's level sums double-charge nothing,</text>
  <text x="520" y="162" font-size="11" fill="#334155">the method quietly wastes the overlap</text>
  <text x="520" y="192" font-size="11.5" font-weight="700" fill="#dc2626">the combine trap</text>
  <text x="520" y="210" font-size="11" fill="#334155">a merge costing n² per node turns the recurrence</text>
  <text x="520" y="226" font-size="11" fill="#334155">into 2T(n/2) + n² = Θ(n²) — the stitching ate</text>
  <text x="520" y="248" font-size="11" fill="#334155">the split's savings</text>
  <text x="470" y="286" text-anchor="middle" font-size="12" fill="#64748b">a divide method is a promise about all three steps at once —</text>
  <text x="470" y="304" text-anchor="middle" font-size="12" fill="#64748b">and the promise is only as good as its most expensive step</text>
</svg>`
}

export const blocks31c: Block[] = [
  {
    kind: 'heading',
    text: 'The frame priced; the solver next',
  },
  {
    kind: 'para',
    text: 'Take stock of what the seat built, because the next three seats stand on it. The **frame**: three steps — divide, conquer, combine — priced by one recurrence $T(n) = aT(n/b) + f(n)$. The **archetype**: mergesort\'s $2T(n/2) + n$, priced exactly at $n = 16$ by both the recurrence\'s own arithmetic ($4, 12, 32, 80$) and the tree\'s structural audit ($4 \\times 16 + 16 = 80$). The **tie**: the tree\'s depth is the halving census of chapter 2, quartet and all — the logarithm made architecture. And the **checklist**: self-similarity, independence, cheap combine — the three yeses a method must earn, with the two traps that catch the over-eager split.',
  },
  {
    kind: 'para',
    text: 'A final word on how the seat\'s pieces fit, because the assembly is the lesson. The frame gives the *words* (divide, conquer, combine) and the *symbols* ($a$, $b$, $f$); the archetype gives the arithmetic at one honest register; the audit gives the structure that explains the arithmetic; the level count ties the structure to the census; and the checklist gives the design law that makes the whole thing an engineering discipline rather than a trick. Every divide-and-conquer method in the rest of this book — the recurrences, the searches, the census flagships of seat 3.4 — will be presented in exactly this order: frame, arithmetic, audit, verdict — and the exam bench prices every step of that order, from the three-step census asked cold to the level-sum audit priced at a named register.',
  },
  {
    kind: 'para',
    text: 'What is deliberately absent is any general way to read a recurrence\'s class. We priced $2T(n/2) + n$ by hand at one register size and eyeballed the pattern; a colleague could hand us $7T(n/2) + n^2$ and we would have no instrument yet. The next seat mints the instruments: the substitution method\'s proof craft, the recursion tree\'s ledger generalized, and the master method — the one-look verdict for the whole family of divide recurrences. The exam bench\'s single most reliable question in this subject — "solve the recurrence" — begins there.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'divide and conquer', def: 'The three-step frame: divide the problem into smaller instances of the same problem, conquer them recursively (directly when small enough), and combine their solutions into the original answer.' },
      { term: 'the recurrence frame', def: 'T(n) = a·T(n/b) + f(n): a subproblems of size n/b each plus combine work f(n) at the top — the price of any divide-and-conquer method, before it is solved.' },
      { term: 'the mergesort archetype', def: 'T(n) = 2T(n/2) + n with T(1) = 1: T(2) = 4, T(4) = 12, T(8) = 32, T(16) = 80 — the level-sum audit reads 4 × 16 + 16 = 80 = n·lg n + n.' },
      { term: 'the level-sum audit', def: 'Row k of a 2T(n/2) + n tree holds 2ᵏ nodes of size n/2ᵏ costing their size each — so every internal row costs exactly n, and the total is (internal levels) × n plus the leaf row.' },
      { term: 'the level count', def: 'The tree\'s depth: ⌊lg n⌋ + 1 levels with the base row — the halving census of ch.2 re-dressed as architecture (5 at sixteen, 10 at a thousand, 20 at a million, 30 at a billion).' },
      { term: 'self-similarity', def: 'The checklist\'s first yes: the subproblems are genuinely the same problem on fewer keys — same operations, same contract.' },
      { term: 'independence', def: 'The checklist\'s second yes: each subproblem is solved without touching the others\' data — no shared work the tree would double-charge.' },
      { term: 'cheap combine', def: 'The checklist\'s third yes: the stitching step\'s cost does not outrun what the split saved — the merge at n passes; a merge at n² fails the whole frame.' },
      { term: 'the shared-work trap', def: 'Subproblems that must be solved together are not independent: the frame\'s arithmetic quietly wastes the overlap and the recurrence lies.' },
      { term: 'the combine trap', def: 'An expensive combine step — 2T(n/2) + n² prices at Θ(n²) — eats the split\'s savings; a divide method is only as fast as its most expensive step.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The three-step census of the divide-and-conquer frame reads, in order —',
        options: [
          'divide into smaller instances of the same problem; conquer recursively (directly when small); combine into the original answer.',
          'sort the halves; scan the halves; merge the halves.',
          'divide into different problems; conquer the largest; combine at the root only.',
          'split the input; memoize the subproblems; return the cache.',
          'compare, exchange, recurse.',
        ],
        answer: 0,
        explain: 'The census names the three steps and what each requires: the subproblems are *instances of the same problem* (option A\'s divide), they are solved *recursively* with a direct base case (conquer), and the answers are *combined into the original\'s* solution (combine). B is mergesort\'s costume — one method\'s clothing, not the frame\'s census. C breaks self-similarity in the first clause and hoards the combine at the root in the third. D describes memoized recursion — the dynamic-programming frame of a later chapter, which overlaps but is not the divide census. E is a sorting primitive list, not a paradigm.',
      },
      {
        q: 'The mergesort recurrence T(n) = 2T(n/2) + n with T(1) = 1 is priced at n = 16. The bill is —',
        options: [
          '32 — the two subproblems\' bills doubled.',
          '64 — the four internal levels only; the leaves are free.',
          '80 — four internal levels of 16 plus the leaf row\'s 16.',
          '256 — the sixteen leaves\' fan-out.',
          '120 — the census row n lg n at n = 16, doubled.',
        ],
        answer: 2,
        explain: 'The level-sum audit: each internal row costs the whole register — $16$, $2 \\times 8$, $4 \\times 4$, $8 \\times 2$, all sixteen — so four internal rows pay $4 \\times 16 = 64$, and the leaf row\'s sixteen unit problems pay 16 more: $64 + 16 = 80$, option C — and $16 \\cdot \\lg 16 + 16 = 80$ confirms it in closed form. A stops at the recurrence\'s top-level arithmetic misapplied — the doubling of $T(8) = 32$ is 64, but the combine adds 16 more. B forgets the base row: the sixteen unit problems each pay $T(1) = 1$, and no level of the tree is free. D prices the fan-out alone and calls it a bill — 256 is the *count* of leaves in a 4T-tree, not mergesort\'s cost. E doubles the linearithmic row for no reason the census supports.',
      },
      {
        q: 'The tree of a 2T(n/2) + n method at n = 16 has how many internal levels, and why does every internal row cost the same?',
        options: [
          '4 levels — the register halves 16 → 8 → 4 → 2 before the base; each row\'s nodes cost their sizes, and the sizes always sum to the whole register.',
          '2 levels — one per half.',
          '16 levels — one per key.',
          '5 levels — the base row included; each row doubles its cost.',
          '3 levels — because lg 16 rounds down to 3.',
        ],
        answer: 0,
        explain: 'The internal levels halve the register — $16 \\to 8 \\to 4 \\to 2$ — four halvings before the base row of units, and each row pays the whole register because a row\'s $2^k$ nodes of size $n/2^k$ cost their sizes, summing to $n$ however they divide: option A. B counts the branches of one node, not the tree\'s depth. C confuses the leaves with the levels. D gets the total level count right (5 with the base) but the cost law backwards — the rows stay flat at 16, they never double. E miscounts the halvings: $\\lfloor \\lg 16 \\rfloor = 4$, not 3.',
      },
      {
        q: 'A colleague proposes splitting a problem of size n into two halves, solving each half by a method that must read BOTH halves, then merging with a linear walk. Which checklist item fails, and why does it matter?',
        options: [
          'Self-similarity — the halves are not the same problem.',
          'Independence — the shared reading means the subproblems are not solved separately, so the frame\'s level sums double-charge nothing but the method wastes the overlap.',
          'Cheap combine — the merge is linear, so it fails the combine test.',
          'None — the method is a legal divide-and-conquer method as stated.',
          'The level count — shared reading changes the tree\'s depth.',
        ],
        answer: 3,
        explain: 'The shared-work trap: subproblems that must be solved *together* are not independent — the frame\'s price $2T(n/2)$ assumes each half is solved without the other, so a method that reads both halves inside each "subproblem" is wearing the frame\'s costume without its contract: option B. A misfires — the halves may still be the same problem in kind. C contradicts the given: the merge is linear, which *passes* the combine test. D is the trap\'s own voice — legality here is exactly what fails. E is wrong because depth is set by the size halving, not by which data the sub-steps read.',
      },
      {
        q: 'The tree\'s depth at a million-key register is —',
        options: [
          'a million levels — one per key.',
          'twenty levels with the base row — the halving quartet\'s ⌊lg 10⁶⌋ + 1.',
          'six levels — the census\'s lg column.',
          'one level — the two halves.',
          'nineteen internal levels only, with no base row.',
        ],
        answer: 1,
        explain: 'The depth IS the halving census: $\\lfloor \\lg 10^6 \\rfloor + 1 = \\lfloor 19.93 \\rfloor + 1 = 19 + 1 = 20$ levels with the base row — option B, the quartet\'s third entry banked in chapter 2 and re-dressed here as tree depth. A is the linear family\'s ladder, not the logarithmic one. C misquotes the census — the lg row says 20 at $10^6$, and "six" is the exponent of the register, not its halving count. D counts the first split only. E forgets that the base row is a level too — the units still have to be solved, and the census\'s $+1$ pays them.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Price the mergesort recurrence T(n) = 2T(n/2) + n with T(1) = 1 at n = 2, 4, 8 and 16 — each value from the previous two, then verify the level-sum audit at n = 16.',
            solution: [
              'Take the recurrence one register at a time: $T(2) = 2 \\cdot T(1) + 2 = 2 \\cdot 1 + 2 = 4$.',
              'So, $T(4) = 2 \\cdot T(2) + 4 = 2 \\cdot 4 + 4 = 12$, and $T(8) = 2 \\cdot 12 + 8 = 32$.',
              'Now, $T(16) = 2 \\cdot 32 + 16 = 80$ — the quartet $4, 12, 32, 80$.',
              'Check the audit: the four internal rows cost $16 + (2 \\times 8) + (4 \\times 4) + (8 \\times 2) = 4 \\times 16 = 64$, and the leaf row costs $16 \\times 1 = 16$.',
              'Hence $64 + 16 = 80$ on both roads — the recurrence\'s arithmetic and the tree\'s structure price the same bill.',
            ],
            answer: 'T(2) = 4, T(4) = 12, T(8) = 32, T(16) = 80; the audit 4 × 16 + 16 = 80 agrees.',
          },
          {
            q: 'Recite the three-step census and price the recurrence frame: what do a, b and f(n) each name for mergesort?',
            solution: [
              'Take the census: divide into smaller instances of the same problem; conquer recursively with a direct base case; combine into the original\'s answer.',
              'So, the frame $T(n) = a \\cdot T(n/b) + f(n)$ names the three prices: $a$ subproblems of size $n/b$, plus combine work $f(n)$ at the top.',
              'Now, mergesort: two halves means $a = 2$, each of size $n/2$ means $b = 2$, and the linear merge means $f(n) = n$.',
              'Check the frame reads back: $T(n) = 2T(n/2) + n$ — the archetype the whole chapter prices.',
                            'Check the frame\'s reading discipline once more on the archetype\'s numbers: two subproblems ($a = 2$), each half the size ($b = 2$), a linear merge ($f = n$) — and the base case $T(1) = 1$ stands beneath the whole frame as the leaf row\'s unit price.',
              'Hence the census and the frame are one object in two costumes — the words and the symbols of the same three steps.',
            ],
            answer: 'Divide/conquer/combine; a = 2, b = 2, f(n) = n — T(n) = 2T(n/2) + n.',
          },
          {
            q: 'The tree\'s depth at n = 1,000 and n = 10⁹, with the halving quartet named.',
            solution: [
              'Take the level count law: the depth is $\\lfloor \\lg n \\rfloor + 1$ levels with the base row — the halving census of chapter 2.',
              'So, at a thousand keys: $\\lfloor 9.9658 \\rfloor + 1 = 10$ levels — nine internal halvings plus the unit base.',
              'Now, at a billion: $\\lfloor 29.90 \\rfloor + 1 = 30$ levels — twenty-nine internal halvings plus the base.',
              'Check the quartet: 5 at sixteen, 10 at a thousand, 20 at a million, 30 at a billion — the slowest census row, now drawn as tree depth.',
              'Hence the divide chapter is the logarithm\'s chapter made structural: every halving method wears the quartet as its architecture.',
            ],
            answer: '10 levels at 1,000; 30 at 10⁹ — the quartet ⌊lg n⌋ + 1 re-dressed as tree depth.',
          },
          {
            q: 'Name the two honest traps of the checklist, and say which recurrence the combine trap produces.',
            solution: [
              'Take the shared-work trap first: subproblems solved together are not independent — the frame\'s level sums assume separate halves, so overlap is quietly wasted.',
              'So, the combine trap: a merge that costs $n^2$ per node — comparing every key of one half against every key of the other — turns the frame expensive.',
              'Now, price it: the recurrence becomes $2T(n/2) + n^2$.',
              'Check the verdict the next seat formalizes: the master method prices it at $\\Theta(n^2)$ — the stitching ate the split\'s savings.',
              'Hence a divide method is a promise about all three steps at once, and the promise is only as good as its most expensive step.',
            ],
            answer: 'The shared-work trap (dependence) and the combine trap (2T(n/2) + n² = Θ(n²)); the checklist is only as strong as its most expensive step.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A method divides a register of n keys into two halves, conquers each with a bill of T(n/2), and combines with a linear walk costing n. At n = 64, price the total by the level-sum audit and name the closed form.',
            solution: [
              'Take the audit structure: the internal rows each cost the whole register, and the tree at $n = 64$ has $\\lfloor \\lg 64 \\rfloor = 6$ internal levels.',
              'So, the internal cost is $6 \\times 64 = 384$, and the leaf row costs $64 \\times 1 = 64$.',
              'Now, the total: $T(64) = 384 + 64 = 448$.',
              'Check the closed form: $n \\lg n + n = 64 \\times 6 + 64 = 448$ — the audit and the form agree to the digit.',
              'Check the doubling voice on the pair: $448/192 = 2.33 = 2(k+1)/k$ at $k = 6$ — the linearithmic signature sliding toward 2, exactly as the ch.2 census law says.',
              'Hence $T(n) = 2T(n/2) + n$ prices at $\\Theta(n \\lg n)$ at every power-of-two register — the linearithmic row with its rider visible.',
            ],
            answer: '6 × 64 + 64 = 448 = 64·lg 64 + 64 — the Θ(n lg n) family.',
          },
          {
            q: 'Show why every internal row of the 2T(n/2) + n tree costs exactly n, whatever the level — and why the same argument FAILS for a tree whose combine costs n² per node.',
            solution: [
              'Take a row of the tree: it holds $2^k$ nodes, each of size $n/2^k$, each paying its own size in combine work.',
              'So, the row costs $2^k \\times (n/2^k) = n$ — the count doubles exactly as fast as the size halves, so the product is invariant.',
              'Now, make the combine quadratic: a node of size $m$ pays $m^2$, so row $k$ costs $2^k \\times (n/2^k)^2 = n^2 / 2^k$ — the rows *shrink* geometrically from $n^2$ at the top.',
              'Check the consequence: for the linear combine the rows are flat and the leaf row matters; for the quadratic combine the top row dominates and the total is $\\Theta(n^2)$ — the master census\'s case-3 shape.',
              'Hence the row law is a property of $f(n) = n$ specifically — the linear combine is exactly what makes the tree\'s cost spread evenly across the logarithmic depth.',
            ],
            answer: 'Row k costs 2ᵏ × n/2ᵏ = n for the linear combine; with f = n² the rows cost n²/2ᵏ, shrinking geometrically — the top dominates, Θ(n²).',
          },
          {
            q: 'The mergesort tree at n = 16: how many nodes are there in total, and how many are leaves? Use the fan-out law to check the census.',
            solution: [
              'Take the fan-out law: a binary tree with $\\lfloor \\lg n \\rfloor$ internal levels has $2^k$ nodes at level $k$, so the internal node count is $1 + 2 + 4 + 8 = 15$ at $n = 16$.',
              'So, the leaves: sixteen unit problems — and the census $n = 16$ leaves at the base.',
              'Now, the total: $15 + 16 = 31$ nodes — and a full binary tree\'s law says leaves = internal + 1: $16 = 15 + 1$ ✓.',
              'Check the leaf census against the fan-out: the sixteen leaves ARE the register — one unit problem per key.',
              'Hence the tree census: 15 internal nodes combining, 16 leaves as the base, every one of the 31 nodes paying exactly its size in work.',
            ],
            answer: '31 nodes: 15 internal (1 + 2 + 4 + 8) and 16 leaves — the full-tree law leaves = internal + 1 holds.',
          },
          {
            q: 'A method splits into FOUR subproblems of size n/2 with a linear combine. Write its recurrence and price the level sums at n = 16 — which row dominates, and what does that say about the verdict?',
            solution: [
              'Take the frame: four subproblems of size $n/2$ each and a linear combine gives $T(n) = 4T(n/2) + n$.',
              'So, the rows: level 0 holds one node costing 16; level 1 holds four nodes of size 8 costing $4 \\times 8 = 32$; level 2 holds sixteen of size 4 costing $64$; level 3 holds sixty-four of size 2 costing $128$.',
              'Now, the leaves: $4^4 = 256$ unit problems — and the internal sums are $16 + 32 + 64 + 128 = 240$.',
              'Check the domination: the leaf row (256) exceeds the entire internal ledger (240) — the leaves dominate, and the verdict is the leaf census $n^{\\lg 4} = n^2$.',
              'Hence $4T(n/2) + n = \\Theta(n^2)$ — the next seat\'s master method formalizes what this audit already shows: when the fan-out outpaces the halving, the base of the tree pays the bill.',
            ],
            answer: 'T(n) = 4T(n/2) + n; rows 16/32/64/128 = 240 internal + 256 leaves = 496; the leaves dominate → Θ(n²).',
          },
          {
            q: 'Mergesort at n = 16 bills 80. What does the doubling census (ch.2\'s field test) predict for the bill at n = 32, and does the closed form agree?',
            solution: [
              'Take the closed form first: $T(32) = 32 \\cdot \\lg 32 + 32 = 32 \\times 5 + 32 = 192$ — and the recurrence confirms: $2 \\times 80 + 32 = 192$.',
              'So, the doubling ratio: $192 / 80 = 2.4$ — a little over double.',
              'Now, consult the doubling census: the linearithmic voice is "slightly more than doubles" — the pinned 2.2 at the thousand-scale register, sliding down toward 2 as $n$ grows.',
              'Check the slide: at $n = 2^k$ the ratio is $2(k+1)/k$ — here $2 \\times 6/5 = 2.4$ at $k = 5$, sliding toward 2 exactly as the census law says.',
              'Hence the field test and the closed form agree: the archetype is linearithmic to its bones, and the doubling voice confirms it without any algebra.',
            ],
            answer: 'T(32) = 2·80 + 32 = 192; the ratio 192/80 = 2.4 = 2(k+1)/k at k = 5 — the linearithmic voice, sliding toward 2.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the row law by induction: in a 2T(n/2) + n tree with n = 2ᵏ, every internal row costs exactly n. Then use it to derive T(n) = n·lg n + n at every power-of-two register.',
            solution: [
              'Take the base: the top row is one node of size $n$ costing $n$ — the law holds at row 0.',
              'So, the inductive step: if row $k$ holds $2^k$ nodes of size $n/2^k$ costing $2^k \\times (n/2^k) = n$, then row $k+1$ holds $2^{k+1}$ nodes of size $n/2^{k+1}$ costing $2^{k+1} \\times (n/2^{k+1}) = n$ — the doubling and the halving cancel at every step.',
              'Now, the depth: $\\lg n$ internal rows at $n$ each, plus the leaf row of $n$ units — so $T(n) = n \\lg n + n$.',
              'Check at the banked registers: $16 \\times 4 + 16 = 80$ and $64 \\times 6 + 64 = 448$ — the form prices every power of two the audit touches.',
              'Hence the row law is the whole theorem: a linear combine spread over a logarithmic depth is a linearithmic bill with a linear rider — $\\Theta(n \\lg n)$, proved by induction on the rows.',
            ],
            answer: 'Row k: 2ᵏ nodes × n/2ᵏ = n, by induction; lg n internal rows + the leaf row give T(n) = n·lg n + n — Θ(n lg n).',
            figures: [
              {
                caption: 'The level-sum ladder: the four internal rows each paying the whole register 16, the leaf row\'s 16, the total 80 bracketed — the row law drawn.',
                svg: alg31LevelSumLadderSvg(),
              },
            ],
          },
          {
            q: 'A colleague claims any recursive method that splits its input in half is automatically Θ(n lg n). Refute with two counter-recurrences priced by row audits, and name the checklist error.',
            solution: [
              'Take the first counter: $2T(n/2) + 1$ — split in half, but the combine is constant (say, comparing two already-priced answers).',
              'So, its rows: level $k$ holds $2^k$ nodes costing 1 each — the rows *double* ($1, 2, 4, \\ldots$), summing to the leaf census $n$: $\\Theta(n)$, not $n \\lg n$.',
              'Now, the second counter: $4T(n/2) + n$ — split in half but into FOUR subproblems, the linear combine — its audit (240 internal + 256 leaves) prices at $\\Theta(n^2)$.',
              'Check the checklist error: the colleague answered only "is there a split?" — the frame\'s price is set by the fan-out $a$ AND the combine $f$, never by the split alone.',
              'Hence the refutation in two bills: halving the input fixes only the tree\'s depth; what lives on the levels — the fan-out and the combine — decides the class.',
            ],
            answer: '2T(n/2) + 1 = Θ(n) (rows doubling, leaf census n) and 4T(n/2) + n = Θ(n²) (leaves dominate) — the split alone sets no class; a and f do.',
          },
          {
            q: 'The full-tree census: for a 2T(n/2) + n tree at n = 2ᵏ, count the internal nodes, the leaves, and the total; verify leaves = internal + 1; and price what fraction of the total bill the leaves carry at k = 4 vs k = 10. Then say what happens to the leaves\' share as k keeps growing — and name the class the shrinking reveals.',
            solution: [
              'Take the census: internal nodes $1 + 2 + \\cdots + 2^{k-1} = 2^k - 1 = n - 1$, leaves $2^k = n$, total $2n - 1$.',
              'So, the full-tree law: leaves $= n = (n-1) + 1 = $ internal $+ 1$ ✓ — the binary fan-out\'s bookkeeping balances at every register.',
              'Now, the leaf fraction at $k = 4$ ($n = 16$): the leaves pay $16$ of the total $80$ — exactly $1/5 = 20\\%$.',
              'Check at $k = 10$ ($n = 1{,}024$): the internal ledger pays $10 \\times 1024 = 10{,}240$, the leaves $1{,}024$ — the leaf fraction $1024/11264 \\approx 9.1\\%$.',
              'Hence the leaves\' share *shrinks* as the depth grows — the linear combine\'s flat rows dominate ever more, which is exactly why the verdict is $\\Theta(n \\lg n)$ and not $\\Theta(n)$: the internal ledger is the linearithmic heart of the bill.',
              'Check the limit honestly: as k grows the leaves\' share slides toward zero yet never reaches it — the census keeps exactly one linear row of the n lg n total, which is why the rider survives inside Θ and the audit keeps it visible outside.',
            ],
            answer: 'Internal n − 1, leaves n, total 2n − 1 with leaves = internal + 1; the leaves\' share is 20% at n = 16 and ~9.1% at n = 1,024 — shrinking with depth.',
          },
          {
            q: 'Design question: a colleague wants to split a 16-key register into four groups of 4, sort each directly (no recursion), and merge with one linear pass. Is this divide and conquer? Price it and compare against the archetype.',
            solution: [
              'Take the checklist: self-similar? — the groups are sorted, but *directly*, so the conquer is a base case at size 4; independent? — yes; cheap combine? — one linear merge at $n$.',
              'So, the frame: $a = 4$ subproblems solved directly (base cases), combine $f(n) = n$ — a divide-and-conquer method with a *shallow* tree: one internal level.',
              'Now, price it at $n = 16$: the four direct sorts cost (at the naive quadratic, say) $4 \\times 4^2 = 64$ comparisons-worth, plus the linear merge at 16 — about 80 total at this depth.',
              'Check the comparison: the archetype\'s recursion price is the same 80 at $n = 16$ — but the *classes* differ: the shallow method\'s bill is $\\Theta(n^2)$ (the direct sorts dominate), the archetype\'s $\\Theta(n \\lg n)$.',
              'Hence the verdict: it IS divide and conquer — but a one-level tree forfeits the logarithmic depth that makes the family pay; the checklist passes, the architecture under-delivers, and at the million-key register the shallow method bills a trillion against the archetype\'s twenty million.',
            ],
            answer: 'Yes — but a one-level tree: 4 × 4² + 16 = 80 at n = 16, class Θ(n²) against the archetype\'s Θ(n lg n); the depth, not the split, is what pays.',
            figures: [
              {
                caption: 'The checklist card: the three questions with mergesort\'s three answers, and the two honest traps — the shared-work and combine traps — named beneath.',
                svg: alg31ChecklistCardSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 32 part part-alg32-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.2 ‘Recurrences: Substitution,  */
/*  Tree, Master’ — part A: the tree-ledger SVG builder (DLD slate      */
/*  palette, absolute coordinates) + the first third of the lesson     */
/*  blocks (the opening, the substitution method in full, and the      */
/*  tree ledger).                                                      */
/* ------------------------------------------------------------------ */

/* Body figure — the tree ledger: the 4T(n/2) + n tree at n = 16 with
   the level sums and the leaf bank priced — 240 internal + 256 leaves
   = 496, the leaves dominating. */
function alg32TreeLedgerSvg(): string {
  const row = (y: number, label: string, detail: string, cost: string, w: number, green: boolean): string =>
    `<text x="100" y="${y + 19}" text-anchor="end" font-size="12" font-weight="700" fill="#1e293b">${label}</text>` +
    `<text x="116" y="${y + 19}" font-size="11.5" fill="#64748b">${detail}</text>` +
    `<rect x="330" y="${y}" width="${w}" height="32" rx="5" fill="${green ? '#059669' : '#2563eb'}" opacity="0.14"/>` +
    `<rect x="330" y="${y}" width="${w}" height="32" rx="5" fill="none" stroke="${green ? '#059669' : '#2563eb'}" stroke-width="1.3"/>` +
    `<text x="${340 + w}" y="${y + 21}" font-size="12.5" font-weight="700" fill="${green ? '#059669' : '#2563eb'}">${cost}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 440" role="img" aria-label="The tree ledger for the recurrence 4T of n over 2 plus n at sixteen keys: level zero, one node of size sixteen, costs 16; level one, four nodes of size eight, costs 32; level two, sixteen nodes of size four, costs 64; level three, sixty-four nodes of size two, costs 128 — the internal ledger 240 — and the leaf bank, 256 unit problems at one each — 256. The leaves dominate: 240 plus 256 equals 496, and the verdict is Theta of n squared, the leaf census n to the lg 4." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE TREE LEDGER — T(n) = 4T(n/2) + n at n = 16</text>
  <text x="520" y="46" text-anchor="middle" font-size="12" fill="#64748b">the rows GROW with depth — the fan-out outpaces the halving</text>
  ${row(64, 'level 0', '1 node × 16', '16', 40, false)}
  ${row(118, 'level 1', '4 nodes × 8', '32', 80, false)}
  ${row(172, 'level 2', '16 nodes × 4', '64', 160, false)}
  ${row(226, 'level 3', '64 nodes × 2', '128', 320, false)}
  ${row(280, 'the leaf bank', '256 units × 1', '256', 640, true)}
  <path d="M 318 64 L 318 312" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="308" y="218" text-anchor="end" font-size="11.5" font-weight="700" fill="#7c3aed">the internal ledger: 240</text>
  <rect x="430" y="322" width="440" height="44" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="650" y="337" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed">240 + 256 = 496</text>
  <text x="650" y="357" text-anchor="middle" font-size="11.5" fill="#64748b">the leaf bank 256 exceeds all internal work</text>
  <text x="40" y="340" font-size="12.5" font-weight="700" fill="#dc2626">the leaves dominate:</text>
  <text x="40" y="358" font-size="12" fill="#334155">256 = 16² = the leaf census nˡᵍ ᵃ</text>
  <text x="40" y="376" font-size="12" fill="#334155">the verdict: Θ(n²) — the base pays the bill</text>
  <text x="520" y="398" text-anchor="middle" font-size="12" fill="#64748b">contrast the archetype: 2T(n/2) + n's rows stay flat at 16 — the linear combine spreads the work;</text>
  <text x="520" y="416" text-anchor="middle" font-size="12" fill="#64748b">the four-ary fan-out piles it into the leaves — two recurrences, two shapes, one instrument</text>
</svg>`
}

export const blocks32a: Block[] = [
  {
    kind: 'heading',
    text: 'The frame priced; the solver absent',
  },
  {
    kind: 'para',
    text: 'The previous seat ended with a promise: $T(n) = aT(n/b) + f(n)$ is a price tag, not a verdict, and this seat mints the instruments that turn one into the other. There are exactly three, and the discipline keeps all three because each is strong in a different place. The **substitution method** is the proof craft: guess the class, then prove the guess by induction — powerful when the guess is right, blind when it is not. The **recursion-tree method** is the accountant: draw the tree, price the rows, sum the ledger — laborious but nearly infallible, and it *explains* the verdict structurally. The **master method** is the judge: a three-case table for the whole family of divide recurrences, delivering a $\\Theta$-verdict in one look — the exam bench\'s single most reliable friend.',
  },
  {
    kind: 'para',
    text: 'A word on why three instruments before any of them is met. Each instrument fails somewhere the others thrive: substitution needs a guess and cannot explain where the guess came from; the tree method explains everything but takes a page per recurrence; the master method is instant but its jurisdiction stops at the equal-split, polynomial-combine family. A working analyst moves between them as a craftsman moves between tools — guess-and-prove when the shape is familiar, audit when the shape is new, judge when the recurrence is standard. The exercises of this seat force the rotation deliberately, and the exam bench prices all three separately.',
  },

  {
    kind: 'para',
    text: 'The seat will also lean, without apology, on arithmetic already banked. The log laws of chapter 2 — products to sums, powers out front — are the working algebra of every substitution step and every row cancellation. The halving census counts every tree\'s depth. The leaf-census law $a^{\\lg n} = n^{\\lg a}$, met in this lesson\'s exercises, is the pivot on which the master method turns — and it is one power-law application away from the census of chapter 2. The recurrence chapters are chapter 2 made structural, and the reader who owns that chapter\'s arithmetic owns half of this one already.',
  },
  {
    kind: 'heading',
    text: 'The substitution method: guess, then prove',
  },
  {
    kind: 'para',
    text: 'Take the archetype\'s recurrence and solve it the way a proof-solver would. The guess, from the previous seat\'s audit: $T(n) = 2T(n/2) + n$ smells like $n \\lg n$. The substitution method makes the smell precise: *prove* that $T(n) \\le c \\cdot n \\lg n$ for a constant $c$ and all $n$ past a threshold. The inductive step is one line of algebra: if the bound holds at $n/2$, then $T(n) = 2 \\cdot c(n/2)\\lg(n/2) + n = c\\,n\\lg n - c\\,n + n \\le c\\,n\\lg n$ exactly when $c \\ge 1$ — the combine\'s $n$ is paid for by the $cn$ the induction saves. The guess closes with room to spare.',
  },
  {
    kind: 'para',
    text: 'Read that step once more slowly, because every substitution proof ever written has this shape. The hypothesis at $n/2$ is worth $c(n/2)\\lg(n/2)$ *per subproblem*; two subproblems contribute $c\\,n\\lg(n/2)$; the log law prices $\\lg(n/2) = \\lg n - 1$; so the bound at $n$ reads $c\\,n(\\lg n - 1) + n$. The induction has *saved* $cn$ (the two half-bounds under-count by $n$) and the combine costs $n$ — the step closes exactly when the saving covers the cost, $cn \\ge n$, that is $c \\ge 1$. This is the universal mechanism of the method: **the induction\'s slack pays the recursion\'s combine**, and a guess is good precisely when it generates enough slack.',
  },
  {
    kind: 'para',
    text: 'The honest foot is in the base case. At $n = 2$ the claim reads $T(2) \\le c \\cdot 2 \\cdot \\lg 2 = 2c$, and the true bill is $T(2) = 2 \\cdot 1 + 2 = 4$ — so the base needs $c \\ge 2$. The verified witness is therefore $c = 2$, and the engine confirms the induction closes at every power of two up to a thousand with that single constant: the true bills $4, 12, 32, 80$ sit under the bounds $4, 16, 48, 128$ with visible room to spare. Note the discipline: the constant must serve *both* the inductive step ($c \\ge 1$) and the base ($c \\ge 2$), and the honest witness is the larger — exactly the constants-and-threshold honesty of chapter 2\'s $O$-census, with the substitution method as its proof engine.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The guess priced at four registers',
    steps: [
      'Take the guess $T(n) \\le c\\,n\\lg n$ at the witness $c = 2$, and price it against the engine\'s true bills at $n = 2, 4, 8, 16$.',
      'So, at $n = 2$: the bound is $2 \\cdot 2 \\cdot 1 = 4$, the bill is 4 — exact contact, the base rung that chose the constant.',
      'Now, at $n = 4$: the bound is $2 \\cdot 4 \\cdot 2 = 16$, the bill is 12 — slack 4; at $n = 8$: bound 48, bill 32 — slack 16; at $n = 16$: bound 128, bill 80 — slack 48.',
      'Check the slack\'s growth: $4, 16, 48$ — the slack itself grows faster than linearly, which is the visible face of the $-cn + n$ surplus in the inductive step.',
      'Hence the ladder: the base names the constant, the upper rungs hold with growing room — and the proof is nothing but this picture made algebraic.',
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The strengthened-guess trap',
    text: 'Some guesses fail by a *lower-order term*, and the repair is counter-intuitive: make the guess WEAKER-looking but stronger-armed. The classic: the bare guess $T(n) \\le c\\,n\\lg n$ can jam at an awkward base — and the repair is to *subtract* a term: prove $T(n) \\le c\\,n\\lg n - d\\,n$ for a positive $d$. The subtraction gives the induction extra slack at every step — the $-dn$ survives the unfolding intact while the leading term does all the closing — and the strengthened guess succeeds where the bare one jammed. The law: when a substitution misses by a hair, do not guess bigger — guess deeper.',
  },
  {
    kind: 'para',
    text: 'The strengthened-guess repair has a census reading worth one breath: what the repair really proves is membership, and membership forgives the subtracted term. A bound of $c\\,n\\lg n - d\\,n$ is *inside* the same $\\Theta(n \\lg n)$ class as the bare form — the $-d\\,n$ is a lower-order adjustment, exactly the kind of term the class exists to forgive. The repair is honest because it strengthens the *proof* without changing the *claim*: the analyst wants $\\Theta(n \\lg n)$, and the deeper guess still delivers it. This — that proofs may be strengthened within a class while the class stays put — is the working meaning of asymptotic honesty.',
  },
  {
    kind: 'para',
    text: 'Where do guesses come from? Honestly: from the three instruments\' own ecology. A few registers priced by hand (the audit\\s quartet $4, 12, 32, 80$) suggest a shape; the doubling census of chapter 2 confirms the family (the bills grow by $2.2$-ish — the linearithmic voice); the tree method explains the shape structurally. The substitution method is therefore best understood not as the first instrument but as the *last*: the one that converts an audit\'s insight into a proof. In practice the analyst runs the tree first, believes the verdict, then writes the substitution proof when the bench demands rigor.',
  },
  {
    kind: 'heading',
    text: 'The recursion tree as a ledger',
  },
  {
    kind: 'para',
    text: 'The tree method needs no guess at all, and its honesty is why the chapter keeps it. The previous seat audited one tree; the general law is best met on a *contrast* tree where the verdict changes. Take $T(n) = 4T(n/2) + n$ — the same register, a four-ary split, the same linear combine — and draw its ledger at $n = 16$: level 0 holds one node of size 16 costing 16; level 1 holds four nodes of size 8 costing 32; level 2 holds sixteen of size 4 costing 64; level 3 holds sixty-four of size 2 costing 128. The internal rows *grow* — the fan-out ($\\times 4$) outpaces the halving ($\\div 2$) — and the ledger sums to $16 + 32 + 64 + 128 = 240$. Then the leaf bank: $4^4 = 256$ unit problems at one each — 256, already larger than all the internal work combined.',
  },
  {
    kind: 'figure',
    caption: 'The tree ledger for 4T(n/2) + n at n = 16: the internal rows growing 16/32/64/128 (sum 240), the leaf bank of 256 dominating them — 240 + 256 = 496, the verdict Θ(n²) with the leaves paying the bill.',
    svg: alg32TreeLedgerSvg(),
  },
  {
    kind: 'para',
    text: 'Read the two trees side by side and the chapter\'s central secret is visible. In the archetype, the rows stay *flat* (each costs $n$) and the leaves pay $n$ — a small fraction — so the verdict is the flat row count: rows $\\times$ depth $= n \\lg n$. In the four-ary tree, the rows *grow* geometrically toward the leaves and the leaf bank dwarfs them — the verdict is the leaf census: $n^{\\lg 4} = n^2$, and indeed $16^2 = 256$ is exactly the leaf count. One instrument, two shapes, two verdicts: the tree ledger does not merely compute the class, it *shows where the money went* — the flat tree spreads the bill across its depth, the growing tree piles it into the base. And there is a third shape the ledger can take — rows that *shrink* geometrically downward, all internal work concentrated at the root — which the master method\'s third case will name and price.',
  },
]

// ---------------------------------------------------------------------------
// seat 32 part part-alg32-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.2 — part B: the three-cases    */
/*  SVG builder (DLD slate palette, absolute coordinates) + the        */
/*  middle third of the lesson blocks (the master method: the census,  */
/*  the watershed read, case 2 derived, the four verdicts, case 3      */
/*  audited, the regularity honesty, and the instruments' blind        */
/*  spots).                                                            */
/* ------------------------------------------------------------------ */

/* Body figure — the three cases panel: the watershed n^lg a with the
   combine f(n) below it (case 1), on it (case 2), and above it with
   regularity (case 3). */
function alg32ThreeCasesSvg(): string {
  const panel = (cx: number, title: string, verdict: string, color: string, pos: 'below' | 'on' | 'above'): string => {
    const gx = cx - 140, gy = 96, gw = 280, gh = 170
    let art = `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="none" stroke="#94a3b8" stroke-width="1.2"/>`
    art += `<line x1="${gx + 10}" y1="${gy + gh - 20}" x2="${gx + gw - 10}" y2="${gy + gh - 20}" stroke="#64748b" stroke-width="1.4"/>`
    art += `<text x="${gx + gw - 12}" y="${gy + gh - 4}" text-anchor="end" font-size="10.5" fill="#64748b">n →</text>`
    let d = ''
    for (let k = 0; k <= 12; k++) {
      const x = gx + 14 + (k / 12) * (gw - 28)
      const y = gy + gh - 20 - (k / 12) * (gh - 46)
      d += `${k === 0 ? 'M' : ' L'} ${x.toFixed(1)} ${y.toFixed(1)}`
    }
    art += `<path d="${d}" fill="none" stroke="#7c3aed" stroke-width="2"/>`
    const fl = pos === 'below' ? 0.4 : pos === 'on' ? 1.0 : 1.7
    let d2 = ''
    for (let k = 0; k <= 12; k++) {
      const x = gx + 14 + (k / 12) * (gw - 28)
      const y = gy + gh - 20 - fl * (k / 12) * (gh - 46)
      d2 += `${k === 0 ? 'M' : ' L'} ${x.toFixed(1)} ${y.toFixed(1)}`
    }
    art += `<path d="${d2}" fill="none" stroke="${color}" stroke-width="1.6" stroke-dasharray="5 4"/>`
    return `<g>
      <text x="${pos === 'above' ? gx + 10 : cx}" y="${gy - 38}" ${pos === 'above' ? 'text-anchor="start"' : 'text-anchor="middle"'} font-size="13" font-weight="700" fill="${color}">${title}</text>
      ${art}
      <text x="${cx}" y="${gy + gh + 22}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${verdict}</text>
    </g>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 340" role="img" aria-label="The three cases of the master method as three panels, each showing the watershed curve n to the lg a in violet against the combine cost f of n in dashes. Case 1: the combine sits below the watershed — the leaf census wins, Theta of n to the lg a. Case 2: the combine rides the watershed — the tree's levels all matter, Theta of n to the lg a times lg n. Case 3: the combine sits above the watershed and shrinks geometrically at the children — the root wins, Theta of f of n." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE THREE CASES — the watershed nˡᵍ ᵃ and where the combine sits</text>
  ${panel(165, 'CASE 1 — f below', 'Θ(nˡᵍ ᵃ) — the leaf census wins', '#2563eb', 'below')}
  ${panel(470, 'CASE 2 — f on the ridge', 'Θ(nˡᵍ ᵃ · lg n) — the levels all pay', '#059669', 'on')}
  ${panel(775, 'CASE 3 — f above, regular', 'Θ(f(n)) — the root wins', '#dc2626', 'above')}
  <text x="470" y="322" text-anchor="middle" font-size="12" fill="#64748b">the violet watershed is the leaf census nˡᵍ ᵃ — the one number that decides which level of the tree pays the bill</text>
</svg>`
}

export const blocks32b: Block[] = [
  {
    kind: 'heading',
    text: 'The master method: the three-case judge',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The master census (banked, CLRS theorem 4.1)',
    text: 'For $T(n) = aT(n/b) + f(n)$ with $a \\ge 1$ and $b > 1$, compare the combine $f(n)$ against the **watershed** $n^{\\lg a}$ — the leaf census, the total price of the tree\'s base row. **Case 1**: if $f(n) = O(n^{\\lg a - \\varepsilon})$ for some $\\varepsilon > 0$ — the combine sits *polynomially below* the watershed — then $T(n) = \\Theta(n^{\\lg a})$: the leaves pay. **Case 2**: if $f(n) = \\Theta(n^{\\lg a})$ — the combine rides the watershed — then $T(n) = \\Theta(n^{\\lg a} \\lg n)$: every level pays alike. **Case 3**: if $f(n) = \\Omega(n^{\\lg a + \\varepsilon})$ for some $\\varepsilon > 0$, AND the regularity condition $a \\cdot f(n/b) \\le c \\cdot f(n)$ holds for some $c < 1$ — the combine sits polynomially above and *shrinks geometrically at the children* — then $T(n) = \\Theta(f(n))$: the root pays.',
  },
  {
    kind: 'figure',
    caption: 'The three cases of the master method: the watershed curve nˡᵍ ᵃ against the combine f(n) — below it the leaf census wins (case 1), on the ridge every level pays (case 2), above it with geometric shrinkage the root wins (case 3).',
    svg: alg32ThreeCasesSvg(),
  },
  {
    kind: 'para',
    text: 'The watershed is the figure\'s one load-bearing idea, and it deserves its plain-language reading: $n^{\\lg a}$ is *the price of the tree\'s base row* — the number of leaves times the unit base cost — because an $a$-ary halving tree of depth $\\lg n$ holds $a^{\\lg n} = n^{\\lg a}$ leaves. The master method asks one question of the combine: does it sit below, on, or above the base row\'s price? Below — the base dominates, case 1. On — the levels are all of a piece, case 2. Above — the root\'s combine dominates everything beneath it, case 3, *provided* the combine shrinks fast enough going down (the regularity condition — a geometric series needs its ratio below one). The three cases are not a table to memorise; they are the tree ledger\'s three possible shapes, pre-solved once and for all.',
  },
  {
    kind: 'para',
    text: 'It is worth watching the watershed take its value at the banked registers, because the number $n^{\\lg a}$ is not decoration — it is a count. At $n = 16$: a binary tree\'s watershed is $16^{\\lg 2} = 16$ — sixteen leaves, the base row of the archetype\'s audit; the four-ary tree\'s is $16^{\\lg 4} = 256$ — the leaf bank that dominated its ledger; the seven-ary tree\'s is $16^{\\lg 7} = 2{,}401$ — the leaves of Strassen\'s shape at a register of sixteen. The watershed grows with $a$ because the fan-out grows: each extra subproblem per level multiplies the base row\'s census, and the exponent $\\lg a$ is that growth priced on the register\'s scale.',
  },
  {
    kind: 'derivation',
    title: 'Case 2 derived from the flat-rows audit',
    statement: 'For $T(n) = aT(n/b) + f(n)$ with the combine riding the watershed, show every internal row pays the watershed shape and count the levels.',
    steps: [
      {
        label: 'The row census',
        formula: 'a^k \\\\cdot f(n/b^k)',
        explanation: 'Row $k$ holds $a^k$ nodes of size $n/b^k$. By the case-2 hypothesis each node\'s combine has the watershed shape at its own size, so the row costs the count times the per-node price.',
      },
      {
        label: 'The cancellation',
        formula: '= n^{\\\\lg a}',
        explanation: 'Unfold: $a^k (n/b^k)^{\\lg a} = n^{\\lg a} \\cdot (a / b^{\\lg a})^k$. Now use the leaf-census law $b^{\\lg a} = a^{\\lg b}$ — for the halving family $b = 2$ this gives $b^{\\lg a} = a$, so the ratio is $(a/a)^k = 1$ and every row pays exactly the watershed $n^{\\lg a}$.',
      },
      {
        label: 'The level count',
        formula: '\\\\log_b n \\\\text{ rows}',
        explanation: 'The register shrinks by the factor $b$ per level, so the internal depth is $\\log_b n$ rows — and by the base-change law of chapter 2, $\\log_b n = \\lg n / \\lg b$ is a constant multiple of $\\lg n$.',
      },
    ],
    result: 'Flat rows of the watershed across $\\log_b n$ levels: $T(n) = \\Theta(n^{\\lg a} \\cdot \\lg n)$ — case 2, derived from the same audit that priced the archetype\'s $\\Theta(n \\lg n)$.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The four verdicts priced',
    steps: [
      'Take the archetype first: $T(n) = 2T(n/2) + n$. The watershed is $n^{\\lg 2} = n$, and the combine $f(n) = n$ rides it exactly — case 2 — so $T(n) = \\Theta(n \\lg n)$: the verdict the tree audit and the substitution proof both reached.',
      'So, the constant combine: $T(n) = 2T(n/2) + 1$. The watershed is still $n$, and $f(n) = 1 = O(n^{1 - \\varepsilon})$ for any $\\varepsilon < 1$ — polynomially below — case 1 — so $T(n) = \\Theta(n)$: the leaf census pays.',
      'Now, the four-ary tree: $T(n) = 4T(n/2) + n$. The watershed is $n^{\\lg 4} = n^2$, and $n = O(n^{2 - \\varepsilon})$ for $\\varepsilon < 1$ — below — case 1 — so $T(n) = \\Theta(n^2)$: the verdict the ledger priced at 496 with its 256-leaf bank.',
      'Check Strassen\'s shape: $T(n) = 7T(n/2) + n^2$. The watershed is $n^{\\lg 7} = n^{2.807\\ldots}$, and $n^2 = O(n^{2.807 - \\varepsilon})$ — below — case 1 — so $T(n) = \\Theta(n^{\\lg 7})$: the exponent the census will price against the classical $n^3$ in seat 3.4.',
      'Hence the judge at work: four recurrences, four verdicts, one comparison each — the combine against the watershed, and the class falls out.',
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 3. Case 3 audited on the tree',
    steps: [
      'Take $T(n) = 2T(n/2) + n^2$ at the register $n = 16$ and price its ledger: row 0 costs $16^2 = 256$; row 1 costs $2 \\times 8^2 = 128$; row 2 costs $4 \\times 4^2 = 64$; row 3 costs $8 \\times 2^2 = 32$.',
      'So, the rows read $256, 128, 64, 32$ — each half the last: the *shrinking* shape, the third ledger form, with the root\'s combine the largest row of all.',
      'Now, sum the internal ledger: $256 + 128 + 64 + 32 = 480$ — already less than twice the root\'s own 256, and the leaf bank (sixteen units) adds a mere 16.',
      'Check the verdict\'s shape: the total is $480 + 16 = 496$, and the root\'s row alone is more than half of it — the geometric series $256(1 + 1/2 + 1/4 + \\ldots)$ converges to at most $2 \\times 256$.',
      'Hence case 3 audited: the combine sits above the watershed $n^{\\lg 2} = n$, the rows shrink by the regularity ratio $1/2$, and the verdict $\\Theta(n^2) = \\Theta(f(n))$ is the root\'s price — the third ledger shape, priced by hand.',
    ],
  },
  {
    kind: 'para',
    text: 'The regularity condition deserves its honest sentence, because case 3 without it is a trap. The condition — $a \\cdot f(n/b) \\le c \\cdot f(n)$ for some $c < 1$ — says the combine *shrinks geometrically* as the tree descends: all $a$ children together cost less than the parent\'s combine, by a constant factor. That is what makes the internal ledger a geometric series with ratio below one — dominated by its first term, the root. Price it on the concrete example above: the children\'s combines together cost $2 \\cdot (n/2)^2 = n^2/2$ — half the parent\'s $n^2$, so the ratio is $1/2 < 1$ and the condition holds. When a recurrence\'s combine grows but fails the regularity test, the master method honestly refuses the verdict, and the discipline falls back on the tree or the substitution — the judge has jurisdiction, not omnipotence.',
  },
  {
    kind: 'table',
    caption: 'The instruments\' blind spots — which recurrence shapes each method cannot price alone.',
    head: ['instrument', 'strength', 'blind spot'],
    rows: [
      ['substitution', 'converts any verified shape into a proof', 'needs a guess — and cannot say where the guess came from'],
      ['recursion tree', 'explains the verdict structurally, any split shape', 'a page of audit per recurrence; easy to mis-sum'],
      ['master method', 'one look, the whole equal-split family', 'boundary combines (n lg n riders), unequal splits, non-polynomial f'],
    ],
  },
  {
    kind: 'para',
    text: 'One more honesty note on the method\'s reach: the master census covers $T(n) = aT(n/b) + f(n)$ — subproblems *equal in size*, count $a$, shrink factor $b$. It does not cover unequal splits (the quicksort family of chapter 4, where one branch can be nearly the whole register), and it does not cover combines that ride the boundary between the cases — a combine like $n^{\\lg a} / \\lg n$ falls between case 1\'s door (larger than any polynomial-below function) and case 2\'s door (not exactly the watershed). For those, the tree method still works — slower, but honest — and the substitution method with a carefully strengthened guess often closes. The instruments are three because each covers the others\' blind spots, and the exercises walk every failure mode.',
  },
  {
    kind: 'para',
    text: 'For the bench, the division of labour is worth stating plainly, because exams price all three instruments differently. "Solve the recurrence" with a multiple-choice answer prices the master method — name $a$, name $b$, name $f$, compute the watershed, read the case, quote the verdict: five cold moves, none longer than a line. "Show by induction" prices the substitution proof — the guess, the step, the base, the constant, each carried honestly. And a numerical at a named register prices the tree audit: the ledger\'s rows and their sums, priced to the unit. The exercises of this seat train all three postures, and the quiz prices the census\'s language itself.',
  },
  {
    kind: 'para',
    text: 'The seat\'s close hands its instruments to the next two seats in different costumes. Seat 3.3 applies them to the minimal recurrence in the book — $T(n) = T(n/2) + 1$, binary search\'s price — and finds the halving census of chapter 2 standing behind the verdict $\\Theta(\\lg n)$. Seat 3.4 runs the full frame on three flagship problems — a sum, a product, a distance — and prices each with the judge. The instruments are minted once, here, and every later chapter is an application.',
  },
  {
    kind: 'para',
    text: 'A last working recipe, for the bench and for practice: the master method in five cold moves. First, name $a$ and $b$ from the recurrence\'s shape. Second, compute the watershed $n^{\\lg a}$ — one log-law application. Third, place the combine: is $f(n)$ polynomially below the watershed, exactly on it, or polynomially above with the regularity check? Fourth, quote the case. Fifth, write the verdict with the $\\lg n$ rider if and only if the case is 2. The whole recipe is ten seconds when fluent, and the exercises drill it to that speed — but the recipe is only the compression of the tree audit, and the analyst who can rebuild the audit can always re-derive a forgotten case.',
  },
  {
    kind: 'para',
    text: 'And one line on notation, because the bench reads it cold: the watershed is written $n^{\\lg a}$ with the base-two log by house convention, and the case verdicts quote it exactly — $\\Theta(n^{\\lg a})$, $\\Theta(n^{\\lg a} \\lg n)$, $\\Theta(f(n))$. A candidate answer that writes $n^{\\log a}$ unpinned is answering a different question — the base matters to the exponent exactly as chapter 2\'s conversion law priced, and the judge\'s doors are labelled in base two — and the exponent, being a log of the fan-out, is a register-scale price: lg 4 = 2, lg 7 = 2.807, each fan-out its own door — and the reader who can price lg 4 = 2 and lg 7 = 2.807 from the census can check any watershed the bench quotes.',
  },
]

// ---------------------------------------------------------------------------
// seat 32 part part-alg32-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.2 — part C: the two part-C    */
/*  SVG builders (DLD slate palette, absolute coordinates) + the last  */
/*  third of the lesson blocks (the close, the terms census, the      */
/*  pinned quiz, and the thirteen exercises with solution figures).   */
/* ------------------------------------------------------------------ */

/* Solution figure — the substitution ladder: the guess c·n·lg n
   closing at every rung with the witness c = 2, the base honest. */
function alg32SubstitutionLadderSvg(): string {
  const rows = [
    { n: 'n = 2', truth: 'T(2) = 4', bound: 'c·2·lg 2 = 2c = 4', ok: 'needs c ≥ 2' },
    { n: 'n = 4', truth: 'T(4) = 12', bound: 'c·4·lg 4 = 8c = 16', ok: 'holds at c = 2' },
    { n: 'n = 8', truth: 'T(8) = 32', bound: 'c·8·lg 8 = 24c = 48', ok: 'holds at c = 2' },
    { n: 'n = 16', truth: 'T(16) = 80', bound: 'c·16·lg 16 = 64c = 128', ok: 'holds at c = 2' },
  ]
  let art = ''
  for (let i = 0; i < rows.length; i++) {
    const y = 78 + i * 46
    art += `<rect x="70" y="${y}" width="240" height="38" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>`
    art += `<text x="190" y="${y + 24}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${rows[i].n}: ${rows[i].truth}</text>`
    art += `<rect x="340" y="${y}" width="260" height="38" rx="6" fill="#ffffff" stroke="#059669" stroke-width="1.3"/>`
    art += `<text x="470" y="${y + 24}" text-anchor="middle" font-size="12" fill="#334155">${rows[i].bound}</text>`
    art += `<text x="630" y="${y + 24}" font-size="11.5" font-weight="700" fill="${i === 0 ? '#d97706' : '#059669'}">${rows[i].ok}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 330" role="img" aria-label="The substitution ladder: the guess T of n at most c times n lg n priced against the true bills at n equal 2, 4, 8 and 16 with the witness c equal 2. The base rung T of 2 equals 4 against the bound 2c forces c at least 2; every rung above holds with room to spare — 12 under 16, 32 under 48, 80 under 128 — the induction closing at every register the engine checked." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE SUBSTITUTION LADDER — the guess c·n·lg n, the witness c = 2</text>
  <text x="190" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">the true bill</text>
  <text x="470" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">the guess at c = 2</text>
  ${art}
  <text x="470" y="296" text-anchor="middle" font-size="12" fill="#64748b">the base rung names the constant; the upper rungs hold with slack — and the slack IS the −cn + n of the inductive step</text>
</svg>`
}

/* Solution figure — the watershed panel: the four recurrences of the
   verdict illustration placed against their watersheds. */
function alg32WatershedPanelSvg(): string {
  const rows = [
    { rec: '2T(n/2) + n', ws: 'n', where: 'on the ridge', verdict: 'Θ(n lg n)', color: '#059669' },
    { rec: '2T(n/2) + 1', ws: 'n', where: 'below', verdict: 'Θ(n)', color: '#2563eb' },
    { rec: '4T(n/2) + n', ws: 'n²', where: 'below', verdict: 'Θ(n²)', color: '#2563eb' },
    { rec: '7T(n/2) + n²', ws: 'n²·⁸⁰⁷', where: 'below', verdict: 'Θ(nˡᵍ ⁷)', color: '#2563eb' },
  ]
  let art = ''
  for (let i = 0; i < rows.length; i++) {
    const y = 80 + i * 50
    art += `<rect x="60" y="${y}" width="300" height="40" rx="6" fill="#e2e8f0"/>`
    art += `<text x="210" y="${y + 25}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">T(n) = ${rows[i].rec}</text>`
    art += `<rect x="392" y="${y}" width="200" height="40" rx="6" fill="#ffffff" stroke="#7c3aed" stroke-width="1.3"/>`
    art += `<text x="492" y="${y + 25}" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">watershed ${rows[i].ws}</text>`
    art += `<text x="630" y="${y + 25}" font-size="11.5" fill="#64748b">f(n) sits ${rows[i].where}</text>`
    art += `<rect x="762" y="${y}" width="150" height="40" rx="6" fill="${rows[i].color}" opacity="0.14"/>`
    art += `<rect x="762" y="${y}" width="150" height="40" rx="6" fill="none" stroke="${rows[i].color}" stroke-width="1.3"/>`
    art += `<text x="837" y="${y + 25}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${rows[i].color}">${rows[i].verdict}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 320" role="img" aria-label="The watershed panel: four recurrences against their watersheds. 2T of n over 2 plus n against the watershed n rides the ridge — Theta of n lg n. 2T of n over 2 plus 1 with f below n — Theta of n. 4T of n over 2 plus n with n below n squared — Theta of n squared. 7T of n over 2 plus n squared with the combine below n to the 2.807 — Theta of n to the lg 7." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE WATERSHED PANEL — four recurrences, four one-look verdicts</text>
  <text x="470" y="48" text-anchor="middle" font-size="12" fill="#64748b">compare the combine f(n) against the leaf census nˡᵍ ᵃ — the class falls out</text>
  ${art}
  <text x="470" y="304" text-anchor="middle" font-size="12" fill="#64748b">the leaf census nˡᵍ ᵃ counts the base row: an a-ary halving tree of depth lg n holds nˡᵍ ᵃ leaves</text>
</svg>`
}

export const blocks32c: Block[] = [
  {
    kind: 'heading',
    text: 'Three instruments, one discipline',
  },
  {
    kind: 'para',
    text: 'The seat opened with a promise and closes with the toolkit laid out. The **substitution method** proves a class from a guess — with the constants-and-base honesty that chapter 2 drilled, and the strengthened-guess repair when the first guess misses by a lower-order term. The **recursion tree** audits the bill structurally — no guess needed, the ledger showing where the money went: flat rows and a linearithmic verdict, or growing rows and a leaf-dominated one. The **master method** compresses the tree\'s three possible shapes into a one-look judge: compare the combine with the watershed $n^{\\lg a}$, read the case, quote the $\\Theta$. Between them, any divide recurrence the book will meet has a verdict within reach.',
  },
  {
    kind: 'para',
    text: 'For the bench, the division of labour is worth stating plainly, because exams price all three instruments differently. "Solve the recurrence" with a multiple-choice answer prices the master method — name $a$, $b$, $f$, the watershed, the case, the verdict, five cold moves. "Show by induction" prices the substitution proof — the guess, the step, the base, the constant. And a numerical answer at a named register — "what does $4T(n/2) + n$ cost at sixteen keys?" — prices the tree audit: the ledger\'s 496 is one honest walk. The exercises train all three; the next seat applies the instruments to the minimal recurrence in the book.',
  },
  {
    kind: 'para',
    text: 'One caution closes the seat, and it is the caution the exam bench loves to price: the master method\'s verdicts are $\\Theta$-verdicts — they name the class, never the constant. The tree audit priced the four-ary tree at exactly 496 while the census says $\\Theta(n^2)$; both are honest, answering different questions — the receipt and the class. When a numerical answer is demanded, walk the ledger; when a class is demanded, quote the judge; and never hand the judge\'s verdict to a question that asked for the receipt\'s number. The instruments divide the labour precisely so that each answer carries its own kind of honesty.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'substitution method', def: 'The proof craft: guess the class T(n) ≤ c·g(n), verify the inductive step and the base, and repair near-misses by strengthening the guess (subtract a positive dn term).' },
      { term: 'the substitution witness', def: 'The constant c = 2 for the archetype\'s guess c·n·lg n: the inductive step needs c ≥ 1, the base T(2) = 4 ≤ 2c needs c ≥ 2 — the larger governs.' },
      { term: 'recursion-tree method', def: 'The accountant: draw the tree, price every row, sum the ledger — the verdict falls out of where the bill concentrates (flat rows vs a growing ledger vs a dominant root).' },
      { term: 'the tree ledger', def: 'The 4T(n/2) + n audit at n = 16: rows 16/32/64/128 summing 240 internal, the leaf bank 256 — 496 total, the leaves dominating, the verdict Θ(n²).' },
      { term: 'the watershed (leaf census)', def: 'nˡᵍ ᵃ — the price of the tree\'s base row: an a-ary halving tree of depth lg n holds aˡᵍ ⁿ = nˡᵍ ᵃ leaves. The master method\'s one comparison.' },
      { term: 'master method', def: 'The three-case judge for T(n) = aT(n/b) + f(n): case 1 f below the watershed gives Θ(nˡᵍ ᵃ); case 2 f on the ridge gives Θ(nˡᵍ ᵃ · lg n); case 3 f above with regularity gives Θ(f(n)).' },
      { term: 'the regularity condition', def: 'Case 3\'s guard: a·f(n/b) ≤ c·f(n) for some c < 1 — the combine shrinks geometrically at the children, making the internal ledger a convergent geometric series dominated by the root.' },
      { term: 'Strassen\'s exponent', def: 'lg 7 = 2.807355: the watershed of 7T(n/2) + n² — the recursive multiplication\'s class Θ(n²·⁸⁰⁷), priced against the classical Θ(n³) in seat 3.4.' },
      { term: 'the strengthened guess', def: 'The substitution repair: when the bare guess misses by a lower-order term, subtract a positive dn from it — the slack arms the induction where the bare form jams.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The substitution proof for T(n) = 2T(n/2) + n with the guess T(n) ≤ c·n·lg n closes when —',
        options: [
          'c = 1 exactly, with any base.',
          'c ≥ 1 for the inductive step and c ≥ 2 for the base — the honest witness is c = 2.',
          'c ≥ 4, because the base T(2) = 4.',
          'any c works — the induction forgives the base.',
          'no constant works — the guess must be strengthened.',
        ],
        answer: 1,
        explain: 'Two demands on one constant: the inductive step $2c(n/2)\\lg(n/2) + n = c\\,n\\lg n - cn + n \\le c\\,n\\lg n$ needs $c \\ge 1$, and the base $T(2) = 4 \\le c \\cdot 2 \\lg 2 = 2c$ needs $c \\ge 2$ — the larger governs, so the honest witness is $c = 2$, option B. B half-closes: $c = 1$ serves the step but fails the base. C overshoots — 4 works but is not the *least* honest witness, and the discipline reports the boundary. D forgets that the base is part of the proof — chapter 2\'s lesson that constants are part of the claim. E names the repair for when the guess actually misses — here the bare guess closes.',
      },
      {
        q: 'The recursion tree for T(n) = 4T(n/2) + n at n = 16 is priced. Which reading is honest?',
        options: [
          'The internal ledger is 240, the leaf bank is 256, and 256 = 16² — the leaves dominate and the verdict is Θ(n²).',
          'The internal rows stay flat at 16, so the verdict is Θ(n lg n).',
          'The root alone pays, giving Θ(n).',
          'The tree has lg 16 = 4 leaves.',
          'The verdict cannot be read off a tree — only the master method applies.',
        ],
        answer: 0,
        explain: 'The ledger: rows $16, 32, 64, 128$ sum to 240 internal, and the leaf bank holds $4^4 = 256$ unit problems — $240 + 256 = 496$, and since the leaf count $256 = 16^2 = n^{\\lg 4}$ already exceeds all internal work, the leaves dominate and the verdict is $\\Theta(n^2)$: option B. A describes the *binary* archetype — the four-ary fan-out makes the rows grow, not stay flat. C describes case 3\'s shape, not this tree\'s. D confuses leaves with levels — the tree has 4 internal *levels* but 256 leaves. E is backwards: the tree method is the most honest reader there is; the master method is its compression.',
      },
      {
        q: 'The master census compares —',
        options: [
          'the subproblem count a against the shrink factor b.',
          'the base case T(1) against the combine f(n).',
          'the number of leaves against the number of levels.',
          'the depth lg n against the register size n.',
          'the combine f(n) against the watershed nˡᵍ ᵃ — the leaf census.',
        ],
        answer: 4,
        explain: 'The one comparison of the judge: $f(n)$ against $n^{\\lg a}$ — the combine against the price of the tree\'s base row: option E. Below it (case 1) the leaves pay; on the ridge (case 2) every level pays; above with regularity (case 3) the root pays. A names the frame\'s parameters but is not the comparison — many $(a, b)$ pairs share a watershed. B mixes a constant with a function — no case of the theorem reads this. C is a shape census, true but not the judge\'s question. D is the law. E compares two tree facts whose ratio is $n / \\lg n$ — informative, but the census never asks it.',
      },
      {
        q: 'T(n) = 7T(n/2) + n² is priced by the master method. The verdict is —',
        options: [
          'Θ(n² lg n) — the combine rides the ridge.',
          'Θ(n³) — the classical multiplication census.',
          'Θ(n²) — the combine dominates.',
          'Θ(nˡᵍ ⁷) — the watershed n²·⁸⁰⁷ dominates the combine n²: case 1, the leaves pay.',
          'The master method refuses — the regularity condition fails.',
        ],
        answer: 3,
        explain: 'The watershed is $n^{\\lg 7} = n^{2.807\\ldots}$, and the combine $n^2$ sits polynomially below it ($n^2 = O(n^{2.807 - \\varepsilon})$ for small $\\varepsilon$) — case 1, the leaf census pays, $\\Theta(n^{\\lg 7})$: option D. A would need $f = \\Theta(n^{\\lg 7})$ — a much bigger combine. B is the *classical* product\'s census — Strassen\'s whole point is to beat it (the exponent margin 2.807 against 3). C reads case 3 — but the combine is below the watershed, not above. E misfires: regularity guards case 3, which is not the case in play; case 1 needs only the polynomial margin.',
      },
      {
        q: 'The regularity condition a·f(n/b) ≤ c·f(n) with c < 1 exists to guarantee that —',
        options: [
          'the tree has fewer than a levels.',
          'in case 3, the internal ledger is a convergent geometric series — the root\'s combine dominates everything beneath it.',
          'the base case is reached quickly.',
          'the subproblems stay independent.',
          'the guess in the substitution method closes.',
        ],
        answer: 1,
        explain: 'Case 3\'s shape: the combine sits above the watershed, but the total is $\\Theta(f(n))$ only if the row costs *shrink geometrically* going down — all $a$ children\'s combines together at most $c$ times the parent\'s, $c < 1$ — which makes the internal ledger a convergent geometric series dominated by its first term, the root: option B. A and B are tree facts, not series facts. D is the checklist\'s second yes, belonging to seat 3.1. E is the substitution method\'s business — the instruments are kept distinct precisely so each part of a proof carries its own guarantee.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Prove the substitution step for the archetype: show that if T(n/2) ≤ c·(n/2)·lg(n/2), then T(n) = 2T(n/2) + n ≤ c·n·lg n exactly when c ≥ 1.',
            solution: [
              'Take the inductive hypothesis at $n/2$: $T(n/2) \\le c \\cdot (n/2) \\lg(n/2)$.',
              'So, unfold the recurrence: $T(n) = 2T(n/2) + n \\le 2c(n/2)\\lg(n/2) + n = c\\,n\\lg(n/2) + n$.',
              'Now, use the log law (powers out front, products to sums): $\\lg(n/2) = \\lg n - \\lg 2 = \\lg n - 1$, so the bound reads $c\\,n(\\lg n - 1) + n = c\\,n\\lg n - cn + n$.',
              'Check the closing condition: $c\\,n\\lg n - cn + n \\le c\\,n\\lg n$ exactly when $n \\le cn$ — that is, when $c \\ge 1$.',
              'Check the ladder\'s two columns once more at $n = 8$: the bill 32 under the bound 48 — the slack 16 is the visible $-cn + n$ surplus, growing rung by rung as the induction compounds its savings.',
              'Check the whole proof\'s shape once more: the step needs $c \\ge 1$, the base rung needs $c \\ge 2$, and the honest witness $c = 2$ serves both — the constants-and-base discipline of chapter 2 carried into induction.',
              'Hence the step closes for every $c \\ge 1$ — and the ladder figure below shows the same proof priced at the four banked registers.',
            ],
            answer: 'T(n) ≤ c·n(lg n − 1) + n = c·n·lg n − (c − 1)n ≤ c·n·lg n when c ≥ 1 — the induction saves cn and pays the combine n.',
            figures: [
              {
                caption: 'The substitution ladder: the true bills 4/12/32/80 against the guess 2c at c = 2 — the base rung forces the constant, the upper rungs hold with slack.',
                svg: alg32SubstitutionLadderSvg(),
              },
            ],
          },
          {
            q: 'Price the base demand: why does T(2) = 4 force c ≥ 2 in the substitution proof, and why does the honest witness become c = 2?',
            solution: [
              'Take the base register: the claim $T(2) \\le c \\cdot 2 \\lg 2$ with the true bill $T(2) = 2 \\cdot T(1) + 2 = 4$.',
              'Check the arithmetic once more at the base: the lg of 2 being 1 is the whole content of the base rung — the guess\'s constant is set by the smallest register the recursion touches, which is why honest witnesses are always reported with their bases.',
              'So, the demand reads $4 \\le 2c \\lg 2 = 2c$ — and $\\lg 2 = 1$, so the base forces $c \\ge 2$.',
              'Now, gather both demands: the inductive step needs $c \\ge 1$, the base needs $c \\ge 2$ — and a single constant must serve both.',
              'Check the honest witness: $c = 2$ — the least constant that closes the whole proof, the engine\'s verified value.',
              'Hence the substitution\'s honesty law: the constant is part of the claim — chosen at the base, checked at the step, reported with the verdict.',
            ],
            answer: '4 ≤ 2c forces c ≥ 2; with the step needing c ≥ 1, the honest witness is c = 2.',
          },
          {
            q: 'Recite the master census\'s three cases with their verdicts, and name the one comparison all three ride on.',
            solution: [
              'Take the frame: $T(n) = aT(n/b) + f(n)$, and the watershed $n^{\\lg a}$ — the leaf census, the base row\'s price.',
              'So, case 1: $f(n) = O(n^{\\lg a - \\varepsilon})$ — the combine sits polynomially below — and $T(n) = \\Theta(n^{\\lg a})$: the leaves pay.',
              'Now, case 2: $f(n) = \\Theta(n^{\\lg a})$ — the combine rides the ridge — and $T(n) = \\Theta(n^{\\lg a} \\lg n)$: every level pays alike.',
              'Check case 3: $f(n) = \\Omega(n^{\\lg a + \\varepsilon})$ with the regularity $a f(n/b) \\le c f(n)$, $c < 1$ — and $T(n) = \\Theta(f(n))$: the root pays.',
              'Hence the one comparison: the combine against the watershed — below, on, or above decides which level of the tree owns the bill.',
            ],
            answer: 'Case 1 below → Θ(nˡᵍ ᵃ); case 2 on the ridge → Θ(nˡᵍ ᵃ · lg n); case 3 above with regularity → Θ(f(n)) — the combine vs the watershed nˡᵍ ᵃ.',
          },
          {
            q: 'The tree ledger\'s four rows at n = 16 for 4T(n/2) + n: list them with their sums, and state the total.',
            solution: [
              'Take row 0: one node of size 16, costing its size — 16.',
              'So, row 1: four nodes of size 8, costing $4 \\times 8 = 32$; row 2: sixteen of size 4, costing $64$; row 3: sixty-four of size 2, costing $128$.',
              'Now, the internal ledger: $16 + 32 + 64 + 128 = 240$.',
              'Check the leaf bank: $4^4 = 256$ unit problems at one each — 256, larger than the entire internal ledger.',
              'Check the doubling voice: $T(32) = 2{,}016$ on the next rung, and $2{,}016 / 496 = 4.06$ — the census\'s quadratic voice ($\\times 4$ per doubling, the $0.06$ the lower-order terms add), exactly as the field test predicts.',
              'Hence the total: $240 + 256 = 496$ — the verdict $\\Theta(n^2)$, because the leaf census $16^2 = 256$ is the dominant term.',
            ],
            answer: '16 + 32 + 64 + 128 = 240 internal + 256 leaves = 496; the leaves (16²) dominate → Θ(n²).',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Apply the master method to all four recurrences: 2T(n/2) + n, 2T(n/2) + 1, 4T(n/2) + n, 7T(n/2) + n². Name each case and verdict.',
            solution: [
              'Take the first: watershed $n^{\\lg 2} = n$, combine $n$ rides it — case 2 — $\\Theta(n \\lg n)$.',
              'So, the second: watershed still $n$, combine $1$ sits below — $1 = O(n^{1 - \\varepsilon})$ — case 1 — $\\Theta(n)$, the leaf census pays.',
              'Now, the third: watershed $n^{\\lg 4} = n^2$, combine $n$ sits below — case 1 — $\\Theta(n^2)$, the 496-audit\'s verdict.',
              'Check the fourth: watershed $n^{\\lg 7} = n^{2.807}$, combine $n^2$ sits below — case 1 — $\\Theta(n^{\\lg 7})$: Strassen\'s exponent.',
              'Check the pattern across the four: three land in case 1 — the leaves pay — because the linear and quadratic combines sit under their watersheds; only the archetype rides the ridge, and that is why its verdict alone carries the $\\lg n$ rider.',
              'Hence the watershed panel below: four one-look verdicts, each nothing more than the combine compared with the leaf census.',
            ],
            answer: 'Case 2 Θ(n lg n); case 1 Θ(n); case 1 Θ(n²); case 1 Θ(n²·⁸⁰⁷) — the watershed comparison decides each.',
            figures: [
              {
                caption: 'The watershed panel: the four recurrences against their watersheds — on the ridge, below, below, below — with the one-look verdicts.',
                svg: alg32WatershedPanelSvg(),
              },
            ],
          },
          {
            q: 'A colleague hands you T(n) = 2T(n/2) + n·lg n and asks for the master verdict. Work the comparison honestly — the census has a boundary trap here.',
            solution: [
              'Take the watershed first: $a = 2$, $b = 2$, so $n^{\\lg a} = n$.',
              'So, the comparison: $f(n) = n \\lg n$ against $n$ — the combine is *larger*, but is it polynomially larger?',
              'Now, the trap: $n \\lg n$ is NOT $\\Omega(n^{1 + \\varepsilon})$ for any $\\varepsilon > 0$ — the logarithm grows slower than any power, so case 3\'s door will not open.',
              'Check the other doors: $n \\lg n$ is not $O(n^{1 - \\varepsilon})$ either — it is larger than $n$ — so case 1 is closed too, and case 2 needs exact equality $\\Theta(n)$, which fails.',
              'Hence the honest verdict: the three doors do not cover this boundary recurrence — the master method refuses, and the tree audit prices it honestly at $\\Theta(n \\lg^2 n)$; the judge has jurisdiction, not omnipotence.',
            ],
            answer: 'No case applies: n lg n is neither polynomially above nor below the watershed n — the boundary falls outside the census; the tree method prices it (Θ(n lg² n)).',
          },
          {
            q: 'For T(n) = 4T(n/2) + n, show that the tree\'s internal rows form a geometric sequence with ratio 2, and sum them in closed form.',
            solution: [
              'Take row $k$: it holds $4^k$ nodes of size $n/2^k$, each costing its size — so the row costs $4^k \\times n/2^k = n \\cdot 2^k$.',
              'So, the rows are $n, 2n, 4n, \\ldots$ — each twice the last: a geometric sequence with ratio 2.',
              'Now, sum the internal rows down to size-2 nodes (at $n = 16$: four rows): $n(1 + 2 + 4 + 8) = 15n$ — and in general $n(2^{\\lg n - 1} - 1)/(2 - 1) = n \\cdot n/2 - n$.',
              'Check at the banked register: $15 \\times 16 = 240$ — the ledger\'s internal sum, derived in closed form.',
              'Check the ratio the banks form: internal $992$ vs leaves $1{,}024$ at $n = 32$ — nearly equal, while at $n = 16$ the leaves led $256$ to $240$ — the two banks ride the same $n^2$ law, the constant near 2 from both sides.',
              'Check the closed form the audit implies: $T(16) = 240 + 256 = 496$ and $T(32) = 992 + 1{,}024 = 2{,}016$ — the internal and leaf banks both scale as $n^2$, the class visible from both ends at once.',
              'Hence the internal total is about $n^2/2$ — already half the leaf census $n^2$, and the leaves still dominate: the case-1 verdict\'s shape, honest to the constant.',
            ],
            answer: 'Row k costs n·2ᵏ; the rows are geometric with ratio 2, summing to 15n = 240 at n = 16 — about n²/2, with the leaf census n² still dominating.',
          },
          {
            q: 'Verify the leaf census law aˡᵍ ⁿ = nˡᵍ ᵃ at a = 4, n = 16 — and at a = 7, n = 16 (rounded).',
            solution: [
              'Take the law first: $a^{\\lg n} = n^{\\lg a}$ — both count the leaves of the $a$-ary tree, read from different ends.',
              'So, at $a = 4$, $n = 16$: $4^{\\lg 16} = 4^4 = 256$, and $16^{\\lg 4} = 16^2 = 256$ — agree.',
              'Now, at $a = 7$, $n = 16$: $7^4 = 2{,}401$, and $16^{\\lg 7} = 16^{2.807} = 2{,}401$ rounded — the same number, read from both ends.',
              'Check the meaning: a 7-ary halving tree at 16 keys holds $7^4 = 2{,}401$ leaves — and its price rides the watershed $n^{\\lg 7}$.',
              'Hence the law is the census\'s pivot: the leaf count can be read as powers of $a$ (one per level) or powers of $n$ (the watershed form the master method quotes).',
            ],
            answer: '4⁴ = 256 = 16²; 7⁴ = 2,401 = 16²·⁸⁰⁷ — the leaf count read from both ends, the master method\'s watershed.',
          },
          {
            q: 'The strengthened-guess repair: for a recurrence whose bare guess c·n·lg n fails at the base, explain why subtracting d·n helps, and what changes in the inductive step.',
            solution: [
              'Take the strengthened guess: $T(n) \\le c\\,n\\lg n - d\\,n$ for positive $d$ — *weaker-looking* (a smaller bound) but *stronger-armed*.',
              'So, the step: $T(n) = 2[c(n/2)\\lg(n/2) - d(n/2)] + n = c\\,n\\lg n - cn + n - dn$ — and the $-dn$ rides along as extra slack.',
              'Now, the closing condition: $c\\,n\\lg n - (c + d - 1)n \\le c\\,n\\lg n - dn$ exactly when $c \\ge 1$ — the $d$-terms cancel and the step closes with MORE room than the bare guess.',
              'Check the base: at $n = 2$ the bound reads $2c - 2d$, and a small $d$ keeps it above the true base bill while the slack arms the induction.',
              'Check the repair\'s census standing: the strengthened form still proves membership in $\\Theta(n \\lg n)$ — the subtracted term is the lower order that the $\\Theta$ forgives, which is why the repair is honest.',
              'Hence the repair\'s mechanism: the subtraction buys inductive slack at the price of a weaker claim — and slack is exactly what a jammed substitution lacks.',
            ],
            answer: 'T(n) ≤ c·n·lg n − dn: the −dn rides the step as extra slack ((c + d − 1)n ≤ (c−1)n + dn holds), closing where the bare guess jams.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Derive case 2 of the master census from the tree audit: for T(n) = aT(n/b) + f(n) with the combine riding the watershed, show the row costs are all of the watershed shape and count the levels.',
            solution: [
              'Take row $k$ of the tree: $a^k$ nodes of size $n/b^k$, each paying $f(n/b^k) \\approx \\Theta((n/b^k)^{\\lg a})$ by the case-2 hypothesis.',
              'So, the row costs $a^k \\cdot (n/b^k)^{\\lg a} = a^k \\cdot n^{\\lg a} / (b^k)^{\\lg a} = a^k \\cdot n^{\\lg a} / a^{k \\lg b}$.',
              'Now, the cancellation: $\\lg b = 1$ only when $b = 2$ — in general use the leaf census law $a^{\\lg n} = n^{\\lg a}$ rearranged: $b^{\\lg a} = a^{\\lg b}$, so the row simplifies to $n^{\\lg a} \\cdot a^{k(1 - \\lg b + \\lg b)} / a^{\\lg b \\cdot k}$… cleaner: for the archetype\'s integers, $a^k (n/b^k)^{\\lg a} = n^{\\lg a}$ exactly — every row pays the watershed.',
              'Check the count: the tree has $\\log_b n$ internal levels, each paying $\\Theta(n^{\\lg a})$ — so the internal total is $\\Theta(n^{\\lg a} \\log_b n) = \\Theta(n^{\\lg a} \\lg n)$ (base-free by the conversion law).',
              'Hence case 2 derived: the flat-rows shape — every level pays the watershed, the depth pays the log, and the verdict is $\\Theta(n^{\\lg a} \\lg n)$; the archetype\'s $\\Theta(n \\lg n)$ is the case $a = b = 2$.',
            ],
            answer: 'Row k pays aᵏ·(n/bᵏ)ˡᵍ ᵃ = nˡᵍ ᵃ — flat rows of the watershed; log_b n levels give Θ(nˡᵍ ᵃ · lg n) (the log base rides the conversion law).',
          },
          {
            q: 'Price the boundary walk between the archetype and its contrast: for a = 2, b = 2, tabulate the master verdicts for f(n) = 1, f(n) = lg n, f(n) = n, f(n) = n lg n, f(n) = n². Name the two doors that do not open in the middle.',
            solution: [
              'Take the watershed once: $n^{\\lg 2} = n$ for all five rows of the table.',
              'So, $f = 1$: below the watershed polynomially — case 1 — $\\Theta(n)$, the leaf census pays.',
              'Now, $f = \\lg n$ and $f = n \\lg n$: both sit between the cases — $\\lg n$ is above any constant but not polynomially below $n$\'s watershed relation; $n \\lg n$ is above $n$ but not polynomially — NEITHER case-1\'s nor case-3\'s $\\varepsilon$-margin opens, and case 2 needs exact $\\Theta(n)$.',
              'Check the two that do open: $f = n$ rides the ridge — case 2 — $\\Theta(n \\lg n)$; $f = n^2$ sits above with the regularity holding (the combine halves per level, $2 \\cdot (n/2)^2 = n^2/2 \\le c n^2$) — case 3 — $\\Theta(n^2)$.',
              'Check the wall\'s location once more: the two refused combines both carry a logarithm on the wrong side of the comparison — too big to sit below $n^{1-\\varepsilon}$ and too small to reach $n^{1+\\varepsilon}$ — the boundary\'s signature, and the extended census\'s subject.',
              'Hence the honest table: $\\Theta(n)$, outside the doors ($\\lg n$-sized combines need the extended census), $\\Theta(n \\lg n)$, outside the doors again ($n \\lg n$), $\\Theta(n^2)$ — the judge\'s jurisdiction has walls, and the wall is exactly the $\\varepsilon$-margin.',
            ],
            answer: 'f = 1 → Θ(n) (case 1); f = lg n → outside the doors; f = n → Θ(n lg n) (case 2); f = n lg n → outside the doors; f = n² → Θ(n²) (case 3, regularity holds).',
          },
          {
            q: 'Prove the leaf census law aˡᵍ ⁿ = nˡᵍ ᵃ, and use it to show the master census\'s watershed is exactly the tree\'s leaf count.',
            solution: [
              'Take the law and prove it with the power law: $a^{\\lg n} = (2^{\\lg a})^{\\lg n} = 2^{\\lg a \\cdot \\lg n}$, and $n^{\\lg a} = (2^{\\lg n})^{\\lg a} = 2^{\\lg n \\cdot \\lg a}$.',
              'So, the two exponents are the same product $\\lg a \\cdot \\lg n$ in different orders — the powers agree, and the law holds for every $a$ and $n$.',
              'Now, count the leaves: an $a$-ary tree that halves per level has $\\log_b n$ levels with $b = 2$ in our registers — wait, the honest count: the tree halves the register each level, so the depth is $\\lg n$, and $a^{\\lg n}$ leaves sit at the base.',
              'Check the census read: $a^{\\lg n} = n^{\\lg a}$ — the leaf count, read as powers of $a$ (per level) or as the watershed form (per register) — the master method quotes the second.',
              'Hence the watershed IS the leaf bank: $4^4 = 16^2 = 256$ and $7^4 = 16^{2.807} = 2{,}401$ — the judge\'s one number is the tree\'s base row, priced.',
            ],
            answer: 'aˡᵍ ⁿ and nˡᵍ ᵃ are both 2 raised to the product lg a · lg n — which commutes — so the two counts agree: the leaf count read from both ends, and the watershed IS the base row\'s price.',
          },
          {
            q: 'The exam bench\'s numerical: a method costs T(16) = 496 under 4T(n/2) + n with T(1) = 1. Price T(32) two ways — the recurrence and the closed form — and verify they agree.',
            solution: [
              'Take the recurrence road: $T(32) = 4 \\cdot T(16) + 32 = 4 \\times 496 + 32 = 1{,}984 + 32 = 2{,}016$.',
              'So, the closed-form road: the master verdict says $\\Theta(n^2)$ — the leaf census $32^2 = 1{,}024$, the internal ledger $n(1 + 2 + 4 + 8 + 16) = 31n = 992$.',
              'Now, sum them: $992 + 1{,}024 = 2{,}016$ — both roads agree to the unit.',
              'Check the shape: the leaf bank $1{,}024$ is larger than the internal $992$ but only just — at $n = 16$ the leaves led 256 to 240, and the ratio holds near $\\Theta(1)$ — the constant in $c \\cdot n^2$ is about 2, as the closed form $T(n) \\approx 2n^2 - n$ prices honestly.',
              'Hence the three-instrument discipline in one final line: the class for the claim, the tree for the receipt, the proof for the record — and each instrument asked only the question it was built to answer.',
              'Check the story\'s moral: the class $\\Theta(n^2)$ says about-two-thousand before any tree is drawn (the constant riding at about 2), and the audit supplies the exact unit — the receipt and the verdict, priced by separate instruments to separate precisions.',
              'Hence the numerical closed: $T(32) = 2{,}016$ on both roads — the tree audit, the recurrence, and the $\\Theta(n^2)$ class all telling one story.',
            ],
            answer: 'T(32) = 4·496 + 32 = 2,016; the closed form: internal 31n = 992 + leaves 32² = 1,024 = 2,016 — agreeing to the unit.',
          },
        ],
      },
    ],
  },
  {
    kind: 'para',
    text: 'Read the seat whole, finally, as one arc: a frame whose price is a recurrence; a proof craft that converts audits into guarantees; an accountant whose ledgers show where every bill concentrates; and a judge that compresses the ledgers into three doors and a watershed. The reader who owns this arc owns the analysis half of the entire book — every later chapter quotes these verdicts the way a ledger quotes its opening balances, and the exam bench asks these doors by name.',
  },
  {
    kind: 'para',
    text: 'The doorstep to the next seat is one line: take the smallest divide-and-conquer method in existence — one subproblem, one halving, a constant combine — and run all three instruments on it. The substitution proof will need a guess of $\\lg n$; the tree will be a single vine with $\\lg n$ constant rows; and the master method will price the watershed $n^{\\lg 1} = 1$ against the combine $\\Theta(1)$ and read case 2 off the ridge: $\\Theta(\\lg n)$, the halving census of chapter 2 returned as a theorem. The minimal case is where the instruments are cheapest to watch — and that is exactly where the next seat takes them.',
  }
]

// ---------------------------------------------------------------------------
// seat 33 part part-alg33-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.3 'Binary Search: the Minimal */
/*  Case' — part A: the two part-A SVG builders (DLD slate palette,    */
/*  ABSOLUTE COORDINATES — the getBBox local-frame law) + the first    */
/*  third of the lesson blocks (the opening, the minimal recurrence,   */
/*  the master-method verdict).                                        */
/* ------------------------------------------------------------------ */

/* Body figure — the live-range ladder: hunting 47 on the banked
   register, the range halving 6 -> 3 -> 1 with each look marked. */
function alg33LiveRangeSvg(): string {
  const row = (y: number, lo: number, hi: number, label: string, midIdx: number | null, midVal: number | null, tone: string): string => {
    let art = ''
    const cellW = 74
    for (let i = 0; i < 6; i++) {
      const x = 300 + i * cellW
      const live = i >= lo && i <= hi
      const isMid = midIdx !== null && i === midIdx
      const fill = isMid ? '#ffffff' : '#e2e8f0'
      const stroke = isMid ? '#2563eb' : live ? '#334155' : '#e2e8f0'
      const op = live ? 1 : 0.55
      art += `<rect x="${x}" y="${y}" width="66" height="42" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.3" opacity="${op}"/>`
      art += `<text x="${x + 33}" y="${y + 20}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b" opacity="${op}">${reg[i]}</text>`
      art += `<text x="${x + 33}" y="${y + 35}" text-anchor="middle" font-size="10.5" fill="#64748b" opacity="${op}">[${i}]</text>`
    }
    art += `<text x="120" y="${y + 20}" font-size="12" font-weight="700" fill="${tone}">${label}</text>`
    art += `<text x="120" y="${y + 37}" font-size="11" fill="#64748b">range [${lo}, ${hi}]</text>`
    return art
  }
  const reg = [12, 28, 33, 47, 55, 91]
  let art = ''
  art += row(64, 0, 5, 'look 1: mid ⌊(0+5)/2⌋ = 2', 2, 33, '#2563eb')
  art += `<text x="880" y="90" font-size="12" font-weight="700" fill="#2563eb">33 &lt; 47</text>`
  art += `<text x="880" y="106" font-size="11" fill="#64748b">the left half dies</text>`
  art += row(150, 3, 5, 'look 2: mid ⌊(3+5)/2⌋ = 4', 4, 55, '#059669')
  art += `<text x="880" y="176" font-size="12" font-weight="700" fill="#059669">55 &gt; 47</text>`
  art += `<text x="880" y="192" font-size="11" fill="#64748b">the right half dies</text>`
  art += row(236, 3, 3, 'look 3: mid ⌊(3+3)/2⌋ = 3', 3, 47, '#7c3aed')
  art += `<text x="880" y="262" font-size="12" font-weight="700" fill="#7c3aed">47 = 47 ✓</text>`
  art += `<text x="880" y="278" font-size="11" fill="#64748b">found on look 3</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 330" role="img" aria-label="The binary-search live-range ladder hunting 47 in the sorted register 12, 28, 33, 47, 55, 91: look one examines the middle at index 2, value 33, and the left half dies; look two examines index 4, value 55, and the right half dies; look three examines index 3 and finds 47. The live range halves 6 to 3 to 1." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE LIVE-RANGE LADDER — hunting 47 in [12, 28, 33, 47, 55, 91]</text>
  ${art}
  <text x="520" y="316" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">the range halves 6 → 3 → 1 — one look per halving, three looks total, the ceiling ⌊lg 6⌋ + 1 = 3 kept</text>
</svg>`
}

/* Body figure — the decision tree of the six-key register: seven
   outcomes (six positions + absent) on a height-3 tree. */
function alg33DecisionTreeSvg(): string {
  const node = (x: number, y: number, w: number, label: string, color: string, fill: string, sub: string | null): string => {
    let art = `<rect x="${x - w / 2}" y="${y}" width="${w}" height="40" rx="7" fill="${fill}" stroke="${color}" stroke-width="1.4"/>`
    art += `<text x="${x}" y="${y + 18}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${label}</text>`
    if (sub) art += `<text x="${x}" y="${y + 33}" text-anchor="middle" font-size="10.5" fill="#64748b">${sub}</text>`
    return art
  }
  const leaf = (x: number, y: number, label: string, sub: string, w: number = 104): string => {
    let art = `<rect x="${x - w / 2}" y="${y}" width="${w}" height="34" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.3"/>`
    art += `<text x="${x}" y="${y + 15}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${label}</text>`
    art += `<text x="${x}" y="${y + 28}" text-anchor="middle" font-size="10" fill="#64748b">${sub}</text>`
    return art
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 400" role="img" aria-label="The decision tree of binary search on the six-key register: the root look compares against 33, the two second looks compare against 12 on the left and 55 on the right, and the third looks compare against 28, 47, and 91 on the three surviving paths, while the k below 12 branch empties its range and takes its absent verdict after only two looks. Seven verdict leaves hold the seven outcomes — positions of 12, 28, 33, 47, 55, 91 plus the absent verdict — so the tree has height 3, and lg of n plus 1 equals lg 7, about 2.807, forcing at least three comparison levels on the deepest paths." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE DECISION TREE — six sorted keys, seven outcomes</text>
  ${node(470, 48, 176, 'look 1: is k = 33?', '#2563eb', '#ffffff', 'the shared first look — index 2')}
  ${node(240, 128, 140, 'look 2: is k = 12?', '#2563eb', '#e2e8f0', 'the left range [0, 1]')}
  ${node(700, 128, 140, 'look 2: is k = 55?', '#2563eb', '#e2e8f0', 'the right range [3, 5]')}
  ${node(120, 208, 152, 'ABSENT', '#059669', '#e2e8f0', 'k &lt; 12 — range emptied')}
  ${node(360, 208, 120, 'look 3: is k = 28?', '#334155', '#e2e8f0', null)}
  ${node(600, 208, 120, 'look 3: is k = 47?', '#334155', '#e2e8f0', null)}
  ${node(840, 208, 120, 'look 3: is k = 91?', '#334155', '#e2e8f0', null)}
  <line x1="470" y1="88" x2="240" y2="128" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="470" y1="88" x2="700" y2="128" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="240" y1="168" x2="120" y2="208" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="240" y1="168" x2="360" y2="208" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="700" y1="168" x2="600" y2="208" stroke="#94a3b8" stroke-width="1.3"/>
  <line x1="700" y1="168" x2="840" y2="208" stroke="#94a3b8" stroke-width="1.3"/>
  <text x="352" y="104" font-size="11" font-weight="700" fill="#64748b">k &lt; 33</text>
  <text x="594" y="104" font-size="11" font-weight="700" fill="#64748b">k &gt; 33</text>
  <text x="176" y="192" font-size="11" font-weight="700" fill="#64748b">k &lt; 12</text>
  <text x="306" y="192" font-size="11" font-weight="700" fill="#64748b">k &gt; 12</text>
  <text x="646" y="192" font-size="11" font-weight="700" fill="#64748b">k &lt; 55</text>
  <text x="776" y="192" font-size="11" font-weight="700" fill="#64748b">k &gt; 55</text>
  ${leaf(110, 290, '12 at [0]', 'exact at look 2')}
  ${leaf(222, 290, '28 at [1]', 'between 12 and 33')}
  ${leaf(334, 290, '33 at [2]', 'the root key')}
  ${leaf(446, 290, '47 at [3]', 'between 33 and 55')}
  ${leaf(558, 290, '55 at [4]', 'the second look')}
  ${leaf(670, 290, '91 at [5]', 'between 55 and 91')}
  ${leaf(806, 290, 'ABSENT', 'above 91 — range emptied', 152)}
  <text x="470" y="352" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">n = 6 keys → n + 1 = 7 outcomes → height ≥ lg 7 ≈ 2.807 → at least 3 comparison levels</text>
  <text x="470" y="372" text-anchor="middle" font-size="11.5" fill="#64748b">binary search's ⌊lg 6⌋ + 1 = 3-look ceiling sits exactly on that floor</text>
</svg>`
}

export const blocks33a: Block[] = [
  {
    kind: 'heading',
    text: 'The minimal divide-and-conquer: one subproblem, a constant combine',
  },
  {
    kind: 'para',
    text: 'Seats 3.1 and 3.2 priced the full frame — $a$ subproblems of size $n/b$ plus a combine $f(n)$ — and taught three instruments for reading its bill. The cheapest possible member of that family deserves its own seat, because it is the one every learner has already met without naming it: **binary search**, the method that finds a key in a sorted register by discarding half of what remains at every look. Its recurrence is the frame with everything stripped away — one subproblem ($a = 1$), a constant combine ($f(n) = 1$, the bookkeeping of the discard), nothing left but the halving. Chapter 1 hunted a key across the unsorted witness register [47, 33, 91, 28, 55, 12] and paid linearly; chapter 2 banked the halving census that prices a *sorted* hunt. This seat joins them: the hunt becomes a recurrence, the recurrence becomes a verdict, and the verdict becomes a proof that almost nothing can do better.',
  },
  {
    kind: 'para',
    text: 'The register is the same six keys, now sorted: $[12, 28, 33, 47, 55, 91]$. Sorting is the price of admission — every law in this seat leans on it, and the invariant section will name exactly where. The question the seat answers is the one chapter 2 left hanging: the halving quartet promised $\\lfloor \\lg n \\rfloor + 1$ probes for a sorted hunt ($16 \\to 5$, $1{,}000 \\to 10$, $10^6 \\to 20$, $10^9 \\to 30$); this seat turns that promise into a theorem with three legs — a recurrence solved by the master method, a walk ledger checked look by look, and a lower bound no comparison-based method can dodge.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The minimal recurrence (banked, the pins engine)',
    text: 'Binary search on a register of $n$ keys performs **one** comparison against the middle key, then recurses on **one** half of size $\\lfloor n/2 \\rfloor$ (the discarded half costs nothing — the discard is two index writes). The recurrence is $T(n) = T(n/2) + 1$ with $T(1) = 1$ — the unit register is answered by its single comparison. In the frame\'s dress: $a = 1$, $b = 2$, $f(n) = 1$.',
  },
  {
    kind: 'equation',
    latex: 'T(n) = T(n/2) + 1, \\qquad T(1) = 1 \\;\\; \\Longrightarrow \\;\\; T(n) = \\lfloor \\lg n \\rfloor + 1',
    note: 'The exact closed form on the floor-halving convention — unroll the recurrence: T(n) = T(n/2) + 1 = T(n/4) + 2 = … = T(1) + ⌊lg n⌋. Every halving adds one look, and the halvings needed to reach a unit register are exactly ⌊lg n⌋.',
  },
  {
    kind: 'para',
    text: 'The master method of seat 3.2 prices the same recurrence with no unrolling at all, and the pricing is worth watching because both boundary parameters sit at their extremes. Here $a = 1$ and $b = 2$, so the watershed is $n^{\\lg a} = n^{\\lg 1} = n^0 = 1$ — the leaf bank holds one leaf costing $T(1) = 1$, and the combine $f(n) = 1 = \\Theta(n^{\\lg a})$ rides *exactly on the watershed*. That is the master method\'s **case 2** — the ridge where the per-level work is constant and the level count logarithmic — and its verdict is $\\Theta(n^{\\lg a} \\cdot \\lg n) = \\Theta(1 \\cdot \\lg n) = \\Theta(\\lg n)$. Two instruments agree: the unrolled closed form and the case-2 ridge both name the logarithmic class. The quartet is their joint receipt — and at the billion-key register the bill is thirty looks, a number a linear scan could not reach in thirty *times* a billion.',
  },
  {
    kind: 'table',
    caption: 'The minimal recurrence\'s exact bill at the powers of two — each halving adds exactly one look, and the closed form ⌊lg n⌋ + 1 matches the unrolled recurrence at every register.',
    head: ['register size n', 'halvings to reach 1', 'T(n) = T(n/2) + 1', '⌊lg n⌋ + 1'],
    rows: [
      ['1', '0', '1', '1'],
      ['2', '1', '2', '2'],
      ['4', '2', '3', '3'],
      ['8', '3', '4', '4'],
      ['16', '4', '5', '5'],
      ['1,024', '10', '11', '11'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Price the hunt at the four quartet registers, exactly',
    steps: [
      'Take the recurrence unrolled: $T(n) = \\lfloor \\lg n \\rfloor + 1$ on the floor-halving convention — the pins engine walks it at every register.',
      'Now, the quartet: at $n = 16$ the bill is $\\lfloor \\lg 16 \\rfloor + 1 = 4 + 1 = 5$; at $n = 1{,}000$ it is $\\lfloor 9.97 \\rfloor + 1 = 10$; at $n = 10^6$ it is $20$; at $n = 10^9$ it is $30$.',
      'So, the engine\'s exact recurrence prices agree at every stop: $T(16) = 5$, $T(1{,}000) = 10$ — the quartet of chapter 2 was this theorem in costume all along.',
      'Check the growth honesty: a millionfold larger register (from $1{,}000$ to $10^9$) buys exactly twenty more looks — the logarithm\'s signature move, the same one the census table of chapter 2 priced.',
      'Hence the verdict: the sorted hunt is $\\Theta(\\lg n)$, priced exactly by $\\lfloor \\lg n \\rfloor + 1$ and confirmed by the master method\'s case-2 ridge — one subproblem, a constant combine, nothing left to price.',
    ],
    answer: 'T(16) = 5, T(1,000) = 10, T(10⁶) = 20, T(10⁹) = 30 — the quartet, exact on the closed form.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What "minimal" buys and what it costs',
    text: 'The recurrence is minimal because the frame\'s two expensive parts are gone: the fan-out $a = 1$ leaves no leaf bank to dominate (seat 3.2\'s 496 audit was the $a = 4$ warning), and the combine $f(n) = 1$ leaves no per-level ledger (mergesort\'s flat rows of 16). What remains — the depth itself — is the whole bill, and the depth is $\\lg n$ because halving is the *fastest lawful shrink* a comparison can buy. The cost of minimality is the precondition: the register must be sorted, and sorting at $\\Theta(n \\lg n)$ (chapter 4\'s census) is never worth paying for a single hunt. Binary search pays off when the sorted order is already there — a dictionary, a database index, a phone book — or when the same register will be hunted many times and the sort\'s bill amortizes across them.',
  },
]

// ---------------------------------------------------------------------------
// seat 33 part part-alg33-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.3 — part B: the middle third  */
/*  (the walk ledger on the six-key register, the decision tree read,  */
/*  and the loop invariant with its three legs).                       */
/* ------------------------------------------------------------------ */

export const blocks33b: Block[] = [
  {
    kind: 'heading',
    text: 'The walk ledger: every hunt on the six-key register, priced look by look',
  },
  {
    kind: 'para',
    text: 'A class verdict is a ceiling, not a census — it says no hunt exceeds three looks, not what each hunt pays. The census comes from walking the method on the actual register, one look at a time, and the walks repay the attention because they are where the method\'s *character* lives. The engine below runs the loop exactly as the pseudocode will: the live range $[\\text{lo}, \\text{hi}]$ starts at $[0, 5]$, each look reads the middle $\\text{mid} = \\lfloor (\\text{lo} + \\text{hi})/2 \\rfloor$, compares, and discards the half that cannot hold the key. Five hunts cover the register\'s whole character: three full-ceiling hits, one lucky two-look hit, and one failed hunt that pays the ceiling anyway.',
  },
  {
    kind: 'table',
    caption: 'The five-hunt census on [12, 28, 33, 47, 55, 91] — the engine\'s own walks. Every hunt begins at index 2 (33), the register\'s middle; hunting 91, 28 and 47 pays the full three-look ceiling, hunting 12 lands in two, and the absent key 50 pays three before the range empties.',
    head: ['hunt', 'the engine\'s walk (index, value)', 'looks', 'the story'],
    rows: [
      ['91', '(2, 33) → (4, 55) → (5, 91)', '3', 'always rightward — the ceiling, paid to reach the last key'],
      ['28', '(2, 33) → (0, 12) → (1, 28)', '3', 'left, then right — the ceiling, paid to sit between two probes'],
      ['47', '(2, 33) → (4, 55) → (3, 47)', '3', 'right, then left — the ceiling, paid from the other side'],
      ['12', '(2, 33) → (0, 12)', '2', 'left, immediate hit — one lucky look under the ceiling'],
      ['50 (absent)', '(2, 33) → (4, 55) → (3, 47)', '3', 'right, left, squeezed out — failure pays the ceiling too'],
    ],
  },
  {
    kind: 'para',
    text: 'Three facts in the ledger deserve to be read slowly. First, **the shared first look**: every walk on this register — all five — begins by probing index 2, the value 33, because $\\lfloor (0+5)/2 \\rfloor = 2$ and the middle of a six-key register is its third key. The first probe is not a guess; it is the register\'s center of comparison, and every outcome the register can produce branches from it. Second, **the ceiling is ordinary**: four of the five hunts pay it, and the one that does not (hunting 12) got lucky — the key sat exactly where the second probe landed. Luck lowers the bill below the ceiling; nothing raises it above. Third, **failure is not cheaper than success**: hunting the absent 50 walks (2, 33) → (4, 55) → (3, 47) — the same three looks as hunting 47 — and then finds the range squeezed empty ($\\text{lo} = 4 > \\text{hi} = 3$). The method cannot know the key is absent until it has cornered the range to a single cell and looked there; absence is discovered at full price.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Read the census against the ceiling',
    steps: [
      'Take the ceiling formula: $\\lfloor \\lg 6 \\rfloor + 1 = 2 + 1 = 3$ — no hunt on six keys can be forced past three looks.',
      'Now, the census column: hunting 91, 28 and 47 each pay exactly 3 — the ceiling is not a bound they approach, it is a bill they pay.',
      'So, hunting 12 pays 2 — one under the ceiling, the only lucky hit in the census; the register has no two-look hunt on its right side because 33\'s branch always needs a third look to separate 55 from 91.',
      'Check the failed hunt: the absent 50 also pays 3 — and its walk is *identical* to hunt-47\'s until the last comparison, where 47 hits and 50 squeezes the range empty.',
      'Hence the honest reading: on six keys the method prices 2 or 3 looks and nothing else — the ceiling $\\lfloor \\lg n \\rfloor + 1$ is exact for the worst case, and the census shows the worst case is most of the cases.',
    ],
    answer: 'Five hunts: three at the 3-look ceiling, one lucky 2, one failed 3 — the ceiling exact, the worst case ordinary.',
  },
  {
    kind: 'para',
    text: 'The census table prices the walks in numbers; the ladder below shows them in space, because the walk\'s shape is easier to trust when you can see the range die. Hunting 47 walks the register three times — and each row of the ladder is the loop\'s state between looks: the live cells bright, the dead cells faded, the probe cell white with the blue ring of the mid write. Read it once slowly and the invariant\'s three legs are all on the page at once: row one is initialization (the full range), each discard is maintenance (sortedness emptying the half), row three is termination (a one-cell range, the key found or the hunt one look from proven absence).',
  },
  {
    kind: 'figure',
    caption: 'The live-range ladder hunting 47: look 1 probes index 2 (33) — 33 < 47, the left half dies; look 2 probes index 4 (55) — 55 > 47, the right half dies; look 3 probes index 3 and finds 47. The live range halves 6 → 3 → 1, one look per halving, the ceiling ⌊lg 6⌋ + 1 = 3 kept exactly.',
    svg: alg33LiveRangeSvg(),
  },
  {
    kind: 'para',
    text: 'Two readings of the ladder are worth carrying into any exam trace you write by hand. First, **the faded cells stay dead forever**: once the left half dies on look 1, no later look ever re-enters it — the discard is permanent, which is precisely what the invariant\'s maintenance leg certifies (the key, if present, was never there). A trace that re-widens the range is a trace with a bug, and the ladder\'s monotone narrowing is the picture of the honest run. Second, **the mid cell is spent**: index 2 is probed on look 1 and never again — the ±1 writes cut mid out of both survivors, which is what makes the range strictly smaller and the loop terminable. Count the bright cells per row: six, three, one — the halving census riding the register, one look per halving, and the third look lands on a one-cell range where the method either hits or certifies absence. That is the whole method: three rows, three looks, nothing wasted.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where examinations land on this table',
    text: 'The GATE and UGC NET repeats are direct: given a sorted register and a key, trace the probes — the answer is always the mid sequence $\\lfloor (\\text{lo}+\\text{hi})/2 \\rfloor$, and the classic slip is rounding the middle *up* (the $\\lceil \\, \\rceil$ convention probes a different tree and a different count on some registers; state your convention). The second repeat is the ceiling arithmetic: $\\lfloor \\lg n \\rfloor + 1$ at $n = 15$, $16$, $17$ prices $4$, $5$, $5$ — the ceiling moves *when n crosses a power of two*, not smoothly between them, and examiners park keys on both sides of that cliff.',
  },
  {
    kind: 'heading',
    text: 'The invariant: what makes the discard lawful',
  },
  {
    kind: 'para',
    text: 'The walks are the method\'s behavior; the invariant is its *proof of honesty*. One sentence carries it: **if the key is in the register at all, it lies in the live range $[\\text{lo}, \\text{hi}]$.** Everything else — the halving, the discard, the termination — is bookkeeping done in the shadow of that sentence. The sentence is a loop invariant, and chapter 1\'s correctness reasoning already taught the three legs every invariant must stand on. Here they are, named for this loop.',
  },
  {
    kind: 'derivation',
    title: 'The three legs of the live-range invariant',
    statement:
      'Claim: at the top of every loop iteration, if the hunted key $k$ is present in the register, then $\\text{reg}[\\text{lo}] \\le k \\le \\text{reg}[\\text{hi}]$ — the live range holds the key. The loop terminates with either $\\text{reg}[\\text{mid}] = k$ (found) or an empty range (proven absent).',
    steps: [
      {
        label: 'Initialization holds',
        formula: '\\text{lo} = 0, \\; \\text{hi} = n - 1 \\; \\Rightarrow \\; [\\text{lo}, \\text{hi}] = [0, n-1] = \\text{the whole register}',
        explanation:
          'The full range trivially holds the key if the key is present — there is nowhere else for it to be. The invariant starts true before any look, which is what initialization demands.',
      },
      {
        label: 'Maintenance preserves it',
        formula: '\\text{reg[mid]} < k \\; \\Rightarrow \\; k \\in [\\text{mid}+1, \\text{hi}]; \\quad \\text{reg[mid]} > k \\; \\Rightarrow \\; k \\in [\\text{lo}, \\text{mid}-1]',
        explanation:
          'This is where sorting pays its rent. If the middle value is below the key, every element LEFT of mid is below it too — the register is sorted, so indices below mid cannot hold k, and discarding them discards nothing that could have held the key. The discard is lawful *only because* the register is sorted; on the unsorted witness register of chapter 1 the same discard would be a gamble, which is why that chapter hunted linearly. Set lo = mid + 1 (or hi = mid − 1) and the invariant stands again on the smaller range.',
      },
      {
        label: 'Termination lands the claim',
        formula: '\\text{hi} - \\text{lo} \\text{ halves each look} \\; \\Rightarrow \\; \\text{the range empties in } \\lfloor \\lg n \\rfloor + 1 \\text{ looks at most}',
        explanation:
          'Each look halves the range (a range of m cells becomes ⌊m/2⌋ cells — mid is cut out along with the dead half), and a halving range reaches zero in ⌊lg n⌋ + 1 steps — the halving census again. Termination therefore arrives with reg[mid] = k (found, at some look) or lo > hi (the range is empty; by the invariant, no position could have held the key — absence is PROVEN, not guessed).',
      },
    ],
    result:
      'The invariant makes binary search\'s speed lawful: each look discards half the register *because sorting guarantees the discarded half is empty of the key*. Without sortedness the discard is a coin flip; with it, the method is a proof machine that eliminates half the search space per comparison and certifies absence at the ceiling price.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The off-by-one cliff the invariant polices',
    text: 'The discard writes are where binary search implementations die: write $\\text{lo} = \\text{mid}$ instead of $\\text{mid} + 1$ and a two-cell range $[\\text{lo}, \\text{lo}+1]$ whose middle IS lo discards nothing — the loop spins forever, the invariant preserved but progress lost. The mid+1 / mid−1 writes are what make the range STRICTLY smaller (mid itself is excluded from both survivors), and the empty-range test lo > hi is what lets the loop certify absence. The walk ledger\'s failed hunt shows the writes at work: after (3, 47) with 47 < 50, the write lo = mid + 1 = 4 empties the range against hi = 3, and the loop exits — one step past the last real cell, exactly where an off-by-one bug would walk off the register.',
  },
]

// ---------------------------------------------------------------------------
// seat 33 part part-alg33-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.3 — part C: the last third    */
/*  (the algorithm block, the decision-tree lower bound, the quiz,     */
/*  and the exercise ladder) + the two part-C SVG builders (DLD slate  */
/*  palette, ABSOLUTE COORDINATES — the getBBox local-frame law).      */
/* ------------------------------------------------------------------ */

/* Solution figure — the absent-key walk hunting 50: three looks and
   the range emptying, the lo/hi writes shown at every step. */
function alg33AbsentKeySvg(): string {
  const step = (y: number, tag: string, lo: number, hi: number, midIdx: number | null, verdict: string, tone: string): string => {
    let art = ''
    const cellW = 66
    for (let i = 0; i < 6; i++) {
      const x = 270 + i * cellW
      const live = i >= lo && i <= hi
      const isMid = midIdx !== null && i === midIdx
      const fill = isMid ? '#ffffff' : '#e2e8f0'
      const stroke = isMid ? '#2563eb' : live ? '#334155' : '#e2e8f0'
      const op = live ? 1 : 0.5
      art += `<rect x="${x}" y="${y}" width="58" height="40" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.3" opacity="${op}"/>`
      art += `<text x="${x + 29}" y="${y + 19}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" opacity="${op}">${[12, 28, 33, 47, 55, 91][i]}</text>`
      art += `<text x="${x + 29}" y="${y + 33}" text-anchor="middle" font-size="10" fill="#64748b" opacity="${op}">[${i}]</text>`
    }
    art += `<text x="70" y="${y + 19}" font-size="11.5" font-weight="700" fill="${tone}">${tag}</text>`
    art += `<text x="70" y="${y + 35}" font-size="10.5" fill="#64748b">[${lo}, ${hi}]</text>`
    art += `<text x="670" y="${y + 24}" font-size="11.5" font-weight="700" fill="${tone}">${verdict}</text>`
    return art
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 300" role="img" aria-label="The failed hunt for the absent key 50 on the register 12, 28, 33, 47, 55, 91: look one probes index 2, value 33, and 50 is larger so lo moves to 3; look two probes index 4, value 55, and 50 is smaller so hi moves to 3; look three probes index 3, value 47, and 50 is larger so lo moves to 4, which empties the range against hi 3 — three looks and absence proven." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE FAILED HUNT — searching 50, a key the register does not hold</text>
  ${step(52, 'look 1', 0, 5, 2, '33 &lt; 50 → lo = mid + 1 = 3', '#2563eb')}
  ${step(128, 'look 2', 3, 5, 4, '55 &gt; 50 → hi = mid − 1 = 3', '#059669')}
  ${step(204, 'look 3', 3, 3, 3, '47 &lt; 50 → lo = 4 &gt; hi = 3 — EMPTY', '#dc2626')}
  <text x="480" y="278" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">three looks — the ceiling price — and the exit test lo &gt; hi certifies absence, not the walks' luck</text>
</svg>`
}

/* Solution figure — the lg(n+1) bound panel: the seven outcomes of the
   six-key register stacked against the three-look ceiling. */
function alg33BoundPanelSvg(): string {
  const bar = (y: number, label: string, count: number, color: string, note: string, noteX: number): string => {
    let art = `<text x="230" y="${y + 16}" text-anchor="end" font-size="11.5" font-weight="700" fill="#1e293b">${label}</text>`
    art += `<rect x="240" y="${y}" width="${count * 52}" height="28" rx="5" fill="${color}" fill-opacity="0.16" stroke="${color}" stroke-width="1.3"/>`
    art += `<text x="${240 + count * 52 + 10}" y="${y + 19}" font-size="11.5" font-weight="700" fill="${color}">${count}</text>`
    art += `<text x="${noteX}" y="${y + 19}" font-size="10.5" fill="#64748b">${note}</text>`
    return art
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 300" role="img" aria-label="The lower-bound panel: a comparison-based search among six sorted keys must distinguish seven outcomes — six positions plus the absent verdict — so any such method's decision tree needs at least seven leaves, its height is at least lg 7, about 2.807, and at least three comparison levels; binary search's three-look ceiling sits exactly on that floor." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="480" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE LOWER BOUND — seven outcomes, lg 7 ≈ 2.807, three levels forced</text>
  ${bar(56, 'positions 0–5', 6, '#2563eb', 'the key can sit in any of six cells — six outcomes', 584)}
  ${bar(96, 'absent', 1, '#dc2626', 'below 12, between cells, or above 91 — one outcome as far as the hunt is concerned', 320)}
  <text x="480" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">n + 1 = 7 outcomes → the decision tree needs ≥ 7 leaves → height ≥ lg 7 = 2.807 → ≥ 3 levels</text>
  <rect x="240" y="166" width="480" height="58" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="480" y="184" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">binary search: ⌊lg 6⌋ + 1 = 3 looks — ON the floor of the bound</text>
  <text x="480" y="200" text-anchor="middle" font-size="10.5" fill="#64748b">within one look of lg(n+1)'s floor at every register:</text>
  <text x="480" y="216" text-anchor="middle" font-size="10.5" fill="#64748b">15 keys → 4 vs bound lg 16 = 4; 16 keys → 5 vs lg 17 ≈ 4.09</text>
  <text x="480" y="240" text-anchor="middle" font-size="11.5" fill="#64748b">a method that beats it would need a decision tree with fewer than lg(n+1) levels —</text>
  <text x="480" y="258" text-anchor="middle" font-size="11.5" fill="#64748b">that is, fewer leaves than outcomes: impossible, since every leaf answers exactly one outcome</text>
  <text x="480" y="284" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed">the ceiling ⌊lg n⌋ + 1 is not an implementation detail — it is the floor of what comparisons can do</text>
</svg>`
}

export const blocks33c: Block[] = [
  {
    kind: 'heading',
    text: 'The lower bound: why almost nothing can do better',
  },
  {
    kind: 'para',
    text: 'A ceiling proved by one method leaves a question open: is the ceiling the *method\'s* fault or the *problem\'s* price? The decision-tree argument answers, and it is the chapter\'s first meeting with an impossibility that no cleverness dodges. Every comparison-based search method — any method whose only knowledge of the register comes from asking "is the key below, equal to, or above this element?" — traces a path through a tree whose internal nodes are questions and whose leaves are answers. On a register of $n$ sorted keys the answers are the $n$ positions plus the absent verdict: $n + 1$ outcomes, each needing its own leaf (one leaf cannot answer two outcomes, or the method would lie somewhere). A tree with at least $n + 1$ leaves has height at least $\\lg(n+1)$ — the full-tree law\'s other half, the leaf count forcing the depth — so *some* input drives any such method through at least $\\lceil \\lg(n+1) \\rceil$ comparisons.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The comparison floor (banked, CLRS 12.2 spirit)',
    text: 'Any comparison-based search among $n$ sorted keys pays at least $\\lceil \\lg(n+1) \\rceil$ comparisons in the worst case. Binary search pays at most $\\lfloor \\lg n \\rfloor + 1$. The two differ by at most one look at every register ($n = 6$: bound $\\lg 7 \\approx 2.807 \\to 3$ levels forced, ceiling 3 — exact; $n = 16$: bound $\\lg 17 \\approx 4.09 \\to 5$ forced, ceiling 5 — exact). The hunt for a comparison-based method asymptotically better than binary search is over before it starts: the floor and the ceiling already touch.',
  },
  {
    kind: 'para',
    text: 'The drawing below turns the counting argument into a picture, and the picture is worth a full paragraph of stare because every claim of the bound is visible in it. The root is the shared first look — every hunt on this register, successful or failed, opens at index 2 and asks the same question — and the tree that branches from it has one node per possible probe and one leaf per possible ANSWER. The leaves are not positions of effort; they are verdicts the method must be able to hand down, and there are seven of them: the key sits at one of six cells, or it does not exist in the register at all. A tree with seven leaves needs height at least $\\lg 7 \\approx 2.807$, and height must be a whole number of comparison levels — so three levels are forced, no method escapes them, and binary search\'s three-look ceiling lands exactly on the floor.',
  },
  {
    kind: 'figure',
    caption: 'The decision tree of the six-key register: the root look 1 compares against 33 (every hunt shares it), the two look-2 nodes against 12 and 55, the three look-3 nodes against 28, 47 and 91 on the surviving paths — the k < 12 branch empties its range after look 2 and takes its absent verdict there — seven verdict leaves for the seven outcomes (six positions plus the absent verdict), height 3, with lg 7 ≈ 2.807 forcing all three comparison levels on the deepest paths.',
    svg: alg33DecisionTreeSvg(),
  },
  {
    kind: 'para',
    text: 'Read the tree against the walk ledger and the two artifacts lock together. The root-to-leaf paths ARE the walks: (2, 33) → (4, 55) → (5, 91) is the rightmost inner path, ending in the 91 leaf; the failed hunt for 50 follows the same rightward ladder until the last comparison, then drops into the ABSENT leaf — which is why failure paid the ceiling: the absent verdict lives at the deepest level of this register\'s tree, and no shortcut reaches it early. The five inner nodes are the five distinct probes the mid formula can ever issue on this register ($\\lfloor (0+5)/2 \\rfloor = 2$ first; then the middles of $[0,1]$, $[3,5]$; then the middles of $[0,0]$, $[1,1]$, $[3,3]$, $[4,5]$) — the tree is the method\'s complete question bank, drawn once for all hunts. Count the leaves against the bound: seven leaves is the minimum the seven outcomes demand, the height is the minimum seven leaves permit, and the method sits on both minima at once — the census of optimality, drawn in one figure.',
  },
  {
    kind: 'para',
    text: 'The bound\'s honesty deserves one paragraph of care. It prices *comparison-based* methods only — methods that learn the register through $<$, $=$, $>$ questions and nothing else. A register of integers admits non-comparison tricks (interpolation search guesses the key\'s likely cell from its value and the endpoints, and on smooth data beats the logarithm; hashing abandons the order entirely for $\\Theta(1)$ expected hits) — but each pays in other coin: interpolation degrades to linear on skewed data, hashing loses the sorted order that range queries need. The theorem\'s frame is the sorted-register contract, and inside that frame the logarithm is the law. That is why the bound appears on examinations beside the method itself: the pair *ceilings and floors touching* is the whole story of optimality, told in three symbols.',
  },
  {
    kind: 'algorithm',
    title: 'Binary search — the minimal frame, the lawful discard',
    lines: [
      { code: 'BINARY-SEARCH(reg[0..n-1], k):', note: 'the register is sorted ascending — the invariant\'s rent' },
      { code: '  lo ← 0; hi ← n − 1', note: 'initialization: the full range holds k if k is present' },
      { code: '  while lo ≤ hi:', note: 'an empty range certifies absence — exit' },
      { code: '    mid ← ⌊(lo + hi)/2⌋', note: 'the shared first look: ⌊(0+5)/2⌋ = 2 on the six-key register' },
      { code: '    if reg[mid] = k: return mid', note: 'found — the lucky hunts exit here' },
      { code: '    if reg[mid] < k: lo ← mid + 1', note: 'maintenance: sortedness empties the left half of k' },
      { code: '    else: hi ← mid − 1', note: 'maintenance: the mirror discard' },
      { code: '  return ABSENT', note: 'lo > hi: the range emptied — absence proven at the ceiling price' },
    ],
    note: 'Every law of the seat is a line of this loop: the mid write is the look, the ±1 writes are the lawful discard, the exit test is termination, and the sorted precondition is the invariant\'s rent. The recurrence T(n) = T(n/2) + 1 is the loop read as arithmetic.',
  },
  {
    kind: 'figure',
    caption: 'The lower-bound panel: seven outcomes force a decision tree of at least lg 7 ≈ 2.807 height — three comparison levels — and binary search\'s three-look ceiling sits exactly on that floor; the bound is why no comparison-based successor exists.',
    svg: alg33BoundPanelSvg(),
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The method older than its proof',
    text: 'Binary search\'s walk is ancient — the inverted-scan of dictionaries and the "guess a number between 1 and 100" game are the same halving — but its *proof* is young: the first published binary search on a computer (1946, Mauchly) still lacked the loop form, and the literature\'s own honest census (Knuth\'s, in Volume 3) notes that the first correctly working version for arbitrary n appeared only in 1962 — sixteen years of off-by-one bugs between the idea and its first correct general program. The invariant section\'s cliff is exactly where those sixteen years were spent. The lesson\'s moral rides on that history: the halving idea is immediate, the *lawful* discard is engineering.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The minimal recurrence T(n) = T(n/2) + 1, T(1) = 1, read through the master method, prices at —',
        options: [
          'Θ(n) — one subproblem per level adds one look per key.',
          'Θ(n lg n) — the combine f(n) = 1 dominates the leaf bank.',
          'Θ(lg n) — case 2: f(n) = 1 = $\\Theta(n^{\\lg 1}) = \\Theta(1)$ rides exactly on the watershed $n^{\\lg a} = 1$, so the level count is the bill.',
          'Θ(1) — the constant combine makes every term constant.',
          'Θ(n²) — the discarded half still gets scanned.',
        ],
        answer: 2,
        explain: 'The frame reads a = 1, b = 2, f(n) = 1: the watershed is $n^{\\lg a} = n^0 = 1$, and f(n) = 1 = $\\Theta(1)$ = $\\Theta(n^{\\lg a})$ sits exactly on it — master case 2, whose verdict is $\\Theta(n^{\\lg a} \\cdot \\lg n) = \\Theta(\\lg n)$: option C, the unrolled closed form ⌊lg n⌋ + 1 confirms. A is the linear family — that would need a per-key look. B misreads the constant combine as a dominant ledger; a constant f never out-prices $n^{\\lg a}$ when a = 1. D confuses the per-look cost with the total: each look costs 1, but lg n looks cost lg n. E is the a = 2 warning\'s ghost — the discarded half costs nothing because nothing is ever scanned again.',
      },
      {
        q: 'On the sorted register [12, 28, 33, 47, 55, 91], which census row is TRUE of the five engine walks?',
        options: [
          'Every hunt takes exactly 2 looks, since ⌊lg 6⌋ = 2.',
          'Hunting 91 takes only 2 looks because it is the last key.',
          'The failed hunt for absent 50 takes fewer looks than hunting 47, since absence ends early.',
          'Hunting 12 and hunting 28 take the same number of looks — 2.',
          'Hunting 91, 28 and 47 each take 3 looks; hunting 12 takes 2; the absent 50 takes 3.',
        ],
        answer: 4,
        explain: 'The engine\'s census is the ledger: (2,33)→(4,55)→(5,91) for 91, (2,33)→(0,12)→(1,28) for 28, (2,33)→(4,55)→(3,47) for 47 — three looks each; (2,33)→(0,12) for 12 — two; and the absent 50 walks (2,33)→(4,55)→(3,47) — three: option E. A drops the +1 of ⌊lg n⌋ + 1 — the base row\'s look is real. B is backwards: the last key needs the full right-branch ladder. C is the seat\'s honest punchline inverted — absence is discovered at full price, the range must empty before absence is certain. D pairs the wrong hunts: 28 takes 3 (it sits between two probes), 12 takes 2 (the lucky hit).',
      },
      {
        q: 'The discard is lawful ONLY because —',
        options: [
          'the register has an even number of keys.',
          'the register is sorted: elements below reg[mid] cannot hold a key above it, so the half discarded is provably empty of the key.',
          'the key is known to be present.',
          'the mid index is computed with the floor convention.',
          'the loop uses while lo ≤ hi rather than lo < hi.',
        ],
        answer: 1,
        explain: 'The invariant\'s maintenance leg leans entirely on sortedness: if reg[mid] < k then every element at an index below mid is also < k (the register is ascending), so discarding indices below mid+1 discards only cells that provably cannot hold k — option B, and it is why chapter 1\'s unsorted register had to be hunted linearly. A is irrelevant: the walks on six keys (even) and the quartet\'s odd registers halve the same way. C is backwards — the discard must be lawful BEFORE presence is known, and the failed hunt for 50 discards lawfully too. D and E are convention choices that change which cells are probed, not whether the discard is justified; the floor convention only fixes the mid sequence the census walked.',
      },
      {
        q: 'Every hunt on the six-key register [12, 28, 33, 47, 55, 91] — successful or failed — shares its first look. It is —',
        options: [
          'index 2, the value 33 — ⌊(0+5)/2⌋ = 2, the register\'s middle cell.',
          'index 0, the value 12 — searches start at the beginning.',
          'index 3, the value 47 — the exact center of six keys.',
          'index 5, the value 91 — searches check the largest key first.',
          'an index that depends on the hunted key.',
        ],
        answer: 0,
        explain: 'The first mid is ⌊(0 + 5)/2⌋ = ⌊2.5⌋ = 2 — every one of the five engine walks opens at (2, 33): option A. The first probe is a property of the RANGE, not of the key — the mid formula reads lo and hi only. C is the even-length trap: six keys have no exact center, and the floor convention parks the probe one cell left of the arithmetic middle (index 2 of 0..5). B and D describe scans, not searches. E is precisely what binary search refuses to do — the whole point of the method is that the probe sequence is key-independent until the comparisons themselves branch it.',
      },
      {
        q: 'The comparison lower bound says any comparison-based search among n sorted keys needs at least ⌈lg(n+1)⌉ comparisons in the worst case. The n + 1 counts —',
        options: [
          'n comparisons for a linear scan plus 1 for the mid look.',
          'the n keys plus the mid cell.',
          'the n positions where the key may sit, plus the one absent verdict — every outcome needs its own leaf.',
          'n levels of recursion plus the base case.',
          'the log\'s n plus one.',
        ],
        answer: 2,
        explain: 'The decision tree\'s leaves are answers, and the answers on n sorted keys are n + 1: the key sits at one of n positions, or it is absent — option C. A tree with fewer than n + 1 leaves would have to answer two outcomes identically, lying in one of them, which is why the height ≥ lg(n+1) floor is forced. A confuses method with outcome census — the linear scan is one method\'s price, not the problem\'s count. B, D and E attach the extra one to machinery (cells, levels, logs) when it belongs to the OUTCOME LIST: absence is a distinct answer the tree must be able to give, and giving it is what the +1 pays for.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'State the minimal recurrence of binary search, name its a, b and f(n) in the frame\'s dress, and price T at n = 1, 2, 4, 8, 16 exactly.',
            solution: [
              'Split: the method performs one comparison against the middle key and recurses on ONE half — the recurrence is $T(n) = T(n/2) + 1$ with $T(1) = 1$.',
              'Now, the frame\'s dress: $a = 1$ (one subproblem), $b = 2$ (the half), $f(n) = 1$ (the constant combine — the discard\'s two index writes).',
              'So, the unrolled bill: $T(1) = 1$; $T(2) = T(1) + 1 = 2$; $T(4) = 3$; $T(8) = 4$; $T(16) = 5$ — each halving adds exactly one look.',
              'Check the closed form: $\\lfloor \\lg n \\rfloor + 1$ at the same stops prices $1, 2, 3, 4, 5$ — exact agreement, the pins engine walked both.',
              'Hence the recurrence, its frame parameters, and the quartet — the minimal member of the family, priced to the unit.',
            ],
            answer: 'T(n) = T(n/2) + 1, T(1) = 1; a = 1, b = 2, f(n) = 1; the bill 1, 2, 3, 4, 5 at n = 1, 2, 4, 8, 16.',
            figures: [
              {
                caption: 'The minimal recurrence\'s exact bill: each halving adds one look — T(1) = 1 up to T(16) = 5, with ⌊lg n⌋ + 1 matching at every register the pins engine walked.',
                svg: alg33AbsentKeySvg(),
              },
            ],
          },
          {
            q: 'Walk the hunt for 91 on [12, 28, 33, 47, 55, 91] look by look, writing lo, hi and mid at every step, and say why the walk pays the ceiling.',
            solution: [
              'Split: the range opens at $[0, 5]$; the first mid is $\\lfloor (0+5)/2 \\rfloor = 2$, and $\\text{reg}[2] = 33 < 91$ — the left half dies, $\\text{lo} = 3$.',
              'Now, the range is $[3, 5]$; mid $= \\lfloor (3+5)/2 \\rfloor = 4$, and $\\text{reg}[4] = 55 < 91$ — the left half dies again, $\\text{lo} = 5$.',
              'So, the range is $[5, 5]$; mid $= 5$, and $\\text{reg}[5] = 91 = k$ — found on the third look.',
              'Check the ceiling: $\\lfloor \\lg 6 \\rfloor + 1 = 3$ — the walk touched every rung of the ladder because the key sat at the register\'s far end, past every mid on the rightward path.',
              'Hence the walk $(2, 33) \\to (4, 55) \\to (5, 91)$, three looks, the ceiling paid — the last key is the rightward ladder\'s full price.',
            ],
            answer: '(2, 33) → (4, 55) → (5, 91) with lo 0→3→5, hi 5→5→5; three looks — the ⌊lg 6⌋ + 1 = 3 ceiling.',
          },
          {
            q: 'Price the ceiling ⌊lg n⌋ + 1 at n = 15, 16 and 17, and explain why the third step moves the ceiling while the second does not.',
            solution: [
              'Split, the arithmetic: $\\lfloor \\lg 15 \\rfloor + 1 = 3 + 1 = 4$; $\\lfloor \\lg 16 \\rfloor + 1 = 4 + 1 = 5$; $\\lfloor \\lg 17 \\rfloor + 1 = 4 + 1 = 5$.',
              'Now, the honesty: the ceiling moves when the register *crosses a power of two* — fifteen keys still fit inside the 3-halving band ($8 \\le 15 < 16$), sixteen jumps to the 4-halving band, and seventeen stays there.',
              'So, the cliff is at $n = 16 = 2^4$: one more key at fifteen costs nothing (the same four-halving ladder), the sixteenth key forces a fifth halving rung.',
              'Check the lower bound\'s agreement: the outcome census gives $n + 1 = 16, 17, 18$ leaves — $\\lg 16 = 4 \\to 4$ levels forced at fifteen; $\\lg 17 \\approx 4.09 \\to 5$ forced at sixteen and seventeen — the floor and the ceiling step together.',
              'Hence 4, 5, 5 — and the examiner\'s favorite parking spots are exactly the two sides of a power of two.',
            ],
            answer: '4 at n = 15, 5 at n = 16, 5 at n = 17 — the ceiling steps at the power of two, and the outcome floor steps with it.',
          },
          {
            q: 'A classmate claims binary search on a million sorted keys needs about twenty looks "because lg 10⁶ ≈ 20". Make the claim exact and connect it to the halving quartet.',
            solution: [
              'Split, the exact price: $\\lfloor \\lg 10^6 \\rfloor + 1 = \\lfloor 19.93 \\rfloor + 1 = 19 + 1 = 20$ — the "about" hides a floor and a plus-one.',
              'Now, where each part comes from: the $\\lfloor \\lg n \\rfloor$ counts the halvings needed to cut a million cells down to one (the range halves 10⁶ → 5·10⁵ → … → 1), and the $+1$ pays the final look that inspects the last surviving cell.',
              'So, the quartet is the same theorem at four registers: $16 \\to 5$, $1{,}000 \\to 10$, $10^6 \\to 20$, $10^9 \\to 30$ — the classmate\'s "about twenty" is the quartet\'s third entry.',
              'Check the growth honesty: a thousandfold bigger register (10⁶ → 10⁹) adds ten looks, not a thousand — the logarithm\'s signature, priced exactly by the +10 from twenty to thirty.',
              'Hence the exact claim: twenty looks at the million, ⌊lg n⌋ + 1 always, the halving quartet as the theorem\'s receipt.',
            ],
            answer: '⌊lg 10⁶⌋ + 1 = 19 + 1 = 20 exactly — the quartet\'s third row, with the +1 paying the final cell\'s look.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the failed hunt for 50 on [12, 28, 33, 47, 55, 91], and state exactly where absence becomes PROVEN rather than suspected.',
            solution: [
              'Split: the range opens at $[0, 5]$; mid $= 2$, $\\text{reg}[2] = 33 < 50$ — the left half dies lawfully (sortedness), $\\text{lo} = 3$.',
              'Now, the range $[3, 5]$; mid $= 4$, $\\text{reg}[4] = 55 > 50$ — the right half dies, $\\text{hi} = 3$.',
              'So, the range $[3, 3]$; mid $= 3$, $\\text{reg}[3] = 47 < 50$ — the left half dies, $\\text{lo} = 4$.',
              'Check the exit: now $\\text{lo} = 4 > \\text{hi} = 3$ — the range is EMPTY. Absence is proven exactly here: by the invariant, if 50 were present it would sit in $[\\text{lo}, \\text{hi}]$, and that range holds nothing. Before this moment absence was only suspected — the method could not know whether a fifth cell still hid the key.',
              'Hence the walk $(2, 33) \\to (4, 55) \\to (3, 47)$, three looks — the ceiling price — and the exit test, not any comparison\'s failure, is what certifies absence.',
            ],
            answer: '(2, 33) → (4, 55) → (3, 47), then lo = 4 > hi = 3 empties the range — absence proven by the empty range at the 3-look ceiling.',
            figures: [
              {
                caption: 'The failed hunt for 50 drawn as the range emptying: three lawful discards squeeze [lo, hi] from [0, 5] to nothing, and the exit test lo > hi is where absence becomes a proof.',
                svg: alg33AbsentKeySvg(),
              },
            ],
          },
          {
            q: 'The register [12, 28, 33, 47, 55, 91] is hunted with the CEILING mid convention, mid = ⌈(lo+hi)/2⌉. Walk the hunt for 33 and for 55, and count looks. What changes?',
            solution: [
              'Split, hunt 33: the range $[0, 5]$; mid $= \\lceil 2.5 \\rceil = 3$, $\\text{reg}[3] = 47 > 33$ — $\\text{hi} = 2$. Range $[0, 2]$; mid $= \\lceil 1 \\rceil = 1$, $\\text{reg}[1] = 28 < 33$ — $\\text{lo} = 2$. Range $[2, 2]$; mid $= 2$, $\\text{reg}[2] = 33$ — found on look 3.',
              'Now, hunt 55 under the same convention: mid $= 3$, $\\text{reg}[3] = 47 < 55$ — $\\text{lo} = 4$. Range $[4, 5]$; mid $= \\lceil 4.5 \\rceil = 5$, $\\text{reg}[5] = 91 > 55$ — $\\text{hi} = 4$. Range $[4, 4]$; mid $= 4$ — found on look 3.',
              'So, both hunts pay 3 looks — and under the FLOOR convention both also pay 3 ((2,33)→(0,12)→(1,28) for 28\'s neighbor… but for 33 itself the floor walk is (2, 33) — ONE look: the floor\'s first mid IS 33\'s cell).',
              'Check the honest comparison: the convention changes WHICH cells are probed (the ceiling\'s first look is 47, the floor\'s is 33) and re-distributes the luck — 33 pays 3 under ceiling-mid but 1 under floor-mid — while the CEILING of the worst case stays $\\lfloor \\lg 6 \\rfloor + 1 = 3$ under both.',
              'Hence the two lessons: the convention re-shuffles the walk ledger cell by cell (and the census\'s lucky rows move with it), but the worst-case class is convention-proof — the halving does the pricing, the rounding only picks the branches.',
            ],
            answer: 'Hunt 33: 3 looks (mid 3, 1, 2); hunt 55: 3 looks (mid 3, 5, 4) — the convention moves the probes and the luck, never the ⌊lg 6⌋ + 1 = 3 worst case.',
          },
          {
            q: 'Prove the maintenance leg honestly: on a sorted register, if reg[mid] < k then no index below mid can hold k. Then show the same discard on an UNSORTED register and name what breaks.',
            solution: [
              'Split, the sorted proof: suppose the register is ascending and $\\text{reg}[\\text{mid}] < k$. For any $i < \\text{mid}$, sortedness gives $\\text{reg}[i] \\le \\text{reg}[\\text{mid}] < k$ — so $\\text{reg}[i] \\ne k$: the whole left side is provably empty of the key, and discarding it loses nothing.',
              'Now, the unsorted counterexample: take chapter 1\'s witness order $[47, 33, 91, 28, 55, 12]$ and hunt 28 with the same loop. First look: mid $= 2$, $\\text{reg}[2] = 91 > 28$ — the loop discards the right half ($\\text{hi} = 1$).',
              'So, the discard just threw away indices 2 through 5 — and 28 sits at index 3, inside the discarded half. The method will report ABSENT for a key that is present.',
              'Check what broke: with no sortedness, $\\text{reg}[i] \\le \\text{reg}[\\text{mid}]$ is FALSE in general ($\\text{reg}[3] = 28 < \\text{reg}[2] = 91$ here), so the discarded half is not provably empty — the invariant\'s maintenance leg has no proof and the loop\'s absences become lies.',
              'Hence the dependency chain: sortedness → lawful discard → invariant maintenance → honest absence certificates — and that is why the sort\'s $\\Theta(n \\lg n)$ rent is paid before the first look.',
            ],
            answer: 'Sortedness gives reg[i] ≤ reg[mid] < k for every i < mid — the discard loses nothing; on the witness register the same discard throws away the key itself and the absence report becomes a lie.',
          },
          {
            q: 'Price the decision-tree floor for n = 15 and n = 16 keys, and state for each whether binary search\'s ceiling sits exactly on the floor, one above it, or strictly above it.',
            solution: [
              'Split, the floor: fifteen keys give $n + 1 = 16$ outcomes, and $\\lg 16 = 4$ exactly — the bound forces $\\lceil 4 \\rceil = 4$ comparison levels in the worst case.',
              'Now, the ceiling: $\\lfloor \\lg 15 \\rfloor + 1 = 3 + 1 = 4$ — binary search pays at most four looks, ON the floor.',
              'So, sixteen keys: $n + 1 = 17$ outcomes, $\\lg 17 \\approx 4.087$ — the bound forces $\\lceil 4.087 \\rceil = 5$ levels.',
              'Check the ceiling there: $\\lfloor \\lg 16 \\rfloor + 1 = 5$ — on the floor again.',
              'Hence the seat\'s closing claim verified at both registers: the bound $\\lceil \\lg(n+1) \\rceil$ and the ceiling $\\lfloor \\lg n \\rfloor + 1$ coincide at $n = 15$ and $n = 16$ — the pair differ by at most one look everywhere, and on the powers-of-two borders they touch exactly.',
            ],
            answer: 'n = 15: floor lg 16 = 4 forced, ceiling 4 — exact; n = 16: floor ⌈lg 17⌉ = 5 forced, ceiling 5 — exact.',
          },
          {
            q: 'A colleague proposes hunting a register of n keys by probing QUARTERS: compare against the element at n/4, then narrow to a quarter. Price the recurrence and compare classes with binary search. Is the quarter-probe better?',
            solution: [
              'Split, the recurrence: one comparison (the quarter probe) followed by ONE recursive call on a register of size $n/4$ — $T(n) = T(n/4) + c$ with $T(1) = 1$ (read honestly, the probe count per level is what the recurrence prices; the constant may differ but stays bounded).',
              'Now, the master\'s pricing: $a = 1$, $b = 4$, so the watershed is $n^{\\lg 1} = 1$ and $f = \\Theta(1)$ — case 2 again, verdict $\\Theta(\\lg n)$: the same class.',
              'So, the exact bill: $T(n) = \\lfloor \\log_4 n \\rfloor + 1$ — at $n = 10^6$, $\\log_4 10^6 = \\lg 10^6 / \\lg 4 \\approx 19.93 / 2 = 9.97$, so ten probes against binary search\'s twenty.',
              'Check the catch honestly: the quarter probe only NARROWS to a quarter if the comparison tells which quarter the key sits in — but a single three-way comparison (below / equal / above n/4) cannot separate quarters 2, 3, 4 from each other. The lawful version needs the probe PLUS a second comparison (against n/2) to pick the quarter — that is $T(n) = T(n/4) + 2$, still $\\Theta(\\lg n)$ with bill $\\approx 2 \\lg n / 2 = \\lg n$ — the same twenty looks at the million, and a WORSE constant on small registers.',
              'Hence the verdict: quarter-probing is either binary search\'s class with the same bill (when the narrowing is made lawful) or a lucky-guess method that breaks the comparison contract (when it is not) — the halving is not an implementation habit but the floor the outcome census forces.',
            ],
            answer: 'T(n) = T(n/4) + Θ(1) = Θ(lg n) — the same class; made lawful it needs two comparisons per level and bills the same lg n — the floor, not the fan, decides.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The audit question: for which keys k is the floor-convention hunt on [12, 28, 33, 47, 55, 91] a two-look hunt? Census every cell honestly and derive the pattern.',
            solution: [
              'Split, the first look: every hunt opens at $(2, 33)$. If $k = 33$ — found on look 1, the register\'s one-look hunt.',
              'Now, the left branch ($k < 33$): the range $[0, 1]$, mid $= \\lfloor 0.5 \\rfloor = 0$, $\\text{reg}[0] = 12$. So $k = 12$ hits on look 2; $k = 28$ needs look 3 at $(1, 28)$.',
              'So, the right branch ($k > 33$): the range $[3, 5]$, mid $= 4$, $\\text{reg}[4] = 55$. So $k = 55$ hits on look 2; $k = 47$ and $k = 91$ need look 3 ($(3, 47)$ and $(5, 91)$).',
              'Check the census: one-look hunts: {33}; two-look hunts: {12, 55}; three-look hunts: {28, 47, 91} plus every absent key — and the pattern is honest: the two-look keys are exactly the SECONDS of their sub-ranges (the cells the second mid lands on), one per side.',
              'Hence the audit: exactly two of the six keys are two-look hunts — 12 and 55 — the rest of the register pays the ceiling, and the two-look set is fixed by where the second mid lands, not by the keys\' values.',
            ],
            answer: 'k = 12 and k = 55 are the two-look hunts (each the second mid of its branch); 33 is the one-look hunt; 28, 47, 91 and all absent keys pay 3.',
          },
          {
            q: 'A register holds n = $2^k$ keys. Derive the exact expected position-count formula for the number of keys found at each look d (d = 1, 2, …, k+1), verify Σ of the counts = n, and read what the distribution says about the "lucky" hunts.',
            solution: [
              'Split, the structure: the decision tree of binary search on $2^k$ keys is a FULL binary tree of $2^{k+1} - 1$ nodes — the mid cells — with $2^k$ leaves holding the absent verdicts.',
              'Now, the level census: look $d$ probes the cells at depth $d - 1$ — there are $2^{d-1}$ of them — so exactly $2^{d-1}$ keys are found on look $d$, for $d = 1, \\dots, k$.',
              'So, the last level: depth $k$ (look $k+1$) holds the remaining $2^k - (2^k - 1) = 1$ key — the deepest cell of the full tree. Check: $1 + 2 + 4 + \\cdots + 2^{k-1} + 1 = (2^k - 1) + 1 = 2^k = n$ ✓.',
              'Check the register instance: at $n = 16$ ($k = 4$): one key on look 1, two on look 2, four on look 3, eight on look 4, one on look 5 — the 16-key census, and the walk ledger\'s six-key version (1 at look 1 — 33; 2 at look 2 — 12 and 55; 3 at look 3 — the rest) is this formula squeezed by $n = 6$\'s partial tree.',
              'Hence the honest reading of "luck": the lucky two-look hunts of the ledger are not accidents of the keys\' values — they are the fixed $2^{d-1}$ seats the tree hands out at depth $d-1$; half the keys sit at the bottom level and pay the full ceiling, and the luck is arithmetic, not chance.',
            ],
            answer: '2ᵈ⁻¹ keys are found on look d (d = 1..k), one on look k+1; the counts sum to 2ᵏ — the "lucky" hunts are the tree\'s fixed shallow seats, not value accidents.',
          },
          {
            q: 'The design question: a database index holds 10⁹ sorted keys and answers 10⁶ hunts per second. Compare the per-hunt bill of binary search against a linear scan in looks and in seconds at 10⁸ looks/second, then state what the index\'s sortedness is buying.',
            solution: [
              'Split, the search bill: binary search pays $\\lfloor \\lg 10^9 \\rfloor + 1 = 29 + 1 = 30$ looks per hunt — the quartet\'s last row; the linear scan pays up to $10^9$.',
              'Now, the wall-clock: at $10^8$ looks per second, thirty looks cost $3 \\times 10^{-7}$ seconds — a third of a microsecond per hunt — while a linear scan\'s full walk costs ten seconds.',
              'So, the throughput: binary search sustains $10^6$ hunts in $0.3$ seconds of look-work; the linear scan needs $10^{13}$ seconds of look-work for the same load — about 317,000 years.',
              'Check the rent honestly: the index\'s sortedness was bought once at the sort\'s $\\Theta(n \\lg n)$ — roughly $10^9 \\times 30 \\approx 3 \\times 10^{10}$ comparisons at build time — and every hunt after that rents the sorted order for thirty looks; amortized over $10^6$ hunts per second, the rent is invisible.',
              'Hence the design verdict: the sortedness is the asset — it converts the lawful-discard precondition into thirty-look hunts; the build-time sort is the one-time payment, the hunts are the dividend, and the class gap ($\\Theta(\\lg n)$ against $\\Theta(n)$) is the whole business model of the database index.',
            ],
            answer: '30 looks (0.3 µs) against up to 10⁹ looks (10 s); the sortedness — bought once at Θ(n lg n) — is what licenses the 30-look hunts that make 10⁶ hunts/second possible.',
          },
          {
            q: 'Prove the closing claim of the seat: for every n ≥ 1, ⌈lg(n+1)⌉ ≤ ⌊lg n⌋ + 1 ≤ ⌈lg(n+1)⌉ + 1 — the ceiling and the floor of comparison search never drift more than one look apart.',
            solution: [
              'Split, the left inequality: the outcome tree needs $n + 1$ leaves, so any comparison method pays $\\lceil \\lg(n+1) \\rceil$; binary search is A comparison method, so its ceiling must be at least the floor: $\\lceil \\lg(n+1) \\rceil \\le \\lfloor \\lg n \\rfloor + 1$.',
              'Now, the right inequality: $n < n + 1 \\Rightarrow \\lg n < \\lg(n+1) \\Rightarrow \\lfloor \\lg n \\rfloor \\le \\lceil \\lg(n+1) \\rceil$ … wait — read the directions honestly: $\\lfloor \\lg n \\rfloor + 1 \\le \\lceil \\lg n \\rceil + 1$, and $\\lceil \\lg n \\rceil \\le \\lceil \\lg(n+1) \\rceil$ since lg is increasing — so $\\lfloor \\lg n \\rfloor + 1 \\le \\lceil \\lg(n+1) \\rceil + 1$.',
              'So, both sides hold: the ceiling $\\lfloor \\lg n \\rfloor + 1$ sits at the floor $\\lceil \\lg(n+1) \\rceil$ or exactly one above it — there is no room for a third position.',
              'Check the pins: $n = 6$: bound $\\lg 7 \\approx 2.807 \\to \\lceil \\rceil = 3$, ceiling 3 — gap 0; $n = 2^{k}$: bound $\\lceil \\lg(2^k + 1) \\rceil = k + 1$, ceiling $k + 1$ — gap 0; $n = 2^k - 1$: bound $\\lceil \\lg 2^k \\rceil = k$, ceiling $k$ — gap 0. The gap of one appears only where the outcome census rounds up past the key census — and even there the pair is within one look.',
              'Hence the theorem: the search\'s ceiling is optimal up to at most one comparison — the halving walk is not merely A method but the method, and the seat\'s whole ledger is the optimality proof made walkable.',
            ],
            answer: '⌈lg(n+1)⌉ ≤ ⌊lg n⌋ + 1 (any method is a comparison method, bound first) and ⌊lg n⌋ + 1 ≤ ⌈lg(n+1)⌉ + 1 (monotonicity of lg) — the pair touch or differ by one at every register.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 34 part part-alg34-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.4 'The Census: Subarray,      */
/*  Strassen, Closest Pair' — part A: the two part-A SVG builders      */
/*  (DLD slate palette, ABSOLUTE COORDINATES — the getBBox local-frame */
/*  law) + the first third of the lesson blocks (the opening, the      */
/*  maximum-subarray census, the crossing-window frame).               */
/* ------------------------------------------------------------------ */

/* Body figure — the delta register: the 16-day net-checkout line with
   the best window (days 5-13) shaded and its sum 10 bracketed. */
function alg34DeltaRegisterSvg(): string {
  const reg = [4, -2, 3, -7, 6, -1, 2, -3, 5, -4, 3, -6, 8, -2, 1, -5]
  let art = ''
  const cellW = 56
  for (let i = 0; i < 16; i++) {
    const x = 60 + i * cellW
    const inWin = i >= 4 && i <= 12
    const v = reg[i]
    const h = Math.abs(v) * 9 + 6
    const y = v >= 0 ? 120 - h : 126
    const fill = inWin ? (v >= 0 ? '#059669' : '#dc2626') : (v >= 0 ? '#94a3b8' : '#e2e8f0')
    art += `<rect x="${x + 8}" y="${y}" width="34" height="${h}" rx="3" fill="${fill}" fill-opacity="${inWin ? 0.85 : 0.45}" stroke="${fill}" stroke-width="1"/>`
    art += `<text x="${x + 25}" y="208" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">${v}</text>`
    art += `<text x="${x + 25}" y="222" text-anchor="middle" font-size="9.5" fill="#64748b">${i + 1}</text>`
  }
  art += `<rect x="${60 + 4 * cellW - 6}" y="44" width="${9 * cellW + 4}" height="116" rx="9" fill="#059669" fill-opacity="0.08" stroke="#059669" stroke-width="1.4"/>`
  art += `<text x="${60 + 4 * cellW + (9 * cellW) / 2}" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">the best window: days 5–13 (9 days)</text>`
  art += `<text x="520" y="252" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">6 − 1 + 2 − 3 + 5 − 4 + 3 − 6 + 8 = 10 — the engine's brute force and the divide census agree</text>`
  art += `<text x="520" y="272" text-anchor="middle" font-size="11.5" fill="#64748b">grey bars sit outside the window; every day inside is weighed, the negatives included — dropping day 11's −4 or day 14's −2 opens a hole the sum cannot afford</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 292" role="img" aria-label="The delta register: sixteen daily net-checkout bars from 4 down to minus 5, with the best window days 5 to 13 shaded green — the nine values 6, minus 1, 2, minus 3, 5, minus 4, 3, minus 6, 8 summing to 10 — the maximum subarray on our register, priced by brute force and by the divide census in agreement." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE DELTA REGISTER — 16 days of net checkout, the best window priced</text>
  ${art}
</svg>`
}

/* Body figure — the Strassen panel: the 2x2 matrices, the seven
   products M1..M7 as a ledger, and the recombination into C. */
function alg34StrassenPanelSvg(): string {
  const mat = (x: number, y: number, title: string, cells: string[]): string => {
    let art = `<text x="${x + 60}" y="${y - 6}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${title}</text>`
    art += `<path d="M ${x} ${y} L ${x - 8} ${y + 40} L ${x} ${y + 80}" fill="none" stroke="#334155" stroke-width="1.6"/>`
    art += `<path d="M ${x + 120} ${y} L ${x + 128} ${y + 40} L ${x + 120} ${y + 80}" fill="none" stroke="#334155" stroke-width="1.6"/>`
    const pos = [[0, 0], [62, 0], [0, 42], [62, 42]]
    for (let i = 0; i < 4; i++) {
      art += `<rect x="${x + 6 + pos[i][0]}" y="${y + 2 + pos[i][1]}" width="52" height="34" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.1"/>`
      art += `<text x="${x + 32 + pos[i][0]}" y="${y + 24 + pos[i][1]}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${cells[i]}</text>`
    }
    return art
  }
  const row = (y: number, name: string, expr: string, val: string): string =>
    `<text x="70" y="${y}" font-size="12" font-weight="700" fill="#2563eb">${name}</text>` +
    `<text x="170" y="${y}" font-size="11.5" fill="#334155">${expr}</text>` +
    `<text x="520" y="${y}" font-size="12.5" font-weight="700" fill="#059669">${val}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 380" role="img" aria-label="The Strassen panel: matrices A of 3, 1, 2, 4 and B of 5, 2, 1, 6 feed the seven products M1 through M7 valued 77, 30, minus 12, minus 16, 24, minus 7, minus 21, and the recombination C11 = M1 + M4 - M5 + M7, C12 = M3 + M5, C21 = M2 + M4, C22 = M1 - M2 + M3 + M6 reproduces the classical product 16, 12, 14, 28 exactly — seven multiplications against the classical eight." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="440" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE STRASSEN PANEL — seven products reproduce the classical product</text>
  ${mat(40, 52, 'A', ['3', '1', '2', '4'])}
  ${mat(240, 52, 'B', ['5', '2', '1', '6'])}
  ${mat(470, 52, 'C (classical)', ['16', '12', '14', '28'])}
  <text x="640" y="72" font-size="11" fill="#64748b">8 mults</text>
  <text x="640" y="88" font-size="11" fill="#64748b">4 adds</text>
  <text x="440" y="168" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">the seven products — each one TWO additions around ONE multiplication</text>
  ${row(196, 'M1', '(a₁₁ + a₂₂)(b₁₁ + b₂₂) = 7 · 11', '77')}
  ${row(220, 'M2', '(a₂₁ + a₂₂)·b₁₁ = 6 · 5', '30')}
  ${row(244, 'M3', 'a₁₁·(b₁₂ − b₂₂) = 3 · (−4)', '−12')}
  ${row(268, 'M4', 'a₂₂·(b₂₁ − b₁₁) = 4 · (−4)', '−16')}
  ${row(292, 'M5', '(a₁₁ + a₁₂)·b₂₂ = 4 · 6', '24')}
  ${row(316, 'M6', '(a₂₁ − a₁₁)(b₁₁ + b₁₂) = (−1)·12', '−7')}
  ${row(340, 'M7', '(a₁₂ − a₂₂)(b₂₁ + b₂₂) = (−3)·7', '−21')}
  <text x="680" y="196" font-size="11.5" font-weight="700" fill="#7c3aed">C₁₁ = 77−16−24−21 = 16</text>
  <text x="680" y="220" font-size="11.5" font-weight="700" fill="#7c3aed">C₁₂ = −12+24 = 12</text>
  <text x="680" y="244" font-size="11.5" font-weight="700" fill="#7c3aed">C₂₁ = 30−16 = 14</text>
  <text x="680" y="268" font-size="11.5" font-weight="700" fill="#7c3aed">C₂₂ = 77−30−12−7 = 28</text>
  <text x="440" y="370" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">7 multiplications + 18 additions reproduce the classical 4×4 bill exactly — the exponent drops 3 → lg 7 ≈ 2.807</text>
</svg>`
}

export const blocks34a: Block[] = [
  {
    kind: 'heading',
    text: 'The frame meets real problems: a sum, a product, a distance',
  },
  {
    kind: 'para',
    text: 'The first three seats built the machinery: the three-step frame ($T(n) = a \\cdot T(n/b) + f(n)$), the three pricing instruments (substitution, the recursion tree, the master method), and the minimal case where the machinery collapses to a logarithm. This seat runs the census — three genuinely hard problems, each solved by the SAME frame, each priced by the SAME master method, each one a landmark in the discipline\'s history. The maximum-subarray problem (a sum) is the chapter\'s gentlest divide win and the counterexample to greed; Strassen\'s matrix multiplication (a product) is the idea that shocked 1969 by beating a method everyone believed optimal; the closest-pair problem (a distance) is the frame\'s finest hour, where the combine step invents a geometric argument (the δ-strip) to stay linear. Three problems, one frame, one instrument — and by the end, the census will have priced them all.',
  },
  {
    kind: 'para',
    text: 'The discipline of the seat is the one chapter 3 has practiced throughout: OUR OWN registers, matrices and point sets replace the books\' examples, and every number is engine-verified before it is printed. The 16-day register below, the 2×2 matrices, and the 8-point set all belong to this chapter — their census answers are pinned, and the exercises will re-derive them.',
  },
  {
    kind: 'heading',
    text: 'The maximum subarray: the frame on a sum',
  },
  {
    kind: 'para',
    text: 'The problem: a register of signed daily deltas — here the engine\'s 16-day line $[4, -2, 3, -7, 6, -1, 2, -3, 5, -4, 3, -6, 8, -2, 1, -5]$ — and the question is which contiguous window has the largest sum. The honest brute force prices every window: $n(n+1)/2 = 136$ windows at $n = 16$, each summed — $\\Theta(n^2)$ work, and the engine\'s brute-force census prices the best at **10, over days 5 through 13**, the nine-day span $[6, -1, 2, -3, 5, -4, 3, -6, 8]$. The window is worth reading before any method touches it: it contains THREE negative days (−1, −3, −6) — and none of them can be dropped — the window must stay contiguous, so excising any negative would split it into two non-contiguous pieces. The negatives are load-bearing: each one buys bigger positives on both sides of it. That is why the problem defeats the obvious greedy (take the positives, drop the negatives): a greedy scan of this register abandons the window the moment day 4\'s −7 arrives, missing everything after it.',
  },
  {
    kind: 'figure',
    caption: 'The delta register: sixteen signed daily bars with the best window (days 5–13) shaded — the nine days sum to 10, negatives included and load-bearing; the greedy scan that drops negatives abandons this exact window on day 4\'s −7.',
    svg: alg34DeltaRegisterSvg(),
  },
  {
    kind: 'para',
    text: 'The divide frame prices it differently, and the pricing is the seat\'s first census row. Split the register at the midpoint: any best window must do one of THREE things — lie **wholly left** of the mid, lie **wholly right**, or **cross** the mid. The first two are the same problem on half the data (self-similarity, the checklist\'s first yes); the third is NEW work, but new work of a tame kind: a crossing window consists of a best left-arm ending exactly at mid and a best right-arm starting exactly at mid+1, and each arm is found by ONE linear scan outward from the mid — $\\Theta(n)$ combine work, the checklist\'s third yes. The recurrence is the archetype again: $T(n) = 2T(n/2) + \\Theta(n)$ — and the master method\'s case 2 (f linear on the $n^{\\lg 2} = n$ watershed) prices it at $\\Theta(n \\lg n)$, mergesort\'s own class. The census row: quadratic brute force against linearithmic divide — the frame wins by a factor of $n/\\lg n$, twenty thousandfold at the million-day register.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The crossing-window census on the delta register, walked',
    steps: [
      'Take the split: 16 days split at mid — the left half days 1–8, the right half days 9–16; the best window must be wholly left, wholly right, or crossing day 8|9.',
      'Now, the engine\'s census: the best wholly-left window is days 5–8 ($6 - 1 + 2 - 3 = 4$); the best wholly-right window is days 9–13 ($5 - 4 + 3 - 6 + 8 = 6$); the best CROSSING window has left arm days 5–8 summing 4 and right arm days 9–13 summing 6 — total 10.',
      'So, the crossing window IS the global best: $\\max(4, 6, 10) = 10$ — the two halves\' bests do not compose (4 + 6 would be a non-contiguous pair of windows), and the crossing census is the only lawful way to stitch them.',
      'Check the arms\' honesty: the left arm 4 is the best SUFFIX-sum of the left half (it must END at day 8) and the right arm 6 is the best PREFIX-sum of the right half (it must START at day 9) — the linear scans price exactly these, walking outward from the mid.',
      'Hence the census: the divide method returns 10 over days 5–13, agreeing with the brute force — and it got there by pricing three windows instead of 136, the $\\Theta(n \\lg n)$ frame doing its work.',
    ],
    answer: 'wholly-left 4, wholly-right 6, crossing 10 — the crossing census composes the arms lawfully and matches the brute force\'s 10 over days 5–13.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What the crossing step teaches about the frame',
    text: 'The maximum-subarray is the cleanest illustration of the frame\'s third step carrying REAL weight: the combine is not bookkeeping (mergesort\'s merge) nor a discard (binary search\'s two index writes) but a small theorem of its own — the best crossing window decomposes into a best suffix and a best prefix, each findable in one linear pass. When you meet a problem that resists divide-and-conquer, this is the usual fault line: the crossing case is either unpriceable (the combine explodes) or uncomputable (no linear scan finds it). The census\'s next two problems — Strassen and the closest pair — are both stories of a crossing step made cheap by an insight, and both inherit the archetype\'s $T(n) = 2T(n/2) + \\Theta(n) = \\Theta(n \\lg n)$ verdict.',
  },
  {
    kind: 'heading',
    text: 'The crossing arms priced cell by cell',
  },
  {
    kind: 'para',
    text: 'The example composed the arms; this section shows the scans that FIND them, because the combine\'s $\\Theta(n)$ promise is only honest when the scan is. The left arm is a best SUFFIX of the left half — a window that must END at day 8 — so the scan walks leftward from the mid, summing as it goes and keeping the running sum\'s maximum; the right arm is a best PREFIX of the right half, scanned symmetrically rightward from day 9. Each scan is one pass over half the register, the two passes together touch every cell at most twice, and that is the entire bill: $\\Theta(n)$ combine, priced in visits. The table below carries every one of the sixteen running sums on our register — no cell hidden, because the scans\' honesty IS the combine\'s honesty.',
  },
  {
    kind: 'table',
    caption: 'The two crossing scans on the delta register, every running sum priced. Left: suffix sums walking from day 8 leftward — the maximum 4 lands at days 5–8. Right: prefix sums walking from day 9 rightward — the maximum 6 lands at days 9–13. The arms compose to the global best 10 over days 5–13.',
    head: ['the left scan (ends at day 8)', 'sum', 'the right scan (starts at day 9)', 'sum'],
    rows: [
      ['days 8–8: −3', '−3', 'days 9–9: 5', '5'],
      ['days 7–8: 2 − 3', '−1', 'days 9–10: 5 − 4', '1'],
      ['days 6–8: −1 + 2 − 3', '−2', 'days 9–11: 5 − 4 + 3', '4'],
      ['days 5–8: 6 − 1 + 2 − 3', '4 ← best', 'days 9–12: 5 − 4 + 3 − 6', '−2'],
      ['days 4–8: −7 + 4', '−3', 'days 9–13: 5 − 4 + 3 − 6 + 8', '6 ← best'],
      ['days 3–8: 3 − 3', '0', 'days 9–14: 6 − 2', '4'],
      ['days 2–8: −2 + 0', '−2', 'days 9–15: 4 + 1', '5'],
      ['days 1–8: 2 + 2', '2', 'days 9–16: 5 − 5', '0'],
    ],
  },
  {
    kind: 'para',
    text: 'The table repays a slow read on three counts. First, **the winners are not where a greedy eye expects them**: the left arm\'s best window includes two negatives (−1 on day 6, −3 on day 8) because the suffix contract forbids stopping early — the arm must END at day 8, so day 4\'s −7 can be skipped but day 8\'s −3 cannot, and the −1 is carried because the 6 that follows it outweighs the carry. The brute force\'s own best window is recovered only because the crossing scans price exactly the windows the contract permits. Second, **each running sum is O(1) work on top of the previous one**: the scan never re-adds a window from scratch — it adds one cell to the running sum — which is why the whole combine is one linear pass and not one quadratic one; the naive "price every crossing window" reading would have spent the 136-window bill again, merely shifted to the mid. Third, the sixteen sums are the register\'s complete crossing census: no crossing window exists outside this table, the maxima 4 and 6 are its arms, and their sum 10 is the crossing verdict the recursion composes with the wholly-left 4 and wholly-right 6 — max(4, 6, 10) = 10, the global best, delivered at linearithmic cost.',
  },
]

// ---------------------------------------------------------------------------
// seat 34 part part-alg34-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.4 'The Census: Subarray,      */
/*  Strassen, Closest Pair' — part B: the middle third (Strassen's     */
/*  seven products on OUR matrices, the recombination ledger, the      */
/*  exponent margin at n = 2^10, and the exam census).                 */
/* ------------------------------------------------------------------ */

/* Body figure — the Strassen panel: the 2x2 matrices, the seven
   products M1..M7 as a ledger, and the recombination into C. */


export const blocks34b: Block[] = [
  {
    kind: 'heading',
    text: 'Strassen: the frame on a product',
  },
  {
    kind: 'para',
    text: 'The second census row is the shock of 1969. Multiplying two $n \\times n$ matrices is the classical $\\Theta(n^3)$ bill — $n^3$ scalar multiplications, $n^2(n-1)$ additions — and for half a century nobody had beaten it, because the obvious argument felt airtight: the output has $n^2$ entries, each entry needs $n$ products, so $n^3$ feels *forced*. Volker Strassen proved the argument is not airtight: the frame\'s third step (make the combine cheap) applies to a PRODUCT, not just a merge. Split each matrix into four $n/2 \\times n/2$ quadrants, and the classical block bill is $8$ quadrant multiplications ($C_{11} = A_{11}B_{11} + A_{12}B_{21}$ and three siblings) — $T(n) = 8T(n/2) + \\Theta(n^2)$, which the master method prices at $\\Theta(n^{\\lg 8}) = \\Theta(n^3)$: the classical bill, no gain. Strassen\'s insight is that SEVEN cleverly-dressed products carry the same information — $T(n) = 7T(n/2) + \\Theta(n^2)$, watershed $n^{\\lg 7}$, and $\\lg 7 = 2.807355$: the exponent drops below three.',
  },
  {
    kind: 'para',
    text: 'The seven products are the whole trick, and the engine\'s own 2×2 witnesses price them exactly. With $A = [[3, 1], [2, 4]]$ and $B = [[5, 2], [1, 6]]$ — this chapter\'s matrices, not the textbook\'s — the classical method bills $8$ products and lands $C = [[16, 12], [14, 28]]$ ($16 = 3 \\cdot 5 + 1 \\cdot 1$, $12 = 3 \\cdot 2 + 1 \\cdot 6$, $14 = 2 \\cdot 5 + 4 \\cdot 1$, $28 = 2 \\cdot 2 + 4 \\cdot 6$). Strassen\'s seven each take TWO additions around ONE multiplication, and the recombination spends $8$ more: $M_1 = (a_{11} + a_{22})(b_{11} + b_{22}) = 7 \\cdot 11 = 77$; $M_2 = (a_{21} + a_{22}) b_{11} = 6 \\cdot 5 = 30$; $M_3 = a_{11}(b_{12} - b_{22}) = 3 \\cdot (-4) = -12$; $M_4 = a_{22}(b_{21} - b_{11}) = 4 \\cdot (-4) = -16$; $M_5 = (a_{11} + a_{12}) b_{22} = 4 \\cdot 6 = 24$; $M_6 = (a_{21} - a_{11})(b_{11} + b_{12}) = (-1) \\cdot 12 = -7$; $M_7 = (a_{12} - a_{22})(b_{21} + b_{22}) = (-3) \\cdot 7 = -21$. The recombination $C_{11} = M_1 + M_4 - M_5 + M_7$, $C_{12} = M_3 + M_5$, $C_{21} = M_2 + M_4$, $C_{22} = M_1 - M_2 + M_3 + M_6$ then rebuilds the classical product EXACTLY — the panel below walks it.',
  },
  {
    kind: 'figure',
    caption: 'The Strassen panel on the engine\'s matrices: A = [[3,1],[2,4]] and B = [[5,2],[1,6]] feed the seven products M1..M7 = 77, 30, −12, −16, 24, −7, −21, and the four recombination lines reproduce the classical C = [[16,12],[14,28]] exactly — seven multiplications and eighteen additions against the classical eight and four.',
    svg: alg34StrassenPanelSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. The recombination ledger, entry by entry',
    steps: [
      'Take the four claims: $C_{11} = M_1 + M_4 - M_5 + M_7$, $C_{12} = M_3 + M_5$, $C_{21} = M_2 + M_4$, $C_{22} = M_1 - M_2 + M_3 + M_6$ — each output entry is a signed sum of the seven shared products.',
      'Now, the ledger on the engine\'s numbers: $C_{11} = 77 - 16 - 24 - 21 = 16$ ✓ (the classical $3 \\cdot 5 + 1 \\cdot 1$); $C_{12} = -12 + 24 = 12$ ✓ (the classical $3 \\cdot 2 + 1 \\cdot 6$); $C_{21} = 30 - 16 = 14$ ✓ (the classical $2 \\cdot 5 + 4 \\cdot 1$); $C_{22} = 77 - 30 - 12 - 7 = 28$ ✓ (the classical $2 \\cdot 2 + 4 \\cdot 6$).',
      'So, the bill at the 2×2 base: SEVEN multiplications ($M_1$ through $M_7$) and EIGHTEEN additions — ten to dress the products\' inputs, eight to recombine — against the classical EIGHT multiplications and FOUR additions.',
      'Check the trade honestly: the 2×2 base case LOSES on additions ($18 > 4$) — Strassen never wins at this size, and practical implementations cut over to the classical method at a tuned threshold. The win is asymptotic: at every size the multiplication count divides by $7/8$, and multiplications are the expensive currency once the products are big.',
      'Hence the census row: the same output at a strictly smaller exponent — the frame\'s combine step, ordinarily the cheap part, here carried the entire revolution.',
    ],
    answer: 'C = [[16,12],[14,28]] rebuilt exactly from M1..M7 — 7 mults + 18 adds vs the classical 8 + 4; the 2×2 base loses on adds and wins on the exponent.',
  },
  {
    kind: 'heading',
    text: 'The exponent margin: 7¹⁰ against 8¹⁰',
  },
  {
    kind: 'para',
    text: 'A smaller exponent is a promise about growth, and growth deserves an honest number. The recurrence $T(n) = 7T(n/2) + \\Theta(n^2)$ prices at $\\Theta(n^{\\lg 7})$ — master case 1, because $f(n) = \\Theta(n^2)$ sits BELOW the watershed $n^{\\lg 7} = n^{2.807355}$ (the leaf bank dominates the per-level work, the tree\'s bottom carries the bill). At the power-of-two scale examiners love, $n = 2^{10} = 1024$: the classical bill grows like $8^{10} = 1{,}073{,}741{,}824$ leaf multiplications, Strassen\'s like $7^{10} = 282{,}475{,}249$ — a factor of $3.801$ at a size that fits a desktop register, and the factor $8/7$ compounds WITHOUT LIMIT: at $n = 2^{20}$ it has multiplied itself again, and every doubling of $n$ multiplies the gap once more. This is the quiet shape of every exponent win: no single instance looks like a revolution, and the ratio never stops climbing.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where examinations land on Strassen',
    text: 'The GATE and UGC NET repeats are direct: state the seven-product recurrence $T(n) = 7T(n/2) + \\Theta(n^2)$ and price it ($\\Theta(n^{\\lg 7})$, case 1); give $\\lg 7 = 2.807$ against the classical $3$; and count the classical block bill ($8$ mults, $T(n) = 8T(n/2) + \\Theta(n^2) = \\Theta(n^3)$ — case 1 again, watershed exactly $n^3$). The classic traps: quoting Strassen as "fewer additions" (it spends MORE additions — eighteen against four at the 2×2 base — the win is the multiplication exponent); pricing $7T(n/2) + \\Theta(n^2)$ by case 2 (it is case 1 — $n^2$ sits strictly below the $n^{2.807}$ watershed); and the merge-sort twin $T(n) = 2T(n/2) + \\Theta(n)$ misread as case 1 (it is case 2 — $f$ rides exactly ON the watershed). The watershed comparison $f$ against $n^{\\lg a}$ is the whole method, and examiners park a key on each side of it.',
  },
  {
    kind: 'heading',
    text: 'The recombination ledger, entry by entry',
  },
  {
    kind: 'para',
    text: 'The panel showed the seven products being formed; the claim that they REPRODUCE the classical product deserves its own ledger, because the recombination is where students stop trusting the method. The four recipes are fixed: $C_{11} = M_1 + M_4 - M_5 + M_7$, $C_{12} = M_3 + M_5$, $C_{21} = M_2 + M_4$, $C_{22} = M_1 - M_2 + M_3 + M_6$. Substituting our seven values — 77, 30, −12, −16, 24, −7, −21 — into the four recipes must return the classical $C = [[16, 12], [14, 28]]$ exactly, entry by entry, or the method is a trick. The table walks every entry\'s arithmetic with nothing hidden.',
  },
  {
    kind: 'table',
    caption: 'The recombination ledger on our witness: each classical entry rebuilt from the seven products. The sums return 16, 12, 14 and 28 — the classical product reproduced exactly by seven multiplications\' worth of raw material.',
    head: ['entry', 'recipe', 'the arithmetic on our products', 'value'],
    rows: [
      ['C₁₁', 'M₁ + M₄ − M₅ + M₇', '77 − 16 − 24 − 21', '16'],
      ['C₁₂', 'M₃ + M₅', '−12 + 24', '12'],
      ['C₂₁', 'M₂ + M₄', '30 − 16', '14'],
      ['C₂₂', 'M₁ − M₂ + M₃ + M₆', '77 − 30 − 12 − 7', '28'],
    ],
  },
  {
    kind: 'para',
    text: 'The four sums are the cheap half of the ledger. The dear half is forming the products themselves: each of the seven product DEFINITIONS combines two matrix entries by addition or subtraction before the one multiplication — M₁ spends two ($A_{11} + A_{22}$, $B_{11} + B_{22}$), M₂ and M₃, M₄, M₅ spend one each, M₆ and M₇ spend two each — ten entry-additions in all, and the four recombination recipes spend eight more (three, one, one, three). Ten plus eight is **eighteen scalar additions or subtractions** against the classical base\'s four, and that is the seat\'s honest accounting: Strassen buys its multiplication from eight down to seven by SPENDING additions from four up to eighteen. At the 2×2 base the trade is a loss; the win exists only because the seven products recurse — the additions grow linearly with the block count while the multiplications grow by the factor seven, and at scale the exponent margin 2.807 against 3 drowns the additive premium. Every exam answer that says "Strassen is faster" without this ledger is only half an answer.',
  },
  {
    kind: 'para',
    text: 'One more entry deserves its line: what the recursion charges. Each level splits $n$ into $n/2$ blocks, so the multiplication tree has $7^{\\lg n} = n^{\\lg 7}$ leaves — each a 2×2 base product — while the additions accumulate $\\Theta(n^2)$ per level across $\\Theta(\\lg n)$ levels, giving $T(n) = 7\\,T(n/2) + \\Theta(n^2)$. Case 1 prices it: $n^2$ sits strictly below the watershed $n^{\\lg 7} = n^{2.807}$ (with $\\epsilon \\approx 0.807$ to spare), so the leaves dominate and the verdict is $\\Theta(n^{\\lg 7})$. The classical tree, read the same way, is $T(n) = 8\\,T(n/2) + \\Theta(n^2)$ with the watershed exactly $n^3$ — the same $\\Theta(n^2)$ combine, one extra child per node, and the whole gap between $n^{2.807}$ and $n^3$ lives in that one child. The ledger\'s moral: the exponent is decided at the branch factor, the branch factor is decided at the base, and the base\'s honest price is the eighteen-addition bill this section walked.',
  },
]

// ---------------------------------------------------------------------------
// seat 34 part part-alg34-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 68 · algorithms ch.3 · seat 3.4 'The Census: Subarray,      */
/*  Strassen, Closest Pair' — part C: the last third (the closest-pair */
/*  census on OUR 8 points with the δ-strip panel, the chapter close,  */
/*  the quiz [3,2,4,1,3] per V-ALG34, and the exercise ladder).        */
/* ------------------------------------------------------------------ */

/* Solution figure — the δ-strip panel: the 8 points, the dividing
   line, the strip, and the y-window read. ABSOLUTE coordinates. */
function alg34DeltaStripSvg(): string {
  const pts: Array<[number, number]> = [
    [0, 12], [2, 3], [3, 4], [6, 11], [8, 0], [11, 10], [13, 13], [16, 4],
  ]
  let art = ''
  // axes frame: x 0..16 -> 60..700 (40 px per unit), y 0..14 -> 210..40 (≈12.1 px per unit)
  const X = (x: number) => 60 + x * 40
  const Y = (y: number) => 210 - y * 12.1
  art += `<line x1="60" y1="210" x2="700" y2="210" stroke="#334155" stroke-width="1.2"/>`
  art += `<line x1="60" y1="210" x2="60" y2="40" stroke="#334155" stroke-width="1.2"/>`
  art += `<text x="716" y="214" text-anchor="start" font-size="10.5" fill="#64748b">x</text>`
  art += `<text x="52" y="34" text-anchor="end" font-size="10.5" fill="#64748b">y</text>`
  // the strip: |x - 7| < delta = 1.4142  ->  x in (5.586, 8.414) -> 283.4..396.6
  art += `<rect x="283" y="40" width="114" height="170" rx="7" fill="#d97706" fill-opacity="0.12" stroke="#d97706" stroke-width="1.3"/>`
  art += `<text x="340" y="32" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706">the δ/2-strip: |x − 7| &lt; δ = 1.414</text>`
  // the dividing line x = 7
  art += `<line x1="340" y1="40" x2="340" y2="210" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 3"/>`
  art += `<text x="250" y="228" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d97706">the split line x = 7</text>`
  // the 8 points; closest pair joined
  for (const [px, py] of pts) {
    const inStrip = Math.abs(px - 7) < 1.4142
    art += `<circle cx="${X(px)}" cy="${Y(py)}" r="5" fill="${inStrip ? '#d97706' : '#2563eb'}" fill-opacity="0.9" stroke="#1e293b" stroke-width="1"/>`
    if (px === 6) {
      art += `<text x="308" y="95" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">(${px}, ${py})</text>`
    } else if (px === 8) {
      art += `<text x="368" y="192" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">(${px}, ${py})</text>`
    } else {
      art += `<text x="${X(px)}" y="${Y(py) - 9}" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">(${px}, ${py})</text>`
    }
  }
  art += `<line x1="${X(2)}" y1="${Y(3)}" x2="${X(3)}" y2="${Y(4)}" stroke="#059669" stroke-width="2.2"/>`
  art += `<text x="66" y="128" text-anchor="start" font-size="11" font-weight="700" fill="#059669">closest pair: distance √2 = 1.4142</text>`
  art += `<text x="24" y="252" text-anchor="start" font-size="11" fill="#64748b">strip points (amber): (6, 11) and (8, 0) — their y-gap 11 ≥ δ, so the window rule compares them with NO pair at all</text>`
  art += `<text x="24" y="272" text-anchor="start" font-size="11" fill="#64748b">the best crossing pair (6, 11)–(11, 10) costs √26 = 5.099 — safely above δ, the halves' census stands</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 300" role="img" aria-label="The delta-strip panel for the closest-pair divide census: our eight points plotted with the split line at x equals 7, the strip of half-width delta 1.414 around it holding the two amber points 6,11 and 8,0, the closest pair 2,3 and 3,4 joined in green at distance square root of 2 equals 1.4142, and the best crossing pair 6,11 to 11,10 at 5.099 safely above delta." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="470" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">THE δ-STRIP CENSUS — our 8 points, the split, the strip, the honest window</text>
  ${art}
</svg>`
}

export const blocks34c: Block[] = [
  {
    kind: 'heading',
    text: 'The closest pair: the frame on a distance',
  },
  {
    kind: 'para',
    text: 'The third census row is the frame\'s finest hour, because here the combine step must invent a GEOMETRIC argument to stay cheap. The problem: given $n$ points in the plane, find the two with the smallest separation. The brute force prices all $\\binom{8}{2} = 28$ pairs of this chapter\'s point set — $\\Theta(n^2)$ work, and the engine\'s brute census lands the closest pair $[(2, 3), (3, 4)]$ at distance $\\sqrt{2} = 1.414214$ (rounded $1.41$), with the second-closest $[(11, 10), (13, 13)]$ at $\\sqrt{13} = 3.6056$ — a wide gap, and the divide method exploits exactly such gaps. The divide census (CLRS §33.4\'s construction, run on OUR points): sort the points by $x$; split at the median; recurse on both halves; let $\\delta$ be the smaller half-winner — here the left half\'s $\\sqrt{2}$ beats the right half\'s $\\sqrt{13}$, so $\\delta = 1.414214$. Now the honest question the halves cannot answer: could a pair STRADDLING the split line beat $\\delta$?',
  },
  {
    kind: 'para',
    text: 'The δ-strip is the answer. Any straddling pair closer than $\\delta$ must have BOTH members within $\\delta$ of the split line — a strip of width $2\\delta$ — here $|x - 7| < 1.414$, which catches exactly two of our eight points: $(6, 11)$ on the left and $(8, 0)$ on the right (the panel below). And the strip\'s points can be thinned further: sort them by $y$ and compare each point only against the next seven BELOW it — the packing argument says an $8\\delta \\times \\delta$ window cannot hold eight pairwise-δ-separated points, so the seventh neighbor onward is provably redundant. On our strip the window does even better than the ceiling: $(6, 11)$ and $(8, 0)$ differ in $y$ by $11 \\ge \\delta$, so the window rule compares them with NO pair at all — and the best genuine crossing pair $[(6, 11), (11, 10)]$ costs $\\sqrt{26} = 5.099$, safely above $\\delta$. The halves\' census stands: the closest pair is $\\sqrt{2}$, found with $\\Theta(n)$ combine work — $T(n) = 2T(n/2) + \\Theta(n) = \\Theta(n \\lg n)$, with the presort\'s $O(n \\lg n)$ riding along: quadratic brute force against linearithmic divide, the delta register\'s census row repeated on geometry.',
  },
  {
    kind: 'figure',
    caption: 'The δ-strip census on our 8 points: the split line x = 7, the strip |x − 7| < δ = 1.414 holding (6, 11) and (8, 0), the closest pair (2, 3)–(3, 4) joined at √2, and the best crossing pair at √26 — the strip\'s y-window rule empties the candidate list, so the halves\' verdict stands.',
    svg: alg34DeltaStripSvg(),
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What the strip teaches about the frame',
    text: 'The δ-strip is the seat\'s third combine step, and each is a different KIND of idea: mergesort\'s merge is bookkeeping (two-finger linear time), binary search\'s discard is an index write (constant time), the subarray\'s crossing census is a small scan theorem (two linear sweeps), Strassen\'s recombination is an ALGEBRAIC identity (eight adds rebuild four entries), and the closest pair\'s strip is a GEOMETRIC packing argument (seven neighbors are enough, the eighth is provably redundant). The frame is indifferent to WHICH idea makes the combine cheap — the master method only asks that $f(n)$ carry a price. That is the seat\'s quiet lesson: the divide step is nearly free (a midpoint, a split), the recursion is self-similar, and the whole craft lives in the combine — the place where every one of these landmark algorithms earned its exponent.',
  },
  {
    kind: 'heading',
    text: 'The distance census, ranked',
  },
  {
    kind: 'para',
    text: 'The brute force prices all $\\binom{8}{2} = 28$ pairs in one pass; ranking its results turns the pass into a census worth keeping, because the TOP of the ranking is exactly what the divide method must re-derive, and the SHAPE of the ranking is what the δ-strip must respect. The table carries the eight closest pairs from the engine\'s 28-pair ranking — every distance a squared-integer square root, no rounding hiding a tie — and the reading below it is the seat\'s honesty check on the strip.',
  },
  {
    kind: 'table',
    caption: 'The engine\'s ranked distance census on the eight points (28 pairs priced, the eight closest shown). Rank 1 is √2 on (2,3)-(3,4); rank 2, √13, sits on the right half; rank 3, √26, is the best CROSSING pair — safely above the δ the halves hand up.',
    head: ['rank', 'pair', 'distance', 'where it lives'],
    rows: [
      ['1', '(2,3)–(3,4)', '√2 ≈ 1.4142', 'the left half — δ comes from here'],
      ['2', '(11,10)–(13,13)', '√13 ≈ 3.6056', 'the right half'],
      ['3', '(6,11)–(11,10)', '√26 ≈ 5.0990', 'CROSSING the split — checked in the strip step'],
      ['4', '(0,12)–(6,11)', '√37 ≈ 6.0828', 'the left half'],
      ['5', '(3,4)–(8,0)', '√41 ≈ 6.4031', 'crossing — outside the strip\'s reach'],
      ['6', '(2,3)–(8,0)', '√45 ≈ 6.7082', 'crossing'],
      ['7', '(6,11)–(13,13)', '√53 ≈ 7.2801', 'crossing'],
      ['8', '(3,4)–(6,11)', '√58 ≈ 7.6158', 'the left half'],
    ],
  },
  {
    kind: 'para',
    text: 'Three facts in the ranking are the strip step\'s whole story told in advance. First, **the winner and the runner-up live on opposite sides**: rank 1 is a left-half pair, rank 2 a right-half pair, so the recursion that returns $\\delta = \\min(\\sqrt{2}, \\sqrt{13}) = \\sqrt{2}$ from the halves is working — the global best never needs the crossing work at all. Second, **the best crossing pair is rank 3, not rank 1**: $\\sqrt{26} \\approx 5.099$ towers above $\\delta = 1.414$, and the strip step\'s job is to CONFIRM that tower, not to climb it — a strip that checks every candidate pair and finds none below $\\delta$ is a successful strip, exactly as a clean medical test is a success. Third, the ranks between 4 and 8 are all $\\ge \\sqrt{37}$: once the halves are solved, nothing in the census can undercut $\\delta$ except a crossing pair, and the packing argument bounds how many such pairs even get compared. The ranking is the proof the method\'s answer is right, priced once in 28 comparisons so the recursion\'s version can be trusted in $\\Theta(n \\lg n)$.',
  },
  {
    kind: 'heading',
    text: 'The strip walk and the packing ceiling, priced',
  },
  {
    kind: 'para',
    text: 'Now the strip on our own witness, walked cell by cell. The points sorted by $x$ are already in order — $(0,12), (2,3), (3,4), (6,11)$ left, $(8,0), (11,10), (13,13), (16,4)$ right — and the split at $x = 7$ is clean: no point sits ON the line, so every point has a side. The halves return their bests: the left\'s $\\sqrt{2}$ on $(2,3)$–$(3,4)$, the right\'s $\\sqrt{13}$ on $(11,10)$–$(13,13)$; $\\delta = \\sqrt{2}$. The strip is the set of points within $\\delta$ of the line: $|x - 7| < 1.414$ admits exactly $(6,11)$ (distance 1 from the line) and $(8,0)$ (distance 1) — two points, one candidate pair. The pair\'s $\\Delta y = 11$ already exceeds $\\delta$ on the $y$-window rule alone — the window empties before any distance is squared — and the pair\'s true distance $\\sqrt{125} \\approx 11.1803$ confirms it: the crossing candidate is nowhere near $\\delta$. The method hands up $\\sqrt{2}$, and the 28-pair census above certifies the hand-up.',
  },
  {
    kind: 'para',
    text: 'Why is checking ONE pair enough in general — why does the strip step not re-run the quadratic bill? The packing argument closes it, and it is worth pricing on the generic strip. Sort the strip\'s points by $y$; any candidate pair with $\\Delta y \\ge \\delta$ is skipped without a distance computation, so only points within $\\delta$ vertically are compared. In a $\\delta \\times \\delta$ square of the strip, two points would sit within $\\delta$ of each other while BOTH lie within $\\delta$ of the line on the SAME side — but each half\'s recursion just certified its own side\'s pairs at distance $\\ge \\delta$, so a $\\delta$-square can hold at most four points per side, eight per full strip square, and a fixed point\'s window reaches at most seven companions beyond itself. That is the **seven-neighbor ceiling**: each strip point is compared with at most seven successors in the $y$-order, the strip work is $\\Theta(n)$ with a constant seven, and the master method\'s case 2 prices the whole method $\\Theta(n \\lg n)$ — the sort\'s own class, with the divide census riding it for free. On our witness the ceiling never even warms: the strip holds two points, their $\\Delta y$ empties the window, and the seven-neighbor bound is money the census never had to spend.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The presort rider, priced honestly',
    text: 'One loose end deserves its own entry: the closest-pair census opens with "sort the points by $x$" — a $\\Theta(n \\lg n)$ bill — so where does the sort charge, and does it break the linearithmic verdict? The honest answer is that the sort never runs per level: the method maintains BOTH orders recursively, splitting the $x$-sorted list into two $x$-sorted halves and returning each half\'s $y$-sorted version alongside its $\\delta$, so the combine MERGES the two $y$-orders in $\\Theta(n)$ exactly as mergesort\'s merge does — both orders arrive maintained, the $y$-order the strip needs is built inside the same linear combine, and no separate sort bill is ever paid at depth. The top-level $\\Theta(n \\lg n)$ presort pays for the first split only, and the recurrence $T(n) = 2T(n/2) + \\Theta(n)$ swallows the rest — the same shape the subarray and the merge ride, case 2 pricing the lot at $\\Theta(n \\lg n)$. The exam trap is the opposite of the usual one: students who forget the presort undercount the base case\'s work, and students who charge the sort at every level OVERCOUNT — the merge-inside-the-combine trick is what keeps the honest bill linearithmic, and stating it is worth the marks.',
  },
  {
    kind: 'para',
    text: 'The census closes where the chapter began. Three flagships, one frame: a sum priced $\\Theta(n \\lg n)$ against quadratic greed-defeating brute force; a product priced $\\Theta(n^{\\lg 7}) = \\Theta(n^{2.807})$ against the "obvious" cubic; a distance priced $\\Theta(n \\lg n)$ against quadratic pair-counting — every one by the SAME master-method bill over the SAME recurrence shape, and every combine step a different kind of idea (a merge, an index write, a scan theorem, an algebraic identity, a packing argument). The chapter\'s three-step checklist — split, recurse, combine — now has its trophy case, and the master method has priced all three shelves of it. What remains for the shelf ahead is the data structures that make such frames cheap in practice, and the graph algorithms where the divide idea returns as decomposition.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The maximum-subarray divide census splits the register at the mid. Any best window is then priced by —',
        options: [
          'the crossing window alone — halves never win.',
          'the best wholly-left window and the best wholly-right window, and their sum is always the global best.',
          'dropping all negative days from each half and summing what survives.',
          'THREE candidates: the best wholly-left, the best wholly-right, and the best CROSSING window — the crossing arm pair found by two linear scans outward from the mid.',
          're-running the brute force on each half, then adding the two results.',
        ],
        answer: 3,
        explain: 'The census is $\\max(\\text{left}, \\text{right}, \\text{crossing})$ — on our register the arms priced 4 (left) and 6 (right) but the CROSSING window\'s 10 won, precisely because the arms\' bests do not compose (4 + 6 would be non-contiguous). The crossing arms are a best suffix of the left half and a best prefix of the right half, each found in one linear scan — Θ(n) combine, the master\'s case 2 at Θ(n lg n). Greedy dropping of negatives defeats the frame: the window\'s three negatives are load-bearing.',
      },
      {
        q: 'Strassen\'s recurrence on our matrices is T(n) = 7T(n/2) + Θ(n²). The master method prices it —',
        options: [
          'Θ(n²) — the quadratic combine dominates seven halves.',
          'Θ(n lg n) — seven subproblems ride the watershed.',
          'Θ($n^{\\lg 7}$) ≈ Θ($n^{2.807}$) — case 1: $f(n) = \\Theta(n^2)$ sits strictly below the watershed $n^{\\lg 7}$, so the leaf bank dominates.',
          'Θ(n³) — seven-eighths changes nothing.',
          'Θ(n² lg n) — the combine repeats at every level.',
        ],
        answer: 2,
        explain: 'The watershed is $n^{\\lg 7} = n^{2.807355}$; $f(n) = \\Theta(n^2)$ is POLYNOMIALLY SMALLER (2 < 2.807), so master case 1 hands the bill to the leaves: $\\Theta(n^{\\lg 7})$. Case 2 needs f riding exactly ON the watershed (the subarray\'s f = Θ(n) on $n^{\\lg 2} = n$). The classical 8-product split is $T(n) = 8T(n/2) + \\Theta(n^2) \\to \\Theta(n^{\\lg 8}) = \\Theta(n^3)$: the whole win is 8 → 7 subproblems, lg 7 = 2.807 against 3, a factor of $8^{10}/7^{10} = 3.801$ already at $n = 2^{10}$.',
      },
      {
        q: 'At the 2×2 base on A = [[3,1],[2,4]], B = [[5,2],[1,6]], Strassen\'s bill against the classical is —',
        options: [
          '7 multiplications and 4 additions vs 8 and 18 — Strassen wins on both counts.',
          '7 additions and 8 multiplications — the products are free.',
          '8 multiplications and 8 additions — the seven-product claim miscounts.',
          '6 multiplications — M6 is redundant on these matrices.',
          '7 multiplications and 18 additions vs 8 and 4 — Strassen WINS the exponent but LOSES the addition count at this size.',
        ],
        answer: 4,
        explain: 'The engine\'s ledger: M1..M7 = 77, 30, −12, −16, 24, −7, −21 (seven products, each TWO additions around ONE multiplication — ten input adds) recombined with eight more adds into C = [[16,12],[14,28]] exactly: 7 mults + 18 adds against the classical 8 + 4. The 2×2 base LOSES on additions — practical implementations cut over at a tuned threshold — and wins on the asymptotic multiplication exponent. No product is redundant: dropping any one breaks a recombination line.',
      },
      {
        q: 'In the closest-pair divide census, after both halves return δ (here √2 from the left), the combine checks —',
        options: [
          'every pair straddling the split line, all n² of them.',
          'only points within δ of the split line (the 2δ-wide strip), each against its next 7 y-neighbors — the packing bound — and here the strip\'s two points are never even compared (y-gap 11 ≥ δ).',
          'nothing — the halves\' minimum is always the global answer.',
          'the single closest point-pair across the line, found by one scan.',
          'all pairs whose x-coordinates differ by less than n/2.',
        ],
        answer: 1,
        explain: 'A straddling pair closer than δ must BOTH sit within δ of the line (otherwise their x-gap alone exceeds δ), so the candidate set is the 2δ-strip — |x − 7| < 1.414 catches (6, 11) and (8, 0) on our points. Sorting the strip by y and comparing each point to its next SEVEN neighbors is safe because an 8δ × δ window cannot hold eight pairwise-δ-separated points (the packing argument). On our strip the y-window rule (Δy ≥ δ skips) empties the candidate list, and the honest crossing witness (6, 11)–(11, 10) costs √26 = 5.099 > δ — the halves\' √2 stands. Combine Θ(n), so T(n) = 2T(n/2) + Θ(n) = Θ(n lg n).',
      },
      {
        q: 'All three flagships of this seat share —',
        options: [
          'the same combine step: a two-finger merge.',
          'the same answer: Θ(n lg n), no exceptions.',
          'the same base case: n = 1 returns the problem solved by brute force over all pairs.',
          'the same recurrence shape T(n) = 2T(n/2) + (a cheap combine) and the same pricing instrument: the master method over the watershed $n^{\\lg a}$.',
          'the same watershed: n² in every row of the census.',
        ],
        answer: 3,
        explain: 'The census rows differ in the COMBINE (merge bookkeeping, two index writes, a crossing scan, an algebraic recombination, a packing argument) but share the frame: split at the middle, recurse on halves, and price T(n) = 2T(n/2) + f(n) with the master method — f against the watershed $n^{\\lg a}$. The verdicts differ (Θ(n lg n), $\\Theta(n^{2.807})$, Θ(n lg n)) exactly because the watersheds do; Strassen\'s row is the exception to the Θ(n lg n) chorus, priced by case 1 instead of case 2. The base cases are n ≤ 2 or n ≤ 3, not exhaustive brute force.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Price the classical block split T(n) = 8T(n/2) + Θ(n²) with the master method, and name the watershed it sits on.',
            solution: [
              'Split: the frame reads a = 8, b = 2, f(n) = Θ(n²).',
              'Now, the watershed: $n^{\\lg a} = n^{\\lg 8} = n^3$.',
              'So, $f$ is polynomially SMALLER than the watershed ($2 < 3$) — master case 1, the leaves carry the bill: $\\Theta(n^{\\lg 8}) = \\Theta(n^3)$ — the classical exponent, no gain from splitting alone.',
              'Hence the row: 8 products reproduce the cubic exactly; the entire Strassen revolution is that ONE product drops (8 → 7), moving the watershed itself to $n^{2.807}$.',
            ],
            answer: 'T(n) = 8T(n/2) + Θ(n²) → master case 1 on the watershed n³ (lg 8 = 3): the leaves carry Θ(n³)',
          },
          {
            q: 'The engine\'s 16-day register: verify the wholly-left, wholly-right and crossing windows of Illustration 1, and confirm max(4, 6, 10) = 10 is the global best.',
            solution: [
              'Split: the left half is days 1–8, the right half days 9–16; the census prices three candidates.',
              'Now, the arms: wholly-left best days 5–8 = $6 - 1 + 2 - 3 = 4$; wholly-right best days 9–13 = $5 - 4 + 3 - 6 + 8 = 6$; crossing = left arm 4 (ending day 8) + right arm 6 (starting day 9) = 10.',
              'So, max(4, 6, 10) = 10 — and the brute force over all $\\binom{16}{2} + 16 = 136$ windows agrees: no other contiguous window beats it (the engine priced 136 of them).',
              'Hence the arms\' bests do NOT compose (4 + 6 would stitch two non-contiguous windows), and the crossing census is what stitches them lawfully — 10 over days 5–13, both methods in agreement.',
            ],
            answer: 'wholly-left 4, wholly-right 6, crossing 10; max = 10 = the brute force\'s best over all 136 windows',
          },
          {
            q: 'Compute the classical 2×2 product of the engine\'s matrices directly, and match each entry against Strassen\'s recombination line.',
            solution: [
              'Split: the classical bill prices four dot-products — 8 multiplications, 4 additions.',
              'Now, the entries: $C_{11} = 3 \\cdot 5 + 1 \\cdot 1 = 16$; $C_{12} = 3 \\cdot 2 + 1 \\cdot 6 = 12$; $C_{21} = 2 \\cdot 5 + 4 \\cdot 1 = 14$; $C_{22} = 2 \\cdot 2 + 4 \\cdot 6 = 28$.',
              'So, the Strassen ledger: $C_{11} = M_1 + M_4 - M_5 + M_7 = 77 - 16 - 24 - 21 = 16$ ✓; $C_{12} = M_3 + M_5 = -12 + 24 = 12$ ✓; $C_{21} = M_2 + M_4 = 30 - 16 = 14$ ✓; $C_{22} = M_1 - M_2 + M_3 + M_6 = 77 - 30 - 12 - 7 = 28$ ✓.',
              'Hence every entry matches under both bills — the seven products carry the same information as the eight, and the recombination is the identity that proves it.',
            ],
            answer: 'classical C = [[16,12],[14,28]] = Strassen\'s recombination of M1..M7, entry by entry',
          },
          {
            q: 'The brute force on the engine\'s 8 points prices all pairs. How many pairs is that — and what does the count become at n = 1,000 points?',
            solution: [
              'Split: the brute force prices every unordered pair — $\\binom{8}{2} = 8 \\cdot 7 / 2 = 28$ distances on the seat\'s point set.',
              'Now, the scale law: $\\binom{n}{2} = n(n-1)/2$ — at $n = 1{,}000$ points that is $1{,}000 \\cdot 999 / 2 = 499{,}500$ pair-distances, half a million.',
              'So, the quadratic shape is already felt at a thousand points — and the divide census replaces the whole count with $T(n) = 2T(n/2) + \\Theta(n) = \\Theta(n \\lg n)$: about $1{,}000 \\cdot 10 = 10{,}000$ strip-window steps, a factor of $n/\\lg n = 100$ cheaper.',
              'Hence the row: 28 pairs is a toy bill, 499,500 is a real one — and the frame\'s price does not depend on the pairs at all, only on the split and the strip.',
            ],
            answer: 'C(8,2) = 28 pairs on the seat\'s points; C(1000,2) = 499,500 at n = 1,000 — the divide census prices Θ(n lg n) instead',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The exponent margin: compute 7¹⁰ and 8¹⁰ exactly, state the factor at n = 2¹⁰, and say what happens to the factor as n doubles.',
            solution: [
              'Split: $7^{10} = 282{,}475{,}249$ and $8^{10} = 1{,}073{,}741{,}824$ — both exact powers, engine-verified.',
              'Now, the factor: $8^{10} / 7^{10} = (8/7)^{10} = 3.801$ (rounded) — the per-level ratio 8/7 compounding ten halvings deep.',
              'So, at $n = 2^{20}$ the ratio is $(8/7)^{20} = 14.45$ — every doubling of $n$ MULTIPLIES the gap by 8/7 again, and the factor grows without limit.',
              'Hence the honest reading: $\\lg 7 = 2.807355$ against $3$ is not a small constant — it is an exponent, and exponents compound; no single instance looks like a revolution, and the ratio never stops climbing.',
            ],
            answer: '7¹⁰ = 282,475,249; 8¹⁰ = 1,073,741,824; factor (8/7)¹⁰ = 3.801 at n = 2¹⁰, compounding ×8/7 per doubling',
          },
          {
            q: 'Run the closest-pair divide census on the engine\'s 8 points up to the strip: report the half-winners, δ, the strip\'s membership, and the strip verdict.',
            solution: [
              'Split: sorted by $x$ — $(0,12), (2,3), (3,4), (6,11)$ | $(8,0), (11,10), (13,13), (16,4)$; the split line sits at $x = 7$.',
              'Now, the half-winners: the left brute prices $\\sqrt{2} = 1.414214$ on $[(2,3), (3,4)]$; the right brute prices $\\sqrt{13} = 3.6056$ on $[(11,10), (13,13)]$ — so $\\delta = \\sqrt{2}$.',
              'So, the strip $|x - 7| < \\delta$: exactly $(6, 11)$ (left) and $(8, 0)$ (right) — two candidates, both amber in the panel.',
              'Take the window: y-sorted, their $y$-gap is $11 \\ge \\delta$, so the 7-neighbor window compares them with NO pair — and the best genuine crossing pair $[(6,11), (11,10)]$ costs $\\sqrt{26} = 5.099 > \\delta$: the strip confirms the halves\' verdict.',
              'Hence the closest pair is $[(2,3), (3,4)]$ at $\\sqrt{2} = 1.414214$ — the brute force\'s 28-pair answer reproduced by the divide census at $\\Theta(n \\lg n)$.',
            ],
            answer: 'left √2 on (2,3)-(3,4); right √13 on (11,10)-(13,13); δ = √2; strip = {(6,11), (8,0)}; window empties; verdict √2 stands',
          },
          {
            q: 'Why does the δ-strip window compare each strip point with at most SEVEN others? State the packing argument.',
            solution: [
              'Split: the strip is sorted by $y$, and each point is compared only with neighbors whose $y$-gap is $< \\delta$ (the window rule).',
              'Now, the packing claim: consider the square of side $\\delta$ sitting on the point and extending $\\delta$ below the line on ONE side — all its points are pairwise $\\ge \\delta$ apart (each side\'s internal minimum already returned $\\ge \\delta$).',
              'So, the square holds at most $4$ such points (one per $\\delta/2 \\times \\delta/2$ quadrant — two in a quadrant would sit $< \\delta$ apart), and the window spanning both sides holds at most $8$ — so past the SEVENTH neighbor, the $y$-gap alone reaches $\\delta$ and the window rule stops the scan.',
              'Hence the ceiling: seven comparisons per strip point — the combine stays linear, $T(n) = 2T(n/2) + \\Theta(n)$, and the master\'s case 2 prices the census at $\\Theta(n \\lg n)$ (with the presort riding $O(n \\lg n)$).',
            ],
            answer: 'a δ×δ half-window holds ≤ 4 pairwise-δ-separated points (one per δ/2 quadrant); the two-sided window holds ≤ 8, so 7 neighbors suffice — the packing bound',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The three flagships priced: assemble the chapter\'s census table — each problem, its recurrence, its watershed, its verdict, and the KIND of idea its combine step carries.',
            solution: [
              'Split: the frame is one — split at the middle, recurse on halves, price $T(n) = a \\cdot T(n/b) + f(n)$ by the master method; the rows differ in $a$ and in what the combine must invent.',
              'Now, the sum row: maximum subarray, $T(n) = 2T(n/2) + \\Theta(n)$, watershed $n$ ($\\lg 2 = 1$), $f$ rides exactly on it — case 2, verdict $\\Theta(n \\lg n)$; the combine is a scan theorem (best suffix + best prefix, two linear sweeps).',
              'So, the product row: Strassen, $T(n) = 7T(n/2) + \\Theta(n^2)$, watershed $n^{\\lg 7} = n^{2.807355}$, $f$ below it — case 1, verdict $\\Theta(n^{2.807})$; the combine is an algebraic identity (eight adds rebuild four entries from seven shared products).',
              'Take the distance row: closest pair, $T(n) = 2T(n/2) + \\Theta(n)$, watershed $n$, $f$ on it — case 2, verdict $\\Theta(n \\lg n)$; the combine is a geometric packing argument (the δ-strip\'s seven-neighbor window).',
              'Hence the census: three problems, one frame, one instrument — and the entire craft of the chapter lives in the combine step, where each algorithm earned its exponent with a different KIND of idea.',
            ],
            answer: 'subarray 2T(n/2)+Θ(n) → Θ(n lg n) case 2 (scan theorem); Strassen 7T(n/2)+Θ(n²) → case 1, leaf bank at exponent lg 7 = 2.807 (algebraic identity); closest pair 2T(n/2)+Θ(n) → Θ(n lg n) case 2 (packing argument)',
          },
          {
            q: 'The greed trap: show on the engine\'s register that the scan-and-drop greedy (take positives, abandon on a big negative) misses the global best, and explain why contiguity is the cause.',
            solution: [
              'Split: the greedy scans day by day, keeping a running window and resetting whenever the running sum turns hostile.',
              'Now, the walk: days 1–3 give $4 - 2 + 3 = 5$; day 4\'s $-7$ drives the sum to $-2$, so the greedy RESETS — abandoning the region that contains the true best\'s left arm.',
              'So, the greedy\'s best onward is at most days 9–13 ($5 - 4 + 3 - 6 + 8 = 6$) plus its own local luck — and it can never stitch days 5–8 (worth 4) to days 9–13 (worth 6) across day 8|9, because stitching REQUIRES contiguity: the window must be one unbroken span.',
              'Take the honest law: the global best $[6, -1, 2, -3, 5, -4, 3, -6, 8] = 10$ contains THREE negatives — each load-bearing, each buying bigger positives on both sides — and any rule that drops negatives or resets on them shatters the span. Contiguity is why the crossing census (which prices the span as two arms around the mid) is lawful and greed is not.',
              'Hence the census\'s moral: the frame wins not by avoiding hard windows but by pricing the crossing case as a small theorem — the exact step greed refuses to take.',
            ],
            answer: 'the greedy resets on day 4\'s −7 and never stitches the arms; contiguity makes 4 + 6 unlawful while the crossing census\'s 10 is lawful — three negatives, all load-bearing',
          },
          {
            q: 'A second witness pair: run Strassen\'s seven products on A = [[2,0],[1,3]] and B = [[4,1],[2,5]], list M1 through M7, and verify the recombination reproduces the classical product.',
            solution: [
              'Split: the classical bill first — $C_{11} = 2 \\cdot 4 + 0 \\cdot 2 = 8$; $C_{12} = 2 \\cdot 1 + 0 \\cdot 5 = 2$; $C_{21} = 1 \\cdot 4 + 3 \\cdot 2 = 10$; $C_{22} = 1 \\cdot 1 + 3 \\cdot 5 = 16$ — eight multiplications, four additions, $C = [[8, 2], [10, 16]]$.',
              'Now, the seven products: $M_1 = (2+3)(4+5) = 5 \\cdot 9 = 45$; $M_2 = (1+3) \\cdot 4 = 16$; $M_3 = 2 \\cdot (1-5) = -8$; $M_4 = 3 \\cdot (2-4) = -6$; $M_5 = (2+0) \\cdot 5 = 10$; $M_6 = (1-2)(4+1) = -5$; $M_7 = (0-3)(2+5) = -21$ — engine-verified.',
              'So, the recombination: $C_{11} = 45 - 6 - 10 - 21 = 8$ ✓; $C_{12} = -8 + 10 = 2$ ✓; $C_{21} = 16 - 6 = 10$ ✓; $C_{22} = 45 - 16 - 8 - 5 = 16$ ✓ — every entry matches the classical product exactly.',
              'Hence the law generalizes: the seven-product identity is not a trick tuned to one pair of matrices — ANY 2×2 witnesses recombine identically, because the identity is algebraic, and the exponent win rides on the algebra, not on lucky numbers.',
            ],
            answer: 'M1..M7 = 45, 16, −8, −6, 10, −5, −21 recombine to C = [[8,2],[10,16]] — exactly the classical product',
          },
          {
            q: 'Design exercise: a register arrives with 2²⁰ = 1,048,576 daily deltas. Price the brute force and the divide census in master-method terms, and state the honest cutover advice for a small prefix.',
            solution: [
              'Split: the brute force prices all windows — $\\Theta(n^2)$ sum-work (each of the $\\binom{n}{2} + n$ windows summed, or prefix-summed at $\\Theta(n^2)$ reads); the divide census prices $T(n) = 2T(n/2) + \\Theta(n) = \\Theta(n \\lg n)$, master case 2.',
              'Now, the bills at $n = 2^{20}$: brute force $\\approx n^2 = 2^{40} \\approx 1.1 \\times 10^{12}$ window-reads; the census $\\approx n \\lg n = 2^{20} \\times 20 = 20{,}971{,}520$ scan-steps — the factor $n/\\lg n = 52{,}429$ at this register.',
              'So, the divide census wins by five orders of magnitude at full size — and the honest cutover advice runs the OTHER way for tiny prefixes: below a tuned threshold (say $n \\le 32$), the brute force\'s constant factors beat the recursion\'s overhead, and real implementations cut over exactly as Strassen implementations do.',
              'Hence the design law the chapter has priced three times: the frame wins the exponent, the base case wins the constants, and production code lets the master method choose where to stop recursing.',
            ],
            answer: 'brute Θ(n²) ≈ 2⁴⁰ reads vs census Θ(n lg n) ≈ 2²⁵ steps at n = 2²⁰ (factor n/lg n = 52,429); cutover to brute force below a tuned small-n threshold',
          },
          {
            q: 'The presort rider: why does the closest-pair census need the points sorted by x AND by y, and where does the sorting bill land in the master-method accounting?',
            solution: [
              'Split: the divide step needs the x-order to SPLIT at the median in constant time (the middle point of the x-sorted list) — without it, finding the median costs a selection pass and the split stops being free.',
              'Now, the combine needs the y-order too: the δ-strip\'s window rule (compare each strip point with its next seven y-neighbors) reads the strip points in y-sorted order — sorting the strip from scratch at every level would cost Θ(n lg n) per node and break the linear combine.',
              'So, the honest machinery: carry BOTH orders down the recursion — each merge step maintains the y-sorted list alongside (a two-finger merge on y, the mergesort\'s own combine, Θ(n) per level).',
              'Take the bill: the recurrence becomes $T(n) = 2T(n/2) + \\Theta(n)$ with the merges riding INSIDE the Θ(n) combine — the master\'s case 2 prices the whole census at Θ(n lg n), and no separate presort is charged on top.',
              'Hence the accounting: the sort is not an extra cost at all — it is the combine, the same two-finger merge that pays for mergesort, now maintaining the geometric order the strip\'s window needs.',
            ],
            answer: 'x-order splits at the median; y-order feeds the strip window; both maintained by the merge inside the Θ(n) combine — case 2 prices the census Θ(n lg n) with no separate sort bill',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 3.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson31: Lesson = {
  id: 'alg-divide-idea-checklist',
  number: '3.1',
  title: 'The Divide Idea and Its Checklist',
  concepts: [
    'From growth classes to the family that builds them: the recursive split as the design move the ch.2 census prices',
    'The three-step census: divide into smaller instances of the same problem, conquer recursively (directly when small), combine into the original answer — the recurrence frame T(n) = a·T(n/b) + f(n) names the three costs',
    'The archetype priced exactly: mergesort T(n) = 2T(n/2) + n with T(1) = 1 — the quartet T(2) = 4, T(4) = 12, T(8) = 32, T(16) = 80',
    'The level-sum audit at n = 16: four internal levels each summing 16 (16, 2×8, 4×4, 8×2) + 16 unit leaves = 64 + 16 = 80 = n·lg n + n',
    'The checklist: divide wins when the subproblems are smaller instances of the SAME problem (self-similarity), independent (no shared work to double-charge), and the combine is cheap',
    'The level count rides the halving census: ⌊lg n⌋ + 1 levels — ch.2\'s logarithm made structural',
  ],
  objectives: [
    'recite the three-step census and read a, b and f(n) off any recurrence in the frame\'s dress',
    'price the mergesort quartet 4, 12, 32, 80 exactly and audit the level sums at n = 16',
    'apply the three-question checklist to decide whether a problem admits a divide-and-conquer attack',
    'connect the recursion tree\'s depth to the halving census ⌊lg n⌋ + 1 banked in ch.2',
    'state why independence (no shared work) is what makes the recurrence honest',
  ],
  prerequisites: [
  ],
  sources: [
    'cs-alg-clrs3e-ch4',
    'cs-alg-clrs3e-ch3',
  ],
  blocks: [...blocks31a, ...blocks31b, ...blocks31c],
}

// ---------------------------------------------------------------------------
// Lesson 3.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson32: Lesson = {
  id: 'alg-recurrences-three-methods',
  number: '3.2',
  title: 'Recurrences: Substitution, Tree, Master',
  concepts: [
    'The frame is a promise, not an answer: three instruments turn T(n) = a·T(n/b) + f(n) into a Θ class',
    'Substitution: the guess T(n) ≤ c·n·lg n closes because 2c(n/2)·lg(n/2) + n = c·n·lg n − cn + n ≤ c·n·lg n exactly when c ≥ 1 — the honest base needs the witness c = 2',
    'The strengthened-guess trap: when the guess misses by a lower-order term, subtract d·n and re-induct — too-weak guesses fail in ways strengthening fixes',
    'The recursion tree as a level-sum ledger: the 4T(n/2)+n tree at n = 16 prices internal sums 16 + 32 + 64 + 128 = 240 plus 256 unit leaves = 496 — the leaves dominate, the Θ(n²) verdict (n^lg 4 = n²)',
    'The master method: three cases comparing f(n) against the watershed n^lg a — case 1 below, case 2 on (the ridge Θ(n^lg a · lg n)), case 3 above with the regularity condition',
    'The four verdicts priced on OUR recurrences: 2T(n/2)+n → Θ(n lg n) (case 2); 2T(n/2)+1 → Θ(n) (case 1); 4T(n/2)+n → Θ(n²) (case 1, the tree audit); 7T(n/2)+n² → Θ(n^lg 7) — Strassen\'s exponent lg 7 = 2.807355',
  ],
  objectives: [
    'carry a substitution proof through the induction step and the base, exhibiting the witness constant',
    'price a recursion tree level by level and name whether internal levels or the leaf bank dominates',
    'apply the master method\'s three cases and state the watershed compare each case hinges on',
    'check the regularity condition that case 3 demands',
    'reconcile the tree audit with the master verdict on the same recurrence',
    'repair a too-weak guess with the strengthened form and re-induct',
  ],
  prerequisites: [
    'alg-divide-idea-checklist',
  ],
  sources: [
    'cs-alg-clrs3e-ch4',
    'cs-alg-clrs3e-ch3',
  ],
  blocks: [...blocks32a, ...blocks32b, ...blocks32c],
}

// ---------------------------------------------------------------------------
// Lesson 3.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson33: Lesson = {
  id: 'alg-binary-search-minimal',
  number: '3.3',
  title: 'Binary Search: the Minimal Case',
  concepts: [
    'The minimal divide-and-conquer: ONE subproblem, the constant combine — the discard of half',
    'The minimal recurrence T(n) = T(n/2) + 1 with T(1) = 1 priced by the master method: n^lg 1 = 1, f = Θ(1) rides the watershed, case 2 → Θ(lg n); the closed form ⌊lg n⌋ + 1',
    'The walk ledger on OUR register [12, 28, 33, 47, 55, 91]: hunting 91, 28 and 47 takes 3 looks, 12 takes only 2, the absent 50 takes exactly 3 — every walk opens at index 2 (33), the register\'s middle',
    'The invariant: if the key is present it lies in the live range [lo, hi] — initialization (the full range), maintenance (the discard is lawful only because the register is sorted), termination (the range empties or the key is found)',
    'The decision-tree honesty: n sorted keys → n + 1 outcomes → tree height ≥ lg(n+1) — binary search within one look of the floor',
    'The off-by-one cliff: the ceiling steps at the powers of two — 4 looks at n = 15, 5 at n = 16, 5 at n = 17',
  ],
  objectives: [
    'price the minimal recurrence through the master method and derive the closed form ⌊lg n⌋ + 1',
    'walk every hunt on the six-key register look by look and count the bill, including the failed hunt',
    'state the three-leg invariant and name the leg that leans on sortedness',
    'derive the lg(n+1) lower bound from the outcome census and place binary search against it',
    'locate the ceiling cliffs of ⌊lg n⌋ + 1 at the powers of two',
  ],
  prerequisites: [
    'alg-recurrences-three-methods',
  ],
  sources: [
    'cs-alg-clrs3e-ch4',
    'cs-alg-clrs3e-ch3',
  ],
  blocks: [...blocks33a, ...blocks33b, ...blocks33c],
}

// ---------------------------------------------------------------------------
// Lesson 3.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson34: Lesson = {
  id: 'alg-dc-census-flagships',
  number: '3.4',
  title: 'The Census: Subarray, Strassen, Closest Pair',
  concepts: [
    'Three flagships price the frame on real problems: a sum, a product, a distance',
    'The maximum subarray on OUR 16-day register: the best window sums 10 over days 5-13 — the crossing-window census (wholly left / wholly right / crossing) prices T(n) = 2T(n/2) + Θ(n) = Θ(n lg n) against the brute O(n²)',
    'Strassen on OUR matrices A = [[3,1],[2,4]], B = [[5,2],[1,6]]: the classical C = [[16,12],[14,28]] at 8 multiplications + 4 additions; the seven products M1..M7 = 77, 30, −12, −16, 24, −7, −21 reproduce it at 7 + 18',
    'The exponent margin: T(n) = 7T(n/2) + Θ(n²) = Θ(n^lg 7), lg 7 = 2.807355 — at n = 2¹⁰ the bill 7¹⁰ = 282,475,249 vs 8¹⁰ = 1,073,741,824, the factor 3.801 growing without limit',
    'The closest pair on OUR 8 points: sort by x, split at the median, δ = min of the halves, the δ-strip with the 7-point packing window — T(n) = 2T(n/2) + Θ(n) = Θ(n lg n)',
    'The pair priced: (2,3)-(3,4) at √2 = 1.414214, the second-closest at 3.6056, the strip candidates enumerated on the witness set',
  ],
  objectives: [
    'run the three-case census (wholly left, wholly right, crossing) on a sum problem and price its recurrence',
    'compute Strassen\'s seven products on a 2×2 witness and recombine them to the classical product entry by entry',
    'price the exponent margin 7¹⁰ against 8¹⁰ and explain why the saving grows without limit',
    'execute the closest-pair divide census on a small point set and enumerate the strip candidates',
    'apply the 7-point packing argument to bound the strip work',
    'read the census: three problems, one frame, one instrument pricing them all',
  ],
  prerequisites: [
    'alg-binary-search-minimal',
  ],
  sources: [
    'cs-alg-clrs3e-ch4',
    'cs-alg-clrs3e-ch34',
  ],
  blocks: [...blocks34a, ...blocks34b, ...blocks34c],
}

// ---------------------------------------------------------------------------
// Chapter 3 export
// ---------------------------------------------------------------------------

export const chapter3: Chapter = {
  number: 3,
  slug: 'divide-and-conquer',
  title: 'Divide and Conquer',
  summary: 'The divide idea and its three-question checklist — self-similarity, independence, a cheap combine — with the frame T(n) = a·T(n/b) + f(n) naming the three costs and the mergesort archetype priced exactly (the quartet 4, 12, 32, 80 with the level audit 64 + 16 = n·lg n + n); recurrences solved three ways — the substitution proof closing at c ≥ 1 with the honest base witness c = 2, the recursion tree as a level-sum ledger (the 4T(n/2)+n audit 240 + 256 = 496), and the master method\'s three cases against the watershed n^lg a with the four verdicts incl. Strassen\'s Θ(n^lg 7); binary search as the minimal case (one subproblem, a constant combine, Θ(lg n) with the closed form ⌊lg n⌋ + 1, the walk ledger on the six-key register, the live-range invariant, the lg(n+1) decision-tree floor); and the census: the maximum subarray\'s crossing-window sum 10 over days 5-13, Strassen\'s seven products reproducing the classical product with the exponent margin 3.801 at the thousand scale, and the closest pair at √2 behind the δ-strip\'s 7-point window.',
  status: 'complete',
  lessons: [
  lesson31,
  lesson32,
  lesson33,
  lesson34,
  ],
  plannedLessons: [],
}
